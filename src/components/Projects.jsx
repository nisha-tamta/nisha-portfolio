import { useEffect, useState } from 'react'
import FlowDiagram from './FlowDiagram'
import Icon from './Icon'
import { useReducedMotion } from '../hooks'

/* ── Diagram views ──────────────────────────────────────────────── */

const STATE_SEQUENCE = ['uploaded', 'processing', 'failed', 'processing', 'completed']

function StateMachineView({ id, flow }) {
  const reduced = useReducedMotion()
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (reduced) return undefined
    const timer = setInterval(() => setStep((s) => (s + 1) % STATE_SEQUENCE.length), 1600)
    return () => clearInterval(timer)
  }, [reduced])

  const active = reduced ? null : STATE_SEQUENCE[step]
  return (
    <>
      <p className="wk-swipe" aria-hidden="true">
        Swipe to see the full diagram <Icon name="arrow-right" size={12} />
      </p>
      <div className="flow-scroll">
        <FlowDiagram id={id} flow={flow} activeId={active} />
      </div>
      <p className="wk-caption">Transitions are idempotent, so a retried job never produces duplicate outputs.</p>
    </>
  )
}

function ApiView({ view }) {
  return (
    <div className="wk-api">
      <p className="wk-api-line">
        <span className="wk-method m-post">{view.endpoint.method}</span>
        <code>{view.endpoint.path}</code>
      </p>
      <pre className="wk-code">{view.request}</pre>
      <table className="wk-table">
        <thead>
          <tr>
            <th>Status</th>
            <th>Type</th>
            <th>Meaning</th>
          </tr>
        </thead>
        <tbody>
          {view.responses.map((r) => (
            <tr key={r.status}>
              <td>
                <span className={`wk-status s-${String(r.status)[0]}xx`}>{r.status}</span>
              </td>
              <td className="wk-mono">{r.type}</td>
              <td>{r.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="wk-caption">Every response carries a correlationId for end-to-end tracing.</p>
    </div>
  )
}

function EndpointsView({ view }) {
  return (
    <div className="wk-api">
      <ul className="wk-endpoints">
        {view.endpoints.map((e) => (
          <li key={`${e.method} ${e.path}`}>
            <span className={`wk-method m-${e.method.toLowerCase()}`}>{e.method}</span>
            <code>{e.path}</code>
            <span className="wk-endpoint-note">{e.note}</span>
          </li>
        ))}
      </ul>
      <p className="wk-caption">Failed events stay replayable inside Salesforce&apos;s 72-hour replay window.</p>
    </div>
  )
}

function ProjectView({ project, view, onZoom }) {
  const viewId = `${project.id}-${view.id}`
  switch (view.type) {
    case 'flow':
      return (
        <>
          <p className="wk-swipe" aria-hidden="true">
            Swipe to see the full diagram <Icon name="arrow-right" size={12} />
          </p>
          <div className="flow-scroll">
            <FlowDiagram id={viewId} flow={view.flow} />
          </div>
          <p className="wk-caption">Simplified schematic. Moving dots show the direction of data flow.</p>
        </>
      )
    case 'states':
      return <StateMachineView id={viewId} flow={view.flow} />
    case 'image':
      return (
        <button type="button" className="wk-diagram-btn" onClick={() => onZoom(view)} aria-label={`${view.alt}. Open larger`}>
          <img src={view.src} alt="" loading="lazy" />
          <span className="wk-diagram-hint">
            <Icon name="expand" size={14} /> Expand
          </span>
        </button>
      )
    case 'api':
      return <ApiView view={view} />
    case 'endpoints':
      return <EndpointsView view={view} />
    default:
      return null
  }
}

function Diagrams({ project, onZoom }) {
  const [viewId, setViewId] = useState(project.views[0]?.id)
  const view = project.views.find((v) => v.id === viewId)
  if (!view) return null
  return (
    <figure className="wk-viz">
      <div className="wk-tabs" role="tablist" aria-label={`${project.title}: diagrams`}>
        {project.views.map((v) => (
          <button
            key={v.id}
            type="button"
            role="tab"
            aria-selected={v.id === viewId}
            className={`wk-tab${v.id === viewId ? ' is-active' : ''}`}
            onClick={() => setViewId(v.id)}
          >
            {v.label}
          </button>
        ))}
      </div>
      <div className="wk-viz-panel" role="tabpanel">
        <ProjectView project={project} view={view} onZoom={onZoom} />
      </div>
    </figure>
  )
}

/* ── Case study ─────────────────────────────────────────────────── */

function CaseStudy({ project, index, onZoom }) {
  const hasViz = project.views.length > 0
  const meta = [
    ['Role', project.role],
    ['When', project.period],
    ['Team', project.team],
  ].filter(([, v]) => v)

  return (
    <article className={`wk-case reveal${hasViz ? '' : ' no-viz'}`} id={`project-${project.id}`}>
      <header className="wk-case-head">
        <p className="wk-case-org">
          <span className="wk-case-n">{String(index + 1).padStart(2, '0')}</span>
          {project.org}
        </p>
        <h3 className="wk-case-title">{project.title}</h3>
        <p className="wk-case-summary">{project.description}</p>
        <dl className="wk-case-meta">
          {meta.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
          <div className="wk-case-stack">
            <dt>{project.tagsLabel ?? 'Stack'}</dt>
            <dd>{project.tags.join(' · ')}</dd>
          </div>
        </dl>
      </header>

      {project.metrics?.length > 0 && (
        <dl className="wk-metrics">
          {project.metrics.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="wk-case-body">
        {hasViz && <Diagrams project={project} onZoom={onZoom} />}

        <div className="wk-case-text">
          <div className="wk-case-col">
            {project.problem && (
              <section>
                <h4 className="wk-h4">The problem</h4>
                <p>{project.problem}</p>
              </section>
            )}
            <section>
              <h4 className="wk-h4">{hasViz ? 'What I built' : 'What I own'}</h4>
              <ul className="wk-bullets">
                {project.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </section>
          </div>
          <div className="wk-case-col">
            {project.decisions?.length > 0 && (
              <section>
                <h4 className="wk-h4">Key decisions</h4>
                <ul className="wk-decisions">
                  {project.decisions.map((d) => (
                    <li key={d.choice}>
                      <strong>{d.choice}</strong>
                      <span>{d.why}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
            {project.outcome && (
              <section className="wk-outcome">
                <h4 className="wk-h4">Outcome</h4>
                <p>{project.outcome}</p>
              </section>
            )}
            <p className="wk-case-link">
              {project.repo ? (
                <a href={project.repo} target="_blank" rel="noreferrer">
                  <Icon name="github" size={15} /> Source on GitHub <Icon name="arrow-up-right" size={13} />
                </a>
              ) : (
                <span>
                  <Icon name="lock" size={14} /> Private work project
                </span>
              )}
            </p>
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Projects({ projects, onZoom }) {
  return (
    <div className="wk-cases">
      {projects.map((p, i) => (
        <CaseStudy key={p.id} project={p} index={i} onZoom={onZoom} />
      ))}
    </div>
  )
}
