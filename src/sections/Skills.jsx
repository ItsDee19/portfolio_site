import { skills } from '../data/resume.js'

export default function Skills() {
  return (
    <section id="skills">
      <h3 className="kicker section-label">Technical skills</h3>
      <dl className="skill-list">{skills.map(group =>
        <div key={group.category}><dt>{group.category}</dt><dd>{group.items.join(', ')}</dd></div>
      )}</dl>
    </section>
  )
}
