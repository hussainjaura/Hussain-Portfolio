// all my skills in one long line:
import { skills } from '../data.js'

// the strip of tech that slides across the screen forever:
export default function Marquee() {
  const tech = skills.slice(0, 3).flatMap((s) => s.items)
  const half = Math.ceil(tech.length / 2)
  const rows = [tech.slice(0, half), tech.slice(half)]
  return (
    <div className="marquee" aria-label="technologies i use">
      {rows.map((row, r) => (
        <div key={r} className={`marquee-row ${r ? 'reverse' : ''}`}>
          {/* the list is there twice so it loops with no gap: */}
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1}>
              {row.map((t) => <li key={t}>{t}<span className="star" aria-hidden="true">✦</span></li>)}
            </ul>
          ))}
        </div>
      ))}
    </div>
  )
}
