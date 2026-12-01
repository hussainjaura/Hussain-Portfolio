// the bits this section needs:
import SectionHead from './SectionHead.jsx'
import Logo from './Logo.jsx'
import { achievements } from '../data.js'

// achievements section with a card for each one:
export default function Achievements() {
  return (
    <section id="achievements" className="section">
      <SectionHead index="06" label="Achievements">A few things I'm proud of.</SectionHead>
      <div className="cards">
        {achievements.map((a, i) => (
          <article key={a.title} className="card reveal" style={{ '--d': `${i * 90}ms` }}>
            <div className="card-top">
              <Logo item={a} />
              <span className="muted small">{a.issuer}</span>
            </div>
            <h3>{a.title}</h3>
            <p className="muted">{a.desc}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
