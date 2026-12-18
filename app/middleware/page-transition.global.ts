import { animateMini, stagger } from 'motion-v'

const running = new WeakMap<Element, () => void>()

function cancel(el: Element) {
  running.get(el)?.()
}

function transition(el: Element, done: () => void, entering: boolean) {
  cancel(el)
  if (!(el instanceof HTMLElement) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return done()
  }

  const items = entering
    ? Array.from(el.querySelectorAll<HTMLElement>('[data-page-item]')).slice(0, 6)
    : []
  const original = [el, ...items].map(node => ({
    node, opacity: node.style.opacity, transform: node.style.transform,
  }))

  const delay = stagger(0.05, { startDelay: 0.06 })
  const animations = original.map(({ node }, index) => {
    const offset = index ? 16 : entering ? 24 : -10
    const hidden = `translateY(${offset}px)`
    const visible = 'translateY(0px)'
    return animateMini(node, {
      opacity: entering ? [0, 1] : [1, 0],
      transform: entering ? [hidden, visible] : [visible, hidden],
    }, {
      duration: index ? 0.32 : entering ? 0.46 : 0.16,
      delay: index ? delay(index - 1, items.length) : 0,
      ease: entering ? [0.2, 0.85, 0.2, 1] : 'easeIn',
    })
  })

  function cleanup() {
    running.delete(el)
    animations.forEach(animation => animation.cancel())
    for (const { node, opacity, transform } of original) {
      node.style.opacity = opacity
      node.style.transform = transform
    }
  }

  running.set(el, cleanup)
  Promise.allSettled(animations.map(animation => animation.finished)).then(() => {
    if (running.get(el) !== cleanup) return
    cleanup()
    done()
  })
}

export default defineNuxtRouteMiddleware((to) => {
  if (to.meta.pageTransition === false) return
  to.meta.pageTransition = {
    css: false,
    mode: 'out-in',
    appear: true,
    onEnter: (el: Element, done: () => void) => transition(el, done, true),
    onLeave: (el: Element, done: () => void) => transition(el, done, false),
    onEnterCancelled: cancel,
    onLeaveCancelled: cancel,
  }
})
