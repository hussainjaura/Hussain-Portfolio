// my info, the icons and the magnet effect:
import { useState } from 'react'
import { profile } from '../data.js'
import { GithubIcon, LinkedinIcon, YoutubeIcon, ArrowUpRight } from './Icons.jsx'
import useMagnetic from '../hooks/useMagnetic.js'
import { scrollToTarget } from '../lib/motion.js'

export default function Footer({ onContact }) {
  // link to my cv pdf in the public folder:
  const { socials, email } = profile
  const cvUrl = profile.cv ? `${import.meta.env.BASE_URL}${profile.cv}` : ''
  const magnet = useMagnetic(0.35)
  const [copied, setCopied] = useState(false)

  // copies my email and says copied for 2 seconds:
  const copy = async () => {
    try { await navigator.clipboard.writeText(email) } catch { window.prompt('Copy my email:', email) }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <footer id="contact" className="footer">
      {/* the big lets build something bit: */}
      <div className="footer-cta">
        <p className="sec-label light reveal"><span className="sec-index">08</span> Contact</p>
        <h2 className="footer-head reveal-lines">
          <span><span>Let's build something</span></span>
          <span><span><em>together.</em></span></span>
        </h2>
        <div className="footer-row">
          <p className="footer-copy reveal">I'm open to full stack engineering roles. My inbox is always open, so feel free to reach out.</p>
          {/* round button that follows the mouse a bit: */}
          <button ref={magnet} className="big-cta" onClick={onContact}>
            <span>Get in touch</span>
          </button>
        </div>
        <div className="footer-links reveal">
          <button className="footer-email" onClick={copy} title="copy my email">
            {copied ? 'Copied ✓' : email}
          </button>
          {/* show download cv if there is one: */}
          {cvUrl && <a className="pill-link light" href={cvUrl} target="_blank" rel="noreferrer">Download CV <ArrowUpRight /></a>}
        </div>
      </div>

      {/* socials, copyright and back to top at the very bottom: */}
      <div className="footer-bottom">
        <div className="socials">
          <a href={socials.linkedin} target="_blank" rel="noreferrer" aria-label="linkedin"><LinkedinIcon /> LinkedIn</a>
          <a href={socials.github} target="_blank" rel="noreferrer" aria-label="github"><GithubIcon /> GitHub</a>
          {socials.youtube && <a href={socials.youtube} target="_blank" rel="noreferrer" aria-label="youtube"><YoutubeIcon /> YouTube</a>}
        </div>
        <p className="small">© Copyright {new Date().getFullYear()} | Created by {profile.fullName}</p>
        <a href="#top" className="small to-top" onClick={(e) => { e.preventDefault(); scrollToTarget(0) }}>Back to top ↑</a>
      </div>
      {/* my name huge at the bottom: */}
      <p className="giant" aria-hidden="true">Hussain Jaura</p>
    </footer>
  )
}
