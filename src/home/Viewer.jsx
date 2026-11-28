import { useEffect, useRef } from 'react'
import { Photo } from './Photo'

const block = (e) => e.preventDefault()
const stop = (e) => e.stopPropagation()
const pad = (n) => String(n).padStart(2, '0')

/**
 * Full-screen viewer for the photos that open bigger (sunset, nature, paintings).
 * Esc / click outside closes, ←/→ or a swipe steps through. Images stay protected.
 */
export default function Viewer({ items, index, onChange, onClose }) {
  const closeRef = useRef(null)
  const swipe = useRef(null)
  const item = items[index]
  const count = items.length
  const go = (step) => onChange((index + step + count) % count)

  // Lock the page behind, focus the close button, and hand focus back on close.
  useEffect(() => {
    const opener = document.activeElement
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus({ preventScroll: true })
    return () => {
      document.body.style.overflow = overflow
      opener?.focus?.({ preventScroll: true })
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight' && count > 1) onChange((index + 1) % count)
      else if (e.key === 'ArrowLeft' && count > 1) onChange((index - 1 + count) % count)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [index, count, onChange, onClose])

  // Warm up the neighbours so stepping through feels instant.
  useEffect(() => {
    if (count < 2) return
    for (const n of [items[(index + 1) % count], items[(index - 1 + count) % count]]) {
      const img = new Image()
      img.sizes = '92vw'
      img.srcset = n.photo.srcSet
      img.src = n.photo.src
    }
  }, [index, count, items])

  const onPointerDown = (e) => {
    swipe.current = { x: e.clientX, y: e.clientY, swiped: false }
  }
  const onPointerUp = (e) => {
    const s = swipe.current
    if (!s || count < 2) return
    const dx = e.clientX - s.x
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - s.y)) {
      s.swiped = true
      go(dx < 0 ? 1 : -1)
    }
  }
  const onBackdropClick = () => {
    if (swipe.current?.swiped) return
    onClose()
  }

  return (
    <div
      className="viewer"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title}, ${index + 1} of ${count}`}
      onClick={onBackdropClick}
      onContextMenu={block}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      <div className="viewer-glow" key={`glow-${item.id}`} style={{ '--glow': `url(/photos/${item.photo.name}-900.webp)` }} aria-hidden="true" />

      {count > 1 && (
        <p className="viewer-count" aria-hidden="true">
          {pad(index + 1)} <span>/</span> {pad(count)}
        </p>
      )}
      <button ref={closeRef} type="button" className="viewer-btn viewer-close" onClick={onClose} aria-label="Close">
        <span aria-hidden="true">✕</span>
      </button>

      <figure className="viewer-figure" key={item.id} onClick={stop} style={{ '--ratio': item.photo.w / item.photo.h }}>
        <div className="viewer-print">
          <Photo photo={item.photo} className="viewer-img" sizes="(max-width: 700px) 100vw, 92vw" eager />
        </div>
        <figcaption>
          <span className="viewer-title">{item.title}</span>
          <span className="viewer-note hand">{item.note}</span>
        </figcaption>
      </figure>

      {count > 1 && (
        <>
          <button
            type="button"
            className="viewer-btn viewer-nav viewer-prev"
            onClick={(e) => {
              stop(e)
              go(-1)
            }}
            aria-label="Previous photo"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            className="viewer-btn viewer-nav viewer-next"
            onClick={(e) => {
              stop(e)
              go(1)
            }}
            aria-label="Next photo"
          >
            <span aria-hidden="true">→</span>
          </button>
        </>
      )}
    </div>
  )
}
