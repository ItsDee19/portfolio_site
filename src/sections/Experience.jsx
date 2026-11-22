import { experience } from '../data/resume.js'

export default function Experience() {
  return (
    <section id="experience">
      <h3 className="kicker section-label">Experience</h3>
      {experience.map(role => <details className="role" key={role.title}>
        <summary>
          <span className="small-meta">{role.period}</span>
          <strong>{role.title}</strong>
          <span>{role.company} · {role.location}</span>
          <span className="expand-mark" aria-hidden="true" />
        </summary>
        <ul className="notes">{role.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul>
      </details>)}
    </section>
  )
}
