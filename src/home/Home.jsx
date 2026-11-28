import { useCallback, useEffect, useRef, useState } from 'react'
import './home.css'
import { life } from './lifeData'
import { Photo, Polaroid } from './Photo'
import Viewer from './Viewer'
import ModeSwitch, { ModeLink } from '../components/ModeSwitch'
import { useReducedMotion, useReveal } from '../hooks'

/* ── Hero: my name filled with my sunset, polaroids tossed beside it ── */

function Hero({ onNavigate }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { fill, note, pics } = life.hero
  const { title } = life.nowPlaying

  // Polaroids drift a little with the mouse (desktop only).
  useEffect(() => {
    const el = ref.current
    if (!el || reduced || !window.matchMedia('(pointer: fine)').matches) return undefined
    let frame = 0
    let last = null
    const apply = () => {
      frame = 0
      if (!last) return
      el.style.setProperty('--mx', ((last.x / window.innerWidth) * 2 - 1).toFixed(3))
      el.style.setProperty('--my', ((last.y / window.innerHeight) * 2 - 1).toFixed(3))
    }
    const onMove = (e) => {
      last = { x: e.clientX, y: e.clientY }
      if (!frame) frame = requestAnimationFrame(apply)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [reduced])

  return (
    <section className="life-hero" ref={ref} aria-label="Hello">
      <div className="h-wrap life-hero-grid">
        <div className="life-hero-copy">
          <p className="hand hello">{life.greeting}</p>
          <h1 className="life-hero-name" style={{ '--fill': `url(${fill.src})` }}>
            {life.name}
            <span className="h-dot">.</span>
          </h1>
          <p className="life-hero-note hand" aria-hidden="true">
            <svg viewBox="0 0 60 40">
              <path d="M54 34 C40 32 22 26 10 8 M10 8 l1 12 M10 8 l11 4" />
            </svg>
            {note}
          </p>
          <p className="life-hero-tagline">{life.tagline}</p>
          <div className="h-actions">
            <ModeLink to="portfolio" onNavigate={onNavigate} className="h-btn h-btn-dark">
              Enter my portfolio <span aria-hidden="true">→</span>
            </ModeLink>
            <a href="#likes" className="h-btn h-btn-outline">
              what I love <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="life-hero-collage">
          {pics.map((p, i) => (
            <div key={p.photo.name} className={`life-hero-pic life-hero-pic-${i}`} style={{ '--tilt': `${p.tilt}deg`, '--depth': i ? 1.8 : 1 }}>
              <Polaroid photo={p.photo} caption={p.caption} tilt={0} sizes="(max-width: 700px) 50vw, 340px" />
            </div>
          ))}
          <a href="#likes" className="life-hero-playing">
            <span className="eq" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            <span>
              on repeat · <strong>{title}</strong>
            </span>
          </a>
        </div>
      </div>
      <a href="#me" className="life-hero-scroll" aria-label="Scroll down">
        <span />
      </a>
    </section>
  )
}

/* ── Photos that open bigger ─────────────────────────────────────── */

function ZoomButton({ label, onClick, className = '', children }) {
  return (
    <button type="button" className={`zoom-btn ${className}`} onClick={onClick} aria-label={`See ${label} bigger`}>
      {children}
      <span className="zoom-badge" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
        </svg>
      </span>
    </button>
  )
}

/* ── Favorite things: small photo cards ───────────────────────────── */

function MusicMedia() {
  const { title, artist, videoId } = life.nowPlaying
  const [playing, setPlaying] = useState(false)
  if (playing) {
    return (
      <iframe
        className="like-video"
        src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
        title={`${title} by ${artist}`}
        allow="autoplay; encrypted-media; picture-in-picture"
        allowFullScreen
      />
    )
  }
  return (
    <button type="button" className="like-media-btn music-cover" onClick={() => setPlaying(true)} aria-label={`Play ${title} by ${artist}`}>
      <img
        className="protected"
        src={`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`}
        alt=""
        loading="lazy"
        decoding="async"
        draggable={false}
      />
      <span className="music-pill">
        <span className="np-dot" aria-hidden="true" /> on repeat
      </span>
      <span className="music-play" aria-hidden="true">
        ▶
      </span>
    </button>
  )
}

function LikeCard({ like, index, onZoom }) {
  const { title, artist, url } = life.nowPlaying
  return (
    <article className={`like like-${like.id} reveal`} style={{ '--i': index, '--r': `${[-1.6, 1.2, -0.8, 1.4][index % 4]}deg` }}>
      <span className="tape" aria-hidden="true" />
      <div className="like-media">
        {like.music ? (
          <MusicMedia />
        ) : like.zoom ? (
          <ZoomButton label={like.title} onClick={() => onZoom(like.id)} className="like-media-btn">
            <Photo photo={like.photo} className="like-img" style={{ objectPosition: like.focus }} sizes="(max-width: 700px) 86vw, 360px" />
          </ZoomButton>
        ) : (
          <Photo photo={like.photo} className="like-img" style={{ objectPosition: like.focus }} sizes="(max-width: 700px) 86vw, 360px" />
        )}
      </div>
      <div className="like-copy">
        <h3>{like.title}</h3>
        <p className="hand">{like.note}</p>
        {like.music && (
          <p className="like-song">
            <strong>{title}</strong> · {artist}{' '}
            <a href={url} target="_blank" rel="noreferrer">
              ↗
            </a>
          </p>
        )}
      </div>
    </article>
  )
}

/* ── Paintings: a small gallery wall (click one to see it bigger) ── */

function Paintings({ onZoom }) {
  return (
    <div className="gallery-wall">
      {life.paintings.map((p, i) => (
        <figure className="hung reveal" key={p.name} style={{ '--i': i }}>
          <ZoomButton label={p.title} onClick={() => onZoom(p.name)} className="hung-frame">
            <Photo photo={p} sizes="(max-width: 700px) 60vw, 240px" />
          </ZoomButton>
          <figcaption className="hung-label">
            <span className="hung-title">{p.title}</span>
            <span className="hung-meta">Nisha Tamta · {p.kind}</span>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

function LittleArtist() {
  const n = life.niece
  return (
    <div className="little-artist">
      <Polaroid
        photo={n.photo}
        caption={n.caption}
        tilt={2.5}
        className="polaroid-lg reveal"
        sizes="(max-width: 700px) 80vw, 360px"
      />
      <div className="little-artist-copy reveal">
        <p className="h-kicker hand">{n.kicker}</p>
        <h3 className="h-title h-title-sm">
          She paints <em>just like me</em>.
        </h3>
        <p className="h-p">{n.text}</p>
        <p className="baby hand">
          {n.love} <span aria-hidden="true">♥</span>
        </p>
      </div>
    </div>
  )
}

/* ── Page ─────────────────────────────────────────────────────────── */

// Only cards with something real to show (a photo, or the song).
const likes = life.likes.filter((l) => l.photo || l.music)
// Everything the viewer can step through, in page order.
const zoomable = [
  ...likes.filter((l) => l.zoom).map((l) => ({ id: l.id, photo: l.photo, title: l.title, note: l.note })),
  ...life.paintings.map((p) => ({ id: p.name, photo: p, title: p.title, note: `Nisha Tamta · ${p.kind}` })),
]
const DARK_SECTIONS = '.outro'

export default function Home({ onNavigate }) {
  const [navTone, setNavTone] = useState('clear')
  const [viewing, setViewing] = useState(null)
  const openViewer = useCallback((id) => setViewing(zoomable.findIndex((z) => z.id === id)), [])
  const closeViewer = useCallback(() => setViewing(null), [])
  useReveal()

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < 24) {
        setNavTone('clear')
        return
      }
      const darkUnderNav = [...document.querySelectorAll(DARK_SECTIONS)].some((el) => {
        const r = el.getBoundingClientRect()
        return r.top <= 34 && r.bottom >= 34
      })
      setNavTone(darkUnderNav ? 'night' : 'solid')
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="home">
      <header className={`h-nav${navTone === 'clear' ? '' : ` is-${navTone}`}`}>
        <div className="h-wrap h-nav-inner">
          <a href="#top" className="h-brand" aria-label="Nisha, back to top">
            nisha<span>.</span>
          </a>
          <nav className="h-links" aria-label="Sections">
            <a href="#me">me</a>
            <a href="#likes">likes</a>
            <a href="#paintings">paintings</a>
            <a href="#hi">say hi</a>
          </nav>
          <ModeSwitch mode="home" onNavigate={onNavigate} />
          <ModeLink to="portfolio" onNavigate={onNavigate} className="h-btn h-btn-dark h-nav-cta">
            Portfolio <span aria-hidden="true">→</span>
          </ModeLink>
        </div>
      </header>

      <main id="top">
        <Hero onNavigate={onNavigate} />

        <section id="me" className="h-section h-about" aria-labelledby="me-title">
          <div className="h-wrap reveal">
            <p className="h-kicker hand">a little about me</p>
            <h2 className="h-title about-title" id="me-title">
              I notice the <em>little things</em>.
            </h2>
            <div className="about-cols">
              {life.about.map((p) => (
                <p className="h-p" key={p}>
                  {p}
                </p>
              ))}
            </div>
            <p className="h-byday">
              <span className="h-chip">by day</span>
              {life.byDay.role} at {life.byDay.company}.{' '}
              <ModeLink to="portfolio" onNavigate={onNavigate} className="h-inline-link">
                see my work →
              </ModeLink>
            </p>
          </div>
        </section>

        <section id="likes" className="h-section h-likes" aria-labelledby="likes-title">
          <div className="h-wrap">
            <div className="reveal">
              <p className="h-kicker hand">things I love</p>
              <h2 className="h-title" id="likes-title">
                A few of my <em>favorite</em> things.
              </h2>
            </div>
            <div className="likes-grid">
              {likes.map((like, i) => (
                <LikeCard key={like.id} like={like} index={i} onZoom={openViewer} />
              ))}
            </div>
          </div>
        </section>

        <section id="paintings" className="h-section h-gallery" aria-labelledby="paintings-title">
          <div className="h-wrap">
            <div className="reveal">
              <p className="h-kicker hand">from my easel</p>
              <h2 className="h-title" id="paintings-title">
                My <em>paintings</em> &amp; drawings.
              </h2>
              <p className="h-p gallery-note">{life.paintingNote}</p>
            </div>
            <Paintings onZoom={openViewer} />
            <LittleArtist />
          </div>
        </section>

        <section id="hi" className="outro" aria-labelledby="hi-title">
          <div className="h-wrap outro-inner">
            <p className="hand outro-kicker reveal">{life.outroKicker}</p>
            <h2 className="outro-title reveal" id="hi-title">
              Want to see what I <em>build</em>?
            </h2>
            <p className="outro-sub reveal">
              My portfolio is the other side of me: the systems, the projects and the career log.
            </p>
            <ModeLink to="portfolio" onNavigate={onNavigate} className="h-btn h-btn-glow reveal">
              Enter my portfolio <span aria-hidden="true">→</span>
            </ModeLink>
            <div className="say-hi reveal">
              <p className="hand">or just say hi</p>
              <div className="say-hi-links">
                <a href={`mailto:${life.email}`}>email</a>
                <a href={life.linkedin} target="_blank" rel="noreferrer">
                  linkedin ↗
                </a>
                <a href={life.github} target="_blank" rel="noreferrer">
                  github ↗
                </a>
              </div>
            </div>
          </div>
          <footer className="h-foot">
            <span>© {new Date().getFullYear()} Nisha Tamta</span>
            <span>made with code &amp; sunsets</span>
          </footer>
        </section>
      </main>

      {viewing !== null && <Viewer items={zoomable} index={viewing} onChange={setViewing} onClose={closeViewer} />}
    </div>
  )
}
