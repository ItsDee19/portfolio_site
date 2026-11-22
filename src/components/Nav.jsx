import { profile } from '../data/resume.js'

export default function Nav() {
  return (
    <header className="masthead">
      <div className="wrap masthead-inner">
        <a className="wordmark" href="#top" aria-label={profile.name + ', home'}>
          <img src={import.meta.env.BASE_URL + 'favicon.svg'} width="33" height="33" alt="" />
          <span>{profile.name}</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#projects">Work</a>
          <a href="#about">About</a>
          <a className="nav-contact" href="#contact">Contact <span aria-hidden="true">↗</span></a>
        </nav>
      </div>
    </header>
  )
}
