import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import './work.css'
import { certifications, education, experience, glance, principles, profile, projects, sections, stack } from './data'
import { useActiveSection, useReveal } from './hooks'
import ModeSwitch, { ModeLink } from './components/ModeSwitch'
import Icon from './components/Icon'
import Projects from './components/Projects'
import { CommandPalette, Lightbox } from './components/Overlays'
import { openUrl, scrollToId as scrollTo } from './utils'

const SECTION_IDS = sections.map((s) => s.id)
const NAV = sections.filter((s) => s.nav !== false)
const IS_MAC = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)
const MOD = IS_MAC ? '⌘' : 'Ctrl '
const current = experience[0]

function isTypingTarget(el) {
  return el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))
}

function SectionHead({ id, kicker, title, lede }) {
  return (
    <header className="wk-head reveal">
      <p className="wk-kicker">{kicker}</p>
      <h2 className="wk-h2" id={`${id}-title`}>
        {title}
      </h2>
      {lede && <p className="wk-lede">{lede}</p>}
    </header>
  )
}

export default function Portfolio({ onNavigate }) {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [zoomed, setZoomed] = useState(null)
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(0)
  const active = useActiveSection(SECTION_IDS)

  useReveal()

  const showToast = useCallback((message) => {
    clearTimeout(toastTimer.current)
    setToast(message)
    toastTimer.current = setTimeout(() => setToast(null), 2200)
  }, [])

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      showToast(`Copied ${profile.email}`)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }, [showToast])

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((open) => !open)
      } else if (e.key === '/' && !isTypingTarget(e.target)) {
        e.preventDefault()
        setPaletteOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const closePalette = useCallback(() => setPaletteOpen(false), [])
  const closeZoom = useCallback(() => setZoomed(null), [])

  const actions = useMemo(
    () => [
      ...sections.map((s) => ({
        id: `go-${s.id}`,
        group: 'Navigate',
        icon: 'arrow-right',
        label: `Go to ${s.label}`,
        keywords: s.id,
        run: () => scrollTo(s.id),
      })),
      ...projects.map((p) => ({
        id: `project-${p.id}`,
        group: 'Case studies',
        icon: 'graph',
        label: p.title,
        hint: p.org,
        keywords: p.tags.join(' '),
        run: () => scrollTo(`project-${p.id}`),
      })),
      { id: 'resume', group: 'Links', icon: 'file', label: 'Open résumé (PDF)', keywords: 'resume cv pdf download', run: () => openUrl(profile.resume) },
      { id: 'linkedin', group: 'Links', icon: 'linkedin', label: 'Open LinkedIn', keywords: 'profile', run: () => openUrl(profile.linkedin) },
      { id: 'github', group: 'Links', icon: 'github', label: 'Open GitHub', hint: profile.githubLabel, keywords: 'code repos', run: () => openUrl(profile.github) },
      { id: 'copy-email', group: 'Contact', icon: 'copy', label: 'Copy email address', hint: profile.email, keywords: 'mail contact', run: copyEmail },
      { id: 'mail', group: 'Contact', icon: 'mail', label: 'Send an email', keywords: 'mail contact', run: () => { window.location.href = `mailto:${profile.email}` } },
      { id: 'top', group: 'Navigate', icon: 'arrow-up-right', label: 'Back to top', keywords: 'hero', run: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
      { id: 'life', group: 'Navigate', icon: 'sun', label: 'Switch to my personal site', keywords: 'home life personal', run: () => onNavigate('home') },
    ],
    [copyEmail, onNavigate],
  )

  return (
    <div className="wk">
      <a className="skip-link" href="#work">
        Skip to content
      </a>

      {/* ── Nav ─────────────────────────────────────────── */}
      <header className="wk-nav">
        <div className="wk-wrap wk-nav-inner">
          <a href="#top" className="wk-brand" aria-label="Nisha Tamta, back to top">
            <span className="wk-mark" aria-hidden="true">
              nt
            </span>
            <span className="wk-brand-name">Nisha Tamta</span>
          </a>
          <nav className="wk-links" aria-label="Sections">
            {NAV.map((s) => (
              <a key={s.id} href={`#${s.id}`} className={active === s.id ? 'is-active' : undefined}>
                {s.label}
              </a>
            ))}
          </nav>
          <ModeSwitch mode="portfolio" onNavigate={onNavigate} />
          <a className="wk-btn wk-btn-sm wk-nav-cta" href={profile.resume} target="_blank" rel="noreferrer">
            Résumé
          </a>
        </div>
      </header>

      <main id="top">
        {/* ── Hero ─────────────────────────────────────── */}
        <section className="wk-hero" aria-labelledby="wk-name">
          <div className="wk-wrap wk-hero-grid">
            <div className="wk-hero-copy">
              <p className="wk-eyebrow">
                <span className="wk-dot" aria-hidden="true" />
                {current.role} · {current.company}
                {current.client && <span className="wk-eyebrow-client">Client: {current.client}</span>}
              </p>
              <h1 className="wk-name" id="wk-name">
                {profile.name}
              </h1>
              <p className="wk-hero-lede">{profile.lede}</p>
              <div className="wk-actions">
                <a className="wk-btn wk-btn-primary" href="#work">
                  See my work <Icon name="arrow-down" size={15} />
                </a>
                <a className="wk-btn" href={profile.resume} target="_blank" rel="noreferrer">
                  <Icon name="file" size={15} /> Résumé
                </a>
                <a className="wk-btn wk-btn-quiet" href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Icon name="linkedin" size={15} /> LinkedIn
                </a>
                <a className="wk-btn wk-btn-quiet" href={`mailto:${profile.email}`}>
                  <Icon name="mail" size={15} /> Email
                </a>
              </div>
            </div>

            <aside className="wk-glance" aria-label="At a glance">
              <p className="wk-glance-title">At a glance</p>
              <dl>
                {glance.map((g) => (
                  <div className="wk-glance-row" key={g.label}>
                    <dt>{g.label}</dt>
                    <dd>{g.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          </div>
        </section>

        {/* ── Work ─────────────────────────────────────── */}
        <section id="work" className="wk-section" aria-labelledby="work-title">
          <div className="wk-wrap">
            <SectionHead
              id="work"
              kicker="Selected work"
              title="Systems I've designed and delivered."
              lede="Two platforms from my day job, and two integrations I built in the open, each with the architecture behind it."
            />
            <Projects projects={projects} onZoom={setZoomed} />
          </div>
        </section>

        {/* ── Experience ───────────────────────────────── */}
        <section id="experience" className="wk-section" aria-labelledby="experience-title">
          <div className="wk-wrap">
            <SectionHead id="experience" kicker="Experience" title="6+ years building backend systems." />
            <ol className="wk-timeline">
              {experience.map((e, i) => (
                <li className={`wk-job reveal${e.break ? ' is-break' : ''}`} key={e.company}>
                  <div className="wk-job-when">
                    <span className="wk-job-period">{e.period}</span>
                    <span className="wk-job-where">{[e.location, e.mode].filter(Boolean).join(' · ')}</span>
                  </div>
                  <div className="wk-job-body">
                    <h3 className="wk-job-title">
                      {e.role}{' '}
                      <span className="wk-job-at">
                        <span className="wk-job-sep">· </span>
                        {e.company}
                      </span>
                      {i === 0 && <span className="wk-badge">Current</span>}
                    </h3>
                    {e.client && <p className="wk-job-product">Client: {e.client}</p>}
                    <ul className="wk-bullets">
                      {e.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                    {e.tags.length > 0 && <p className="wk-job-tags">{e.tags.join(' · ')}</p>}
                  </div>
                </li>
              ))}
            </ol>
            <div className="wk-edu reveal">
              <h3 className="wk-h3">Education</h3>
              <ul>
                {education.map((e) => (
                  <li key={e.degree}>
                    <span className="wk-edu-year">{e.year}</span>
                    <span>
                      <strong>{e.degree}</strong>
                      <span className="wk-edu-school">{e.school}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── Approach ─────────────────────────────────── */}
        <section id="approach" className="wk-section" aria-labelledby="approach-title">
          <div className="wk-wrap">
            <SectionHead id="approach" kicker="How I build" title="I design for the day something upstream fails." />
            <div className="wk-principles">
              {principles.map((p, i) => (
                <article className="wk-principle reveal" key={p.title} style={{ '--i': i }}>
                  <span className="wk-principle-n">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Skills ───────────────────────────────────── */}
        <section id="skills" className="wk-section" aria-labelledby="skills-title">
          <div className="wk-wrap">
            <SectionHead id="skills" kicker="Skills" title="Tools I use in production." />
            <div className="wk-skills">
              {stack.map((s) => (
                <div className="wk-skill reveal" key={s.title}>
                  <h3>
                    <Icon name={s.icon} size={16} /> {s.title}
                  </h3>
                  <p>{s.items.join(' · ')}</p>
                </div>
              ))}
            </div>
            <h3 className="wk-h3 wk-certs-title reveal">Certifications</h3>
            <div className="wk-certs">
              {certifications.map((c, i) => (
                <a className="wk-cert reveal" key={c.name} href={c.url} target="_blank" rel="noreferrer" style={{ '--i': i }}>
                  <span className="wk-cert-mark">{c.mark}</span>
                  <span className="wk-cert-name">{c.name}</span>
                  <span className="wk-cert-meta">
                    {[c.issuer, c.year, c.code].filter(Boolean).join(' · ')}
                  </span>
                  <span className="wk-cert-verify">
                    {c.verify} <Icon name="arrow-up-right" size={13} />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* ── Contact ──────────────────────────────────── */}
        <section id="contact" className="wk-section wk-contact" aria-labelledby="contact-title">
          <div className="wk-wrap">
            <div className="wk-contact-card reveal">
              <p className="wk-kicker">Contact</p>
              <h2 className="wk-h2" id="contact-title">
                Let&apos;s talk.
              </h2>
              <p className="wk-lede">
                Platform architecture, integrations, event-driven systems, or a problem you&apos;re working through. Email is the
                fastest way to reach me.
              </p>
              <div className="wk-actions">
                <a className="wk-btn wk-btn-primary" href={`mailto:${profile.email}`}>
                  <Icon name="mail" size={15} /> Email me
                </a>
                <button type="button" className="wk-btn" onClick={copyEmail}>
                  <Icon name="copy" size={15} /> Copy email
                </button>
                <a className="wk-btn" href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Icon name="linkedin" size={15} /> LinkedIn
                </a>
                <a className="wk-btn" href={profile.resume} target="_blank" rel="noreferrer">
                  <Icon name="file" size={15} /> Résumé
                </a>
              </div>
              <p className="wk-contact-alt">
                {profile.email} ·{' '}
                <a href={profile.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="wk-foot">
        <div className="wk-wrap wk-foot-inner">
          <span>© {new Date().getFullYear()} Nisha Tamta</span>
          <button type="button" className="wk-foot-cmd" onClick={() => setPaletteOpen(true)}>
            Press <kbd>{MOD}K</kbd> to jump anywhere
          </button>
          <ModeLink to="home" onNavigate={onNavigate} className="wk-foot-life">
            Off the clock? See my life side <Icon name="arrow-right" size={13} />
          </ModeLink>
        </div>
      </footer>

      {paletteOpen && <CommandPalette actions={actions} onClose={closePalette} />}
      {zoomed && <Lightbox image={zoomed} onClose={closeZoom} />}
      <div className={`toast${toast ? ' is-shown' : ''}`} role="status" aria-live="polite">
        <Icon name="check" size={14} /> {toast}
      </div>
    </div>
  )
}
