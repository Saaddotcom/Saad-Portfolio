import Lenis from 'lenis'

export const scrollEase = (time) => Math.min(1, 1.001 - Math.pow(2, -10 * time))

let instance = null
let rafId = 0

export function getLenis() {
  return instance
}

export function initSmoothScroll() {
  if (typeof window === 'undefined' || instance) return instance

  instance = new Lenis({
    duration: 1.2,
    easing: scrollEase,
    smoothWheel: true,
    wheelMultiplier: 1,
    syncTouch: true,
    syncTouchLerp: 0.08,
    touchInertiaExponent: 1.7,
    touchMultiplier: 1.15,
    gestureOrientation: 'vertical',
    respectReducedMotion: true,
    autoRaf: false
  })

  const raf = (time) => {
    instance?.raf(time)
    rafId = requestAnimationFrame(raf)
  }
  rafId = requestAnimationFrame(raf)

  return instance
}

export function destroySmoothScroll() {
  if (rafId) cancelAnimationFrame(rafId)
  rafId = 0
  instance?.destroy()
  instance = null
}

export function stopScroll() {
  instance?.stop()
}

export function startScroll() {
  instance?.start()
}

export function scrollToTop(immediate = true) {
  if (instance) {
    instance.scrollTo(0, { immediate })
    return
  }
  window.scrollTo(0, 0)
}

export function scrollToElement(element, offset = 0) {
  if (!element) return

  if (instance) {
    instance.resize()
    instance.scrollTo(element, {
      offset,
      duration: 1.2,
      easing: scrollEase
    })
    return
  }

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  element.scrollIntoView({
    behavior: reduced ? 'auto' : 'smooth',
    block: 'start'
  })
}
