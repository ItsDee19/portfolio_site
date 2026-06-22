import { useEffect, useState } from 'react'
import { profile } from '../data/resume.js'
import useScrollSpy from '../hooks/useScrollSpy.js'

const LINKS = [
  { href: '#about', id: 'about', label: '/about' },
  { href: '#skills', id: 'skills', label: '/skills' },
  { href: '#experience', id: 'experience', label: '/experience' },
  { href: '#projects', id: 'projects', label: '/projects' },
  { href: '#education', id: 'education', label: '/education' },
  { href: '#contact', id: 'contact', label: '/contact' },
]

const SPY_IDS = ['hero', ...LINKS.map((link) => link.id)]

const resumeHref = `${import.meta.env.BASE_URL}${profile.resumeFile}`

/**
 * Fixed top navigation.
 * Desktop: inline route links. Mobile (≤820px): hamburger toggling a
 * full-width glass panel; the page is scroll-locked while it's open.
 * Gains a glass background once the page scrolls.
 */
export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useScrollSpy(SPY_IDS)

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

  useEffect(() => {
    if (!open) return undefined

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }

    const media = window.matchMedia('(min-width: 821px)')
    const onViewportChange = (event) => {
      if (event.matches) setOpen(false)
    }
    const onHashChange = () => setOpen(false)

    document.addEventListener('keydown', onKeyDown)
    window.addEventListener('hashchange', onHashChange)
    media.addEventListener('change', onViewportChange)

    return () => {
      document.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('hashchange', onHashChange)
      media.removeEventListener('change', onViewportChange)
    }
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
                <a
                  className={`nav__link ${active === link.id ? 'nav__link--active' : ''}`}
                  href={link.href}
                  aria-current={active === link.id ? 'true' : undefined}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            className="nav__resume"
            href={resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            download
          >
            <span className="nav__resume-dot" aria-hidden="true" />
            Résumé
          </a>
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
              <a
                className={`nav__mobile-link ${active === link.id ? 'nav__mobile-link--active' : ''}`}
                href={link.href}
                onClick={close}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li style={{ '--d': `${LINKS.length * 40}ms` }}>
            <a
              className="nav__mobile-link nav__mobile-link--resume"
              href={resumeHref}
              target="_blank"
              rel="noopener noreferrer"
              download
              onClick={close}
            >
              ↓ Download résumé
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
