import { profile } from '../data/resume.js'

export default function About() {
  return (
    <section id="about" className="bio">
      <p className="kicker"><span className="signal" aria-hidden="true" /> Background</p>
      <h2>About me<span className="period">.</span></h2>
      <p>I studied electronics and instrumentation at NIT Rourkela. These days I work on the software behind warehouse automation at {profile.company}.</p>
      <p>I joined the team as an intern in January 2025. My first fixes were in indexing and outbound workflows. Today my work ranges from designing REST APIs to upgrading the services running them.</p>
      <a className="text-link" href={import.meta.env.BASE_URL + profile.resumeFile} download>Download résumé <span aria-hidden="true">↧</span></a>
    </section>
  )
}
