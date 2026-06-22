import { useEffect, useState } from 'react'

/**
 * Tracks which section is currently in view and returns its id, so the nav
 * can highlight the matching link. Uses an IntersectionObserver tuned to fire
 * when a section crosses the upper third of the viewport.
 *
 * @param {string[]} ids  section element ids, in document order
 * @returns {string} the id of the section considered "active"
 */
export default function useScrollSpy(ids) {
  const [active, setActive] = useState(ids[0] ?? '')

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)
    if (!sections.length) return undefined

    const visible = new Map()

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRatio)
          else visible.delete(entry.target.id)
        }
        if (visible.size === 0) return
        // pick the most-visible section currently on screen
        const top = [...visible.entries()].sort((a, b) => b[1] - a[1])[0][0]
        setActive(top)
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] },
    )

    sections.forEach((section) => io.observe(section))
    return () => io.disconnect()
  }, [ids])

  return active
}
