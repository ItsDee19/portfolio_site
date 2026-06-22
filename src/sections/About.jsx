import SectionHeading from '../components/SectionHeading.jsx'
import { profile, highlights, funFacts } from '../data/resume.js'

/**
 * About — bio + avatar illustration + highlight reel.
 * The portrait is an SVG monogram illustration; swap the <svg> for an
 * <img src="..."> with the same class to use a real photo later.
 */
export default function About() {
  return (
    <section className="section section--alt about" id="about">
      <div className="wrap">
        <SectionHeading
          route="about"
          title="The engineer behind the services"
          lede="Production-first developer at Blue Yonder, keeping live warehouse platforms moving."
        />

        <div className="about__grid">
          <figure className="about__portrait" data-reveal data-tilt>
            <svg
              className="about__avatar"
              viewBox="0 0 220 220"
              role="img"
              aria-label="Monogram avatar of Deepak Sahu"
            >
              <defs>
                <linearGradient id="avatar-stroke" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#45e3e0" />
                  <stop offset="100%" stopColor="#8f7bff" />
                </linearGradient>
              </defs>
              {/* hexagon frame — a node in the cluster */}
              <polygon
                points="110,16 192,63 192,157 110,204 28,157 28,63"
                fill="rgba(148,170,200,0.05)"
                stroke="url(#avatar-stroke)"
                strokeWidth="1.6"
              />
              <polygon
                points="110,34 177,72 177,148 110,186 43,148 43,72"
                fill="none"
                stroke="rgba(148,170,200,0.18)"
                strokeWidth="1"
              />
              {/* orbiting service nodes */}
              <circle cx="192" cy="63" r="5" fill="#45e3e0" />
              <circle cx="28" cy="157" r="5" fill="#8f7bff" />
              <circle cx="110" cy="204" r="3.5" fill="#f4b860" />
              <text
                x="110"
                y="126"
                textAnchor="middle"
                fontFamily="Syne, sans-serif"
                fontWeight="800"
                fontSize="56"
                fill="#e9eff6"
              >
                DS
              </text>
            </svg>
            <figcaption className="about__status">
              <span className="about__status-key">status</span>
              <span className="about__status-val">shipping to production</span>
            </figcaption>
          </figure>

          <div className="about__body" data-reveal style={{ '--d': '120ms' }}>
            <p>{profile.summary}</p>
            <p>
              I started at {profile.company} as an intern in January 2025, fixing defects and
              shipping improvements across live warehouse services — and converted to{' '}
              {profile.role} six months later. Today I work on the Warehouse Execution Systems
              platform from {profile.location}, where my code registers vendors, filters records
              and keeps a dozen microservices on the latest Java runtime.
            </p>

            <ul className="about__facts">
              {funFacts.map((fact) => (
                <li className="about__fact" key={fact}>
                  <span className="about__fact-tick">▸</span>
                  {fact}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <dl className="about__stats">
          {highlights.map((h, i) => (
            <div
              className="about__stat"
              key={h.label}
              data-reveal
              data-tilt
              style={{ '--d': `${i * 90}ms` }}
            >
              <dt className="about__stat-value">{h.value}</dt>
              <dd className="about__stat-label">{h.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
