// the bits this section needs:
import SectionHead from './SectionHead.jsx'
import { projects, profile } from '../data.js'
import { GithubIcon, ArrowUpRight } from './Icons.jsx'

// projects section, a big row for each one that fills black on hover:
export default function Projects() {
  return (
    <section id="projects" className="section">
      <SectionHead index="02" label="Projects" sub="My startup, internship work and university projects. Live demos where they are deployed, code for all of them.">
        Things I've built.
      </SectionHead>
      <ol className="proj-list">
        {projects.map((p, i) => (
          <li key={p.name} className="proj reveal">
            {/* number, name and what kind of project it is: */}
            <span className="proj-num">{String(i + 1).padStart(2, '0')}</span>
            <div className="proj-main">
              <p className="proj-tag">{p.tag}</p>
              <h3 className="proj-name">{p.name}</h3>
              <ul className="proj-points">
                {p.points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
              <ul className="chips">
                {p.tech.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
            {/* code and live demo links if they exist: */}
            <div className="proj-links">
              {p.live && (
                <a className="pill-link solid" href={p.live} target="_blank" rel="noreferrer">
                  Live <ArrowUpRight />
                </a>
              )}
              {p.repo && (
                <a className="pill-link" href={p.repo} target="_blank" rel="noreferrer">
                  <GithubIcon /> Code
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>
      {/* button to see the rest on github: */}
      <div className="proj-more reveal">
        <a className="link-arrow" href={profile.socials.github} target="_blank" rel="noreferrer">
          See everything on GitHub <ArrowUpRight />
        </a>
      </div>
    </section>
  )
}
