import { useCallback, useEffect, useState } from 'react'
import './home.css'
import { life } from './lifeData'
import { Photo, Polaroid } from './Photo'
import ModeSwitch, { ModeLink } from '../components/ModeSwitch'
import { Lightbox } from '../components/Overlays'
import { useReducedMotion, useReveal } from '../hooks'

const zoomOf = (photo) => ({ src: photo.full, alt: photo.alt })

/** Photos marked data-parallax drift a little slower than the page. */
function useParallax() {
  const reduced = useReducedMotion()
  useEffect(() => {
    if (reduced) return undefined
    const els = [...document.querySelectorAll('[data-parallax]')]
    let frame = 0
    const update = () => {
      frame = 0
      const vh = window.innerHeight
      els.forEach((el) => {
        const r = el.parentElement.getBoundingClientRect()
        if (r.bottom < -100 || r.top > vh + 100) return
        const factor = parseFloat(el.dataset.parallax) || 0.12
        const offset = (r.top + r.height / 2 - vh / 2) * -factor
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`
      })
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [reduced])
}

/* ── Hero: my sunset, full screen ─────────────────────────────────── */

function Hero({ onNavigate, onZoom }) {
  const { photo, caption } = life.hero
  return (
    <section className="hero-photo" aria-label="Hello">
      <div className="hp-media" data-parallax="0.18">
        <Photo photo={photo} className="hp-img" sizes="100vw" withFull eager />
      </div>
      <div className="hp-shade" />
      <div className="h-wrap hp-copy">
        <p className="hand hello">{life.greeting}</p>
        <h1 className="h-name">
          {life.name}
          <span className="h-dot">.</span>
        </h1>
        <p className="h-tagline">{life.tagline}</p>
        <div className="h-actions">
          <ModeLink to="portfolio" onNavigate={onNavigate} className="h-btn h-btn-light">
            Enter my portfolio <span aria-hidden="true">→</span>
          </ModeLink>
          <a href="#likes" className="h-btn h-btn-ghost">
            what I love <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
      <button type="button" className="photo-caption hp-caption hand" onClick={() => onZoom(zoomOf(photo))}>
        {caption} <span aria-hidden="true">↗</span>
      </button>
    </section>
  )
}

/* ── Favorite things: full-screen chapters ────────────────────────── */

function PhotoChapter({ like, number, onZoom }) {
  return (
    <section className={`chapter chapter-photo side-${like.side ?? 'left'}`} aria-labelledby={`ch-${like.id}`}>
      <button
        type="button"
        className="chapter-media"
        data-parallax="0.1"
        onClick={() => onZoom(zoomOf(like.photo))}
        aria-label={`View larger: ${like.photo.alt}`}
      >
        <Photo photo={like.photo} className="chapter-img" style={{ objectPosition: like.focus }} sizes="100vw" withFull />
      </button>
      <div className="chapter-shade" />
      <div className="h-wrap chapter-copy reveal">
        <p className="chapter-num">{number}</p>
        <h3 className="chapter-title" id={`ch-${like.id}`}>
          {like.title}
        </h3>
        <p className="hand chapter-note">{like.note}</p>
        {like.caption && <p className="chapter-cap hand">— {like.caption}</p>}
      </div>
    </section>
  )
}

function ArtChapter({ like, number, onZoom }) {
  const backdrop = life.paintings[0]
  return (
    <section id="paintings" className="chapter chapter-art" aria-labelledby={`ch-${like.id}`}>
      <div className="art-backdrop" data-parallax="0.08" aria-hidden="true">
        <img src={backdrop.src} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="h-wrap art-inner">
        <div className="chapter-copy art-copy reveal">
          <p className="chapter-num">{number}</p>
          <h3 className="chapter-title" id={`ch-${like.id}`}>
            {like.title}
          </h3>
          <p className="hand chapter-note">{like.note}</p>
        </div>
        <div className="art-wall">
          {life.paintings.map((p, i) => (
            <figure className="art-piece reveal" key={p.name} style={{ '--i': i }}>
              <button type="button" onClick={() => onZoom(zoomOf(p))} aria-label={`View larger: ${p.alt}`}>
                <Photo photo={p} sizes="(max-width: 700px) 86vw, (max-width: 1100px) 44vw, 360px" />
              </button>
              <figcaption>
                <span className="hand">{p.title}</span>
                <span className="art-kind">{p.kind}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

function MusicChapter({ like, number }) {
  const { title, artist, videoId, url } = life.nowPlaying
  return (
    <section className="chapter chapter-music" aria-labelledby={`ch-${like.id}`}>
      <div className="h-wrap music-grid">
        <div className="chapter-copy reveal">
          <p className="chapter-num">{number}</p>
          <h3 className="chapter-title" id={`ch-${like.id}`}>
            {like.title}
          </h3>
          <p className="hand chapter-note">{like.note}</p>
          <p className="music-now">
            <span className="np-dot" aria-hidden="true" /> on repeat
          </p>
          <p className="music-song">{title}</p>
          <p className="music-artist">
            {artist} ·{' '}
            <a href={url} target="_blank" rel="noreferrer">
              open on YouTube ↗
            </a>
          </p>
        </div>
        <div className="music-player reveal">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0`}
            title={`${title} by ${artist}`}
            loading="lazy"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}

function LittleArtist({ onZoom }) {
  const n = life.niece
  return (
    <section className="h-section little-artist-section" aria-label="My little artist">
      <div className="h-wrap little-artist">
        <Polaroid
          photo={n.photo}
          caption={n.caption}
          tilt={2.5}
          className="polaroid-lg reveal"
          sizes="(max-width: 700px) 86vw, 420px"
          onZoom={onZoom}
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
    </section>
  )
}

/* ── Page ─────────────────────────────────────────────────────────── */

// Only chapters with something real to show.
const chapters = life.likes.filter((l) => l.kind !== 'photo' || l.photo)
const DARK_SECTIONS = '.hero-photo, .chapter-photo, .chapter-art, .chapter-music, .outro'

export default function Home({ onNavigate }) {
  const [navTone, setNavTone] = useState('clear')
  const [zoomed, setZoomed] = useState(null)
  const closeZoom = useCallback(() => setZoomed(null), [])
  useReveal()
  useParallax()

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < window.innerHeight * 0.6) {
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
        <Hero onNavigate={onNavigate} onZoom={setZoomed} />

        <section id="me" className="h-section h-about" aria-labelledby="me-title">
          <div className="h-wrap about-wrap reveal">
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

        <section id="likes" className="loves-intro" aria-labelledby="likes-title">
          <div className="h-wrap reveal">
            <p className="h-kicker hand">things I love</p>
            <h2 className="h-title" id="likes-title">
              A few of my <em>favorite</em> things.
            </h2>
          </div>
        </section>

        {chapters.map((like, i) => {
          const number = String(i + 1).padStart(2, '0')
          if (like.kind === 'art') {
            return (
              <div key={like.id}>
                <ArtChapter like={like} number={number} onZoom={setZoomed} />
                <LittleArtist onZoom={setZoomed} />
              </div>
            )
          }
          if (like.kind === 'music') return <MusicChapter key={like.id} like={like} number={number} />
          return <PhotoChapter key={like.id} like={like} number={number} onZoom={setZoomed} />
        })}

        <section id="hi" className="outro" aria-labelledby="hi-title">
          <div className="outro-media" data-parallax="0.1" aria-hidden="true">
            <Photo photo={life.outro.photo} className="outro-img" sizes="100vw" />
          </div>
          <div className="outro-shade" />
          <div className="h-wrap outro-inner">
            <p className="hand outro-kicker reveal">{life.outro.kicker}</p>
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

      {zoomed && <Lightbox image={zoomed} onClose={closeZoom} />}
    </div>
  )
}
