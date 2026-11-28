// Photos are not draggable and have no "Save image" on right-click or long-press. Most are
// display-only; a few (sunset, nature, paintings) open bigger in the viewer, still protected.
// (Nothing on the web is truly un-saveable, e.g. screenshots, but this removes the easy
// ways, and only web-sized copies are published.)

const block = (e) => e.preventDefault()

export function Photo({ photo, sizes = '(max-width: 700px) 92vw, 600px', className, style, eager = false }) {
  return (
    <img
      className={className ? `protected ${className}` : 'protected'}
      style={style}
      src={photo.src}
      srcSet={photo.srcSet}
      sizes={sizes}
      width={photo.w}
      height={photo.h}
      alt={photo.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      onContextMenu={block}
      onDragStart={block}
    />
  )
}

/** A taped-on polaroid (display only). */
export function Polaroid({ photo, caption, tilt = -3, className = '', sizes }) {
  return (
    <figure className={`polaroid ${className}`} style={{ '--r': `${tilt}deg` }} onContextMenu={block}>
      <span className="tape" aria-hidden="true" />
      <Photo photo={photo} sizes={sizes} />
      {caption && <figcaption className="hand">{caption}</figcaption>}
    </figure>
  )
}
