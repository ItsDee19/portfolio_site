import { useEffect, useState } from 'react'
import { profile } from '../data/resume.js'

const LINKS = [
  { href: '#about', label: '/about' },
  { href: '#skills', label: '/skills' },
  { href: '#experience', label: '/experience' },
  { href: '#projects', label: '/projects' },
  { href: '#education', label: '/education' },
  { href: '#contact', label: '/contact' },
]

/** Fixed top navigation. Gains a glass background once the page scrolls. */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="wrap nav__inner">
        <a className="nav__logo" href="#top" aria-label={`${profile.name} — back to top`}>
          {profile.initials}
          <span className="nav__logo-dot">.</span>
        </a>

        <nav aria-label="Primary">
          <ul className="nav__links">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a className="nav__link" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
