// the bits this section needs:
import SectionHead from './SectionHead.jsx'
import Logo from './Logo.jsx'
import { experience } from '../data.js'

// experience section, one big block per job:
export default function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHead index="01" label="Experience">Where I've worked.</SectionHead>
      <div className="xp-list">
        {experience.map((job) => (
          <article key={job.company + job.role} className="xp reveal">
            {/* dates and place on the left: */}
            <div className="xp-meta">
              <span className="xp-period">{job.period}</span>
              <span className="muted">{job.location}</span>
            </div>
            {/* company logo, job title then what i did: */}
            <div className="xp-body">
              <div className="xp-head">
                <Logo item={job} />
                <div>
                  <h3>{job.role}</h3>
                  <p className="muted">{job.company}</p>
                </div>
              </div>
              {job.summary && <p className="xp-summary">{job.summary}</p>}
              <ul className="dash-list">
                {job.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
              {job.tags && (
                <ul className="chips">
                  {job.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
