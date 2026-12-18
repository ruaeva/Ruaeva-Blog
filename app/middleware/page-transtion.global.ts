import { animate } from 'motion-v'

// SSR 安全 + 正确读取「减少动画」偏好（需 .matches）
const reduced = () =>
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)')

export default defineNuxtRouteMiddleware((to) => {
    // 尊重页面自己用 definePageMeta({ pageTransition: false }) 关掉的过渡
    if (to.meta.pageTransition === false) return

    to.meta.pageTransition = {
        name: 'page',
        mode: 'out-in',
        onEnter: (el: Element, done: () => void) => {
            if (reduced()) return done()
            const node = el as HTMLElement
            animate(
                node,
                { opacity: [0, 1], y: [100, 0] },
                {
                    duration: 0.3,
                    ease: [0.22, 1, 0.36, 1],
                    onComplete: () => {
                        // 清除残留动画
                        node.style.removeProperty('transform')
                        done()
                    },
                },
            )
        },

        onLeave: (el: Element, done: () => void) => {
            if (reduced()) return done()
            animate(
                el as HTMLElement,
                { opacity: [1, 0], y: [0, -16] },
                { duration: 0.25, onComplete: done },
            )
        },
    }
})
