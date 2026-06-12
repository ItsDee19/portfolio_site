import SectionHeading from '../components/SectionHeading.jsx'
import { experience } from '../data/resume.js'

/**
 * Experience — vertical timeline.
 * One node per role; the current role's node pulses. Every entry
 * reveals on scroll with a slight stagger between card and bullets.
 */
export default function Experience() {
  return (
    <section className="section section--alt xp" id="experience">
      <div className="wrap">
        <SectionHeading
          route="experience"
          title="Where I've shipped"
          lede="From intern tickets to platform-wide upgrades on live customer systems."
        />

        <ol className="xp__timeline">
          {experience.map((role, i) => (
            <li
              className={`xp__item ${role.current ? 'xp__item--current' : ''}`}
              key={`${role.title}-${role.period}`}
              data-reveal
              style={{ '--d': `${i * 110}ms` }}
            >
              <span className="xp__node" aria-hidden="true" />

              <article className="xp__card">
                <header className="xp__head">
                  <div>
                    <h3 className="xp__title">{role.title}</h3>
                    <p className="xp__company">
                      {role.company} · {role.location}
                    </p>
                  </div>
                  <p className="xp__period">
                    {role.period}
                    {role.current && <span className="xp__badge">current</span>}
                  </p>
                </header>

                <ul className="xp__bullets">
                  {role.bullets.map((bullet) => (
                    <li className="xp__bullet" key={bullet.slice(0, 40)}>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
