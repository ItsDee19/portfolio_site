import { useEffect } from 'react'

/**
 * One IntersectionObserver for every `[data-reveal]` element on the page.
 * When an element scrolls into view it gains `.is-in`, which the CSS uses
 * to fade/slide it in. Stagger is done per element via the `--d` custom
 * property (a transition-delay), so lists can cascade.
 *
 * Mounted once from <App/>. Falls back to "everything visible" when
 * IntersectionObserver is unavailable; prefers-reduced-motion is handled
 * in CSS by disabling the transition entirely.
 */
export default function useRevealObserver() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('[data-reveal]'))

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-in'))
      return undefined
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.16, rootMargin: '0px 0px -48px 0px' },
    )

    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}
