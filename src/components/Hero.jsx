// react, my info and the motion helpers:
import { useEffect, useRef, useState } from 'react'
import { profile } from '../data.js'
import { ArrowDown, ArrowRight } from './Icons.jsx'
import useMagnetic from '../hooks/useMagnetic.js'
import { reducedMotion, scrollToTarget } from '../lib/motion.js'

const base = import.meta.env.BASE_URL
// the code that shows over the black and white photo if theres no coding pic yet:
const codeLines = [
  'const hussain = {',
  "  role: 'full stack engineer',",
  "  stack: ['react', 'node', 'express', 'aws'],",
  "  db: ['postgres', 'mysql', 'mongo'],",
  "  loves: 'shipping real stuff',",
  '  openToWork: true,',
  '}',
  '',
  'await hussain.build(yourIdea)',
]

// keeps a number between 0 and 1:
const clamp = (v) => Math.min(1, Math.max(0, v))

export default function Hero({ onContact }) {
  const hero = useRef(null)
  const stage = useRef(null)
  const api = useRef({ to: () => {} })
  const cta = useMagnetic(0.25)
  // false if me-coding.jpg isnt there, then we show the black and white one:
  const [codingOk, setCodingOk] = useState(true)
  // which side is showing, used for the buttons on phones:
  const [side, setSide] = useState('left')
  const { photos, sides } = profile

  useEffect(() => {
    const h = hero.current
    const s = stage.current
    if (!h || !s) return
    const reduce = reducedMotion()
    // split goes from 1 (all suit photo) to 0 (all coding photo):
    let current = 1
    let target = 1
    let frame = 0
    let touched = false

    const paint = (v) => {
      h.style.setProperty('--split', v.toFixed(4))
      h.classList.toggle('is-splitting', v > 0.003 && v < 0.997)
    }
    // eases the split towards where the mouse is, every frame:
    const tick = () => {
      current += (target - current) * 0.14
      if (Math.abs(target - current) < 0.001) current = target
      paint(current)
      frame = current === target ? 0 : requestAnimationFrame(tick)
    }
    const to = (v) => {
      target = clamp(v)
      setSide(target < 0.5 ? 'right' : 'left')
      if (reduce) { current = target; paint(current); return }
      if (!frame) frame = requestAnimationFrame(tick)
    }
    api.current.to = (v) => { touched = true; to(v) }

    // on a mouse: the further right you go the more of the coding pic you see:
    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return
      touched = true
      const x = e.clientX / window.innerWidth
      to(1 - (x - 0.3) / 0.4)
    }
    const onLeave = (e) => { if (e.pointerType === 'mouse') to(1) }
    // on a phone: drag your finger across the photo to move the line:
    const onDrag = (e) => {
      if (e.pointerType === 'mouse') return
      if (e.type === 'pointermove' && !e.buttons && e.pointerType !== 'touch') return
      touched = true
      const r = s.getBoundingClientRect()
      to((e.clientX - r.left) / r.width)
    }

    h.addEventListener('pointermove', onMove)
    h.addEventListener('pointerleave', onLeave)
    s.addEventListener('pointerdown', onDrag)
    s.addEventListener('pointermove', onDrag)

    // little peek at the start so people know theres a second photo:
    const timers = []
    if (!reduce) {
      timers.push(setTimeout(() => !touched && to(0.5), 1400))
      timers.push(setTimeout(() => !touched && to(1), 2600))
    }

    // as you scroll past, the words drift apart and the photo sinks a bit:
    let sframe = 0
    const onScroll = () => {
      if (sframe) return
      sframe = requestAnimationFrame(() => {
        sframe = 0
        const p = clamp(window.scrollY / (h.offsetHeight || 1))
        h.style.setProperty('--hero-p', p.toFixed(3))
      })
    }
    if (!reduce) window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      h.removeEventListener('pointermove', onMove)
      h.removeEventListener('pointerleave', onLeave)
      s.removeEventListener('pointerdown', onDrag)
      s.removeEventListener('pointermove', onDrag)
      window.removeEventListener('scroll', onScroll)
      timers.forEach(clearTimeout)
      cancelAnimationFrame(frame)
      cancelAnimationFrame(sframe)
    }
  }, [])

  return (
    // the first thing you see on the site:
    <section id="top" className="hero" ref={hero}>
      <div className="hero-top">
        <p className="status"><span className="status-dot" /> {profile.status} · {profile.location}</p>
        <h1 className="hero-hello">
          Hey, I'm {profile.name}. <span>{profile.role}.</span>
        </h1>
      </div>

      <div className="hero-split">
        {/* left side, the engineer bit: */}
        <button type="button" className={`side side-left ${side === 'left' ? 'active' : ''}`} onClick={() => api.current.to(1)} aria-pressed={side === 'left'}>
          <span className="side-label">{sides.left.label}</span>
          <span className="side-text">{sides.left.text}</span>
        </button>

        {/* the two photos on top of each other, the top one gets cut by the line: */}
        <div className="stage" ref={stage}>
          <img className="shot shot-pro" src={`${base}${photos.pro}`} alt={`${profile.fullName} in a suit`} width="840" height="1050" fetchPriority="high" />
          <div className="shot-top">
            {codingOk ? (
              <img className="shot shot-coding" src={`${base}${photos.coding}`} alt={`${profile.fullName} at a desk with code on the screen`} onError={() => setCodingOk(false)} decoding="async" />
            ) : (
              <>
                <img className="shot shot-mono" src={`${base}${photos.pro}`} alt="" aria-hidden="true" decoding="async" />
                <pre className="code-over" aria-hidden="true">{codeLines.join('\n')}</pre>
              </>
            )}
          </div>
          <span className="split-line" aria-hidden="true"><span className="split-knob" /></span>
        </div>

        {/* right side, the coder bit: */}
        <button type="button" className={`side side-right ${side === 'right' ? 'active' : ''}`} onClick={() => api.current.to(0)} aria-pressed={side === 'right'}>
          <span className="side-label">{sides.right.label}</span>
          <span className="side-text">{sides.right.text}</span>
        </button>
      </div>

      {/* the buttons under the photo: */}
      <div className="hero-actions">
        <button ref={cta} className="btn btn-dark" onClick={onContact}>Get in touch</button>
        <a href="#projects" className="link-arrow" onClick={(e) => { e.preventDefault(); scrollToTarget('#projects') }}>
          View projects <ArrowRight />
        </a>
      </div>

      <a href="#intro" className="scroll-cue" aria-label="scroll down" onClick={(e) => { e.preventDefault(); scrollToTarget('#intro') }}>
        <span>Scroll</span> <ArrowDown />
      </a>
    </section>
  )
}
