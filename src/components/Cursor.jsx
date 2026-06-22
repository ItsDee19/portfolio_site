import { useEffect, useRef } from 'react'

/**
 * Custom cursor: a solid dot that tracks the pointer 1:1 and a ring that
 * follows with a lerp. Desktop-only (fine pointers) and disabled when the
 * user prefers reduced motion.
 */
export default function Cursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduced) return undefined

    document.body.classList.add('has-custom-cursor')
    const dot = dotRef.current
    const ring = ringRef.current
    const pos = { x: -100, y: -100 }
    const ringPos = { x: -100, y: -100 }
    let raf = 0

    const onMove = (e) => {
      pos.x = e.clientX
      pos.y = e.clientY
      dot.style.transform = `translate(${pos.x}px, ${pos.y}px)`
    }

    const loop = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.16
      ringPos.y += (pos.y - ringPos.y) * 0.16
      ring.style.transform = `translate(${ringPos.x}px, ${ringPos.y}px)`
      raf = requestAnimationFrame(loop)
    }

    // grow the ring over anything interactive
    const onOver = (e) => {
      const interactive = e.target.closest(
        'a, button, input, select, textarea, summary, [role="button"], [data-cursor]',
      )
      ring.classList.toggle('cursor-ring--active', Boolean(interactive))
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver, { passive: true })
    raf = requestAnimationFrame(loop)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div aria-hidden="true">
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </div>
  )
}
