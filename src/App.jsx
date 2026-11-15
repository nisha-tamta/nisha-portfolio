import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { about, certifications, experience, marquee, profile, projects, sections, stack, stats } from './data'
import { useActiveSection, useScrollProgress } from './hooks'
import Icon from './components/Icon'
import EventMesh from './components/EventMesh'
import Terminal from './components/Terminal'
import CodeWindow from './components/CodeWindow'
import Projects from './components/Projects'
import { CommandPalette, Lightbox } from './components/Overlays'
import { CountUp, Scramble, WordSwap } from './components/Effects'
import { openUrl, scrollToId as scrollTo } from './utils'

const SECTION_IDS = sections.map((s) => s.id)
const IS_MAC = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)
const MOD = IS_MAC ? '⌘' : 'Ctrl '


function isTypingTarget(el) {
  return el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))
}

/* Adds .is-visible to .reveal elements as they scroll in. */
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' },
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/* Cursor glow + per-card spotlight coordinates. */
function usePointerFx(glowRef) {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined
    let frame = 0
    let last = null
    let tilted = null
    const apply = () => {
      frame = 0
      if (!last) return
      const { x, y, target } = last
      if (glowRef.current) glowRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`
      const el = target instanceof Element ? target : null
      const card = el?.closest('.spot')
      if (card) {
        const r = card.getBoundingClientRect()
        card.style.setProperty('--mx', `${x - r.left}px`)
        card.style.setProperty('--my', `${y - r.top}px`)
      }
      const tilt = el?.closest('.tilt') ?? null
      if (tilted && tilted !== tilt) {
        tilted.style.removeProperty('--rx')
        tilted.style.removeProperty('--ry')
      }
      if (tilt) {
        const r = tilt.getBoundingClientRect()
        const px = (x - r.left) / r.width - 0.5
        const py = (y - r.top) / r.height - 0.5
        tilt.style.setProperty('--rx', `${(-py * 9).toFixed(2)}deg`)
        tilt.style.setProperty('--ry', `${(px * 11).toFixed(2)}deg`)
      }
      tilted = tilt
    }
    const onMove = (e) => {
      last = { x: e.clientX, y: e.clientY, target: e.target }
      if (!frame) frame = requestAnimationFrame(apply)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(frame)
    }
  }, [glowRef])
}

function Section({ id, index, name, cmd, title, children }) {
  return (
    <section id={id} className="section" aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <header className="sec-head reveal">
          <div className="sec-kicker mono">
            <span className="sec-idx">{index}</span>
            <span className="sec-slash">//</span>
            <Scramble className="sec-name" text={name} duration={600} />
            <span className="sec-rule" aria-hidden="true" />
            <span className="sec-cmd" aria-hidden="true">
              $ {cmd}
            </span>
          </div>
          <h2 className="sec-title" id={`${id}-title`}>
            <span className="sec-title-inner">{title}</span>
          </h2>
        </header>
        {children}
      </div>
    </section>
  )
}

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [zoomed, setZoomed] = useState(null)
  const [toast, setToast] = useState(null)
  const toastTimer = useRef(0)
  const glowRef = useRef(null)
  const active = useActiveSection(SECTION_IDS)
  const progress = useScrollProgress()

  useReveal()
  usePointerFx(glowRef)

  const showToast = useCallback((message) => {
    clearTimeout(toastTimer.current)
    setToast(message)
    toastTimer.current = setTimeout(() => setToast(null), 2200)
  }, [])

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      showToast(`copied ${profile.email}`)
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
      ...sections.map((s, i) => ({
        id: `go-${s.id}`,
        group: 'Navigate',
        icon: 'arrow-right',
        label: `Go to ${s.label}`,
        hint: `0${i + 1}`,
        keywords: s.id,
        run: () => scrollTo(s.id),
      })),
      ...projects.map((p) => ({
        id: `project-${p.id}`,
        group: 'Projects',
        icon: 'graph',
        label: p.title,
        hint: p.code,
        keywords: p.tags.join(' '),
        run: () => scrollTo(`project-${p.id}`),
      })),
      { id: 'resume', group: 'Links', icon: 'file', label: 'Open résumé (PDF)', keywords: 'resume cv pdf download', run: () => openUrl(profile.resume) },
      { id: 'github', group: 'Links', icon: 'github', label: 'Open GitHub', hint: profile.githubLabel, keywords: 'code repos', run: () => openUrl(profile.github) },
      { id: 'linkedin', group: 'Links', icon: 'linkedin', label: 'Open LinkedIn', keywords: 'profile', run: () => openUrl(profile.linkedin) },
      { id: 'copy-email', group: 'Contact', icon: 'copy', label: 'Copy email address', hint: profile.email, keywords: 'mail contact hire', run: copyEmail },
      { id: 'mail', group: 'Contact', icon: 'mail', label: 'Send an email', keywords: 'mail contact hire', run: () => { window.location.href = `mailto:${profile.email}` } },
      { id: 'top', group: 'Navigate', icon: 'arrow-up-right', label: 'Back to top', keywords: 'home hero', run: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
    ],
    [copyEmail],
  )

  return (
    <>
      <div className="cursor-glow" ref={glowRef} aria-hidden="true" />
      <a className="skip-link" href="#about">
        Skip to content
      </a>

      {/* ── Nav ─────────────────────────────────────────── */}
      <header className="nav">
        <div className="wrap nav-inner">
          <a href="#top" className="brand" aria-label="Nisha Tamta, back to top">
            <span className="brand-mark" aria-hidden="true">
              nt
            </span>
            <span className="brand-text mono" aria-hidden="true">
              nisha<span className="dim">@</span>tamta<span className="dim">:~$</span>
            </span>
          </a>
          <nav className="nav-links" aria-label="Sections">
            {sections.map((s, i) => (
              <a key={s.id} href={`#${s.id}`} className={active === s.id ? 'is-active' : undefined}>
                <span className="nav-idx">0{i + 1}</span>
                {s.label}
              </a>
            ))}
          </nav>
          <button type="button" className="cmdk" onClick={() => setPaletteOpen(true)} aria-label="Open command palette">
            <Icon name="search" size={15} />
            <span className="cmdk-label">Search</span>
            <kbd>{MOD}K</kbd>
          </button>
        </div>
        <div className="progress" style={{ transform: `scaleX(${progress / 100})` }} aria-hidden="true" />
      </header>

      <main id="top">
        {/* ── Hero ─────────────────────────────────────── */}
        <section className="hero" aria-label="Introduction">
          <EventMesh />
          <div className="hero-fade" aria-hidden="true" />
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <div className="status-row mono">
                <span className="status-pill">
                  <span className="pulse" aria-hidden="true" />
                  open_to_work: <b>true</b>
                </span>
                <span className="status-now">
                  <span className="status-label">now</span>
                  {experience[0].role} <span className="at">@</span> {experience[0].company}
                </span>
              </div>

              <p className="hero-hello mono">&gt; hello, world. i&apos;m</p>
              <h1 className="hero-name">
                <span className="name-line glitch" data-text="Nisha">
                  <Scramble text="Nisha" duration={700} />
                </span>
                <span className="name-line name-accent glitch" data-text="Tamta">
                  <Scramble text="Tamta" duration={900} delay={150} />
                  <span className="name-caret" aria-hidden="true" />
                </span>
              </h1>

              <p className="hero-roles mono">
                {profile.roles.map((r, i) => (
                  <span key={r}>
                    {r}
                    {i < profile.roles.length - 1 && <span className="sep">/</span>}
                  </span>
                ))}
              </p>

              <p className="hero-build">
                I build <WordSwap words={profile.typed} />
              </p>

              <p className="hero-summary">{profile.summary}</p>

              <div className="hero-actions">
                <a className="btn btn-primary" href={profile.resume} target="_blank" rel="noreferrer">
                  <Icon name="file" size={16} /> resume.pdf
                </a>
                <a className="btn" href={profile.github} target="_blank" rel="noreferrer">
                  <Icon name="github" size={16} /> GitHub
                </a>
                <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Icon name="linkedin" size={16} /> LinkedIn
                </a>
                <a className="btn btn-ghost" href="#contact">
                  Contact <Icon name="arrow-right" size={15} />
                </a>
              </div>

              <ul className="cert-strip" aria-label="Certifications">
                {profile.certLine.map((c) => (
                  <li key={c}>
                    <Icon name="shield" size={14} /> {c}
                  </li>
                ))}
              </ul>
            </div>

            <div className="hero-side">
              <Terminal onCopyEmail={copyEmail} />
              <p className="hero-hint mono" aria-hidden="true">
                <span className="hint-dot" /> psst: click anywhere on the grid to publish an event
              </p>
            </div>
          </div>
          <a className="scroll-cue mono" href="#about" aria-label="Scroll to about">
            scroll <Icon name="arrow-down" size={13} />
          </a>
        </section>

        {/* ── Telemetry ────────────────────────────────── */}
        <section className="telemetry" aria-label="At a glance">
          <div className="wrap">
            <dl className="stats">
              {stats.map((s) => (
                <div className="stat reveal" key={s.key}>
                  <dt className="stat-key mono">{s.key}</dt>
                  <dd className="stat-value">
                    <CountUp value={s.value} suffix={s.suffix} />
                  </dd>
                  <dd className="stat-label">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="marquee" aria-hidden="true">
            <div className="marquee-track">
              {[...marquee, ...marquee].map((m, i) => (
                <span key={i} className="marquee-item mono">
                  {m}
                  <span className="marquee-sep">◆</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── About ────────────────────────────────────── */}
        <Section
          id="about"
          index="01"
          name="about"
          cmd="cat about.md"
          title={
            <>
              I design backends for the day something upstream <em>fails</em>.
            </>
          }
        >
          <div className="about-grid">
            <div className="about-copy reveal">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <div className="edu">
                <h3 className="mini-head mono">// education</h3>
                <ul>
                  {about.education.map((e) => (
                    <li key={e.degree}>
                      <span className="edu-year mono">{e.year}</span>
                      <span>
                        <strong>{e.degree}</strong>
                        <span className="edu-school">{e.school}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <CodeWindow />
          </div>
        </Section>

        {/* ── Stack ────────────────────────────────────── */}
        <Section
          id="stack"
          index="02"
          name="stack"
          cmd="ls -la ./stack"
          title={
            <>
              A toolchain built for <em>production</em>, not demos.
            </>
          }
        >
          <div className="stack-grid">
            {stack.map((s, i) => (
              <article className="stack-card panel spot tilt reveal" key={s.path} style={{ '--i': i % 4 }}>
                <div className="stack-head">
                  <span className="stack-icon">
                    <Icon name={s.icon} size={18} />
                  </span>
                  <span className="stack-path mono">~/{s.path}</span>
                  <span className="stack-count mono">{String(s.items.length).padStart(2, '0')}</span>
                </div>
                <h3>{s.title}</h3>
                <ul className="chips">
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </Section>

        {/* ── Experience ───────────────────────────────── */}
        <Section
          id="experience"
          index="03"
          name="experience"
          cmd="git log --career --graph"
          title={
            <>
              <em>6+ years</em> of production commits.
            </>
          }
        >
          <ol className="gitlog">
            {experience.map((e) => (
              <li className="commit reveal" key={e.hash}>
                <div className="commit-rail" aria-hidden="true">
                  <span className="commit-dot" />
                </div>
                <article className="commit-card panel spot">
                  <div className="commit-meta mono">
                    <span className="hash">commit {e.hash}</span>
                    {e.ref && <span className={`ref${e.ref.startsWith('tag') ? ' ref-tag' : ''}`}>({e.ref})</span>}
                    <span className="date">
                      {[e.period, e.location, e.mode].filter(Boolean).join(' · ')}
                    </span>
                  </div>
                  <h3 className="commit-title">
                    {e.role} <span className="at">@</span> {e.company}
                  </h3>
                  <p className="commit-product">{e.product}</p>
                  <ul className="diff">
                    {e.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <div className="tags">
                    {e.tags.map((t) => (
                      <span className="tag" key={t}>
                        {t}
                      </span>
                    ))}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </Section>

        {/* ── Projects ─────────────────────────────────── */}
        <Section
          id="projects"
          index="04"
          name="projects"
          cmd="tree ./systems --depth 2"
          title={
            <>
              Systems I&apos;ve built, traced <em>end to end</em>.
            </>
          }
        >
          <Projects projects={projects} onZoom={setZoomed} />
        </Section>

        {/* ── Certifications ───────────────────────────── */}
        <Section
          id="certifications"
          index="05"
          name="certifications"
          cmd="verify --all"
          title={
            <>
              Credentials you can <em>verify</em>.
            </>
          }
        >
          <div className="cert-grid">
            {certifications.map((c, i) => (
              <a
                className="cert panel spot tilt reveal"
                key={c.name}
                href={c.url}
                target="_blank"
                rel="noreferrer"
                style={{ '--i': i }}
              >
                <div className="cert-top">
                  <span className="cert-mark mono">{c.mark}</span>
                  <span className="cert-status mono">
                    <span className="pulse" aria-hidden="true" /> active
                  </span>
                </div>
                <h3>{c.name}</h3>
                <dl className="cert-meta mono">
                  <div>
                    <dt>issuer</dt>
                    <dd>{c.issuer}</dd>
                  </div>
                  <div>
                    <dt>issued</dt>
                    <dd>{c.year}</dd>
                  </div>
                  {c.code && (
                    <div>
                      <dt>exam</dt>
                      <dd>{c.code}</dd>
                    </div>
                  )}
                </dl>
                <span className="cert-verify mono">
                  {c.verify} <Icon name="arrow-up-right" size={14} />
                </span>
              </a>
            ))}
          </div>
        </Section>

        {/* ── Contact ──────────────────────────────────── */}
        <Section
          id="contact"
          index="06"
          name="contact"
          cmd="ping nisha --open-to-work"
          title={
            <>
              Let&apos;s build something that <em>doesn&apos;t drop events</em>.
            </>
          }
        >
          <div className="contact-grid">
            <div className="contact-copy reveal">
              <p className="contact-lede">Open to Java backend, integration engineering, and full stack opportunities.</p>
              <p className="contact-sub">
                Email is the fastest way to reach me. LinkedIn works too.
              </p>
              <div className="contact-actions">
                <button type="button" className="btn btn-primary" onClick={copyEmail}>
                  <Icon name="copy" size={16} /> Copy email
                </button>
                <a className="btn" href={`mailto:${profile.email}`}>
                  <Icon name="mail" size={16} /> Send email
                </a>
                <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Icon name="linkedin" size={16} /> LinkedIn
                </a>
              </div>
            </div>

            <div className="term contact-term reveal">
              <div className="term-bar">
                <span className="dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="term-title">~/contact</span>
              </div>
              <pre className="term-body json">
                <span className="prompt">$</span> nisha --contact --format=json{'\n'}
                {'{\n'}
                {'  '}<span className="j-key">&quot;email&quot;</span>:{' '}
                <a className="j-str" href={`mailto:${profile.email}`}>&quot;{profile.email}&quot;</a>,{'\n'}
                {'  '}<span className="j-key">&quot;linkedin&quot;</span>:{' '}
                <a className="j-str" href={profile.linkedin} target="_blank" rel="noreferrer">&quot;{profile.linkedinLabel}&quot;</a>,{'\n'}
                {'  '}<span className="j-key">&quot;github&quot;</span>:{' '}
                <a className="j-str" href={profile.github} target="_blank" rel="noreferrer">&quot;{profile.githubLabel}&quot;</a>,{'\n'}
                {'  '}<span className="j-key">&quot;resume&quot;</span>:{' '}
                <a className="j-str" href={profile.resume} target="_blank" rel="noreferrer">&quot;/resume.pdf&quot;</a>,{'\n'}
                {'  '}<span className="j-key">&quot;open_to&quot;</span>: [{'\n'}
                {'    '}<span className="j-str">&quot;java backend&quot;</span>,{'\n'}
                {'    '}<span className="j-str">&quot;integration engineering&quot;</span>,{'\n'}
                {'    '}<span className="j-str">&quot;full stack&quot;</span>{'\n'}
                {'  ],\n'}
                {'  '}<span className="j-key">&quot;status&quot;</span>: <span className="j-bool">200</span>{'\n'}
                {'}'}
              </pre>
            </div>
          </div>
        </Section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner mono">
          <span>© {new Date().getFullYear()} Nisha Tamta</span>
          <span className="footer-dim">built with React + Vite · nishatamta.com</span>
          <button type="button" className="footer-cmd" onClick={() => setPaletteOpen(true)}>
            press <kbd>{MOD}K</kbd> for commands
          </button>
        </div>
      </footer>

      {/* ── Editor-style status bar ──────────────────────── */}
      <div className="statusbar mono">
        <span className="sb-item sb-branch">
          <Icon name="branch" size={12} /> main
        </span>
        <span className="sb-item">
          <span className="pulse" aria-hidden="true" /> open_to_work
        </span>
        <span className="sb-item sb-path">~/nishatamta.com/{active || 'home'}</span>
        <span className="sb-spacer" />
        <span className="sb-item">{Math.round(progress)}%</span>
        <span className="sb-item sb-hide">UTF-8</span>
        <span className="sb-item sb-hide">React 19</span>
        <button type="button" className="sb-item sb-btn" onClick={() => setPaletteOpen(true)}>
          {MOD}K commands
        </button>
      </div>

      {paletteOpen && <CommandPalette actions={actions} onClose={closePalette} />}
      {zoomed && <Lightbox image={zoomed} onClose={closeZoom} />}
      <div className={`toast mono${toast ? ' is-shown' : ''}`} role="status" aria-live="polite">
        <Icon name="check" size={14} /> {toast}
      </div>
    </>
  )
}
