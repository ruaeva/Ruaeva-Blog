<template>
  <section ref="sectionRef" class="relative h-[200vh] bg-neutral-950">
    <div class="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
      <canvas ref="canvasRef" class="absolute inset-0 h-full w-full" aria-hidden="true" />

      <div
        class="pointer-events-none absolute inset-x-0 bottom-8 flex flex-col items-center gap-2 text-white/40"
        :style="{ opacity: hintOpacity }"
      >
        <span class="text-[10px] tracking-[0.4em]">SCROLL</span>
        <span class="h-8 w-px bg-gradient-to-b from-white/40 to-transparent" />
      </div>

      <h1 class="sr-only">{{ text }}</h1>
    </div>  
  </section>
</template>

<script setup lang="ts">
import { useScroll, useTransform, useMotionValueEvent } from 'motion-v'

const props = withDefaults(
  defineProps<{
    /** 视频地址，建议把文件放进 public/ 后传 "/xxx.mp4" */
    src: string
    /** 滚动后视频只在文字笔画内显示 */
    text?: string
  }>(),
  { text: 'RUAEVA' },
)

const sectionRef = ref<HTMLElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)
const hintOpacity = ref(1)

const { scrollYProgress } = useScroll({
  target: sectionRef,
  offset: ['start start', 'end end'],
})

const videoShift = useTransform(scrollYProgress, [0, 1], [0, -160])
const videoZoom = useTransform(scrollYProgress, [0, 1], [1, 1.12])
const textShift = useTransform(scrollYProgress, [0, 1], [24, -24])
const reveal = useTransform(scrollYProgress, [0, 0.7], [0, 1])

let shiftPx = 0
let zoom = 1
let textY = 0
let revealAmount = 0

useMotionValueEvent(videoShift, 'change', (value) => (shiftPx = value))
useMotionValueEvent(videoZoom, 'change', (value) => (zoom = value))
useMotionValueEvent(textShift, 'change', (value) => (textY = value))
useMotionValueEvent(reveal, 'change', (value) => {
  revealAmount = value
  hintOpacity.value = 1 - value
})

let frame = 0
let resizeHandler: (() => void) | null = null
let video: HTMLVideoElement | null = null

onMounted(() => {
  const canvas = canvasRef.value!
  const ctx = canvas.getContext('2d')!
  const maskCanvas = document.createElement('canvas')
  const maskCtx = maskCanvas.getContext('2d')!
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  video = document.createElement('video')
  video.src = props.src
  video.loop = true
  video.muted = true
  video.playsInline = true
  video.preload = 'auto'
  void video.play().catch(() => {})

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const { width, height } = canvas.getBoundingClientRect()
    canvas.width = Math.max(1, Math.round(width * dpr))
    canvas.height = Math.max(1, Math.round(height * dpr))
    maskCanvas.width = canvas.width
    maskCanvas.height = canvas.height
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    maskCtx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  resize()
  resizeHandler = resize
  window.addEventListener('resize', resize)

  const draw = () => {
    const { width: w, height: h } = canvas.getBoundingClientRect()
    if (w > 0 && h > 0) {
      ctx.clearRect(0, 0, w, h)

      // 顶部先铺满完整视频；滚动时叠加位移与缩放形成视差
      if (video && video.readyState >= 2 && video.videoWidth > 0) {
        const cover = Math.max(w / video.videoWidth, h / video.videoHeight)
        const dw = video.videoWidth * cover * zoom
        const dh = video.videoHeight * cover * zoom
        ctx.drawImage(video, (w - dw) / 2, (h - dh) / 2 + (reduceMotion ? 0 : shiftPx), dw, dh)
      } else {
        const fallback = ctx.createLinearGradient(0, 0, w, h)
        fallback.addColorStop(0, '#7c3aed')
        fallback.addColorStop(1, '#06b6d4')
        ctx.fillStyle = fallback
        ctx.fillRect(0, 0, w, h)
      }

      if (revealAmount > 0.001) {
        // 离屏遮罩：文字区域透明，文字外不透明
        maskCtx.clearRect(0, 0, w, h)
        maskCtx.globalCompositeOperation = 'source-over'
        maskCtx.fillStyle = '#000'
        maskCtx.fillRect(0, 0, w, h)
        maskCtx.globalCompositeOperation = 'destination-out'

        let fontSize = Math.min(w * 0.18, h * 0.3)
        maskCtx.font = `900 ${fontSize}px "Arial Black", "Helvetica Neue", sans-serif`
        const measured = maskCtx.measureText(props.text).width
        if (measured > w * 0.9) {
          fontSize *= (w * 0.9) / measured
          maskCtx.font = `900 ${fontSize}px "Arial Black", "Helvetica Neue", sans-serif`
        }
        maskCtx.textAlign = 'center'
        maskCtx.textBaseline = 'middle'
        maskCtx.fillStyle = '#fff'
        maskCtx.fillText(props.text, w / 2, h / 2 + (reduceMotion ? 0 : textY))
        maskCtx.globalCompositeOperation = 'source-over'

        // 按滚动进度擦除文字外的画面：0 保留完整视频，1 只剩文字内的视频
        ctx.globalAlpha = revealAmount
        ctx.globalCompositeOperation = 'destination-out'
        ctx.drawImage(maskCanvas, 0, 0, w, h)
        ctx.globalAlpha = 1
        ctx.globalCompositeOperation = 'source-over'
      }
    }
    frame = requestAnimationFrame(draw)
  }
  draw()
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  if (resizeHandler) window.removeEventListener('resize', resizeHandler)
  if (video) {
    video.pause()
    video.removeAttribute('src')
    video.load()
    video = null
  }
})
</script>
