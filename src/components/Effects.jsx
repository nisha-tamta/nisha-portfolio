import { useEffect, useState } from 'react'
import { useInView, useReducedMotion } from '../hooks'

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+=<>/\\'

/** Text that decodes from random glyphs into the real string once visible. */
export function Scramble({ text, className, duration = 900, delay = 0 }) {
  const reduced = useReducedMotion()
  const [ref, inView] = useInView(0.4)
  const [frameText, setFrameText] = useState(null)

  useEffect(() => {
    if (!inView || reduced) return undefined
    let raf = 0
    let start = 0
    const timer = setTimeout(() => {
      const tick = (now) => {
        if (!start) start = now
        const p = Math.min(1, (now - start) / duration)
        const revealed = Math.floor(p * text.length)
        let next = ''
        for (let i = 0; i < text.length; i += 1) {
          const ch = text[i]
          next += i < revealed || ch === ' ' ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
        }
        setFrameText(p < 1 ? next : null)
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, delay)
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(raf)
    }
  }, [inView, reduced, text, duration, delay])

  return (
    <span ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">{frameText ?? text}</span>
    </span>
  )
}

/** Types each word, pauses, deletes it, moves to the next. */
export function TypeRotator({ words }) {
  const reduced = useReducedMotion()
  const [state, setState] = useState({ index: 0, length: 0, deleting: false })

  useEffect(() => {
    if (reduced) return undefined
    const word = words[state.index]
    let delay = state.deleting ? 32 : 68
    let next

    if (!state.deleting && state.length === word.length) {
      delay = 1700
      next = { ...state, deleting: true }
    } else if (state.deleting && state.length === 0) {
      delay = 260
      next = { index: (state.index + 1) % words.length, length: 0, deleting: false }
    } else {
      next = { ...state, length: state.length + (state.deleting ? -1 : 1) }
    }

    const timer = setTimeout(() => setState(next), delay)
    return () => clearTimeout(timer)
  }, [state, words, reduced])

  const text = reduced ? words[0] : words[state.index].slice(0, state.length)
  return (
    <span className="typer">
      <span className="typer-text">{text}</span>
      <span className="typer-caret" aria-hidden="true" />
    </span>
  )
}

/** Counts from 0 to `value` once scrolled into view. */
export function CountUp({ value, suffix = '' }) {
  const reduced = useReducedMotion()
  const [ref, inView] = useInView(0.5)
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!inView || reduced) return undefined
    let raf = 0
    let start = 0
    const tick = (now) => {
      if (!start) start = now
      const p = Math.min(1, (now - start) / 1100)
      const eased = 1 - (1 - p) ** 3
      setCurrent(Math.round(eased * value))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduced, value])

  return (
    <span ref={ref}>
      {reduced ? value : current}
      {suffix}
    </span>
  )
}
