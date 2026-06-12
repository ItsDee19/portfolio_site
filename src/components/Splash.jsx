import { useEffect, useState } from 'react'
import { profile } from '../data/resume.js'

/**
 * Page-load splash: monogram + boot line, then fades away.
 * Unmounts itself once the exit transition is done.
 */
export default function Splash() {
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const t1 = setTimeout(() => setLeaving(true), reduced ? 50 : 1300)
    const t2 = setTimeout(() => setGone(true), reduced ? 100 : 1950)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [])

  if (gone) return null

  return (
    <div className={`splash ${leaving ? 'splash--leaving' : ''}`} aria-hidden="true">
      <p className="splash__mark">
        {profile.initials}
        <span>.</span>
      </p>
      <p className="splash__boot">booting portfolio…</p>
      <div className="splash__bar">
        <span />
      </div>
    </div>
  )
}
