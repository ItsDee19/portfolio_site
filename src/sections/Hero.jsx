import { profile } from '../data/resume.js'
import useTypewriter from '../hooks/useTypewriter.js'
import ParticleField from '../components/ParticleField.jsx'

const resumeHref = `${import.meta.env.BASE_URL}${profile.resumeFile}`

/* Quick-glance impact metrics for the hero HUD strip. */
const HUD = [
  { value: '12', label: 'services' },
  { value: 'Java 25', label: 'live upgrade' },
  { value: '0', label: 'downtime' },
]

/**
 * Full-screen hero — the "ops console" thesis of the site.
 * A terminal prompt introduces the name, a typewriter cycles the roles
 * from the resume, and a particle constellation drifts behind it all.
 */
export default function Hero() {
  const typed = useTypewriter(profile.taglines)

  return (
    <section className="hero" id="hero">
      <ParticleField />
      <div className="hero__orb hero__orb--cyan" data-parallax="0.16" aria-hidden="true" />
      <div className="hero__orb hero__orb--violet" data-parallax="0.1" aria-hidden="true" />

      <div className="wrap hero__inner">
        <p className="hero__prompt">
          <span className="hero__prompt-user">dsahu@blue-yonder</span>
          <span className="hero__prompt-path">:~$</span> whoami
        </p>

        <h1 className="hero__name">
          Deepak{' '}
          <span className="hero__name-accent" data-text="Sahu">
            Sahu
          </span>
        </h1>

        <p className="hero__type">
          <span className="hero__type-prefix">&gt;</span>
          <span className="hero__type-text">{typed}</span>
          <span className="hero__caret" aria-hidden="true" />
          <span className="sr-only">{profile.taglines.join(' · ')}</span>
        </p>

        <p className="hero__lede">
          I build the Java &amp; Spring Boot microservices that keep live warehouse
          operations running — and the full-stack apps around them.
        </p>

        <ul className="hero__chips">
          <li className="hero__chip hero__chip--live">
            <span className="hero__chip-dot" />
            {profile.availability}
          </li>
          <li className="hero__chip">
            {profile.role} @ {profile.company}
          </li>
          <li className="hero__chip">{profile.location}</li>
        </ul>

        <div className="hero__cta">
          <a className="btn btn--primary" href="#projects" data-magnetic>
            View my work
          </a>
          <a
            className="btn btn--ghost"
            href={resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            download
            data-magnetic
          >
            <span aria-hidden="true">↓</span> Résumé
          </a>
          <a className="btn btn--ghost" href="#contact" data-magnetic>
            Contact me
          </a>
        </div>

        <dl className="hero__hud" aria-label="Impact at a glance">
          {HUD.map((item, i) => (
            <div className="hero__hud-cell" key={item.label}>
              <dt className="hero__hud-value">{item.value}</dt>
              <dd className="hero__hud-label">{item.label}</dd>
              {i < HUD.length - 1 && <span className="hero__hud-sep" aria-hidden="true" />}
            </div>
          ))}
        </dl>
      </div>

      <a className="hero__scroll" href="#about" aria-label="Scroll to the about section">
        scroll
        <span className="hero__scroll-line" />
      </a>
    </section>
  )
}
