// react, my info and the reduce motion check:
import { useEffect, useRef } from 'react'
import { profile, stats } from '../data.js'
import { reducedMotion } from '../lib/motion.js'

// counts a number up from 0 when it comes on screen:
function CountUp({ value, suffix }) {
  const el = useRef(null)
  useEffect(() => {
    const node = el.current
    if (!node) return
    if (reducedMotion()) { node.textContent = value + suffix; return }
    let frame = 0
    const io = new IntersectionObserver(([en]) => {
      if (!en.isIntersecting) return
      io.disconnect()
      const start = performance.now()
      const dur = 1300
      const step = (now) => {
        const t = Math.min(1, (now - start) / dur)
        // slows down near the end:
        const eased = 1 - Math.pow(1 - t, 3)
        node.textContent = Math.round(value * eased) + suffix
        if (t < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    }, { threshold: 0.6 })
    io.observe(node)
    return () => { io.disconnect(); cancelAnimationFrame(frame) }
  }, [value, suffix])
  return <span ref={el}>0{suffix}</span>
}

export default function Intro() {
  const para = useRef(null)
  const words = profile.intro.split(' ')

  // the words go from grey to black one by one as you scroll:
  useEffect(() => {
    const p = para.current
    if (!p) return
    const spans = [...p.querySelectorAll('span')]
    if (reducedMotion()) { spans.forEach((s) => s.classList.add('on')); return }
    let frame = 0
    let lit = -1
    const update = () => {
      frame = 0
      const r = p.getBoundingClientRect()
      const vh = window.innerHeight
      // 0 when the paragraph enters the bottom bit of the screen, 1 when it reaches the top third:
      const prog = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)))
      const n = Math.round(prog * spans.length)
      if (n === lit) return
      spans.forEach((s, i) => s.classList.toggle('on', i < n))
      lit = n
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update) }
    // only listen while the paragraph is near the screen:
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting) { window.addEventListener('scroll', onScroll, { passive: true }); update() }
      else window.removeEventListener('scroll', onScroll)
    })
    io.observe(p)
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame) }
  }, [])

  return (
    <section id="intro" className="section intro">
      <div className="intro-grid">
        <p className="sec-label reveal"><span className="sec-index">00</span> About</p>
        <div>
          {/* the big line, the coloured bit is the accent: */}
          <h2 className="intro-head reveal-lines">
            <span><span>Turning ideas into fast, reliable web apps with <em>Full Stack Engineering.</em></span></span>
          </h2>
          <p className="lit" ref={para}>
            {words.map((w, i) => <span key={i}>{w} </span>)}
          </p>
        </div>
      </div>

      {/* the numbers row: */}
      <ul className="stats">
        {stats.map((s, i) => (
          <li key={s.label} className="reveal" style={{ '--d': `${i * 80}ms` }}>
            <strong><CountUp value={s.value} suffix={s.suffix} /></strong>
            <span>{s.label}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
