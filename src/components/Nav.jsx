// react, my info and the icons:
import { useEffect, useState } from 'react'
import { profile } from '../data.js'
import { MenuIcon, CloseIcon, ArrowUpRight } from './Icons.jsx'
import { pauseScroll, resumeScroll, scrollToTarget } from '../lib/motion.js'

// links at the top of the page:
const links = ['Experience', 'Projects', 'Skills', 'Education', 'Certificates']

export default function Nav() {
  // open is for the phone menu, scrolled adds the border, hidden tucks the nav away:
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const cvUrl = profile.cv ? `${import.meta.env.BASE_URL}${profile.cv}` : '#contact'

  // nav hides when you scroll down and comes back when you scroll up:
  useEffect(() => {
    let last = window.scrollY
    let frame = 0
    const check = () => {
      frame = 0
      const y = window.scrollY
      setScrolled(y > 20)
      setHidden(y > 400 && y > last + 4)
      if (y < last - 4 || y <= 400) setHidden(false)
      last = y
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(check) }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // stop the page scrolling behind the phone menu:
  useEffect(() => {
    if (!open) return
    pauseScroll()
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      resumeScroll()
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  // close the menu first, turn scrolling back on, then glide to the section:
  const go = (e, id) => {
    e.preventDefault()
    if (open) {
      document.body.style.overflow = ''
      resumeScroll()
      setOpen(false)
    }
    requestAnimationFrame(() => scrollToTarget(id === 'top' ? 0 : `#${id}`))
  }

  // the section links, used in the top bar and in the phone menu:
  const renderLinks = (tabbable) => (
    <>
      {links.map((l, i) => (
        <a key={l} href={`#${l.toLowerCase()}`} onClick={(e) => go(e, l.toLowerCase())} style={{ '--i': i }} tabIndex={tabbable ? undefined : -1}>
          <span className="nav-num">0{i + 1}</span>
          <span className="nav-text" data-text={l}>{l}</span>
        </a>
      ))}
      <a className="btn btn-dark btn-sm nav-cv" href={cvUrl} target={profile.cv ? '_blank' : undefined} rel="noreferrer" onClick={() => setOpen(false)} tabIndex={tabbable ? undefined : -1}>
        Resume <ArrowUpRight />
      </a>
    </>
  )

  return (
    <>
      <header className={`nav ${scrolled ? 'nav-scrolled' : ''} ${hidden && !open ? 'nav-hidden' : ''} ${open ? 'nav-open' : ''}`}>
        <div className="nav-inner">
          {/* my name on the left, takes you back to the top: */}
          <a href="#top" className="wordmark" onClick={(e) => go(e, 'top')} aria-label="back to top">
            {profile.shortName}<span className="dot">.</span>
          </a>
          {/* page links and the resume button (big screens): */}
          <nav className="nav-links" aria-label="sections">
            {renderLinks(true)}
          </nav>
          {/* burger button that only shows on phones: */}
          <button className="menu-btn" aria-label={open ? 'close menu' : 'open menu'} aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </header>
      {/* full screen menu on phones. it sits outside the header on purpose,
          otherwise the header's blur effect squashes it into the top bar: */}
      <nav id="mobile-menu" className={`mobile-menu ${open ? 'open' : ''}`} aria-label="menu" aria-hidden={!open} data-lenis-prevent>
        {renderLinks(open)}
      </nav>
    </>
  )
}
