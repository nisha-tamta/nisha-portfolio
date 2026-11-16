import { useState } from 'react'
import Icon from './Icon'

/** life ⇄ work toggle shown in both navs. */
export default function ModeSwitch({ mode, onNavigate }) {
  const isWork = mode === 'portfolio'
  const [flipped, setFlipped] = useState(false)
  const showWork = flipped ? !isWork : isWork

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isWork}
      aria-label={isWork ? 'Work mode on. Switch to my personal site' : 'Life mode on. Switch to my portfolio'}
      className={`mode-switch${showWork ? ' is-work' : ''}`}
      onClick={() => {
        setFlipped(true)
        onNavigate(isWork ? 'home' : 'portfolio')
      }}
    >
      <span className="ms-knob" aria-hidden="true" />
      <span className={`ms-opt${showWork ? '' : ' is-on'}`}>
        <Icon name="sun" size={13} /> life
      </span>
      <span className={`ms-opt${showWork ? ' is-on' : ''}`}>
        <Icon name="terminal" size={13} /> work
      </span>
    </button>
  )
}

/** A real link (crawlable, middle-clickable) that plays the mode transition on a normal click. */
export function ModeLink({ to, onNavigate, className, children }) {
  return (
    <a
      href={to === 'portfolio' ? '/portfolio' : '/'}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return
        e.preventDefault()
        onNavigate(to)
      }}
    >
      {children}
    </a>
  )
}
