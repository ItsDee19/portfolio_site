import SectionHeading from '../components/SectionHeading.jsx'
import { education } from '../data/resume.js'

/**
 * Education — single timeline card for the B.Tech at NIT Rourkela.
 */
export default function Education() {
  return (
    <section className="section section--alt edu" id="education">
      <div className="wrap">
        <SectionHeading
          route="education"
          title="Where it started"
          lede="Four years of engineering fundamentals before the clusters and the code."
        />

        <article className="edu__card" data-reveal data-tilt>
          <div className="edu__crest" aria-hidden="true">
            <span>NIT</span>
            <span className="edu__crest-sub">RKL</span>
          </div>

          <div className="edu__body">
            <header className="edu__head">
              <div>
                <h3 className="edu__degree">{education.degree}</h3>
                <p className="edu__school">{education.institution}</p>
              </div>
              <div className="edu__meta">
                <p className="edu__period">{education.period}</p>
                <p className="edu__score">{education.score}</p>
              </div>
            </header>

            <p className="edu__note">{education.note}</p>
          </div>
        </article>
      </div>
    </section>
  )
}
