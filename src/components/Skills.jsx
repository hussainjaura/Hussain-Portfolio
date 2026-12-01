// the bits this section needs:
import SectionHead from './SectionHead.jsx'
import { skills } from '../data.js'

// skills section, four columns of lists:
export default function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHead index="03" label="Skills">What I work with.</SectionHead>
      <div className="skills">
        {skills.map((s, i) => (
          <div key={s.title} className="skill-col reveal" style={{ '--d': `${i * 90}ms` }}>
            <h3><span className="sec-index">0{i + 1}</span> {s.title}</h3>
            <ul>
              {s.items.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
