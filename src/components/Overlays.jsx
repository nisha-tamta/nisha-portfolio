import { useEffect, useMemo, useRef, useState } from 'react'
import Icon from './Icon'

function useBodyLock() {
  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [])
}

/** ⌘K command palette: fuzzy-ish filter, arrow keys, Enter to run. */
export function CommandPalette({ actions, onClose }) {
  useBodyLock()
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const listRef = useRef(null)

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return actions
    const words = q.split(/\s+/)
    return actions.filter((a) => {
      const hay = `${a.label} ${a.group} ${a.keywords ?? ''}`.toLowerCase()
      return words.every((w) => hay.includes(w))
    })
  }, [actions, query])

  const active = Math.min(index, Math.max(0, results.length - 1))

  useEffect(() => {
    listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' })
  }, [active])

  const run = (action) => {
    onClose()
    setTimeout(action.run, 0)
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown' && results.length) {
      e.preventDefault()
      setIndex((active + 1) % results.length)
    } else if (e.key === 'ArrowUp' && results.length) {
      e.preventDefault()
      setIndex((active - 1 + results.length) % results.length)
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (results[active]) run(results[active])
    } else if (e.key === 'Escape') {
      e.preventDefault()
      onClose()
    }
  }

  return (
    <div className="overlay" onMouseDown={onClose}>
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <div className="palette-input">
          <Icon name="search" size={16} />
          <input
            autoFocus
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setIndex(0)
            }}
            onKeyDown={onKeyDown}
            placeholder="Type a command or jump to a section…"
            aria-label="Search commands"
            aria-controls="palette-list"
            aria-activedescendant={results[active] ? `cmd-${results[active].id}` : undefined}
            spellCheck="false"
            autoComplete="off"
          />
          <kbd>esc</kbd>
        </div>
        <ul className="palette-list" id="palette-list" role="listbox" ref={listRef}>
          {results.length === 0 && <li className="palette-empty">No matches for “{query}”</li>}
          {results.map((a, i) => {
            const header = i === 0 || results[i - 1].group !== a.group ? a.group : null
            return (
              <li key={a.id} role="presentation">
                {header && <div className="palette-group">{header}</div>}
                <button
                  type="button"
                  id={`cmd-${a.id}`}
                  role="option"
                  aria-selected={i === active}
                  data-active={i === active}
                  className={`palette-item${i === active ? ' is-active' : ''}`}
                  onMouseMove={() => setIndex(i)}
                  onClick={() => run(a)}
                >
                  <Icon name={a.icon} size={16} />
                  <span className="palette-label">{a.label}</span>
                  {a.hint && <span className="palette-hint">{a.hint}</span>}
                </button>
              </li>
            )
          })}
        </ul>
        <div className="palette-foot">
          <span>
            <kbd>↑</kbd>
            <kbd>↓</kbd> navigate
          </span>
          <span>
            <kbd>↵</kbd> run
          </span>
          <span>
            <kbd>esc</kbd> close
          </span>
        </div>
      </div>
    </div>
  )
}

/** Full-screen image viewer for the architecture diagrams. */
export function Lightbox({ image, onClose }) {
  useBodyLock()
  const closeRef = useRef(null)

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="overlay lightbox" onMouseDown={onClose} role="dialog" aria-modal="true" aria-label={image.alt}>
      <button ref={closeRef} type="button" className="lightbox-close" onClick={onClose} aria-label="Close">
        <Icon name="x" size={20} />
      </button>
      <img src={image.src} alt={image.alt} onMouseDown={(e) => e.stopPropagation()} />
    </div>
  )
}
