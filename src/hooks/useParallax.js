import { useEffect } from 'react'

/**
 * Scroll parallax for every `[data-parallax="<speed>"]` element.
 * Positive speeds drift the element down slower than the page, giving
 * background orbs a sense of depth. rAF-throttled; disabled entirely
 * for users who prefer reduced motion.
 */
export default function useParallax() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const els = Array.from(document.querySelectorAll('[data-parallax]'))
    if (reduced || els.length === 0) return undefined

    let raf = 0

    const update = () => {
      const y = window.scrollY
      for (const el of els) {
        const speed = parseFloat(el.dataset.parallax) || 0.1
        el.style.transform = `translate3d(0, ${y * speed}px, 0)`
      }
      raf = 0
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])
}
