// the bits this section needs:
import SectionHead from './SectionHead.jsx'
import Logo from './Logo.jsx'
import { education } from '../data.js'

// education section, one row per school:
export default function Education() {
  return (
    <section id="education" className="section">
      <SectionHead index="05" label="Education">Where I've studied.</SectionHead>
      <div className="rows">
        {education.map((e) => (
          <article key={e.school} className="row reveal">
            <span className="row-period">{e.period}</span>
            <div className="row-main">
              <Logo item={e} />
              <div>
                <h3>{e.degree}</h3>
                <p className="row-sub">{e.school} · {e.location}</p>
                <p className="muted">{e.note}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
