// the bits this section needs:
import SectionHead from './SectionHead.jsx'
import Logo from './Logo.jsx'
import { certificates } from '../data.js'

// certificates section, one row for each cert:
export default function Certificates() {
  return (
    <section id="certificates" className="section">
      <SectionHead index="07" label="Certificates">Always learning.</SectionHead>
      <div className="rows">
        {certificates.map((c) => (
          <article key={c.name} className="row reveal">
            <span className="row-period">{c.date}</span>
            <div className="row-main">
              <Logo item={c} />
              <div>
                <h3>{c.name}</h3>
                <p className="row-sub">{c.issuer}</p>
                <p className="muted">{c.skills}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
