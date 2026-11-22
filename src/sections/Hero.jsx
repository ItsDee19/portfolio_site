import Warehouse from '../components/Warehouse.jsx'
import { profile } from '../data/resume.js'

export default function Hero() {
  return (
    <section className="hero" id="hero" aria-labelledby="name">
      <div className="wrap hero-layout">
        <div className="introduction">
          <p className="kicker"><span className="signal" aria-hidden="true" /> Software engineer</p>
          <h1 id="name" aria-label={profile.name}>{profile.firstName}<br /> <em>{profile.name.slice(profile.firstName.length + 1)}</em><span className="period">.</span></h1>
          <p className="lede">I build the backend systems that keep warehouses moving. Java and Spring Boot at <strong>{profile.company}</strong> in Hyderabad, India.</p>
          <div className="hero-actions">
            <a className="button" href="#projects">Explore my work <span aria-hidden="true">↓</span></a>
            <a className="text-link" href={import.meta.env.BASE_URL + profile.resumeFile} download>Download résumé <span aria-hidden="true">↧</span></a>
          </div>
        </div>
        <Warehouse />
      </div>
    </section>
  )
}
