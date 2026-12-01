// small helpers for the smooth scroll and motion stuff:
import Lenis from 'lenis'

// true if the person has turned on reduce motion in their settings:
export const reducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// true on a mouse or trackpad (not touch screens):
export const finePointer = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches

// one lenis for the whole page so the popup can pause it:
let lenis = null

export function startSmoothScroll() {
  // no smooth scroll if they asked for less motion, normal scrolling is fine:
  if (reducedMotion() || lenis) return lenis
  lenis = new Lenis({
    duration: 1.15,
    // starts quick and eases out, feels buttery:
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    // clicking #links glides there and leaves room for the nav:
    anchors: { offset: -72 },
    autoRaf: true,
  })
  return lenis
}

export function stopSmoothScroll() {
  lenis?.destroy()
  lenis = null
}

// pause and resume scrolling, used when the contact popup is open:
export const pauseScroll = () => lenis?.stop()
export const resumeScroll = () => lenis?.start()

// scroll somewhere smoothly, falls back to the browser if lenis is off:
export function scrollToTarget(target) {
  // 0 means the very top of the page:
  if (target === 0) {
    if (lenis) return lenis.scrollTo(0)
    return window.scrollTo({ top: 0 })
  }
  if (lenis) return lenis.scrollTo(target, { offset: -72 })
  const el = typeof target === 'string' ? document.querySelector(target) : target
  el?.scrollIntoView()
}
