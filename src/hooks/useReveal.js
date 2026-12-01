import { useEffect } from 'react'

// fades stuff in when it scrolls into view:
export default function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .reveal-lines')
    // watches each bit and checks when it comes on screen:
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        // once its on screen show it and stop watching it:
        if (en.isIntersecting) {
          en.target.classList.add('show')
          io.unobserve(en.target)
        }
      }),
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    )
    // start watching everything and clean up when we leave:
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}
