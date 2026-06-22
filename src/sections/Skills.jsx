import SectionHeading from '../components/SectionHeading.jsx'
import { skills } from '../data/resume.js'

/**
 * Skills — categorized tag cloud.
 * Each category renders as a console listing (`$ ls skills/<category>`)
 * with hoverable badges; cards and badges cascade in on scroll.
 */
export default function Skills() {
  return (
    <section className="section section--clip skills" id="skills">
      <div
        className="ambient ambient--violet"
        data-parallax="0.08"
        style={{ width: 480, height: 480, top: -160, right: -180 }}
        aria-hidden="true"
      />
      <div className="wrap">
        <SectionHeading
          route="skills"
          title="Tools of the trade"
          lede="Everything below has shipped to a repository, a cluster or a customer."
        />

        <div className="skills__grid">
          {skills.map((group, gi) => (
            <article
              className="skill-card"
              key={group.category}
              data-reveal
              data-tilt
              style={{ '--d': `${gi * 70}ms` }}
            >
              <span className="skill-card__sheen" aria-hidden="true" />
              <h3 className="skill-card__cmd">
                <span className="skill-card__dollar">$</span> ls skills/
                {group.category.toLowerCase().replace(/\s+/g, '-')}
              </h3>

              <ul className="skill-card__tags">
                {group.items.map((item) => (
                  <li className="skill-tag" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
