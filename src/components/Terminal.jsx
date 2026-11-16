import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from '../hooks'
import { certifications, experience, profile, projects, sections, stack } from '../data'
import { openUrl, scrollToId } from '../utils'

/* ── Simulated event stream (shown until the visitor starts typing) ── */

const EVENTS = [
  ['ok', 'cdc', 'AccountChangeEvent UPDATE 001ak00002j5UxD → ERPNext PUT 200'],
  ['info', 'idem', 'key 48213_001ak00002j5UxD_UPDATE stored · ttl 7d'],
  ['ok', 'sqs', 'creative.uploaded msg 7f3a9c → λ render-thumbnail'],
  ['ok', 'λ', 'render-multi-res 1080p · 720p · 480p → s3://renditions'],
  ['info', 'state', 'creative#8841 PROCESSING → COMPLETED'],
  ['warn', 'idem', 'replayId 48214 already processed → skipped'],
  ['ok', 'api', 'POST /api/customers/sync 200 correlationId 3a7f2c1d'],
  ['err', 'erp', 'POST /Customer 409 conflict → recover via GET + PUT'],
  ['ok', 'evb', 'creative.completed → SNS · SES notify'],
  ['warn', 'dlq', 'parked ERP_CALL_FAILED · replay window 72h'],
  ['ok', 'admin', 'POST /api/admin/dlq/{key}/replay → removed from DLQ'],
  ['info', 'cron', '02:00 UTC reconcile → missing 0 · stale 2 · orphaned 1'],
  ['ok', 'sf', 'writeback ERP_Status__c = Synced · Last_ERP_Sync__c = now()'],
  ['info', 'state', 'creative#8842 PARTIALLY_FAILED → retry → PROCESSING'],
]
const GLYPH = { ok: '✓', info: '•', warn: '!', err: '✕' }
const STREAM_LINES = 9
const SHELL_LINES = 160
const CHIPS = ['help', 'whoami', 'projects', 'contact', 'sudo hire nisha']

const stamp = (offsetSeconds = 0) => new Date(Date.now() - offsetSeconds * 1000).toTimeString().slice(0, 8)
const logLine = (id, event, at = stamp()) => ({ id, kind: 'log', at, event })

/* ── Shell commands ─────────────────────────────────────────────── */

const current = experience[0]
const HELP = [
  ['whoami', 'who is nisha'],
  ['about', 'the short version'],
  ['experience', 'career log (alias: git log)'],
  ['projects', "systems i've built"],
  ['open <id>', 'jump to a project or section, e.g. open P-02'],
  ['stack', 'tools & tech'],
  ['certs', 'certifications'],
  ['contact', 'ways to reach me'],
  ['resume', 'open résumé (pdf)'],
  ['copy email', 'copy email to clipboard'],
  ['sudo hire nisha', ';)'],
  ['tail', 'resume the live event stream'],
  ['clear', 'clear the screen'],
  ['exit', 'log off to my personal site'],
]
const COMMANDS = [
  'help', 'whoami', 'about', 'experience', 'git', 'projects', 'open', 'stack', 'skills', 'certs', 'contact',
  'resume', 'github', 'linkedin', 'copy', 'email', 'sudo', 'tail', 'clear', 'ls', 'cat', 'pwd', 'date',
  'echo', 'history', 'ping', 'exit', 'home',
]

const out = (...parts) => ({ kind: 'out', parts })
const ok = (...parts) => ({ kind: 'ok', parts })
const err = (...parts) => ({ kind: 'err', parts })
const dim = (...parts) => ({ kind: 'dim', parts })
const cmdLink = (text, cmd = text) => ({ t: text, cmd })

function findTarget(arg) {
  const q = arg.toLowerCase()
  const project = projects.find((p) => p.code.toLowerCase() === q || p.id === q)
  if (project) return { id: `project-${project.id}`, label: `${project.code} ${project.title}` }
  const section = sections.find((s) => s.id === q || s.label === q)
  if (section) return { id: section.id, label: section.label }
  return null
}

const aboutLines = () => [out(profile.summary)]
const contactLines = () => [
  out({ t: 'email    ', c: 't-key' }, { t: profile.email, href: `mailto:${profile.email}` }),
  out({ t: 'linkedin ', c: 't-key' }, { t: profile.linkedinLabel, href: profile.linkedin }),
  out({ t: 'github   ', c: 't-key' }, { t: profile.githubLabel, href: profile.github }),
  dim('tip: ', cmdLink('copy email'), ' · ', cmdLink('sudo hire nisha')),
]
const stackLines = () =>
  stack.map((s) => out({ t: s.title.padEnd(23, ' '), c: 't-key' }, s.items.join(', ')))

function execute(cmd, args, ctx) {
  const rest = args.join(' ')
  switch (cmd) {
    case 'help':
      return [
        dim('available commands (click any):'),
        ...HELP.map(([name, desc]) =>
          out(cmdLink(name, name.replace(' <id>', '')), ' '.repeat(Math.max(1, 17 - name.length)), { t: desc, c: 't-dim' }),
        ),
      ]
    case 'whoami':
      return [
        ok(profile.name),
        out({ t: current.role, c: 't-key' }, ' @ ', current.company),
        out(profile.roles.join(' / ')),
        dim('6+ yrs · Java · Spring Boot · AWS · MuleSoft · Salesforce · React'),
      ]
    case 'about':
      return aboutLines()
    case 'git':
      if (args[0] !== 'log') return [err(`git: '${rest}' is not a git command here. try `, cmdLink('git log'))]
    // falls through
    case 'experience':
      return experience.map((e) =>
        out({ t: `${e.hash} `, c: 't-hash' }, { t: `${e.period.padEnd(18, ' ')}`, c: 't-dim' }, `${e.role} @ ${e.company}`),
      )
    case 'projects':
      return [
        ...projects.map((p) => out(cmdLink(p.code, `open ${p.code}`), `  ${p.title}`)),
        dim('tip: ', cmdLink('open P-01'), ' jumps to a project'),
      ]
    case 'open': {
      if (!args[0]) return [err('usage: open <P-01 | about | projects | contact …>')]
      const target = findTarget(args[0])
      if (!target) return [err(`open: no such project or section: ${args[0]}`)]
      ctx.later(() => scrollToId(target.id), 350)
      return [ok(`→ jumping to ${target.label}`)]
    }
    case 'stack':
    case 'skills':
      return stackLines()
    case 'certs':
      return certifications.map((c) => out({ t: '✓ ', c: 't-ok' }, `${c.name} `, { t: `(${c.year}) `, c: 't-dim' }, { t: 'verify ↗', href: c.url }))
    case 'contact':
      return contactLines()
    case 'resume':
      ctx.later(() => openUrl(profile.resume), 250)
      return [ok('→ opening resume.pdf ↗')]
    case 'github':
      ctx.later(() => openUrl(profile.github), 250)
      return [ok(`→ opening ${profile.githubLabel} ↗`)]
    case 'linkedin':
      ctx.later(() => openUrl(profile.linkedin), 250)
      return [ok(`→ opening ${profile.linkedinLabel} ↗`)]
    case 'email':
    case 'copy':
      if (cmd === 'copy' && args[0] !== 'email') return [err('usage: copy email')]
      ctx.copyEmail()
      return [ok(`✓ copied ${profile.email}`)]
    case 'sudo':
      if (/hire/.test(rest)) {
        ctx.later(() => scrollToId('contact'), 1600)
        return [
          dim('[sudo] password for recruiter: ••••••••'),
          ok('✓ access granted'),
          out('initiating hiring workflow… idempotency key ', { t: `hire_nisha_${Date.now().toString(36)}`, c: 't-hash' }),
          ok('✓ 200 OK · routing you to contact'),
        ]
      }
      return [err('visitor is not in the sudoers file. this incident will be reported.'), dim('(try ', cmdLink('sudo hire nisha'), ')')]
    case 'ls':
      return [out({ t: 'about.md  experience/  projects/  stack.json  certs/  resume.pdf  contact.sh', c: 't-key' })]
    case 'cat': {
      const file = args[0] ?? ''
      if (file === 'about.md') return aboutLines()
      if (file === 'stack.json') return stackLines()
      if (file === 'contact.sh') return contactLines()
      if (file === 'resume.pdf') return [err('cat: resume.pdf: binary file. try ', cmdLink('resume'))]
      return [err(`cat: ${file || '(missing file)'}: no such file`)]
    }
    case 'pwd':
      return [out('/home/visitor/nishatamta.com')]
    case 'date':
      return [out(new Date().toString())]
    case 'echo':
      return [out(rest)]
    case 'history':
      return ctx.history.length ? ctx.history.map((h, i) => out({ t: `${String(i + 1).padStart(3, ' ')}  `, c: 't-dim' }, h)) : [dim('(empty)')]
    case 'ping':
      return [ok('PONG · nisha is reachable'), dim('try ', cmdLink('contact'))]
    case 'rm':
      return [err('rm: permission denied. this system is read-only and every write is idempotent.')]
    case 'exit':
    case 'logout':
    case 'home':
      ctx.later(ctx.exit, 1100)
      return [dim('logging off…'), ok('see you at sunset ☀')]
    case 'hi':
    case 'hello':
      return [out('hey there. type ', cmdLink('help'), ' to look around')]
    default:
      return [err(`command not found: ${cmd}`), dim('type ', cmdLink('help'), ' for a list')]
  }
}

/* ── Component ──────────────────────────────────────────────────── */

function Parts({ parts, onCommand }) {
  return parts.map((p, i) => {
    if (typeof p === 'string') return <span key={i}>{p}</span>
    if (p.cmd)
      return (
        <button key={i} type="button" className="t-cmd" onClick={() => onCommand(p.cmd)}>
          {p.t}
        </button>
      )
    if (p.href)
      return (
        <a key={i} className="t-link" href={p.href} target={p.href.startsWith('mailto:') ? undefined : '_blank'} rel="noreferrer">
          {p.t}
        </a>
      )
    return (
      <span key={i} className={p.c}>
        {p.t}
      </span>
    )
  })
}

export default function Terminal({ onCopyEmail, onExit }) {
  const reduced = useReducedMotion()
  const [mode, setMode] = useState('stream')
  const [lines, setLines] = useState(() => EVENTS.slice(0, 5).map((e, i) => logLine(i, e, stamp((5 - i) * 2))))
  const [input, setInput] = useState('')
  const [history, setHistory] = useState([])
  const [cursor, setCursor] = useState(-1)
  const idRef = useRef(1000)
  const eventRef = useRef(5)
  const bodyRef = useRef(null)
  const inputRef = useRef(null)

  const nextId = () => {
    idRef.current += 1
    return idRef.current
  }

  // Simulated stream until the visitor takes over.
  useEffect(() => {
    if (reduced || mode !== 'stream') return undefined
    const timer = setInterval(() => {
      const event = EVENTS[eventRef.current % EVENTS.length]
      eventRef.current += 1
      idRef.current += 1
      const line = logLine(idRef.current, event)
      setLines((prev) => [...prev, line].slice(-STREAM_LINES))
    }, 1400)
    return () => clearInterval(timer)
  }, [reduced, mode])

  // Keep the newest output in view.
  useEffect(() => {
    const body = bodyRef.current
    if (body) body.scrollTop = body.scrollHeight
  }, [lines])

  const enterShell = () => {
    if (mode === 'shell') return
    setMode('shell')
    setLines((prev) => [
      ...prev.slice(-3),
      { id: nextId(), kind: 'dim', parts: ['— stream paused. you have a shell now. type ', cmdLink('help'), ' —'] },
    ])
  }

  const run = (raw) => {
    const cmdline = raw.trim()
    enterShell()
    setInput('')
    setCursor(-1)
    const echo = { id: nextId(), kind: 'in', text: cmdline }
    if (!cmdline) {
      setLines((prev) => [...prev, echo].slice(-SHELL_LINES))
      return
    }
    const nextHistory = [...history, cmdline]
    setHistory(nextHistory)
    const [cmd, ...args] = cmdline.split(/\s+/)
    const name = cmd.toLowerCase()

    if (name === 'clear') {
      setLines([])
      return
    }
    if (name === 'tail') {
      setLines((prev) => [...prev, echo, { id: nextId(), kind: 'ok', parts: ['→ resuming event stream…'] }].slice(-STREAM_LINES))
      setMode('stream')
      return
    }

    const ctx = {
      history: nextHistory,
      copyEmail: onCopyEmail,
      exit: onExit ?? (() => {}),
      later: (fn, ms) => setTimeout(fn, reduced ? 0 : ms),
    }
    const output = execute(name, args, ctx).map((l) => ({ ...l, id: nextId() }))
    setLines((prev) => [...prev, echo, ...output].slice(-SHELL_LINES))
  }

  const onKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      run(input)
    } else if (e.key === 'ArrowUp' && history.length) {
      e.preventDefault()
      const idx = cursor === -1 ? history.length - 1 : Math.max(0, cursor - 1)
      setCursor(idx)
      setInput(history[idx])
    } else if (e.key === 'ArrowDown' && cursor !== -1) {
      e.preventDefault()
      const idx = cursor + 1
      if (idx >= history.length) {
        setCursor(-1)
        setInput('')
      } else {
        setCursor(idx)
        setInput(history[idx])
      }
    } else if (e.key === 'Tab' && input.trim()) {
      e.preventDefault()
      const [first, ...more] = input.trimStart().split(/\s+/)
      if (more.length === 0) {
        const matches = COMMANDS.filter((c) => c.startsWith(first.toLowerCase()))
        if (matches.length === 1) setInput(`${matches[0]} `)
        else if (matches.length > 1) setLines((prev) => [...prev, { id: nextId(), kind: 'dim', parts: [matches.join('  ')] }])
      } else if (first === 'open' && more.length === 1) {
        const targets = [...projects.map((p) => p.code), ...sections.map((s) => s.id)]
        const matches = targets.filter((t) => t.toLowerCase().startsWith(more[0].toLowerCase()))
        if (matches.length === 1) setInput(`open ${matches[0]}`)
      }
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault()
      setLines([])
    }
  }

  const shell = mode === 'shell'

  return (
    <div
      className={`term hero-term${shell ? ' is-shell' : ''}`}
      onMouseUp={() => {
        // Desktop convenience: clicking the terminal focuses the prompt (never on touch, to avoid the keyboard).
        if (!window.matchMedia('(pointer: fine)').matches) return
        if (!window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true })
      }}
    >
      <div className="term-bar">
        <span className="dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="term-title">visitor@nishatamta: ~</span>
        <span className="term-live">
          <span className="pulse" aria-hidden="true" /> {shell ? 'interactive' : 'live · simulated'}
        </span>
      </div>

      <div className="term-body" ref={bodyRef} aria-live={shell ? 'polite' : 'off'}>
        <div className="term-stack">
          {!shell && (
            <div className="term-cmd" aria-hidden="true">
              <span className="prompt">$</span> tail -f pipelines/*.log --follow
            </div>
          )}
          {lines.map((line) => {
            if (line.kind === 'log') {
              const [level, src, msg] = line.event
              return (
                <div key={line.id} className={`term-line lvl-${level}`} aria-hidden="true">
                  <span className="t-at">{line.at}</span>
                  <span className="t-src">{src.padEnd(5, ' ')}</span>
                  <span className="t-glyph">{GLYPH[level]}</span>
                  <span className="t-msg">{msg}</span>
                </div>
              )
            }
            if (line.kind === 'in') {
              return (
                <div key={line.id} className="t-row t-in">
                  <span className="prompt">❯</span>
                  {line.text}
                </div>
              )
            }
            return (
              <div key={line.id} className={`t-row t-${line.kind}`}>
                <Parts parts={line.parts} onCommand={run} />
              </div>
            )
          })}
          <label className="term-input">
            <span className="prompt">❯</span>
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKeyDown}
              onFocus={enterShell}
              placeholder={shell ? '' : 'type help, or tap a command below'}
              aria-label="Terminal: type a command such as help"
              spellCheck="false"
              autoCapitalize="off"
              autoComplete="off"
              autoCorrect="off"
              enterKeyHint="go"
            />
          </label>
        </div>
      </div>

      <div className="term-chips" aria-label="Quick commands">
        {CHIPS.map((c) => (
          <button key={c} type="button" className="term-chip" onClick={() => run(c)}>
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}
