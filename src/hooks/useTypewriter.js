import { useEffect, useState } from 'react'

const REDUCED = typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Cycles through `words` with a type → hold → erase rhythm.
 * With reduced motion enabled it simply returns the first word, static.
 */
export default function useTypewriter(
  words,
  { typeMs = 70, eraseMs = 36, holdMs = 1700 } = {},
) {
  const [text, setText] = useState(REDUCED ? words[0] : '')
  const [index, setIndex] = useState(0)
  const [phase, setPhase] = useState('typing')

  useEffect(() => {
    if (REDUCED) return undefined
    const word = words[index % words.length]
    let timer

    if (phase === 'typing') {
      timer =
        text.length < word.length
          ? setTimeout(() => setText(word.slice(0, text.length + 1)), typeMs)
          : setTimeout(() => setPhase('erasing'), holdMs)
    } else {
      if (text.length > 0) {
        timer = setTimeout(() => setText(text.slice(0, -1)), eraseMs)
      } else {
        setPhase('typing')
        setIndex((i) => i + 1)
      }
    }
    return () => clearTimeout(timer)
  }, [text, phase, index, words, typeMs, eraseMs, holdMs])

  return text
}
