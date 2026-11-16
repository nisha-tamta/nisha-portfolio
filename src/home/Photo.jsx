/** Responsive photo: page loads the light WebP, the full-quality JPEG is for the zoom view. */
export function Photo({ photo, sizes = '(max-width: 700px) 92vw, 600px', className, style, eager = false, withFull = false }) {
  const srcSet = withFull ? `${photo.srcSet}, ${photo.full} ${Math.max(photo.w, photo.h)}w` : photo.srcSet
  return (
    <img
      className={className}
      style={style}
      src={photo.src}
      srcSet={srcSet}
      sizes={sizes}
      width={photo.w}
      height={photo.h}
      alt={photo.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  )
}

/** A taped-on polaroid. With onZoom it opens the full photo; without, it's just a picture. */
export function Polaroid({ photo, caption, tilt = -3, className = '', sizes, onZoom }) {
  return (
    <figure className={`polaroid ${className}`} style={{ '--r': `${tilt}deg` }}>
      <span className="tape" aria-hidden="true" />
      {onZoom ? (
        <button type="button" className="polaroid-btn" onClick={() => onZoom({ src: photo.full, alt: photo.alt })} aria-label={`View larger: ${photo.alt}`}>
          <Photo photo={photo} sizes={sizes} />
        </button>
      ) : (
        <Photo photo={photo} sizes={sizes} />
      )}
      {caption && <figcaption className="hand">{caption}</figcaption>}
    </figure>
  )
}
