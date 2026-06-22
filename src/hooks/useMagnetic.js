import { useEffect } from 'react'

/**
 * Magnetic pull for every `[data-magnetic]` element (the hero CTAs).
 * The element drifts a few pixels toward the pointer while it hovers,
 * then springs back on leave — a small, premium-feeling micro-interaction.
 *
 * Delegated from the document, fine-pointer only, motion-safe.
 * Mounted once from <App/>.
 */
export default function useMagnetic({ strength = 0.32, radius = 90 } = {}) {
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return undefined

    let raf = 0

    const onMove = (event) => {
      const targets = document.querySelectorAll('[data-magnetic]')
      if (!targets.length) return

      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        targets.forEach((el) => {
          const rect = el.getBoundingClientRect()
          const cx = rect.left + rect.width / 2
          const cy = rect.top + rect.height / 2
          const dx = event.clientX - cx
          const dy = event.clientY - cy
          const dist = Math.hypot(dx, dy)

          if (dist < rect.width / 2 + radius) {
            el.style.transform = `translate(${(dx * strength).toFixed(1)}px, ${(dy * strength).toFixed(1)}px)`
            el.classList.add('is-magnetic')
          } else if (el.classList.contains('is-magnetic')) {
            el.style.transform = ''
            el.classList.remove('is-magnetic')
          }
        })
      })
    }

    document.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      document.removeEventListener('pointermove', onMove)
      if (raf) cancelAnimationFrame(raf)
      document.querySelectorAll('[data-magnetic]').forEach((el) => {
        el.style.transform = ''
        el.classList.remove('is-magnetic')
      })
    }
  }, [strength, radius])
}
