import { education } from '../data/resume.js'

export default function Education() {
  return (
    <section id="education">
      <h3 className="kicker section-label">Education</h3>
      <p className="small-meta">{education.period}</p>
      <h4>{education.institution}</h4>
      <p>{education.degree}<br />{education.score}</p>
    </section>
  )
}
