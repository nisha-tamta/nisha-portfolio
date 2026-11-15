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

const LOWER_GLYPHS = 'abcdefghijklmnopqrstuvwxyz0123456789<>/_=+*#'

/** Cycles through words, decoding each new one out of random glyphs (never blank). */
export function WordSwap({ words, interval = 2600, duration = 650 }) {
  const reduced = useReducedMotion()
  const [text, setText] = useState(words[0])

  useEffect(() => {
    if (reduced) return undefined
    let index = 0
    let raf = 0
    const swap = () => {
      const from = words[index]
      index = (index + 1) % words.length
      const to = words[index]
      let start = 0
      const tick = (now) => {
        if (!start) start = now
        const p = Math.min(1, (now - start) / duration)
        const length = Math.round(from.length + (to.length - from.length) * p)
        const settled = Math.floor(p * to.length)
        let next = ''
        for (let i = 0; i < length; i += 1) {
          if (i < settled) next += to[i]
          else next += to[i] === ' ' ? ' ' : LOWER_GLYPHS[Math.floor(Math.random() * LOWER_GLYPHS.length)]
        }
        setText(p < 1 ? next : to)
        if (p < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }
    const timer = setInterval(swap, interval)
    return () => {
      clearInterval(timer)
      cancelAnimationFrame(raf)
    }
  }, [reduced, words, interval, duration])

  return (
    <span className="swap">
      <span className="sr-only">{words.join(', ')}</span>
      <span className="swap-text" aria-hidden="true">
        {reduced ? words[0] : text}
      </span>
      <span className="swap-caret" aria-hidden="true" />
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
