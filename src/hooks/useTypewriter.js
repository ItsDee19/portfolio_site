import { useEffect, useState } from 'react'

/**
 * Cycles through `words` with a type -> hold -> erase rhythm.
 * With reduced motion enabled it simply returns the first word, static.
 */
export default function useTypewriter(
  words,
  { typeMs = 70, eraseMs = 36, holdMs = 1700 } = {},
) {
  const [reduced, setReduced] = useState(false)
  const [text, setText] = useState('')
  const [index, setIndex] = useState(0)
  const [phase, setPhase] = useState('typing')

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')

    const syncMotionPreference = () => {
      const prefersReduced = media.matches
      setReduced(prefersReduced)
      setText(prefersReduced ? words[0] : '')
      setIndex(0)
      setPhase('typing')
    }

    syncMotionPreference()
    media.addEventListener('change', syncMotionPreference)
    return () => media.removeEventListener('change', syncMotionPreference)
  }, [words])

  useEffect(() => {
    if (reduced) return undefined

    const word = words[index % words.length]
    let timer

    if (phase === 'typing') {
      timer =
        text.length < word.length
          ? setTimeout(() => setText(word.slice(0, text.length + 1)), typeMs)
          : setTimeout(() => setPhase('erasing'), holdMs)
    } else if (text.length > 0) {
      timer = setTimeout(() => setText(text.slice(0, -1)), eraseMs)
    } else {
      setPhase('typing')
      setIndex((current) => current + 1)
    }

    return () => clearTimeout(timer)
  }, [text, phase, index, words, typeMs, eraseMs, holdMs, reduced])

  return reduced ? words[0] : text
}
