import { useEffect, useState } from 'react'
import { useReducedMotion } from '../hooks'

// Illustrative events modelled on the pipelines in the Projects section.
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
const MAX_LINES = 9

function stamp(offsetSeconds = 0) {
  const d = new Date(Date.now() - offsetSeconds * 1000)
  return d.toTimeString().slice(0, 8)
}

function initialLines() {
  return EVENTS.slice(0, 5).map((e, i) => ({ id: i, at: stamp((5 - i) * 2), event: e }))
}

export default function LiveTerminal() {
  const reduced = useReducedMotion()
  const [lines, setLines] = useState(initialLines)

  useEffect(() => {
    if (reduced) return undefined
    let counter = 5
    const timer = setInterval(() => {
      const event = EVENTS[counter % EVENTS.length]
      const line = { id: counter, at: stamp(), event }
      counter += 1
      setLines((prev) => [...prev, line].slice(-MAX_LINES))
    }, 1400)
    return () => clearInterval(timer)
  }, [reduced])

  return (
    <div className="term" role="img" aria-label="Simulated event log streaming from the pipelines described in the projects section">
      <div className="term-bar">
        <span className="dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="term-title">nisha@prod: ~/event-stream</span>
        <span className="term-live">
          <span className="pulse" aria-hidden="true" /> live · simulated
        </span>
      </div>
      <div className="term-body" aria-hidden="true">
        <div className="term-cmd">
          <span className="prompt">$</span> tail -f pipelines/*.log --follow
        </div>
        {lines.map(({ id, at, event: [level, src, msg] }) => (
          <div key={id} className={`term-line lvl-${level}`}>
            <span className="t-at">{at}</span>
            <span className="t-src">{src.padEnd(5, ' ')}</span>
            <span className="t-glyph">{GLYPH[level]}</span>
            <span className="t-msg">{msg}</span>
          </div>
        ))}
        <div className="term-cursor">
          <span className="prompt">$</span>
          <span className="block-caret" />
        </div>
      </div>
      <div className="term-foot" aria-hidden="true">
        <span>3 pipelines</span>
        <span>idempotent</span>
        <span>replayable</span>
        <span className="ok">dlq: monitored</span>
      </div>
    </div>
  )
}
