// the bits this section needs:
import SectionHead from './SectionHead.jsx'
import { different } from '../data.js'

// what makes me different, the heading sticks while the reasons scroll past:
export default function Different() {
  return (
    <section id="about" className="section diff">
      <div className="diff-side">
        <SectionHead index="04" label="Why me">What makes me different.</SectionHead>
      </div>
      <ol className="diff-list">
        {different.map((p, i) => (
          <li key={i} className="reveal">
            <span className="diff-num">0{i + 1}</span>
            <p>{p}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
