import { useEffect } from 'react'

/**
 * Pointer-reactive 3D tilt + spotlight for every `[data-tilt]` card.
 *
 * Uses a single delegated `pointermove` listener on the document, so cards
 * that mount later (e.g. the projects grid re-rendering on filter change) are
 * picked up automatically. For each hovered card it writes four CSS custom
 * properties the stylesheet consumes:
 *   --rx / --ry  → rotateX / rotateY (the tilt)
 *   --mx / --my  → spotlight position as a percentage of the card
 *
 * Desktop fine-pointers only, and a no-op under prefers-reduced-motion.
 * Mounted once from <App/>, alongside the reveal and parallax observers.
 */
export default function useTilt({ max = 7 } = {}) {
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return undefined

    let current = null
    let raf = 0

    const reset = (el) => {
      el.classList.remove('is-tilting')
      el.style.setProperty('--rx', '0deg')
      el.style.setProperty('--ry', '0deg')
    }

    const onMove = (event) => {
      const el = event.target.closest('[data-tilt]')

      if (el !== current) {
        if (current) reset(current)
        current = el
        if (el) el.classList.add('is-tilting')
      }
      if (!el) return

      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const rect = el.getBoundingClientRect()
        const px = (event.clientX - rect.left) / rect.width
        const py = (event.clientY - rect.top) / rect.height
        el.style.setProperty('--rx', `${((0.5 - py) * max).toFixed(2)}deg`)
        el.style.setProperty('--ry', `${((px - 0.5) * max).toFixed(2)}deg`)
        el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`)
        el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`)
      })
    }

    const onLeaveWindow = () => {
      if (current) reset(current)
      current = null
    }

    document.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerleave', onLeaveWindow)

    return () => {
      document.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeaveWindow)
      if (raf) cancelAnimationFrame(raf)
      if (current) reset(current)
    }
  }, [max])
}
