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

/**
 * Fixed top navigation.
 * Desktop: inline route links. Mobile (≤820px): hamburger toggling a
 * full-width glass panel; the page is scroll-locked while it's open.
 * Gains a glass background once the page scrolls.
 */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll while the mobile panel is open
  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={`nav ${scrolled || open ? 'nav--scrolled' : ''}`}>
      <div className="wrap nav__inner">
        <a
          className="nav__logo"
          href="#top"
          onClick={close}
          aria-label={`${profile.name} — back to top`}
        >
          {profile.initials}
          <span className="nav__logo-dot">.</span>
        </a>

        <nav className="nav__desktop" aria-label="Primary">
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

        <button
          type="button"
          className={`nav__burger ${open ? 'nav__burger--open' : ''}`}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <nav
        id="mobile-menu"
        className={`nav__mobile ${open ? 'nav__mobile--open' : ''}`}
        aria-label="Primary, mobile"
      >
        <ul className="nav__mobile-links">
          {LINKS.map((link, i) => (
            <li key={link.href} style={{ '--d': `${i * 40}ms` }}>
              <a className="nav__mobile-link" href={link.href} onClick={close}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
