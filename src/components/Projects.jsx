import { useEffect, useState } from 'react'
import FlowDiagram from './FlowDiagram'
import Icon from './Icon'
import { useReducedMotion } from '../hooks'

const STATE_SEQUENCE = ['uploaded', 'processing', 'failed', 'processing', 'completed']

function StateMachineView({ id, flow }) {
  const reduced = useReducedMotion()
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (reduced) return undefined
    const timer = setInterval(() => setStep((s) => (s + 1) % STATE_SEQUENCE.length), 1300)
    return () => clearInterval(timer)
  }, [reduced])

  const active = reduced ? null : STATE_SEQUENCE[step]
  return (
    <>
      <div className="flow-scroll">
        <FlowDiagram id={id} flow={flow} activeId={active} />
      </div>
      <p className="view-caption">
        <span className="mono">current_state</span>{' '}
        <span className="state-pill">{active ? flow.nodes.find((n) => n.id === active).label : 'n/a'}</span>
        <span className="sep">·</span> transitions are idempotent, so a retried job never produces duplicate outputs
      </p>
    </>
  )
}

function ApiView({ view }) {
  return (
    <div className="api-view">
      <div className="api-line">
        <span className="method m-post">{view.endpoint.method}</span>
        <code>{view.endpoint.path}</code>
        <span className="api-ct">application/json</span>
      </div>
      <pre className="code-block">
        <span className="c-comment">{'// request body'}</span>
        {'\n'}
        {view.request}
      </pre>
      <table className="status-table">
        <thead>
          <tr>
            <th>status</th>
            <th>type</th>
            <th>meaning</th>
          </tr>
        </thead>
        <tbody>
          {view.responses.map((r) => (
            <tr key={r.status}>
              <td>
                <span className={`status s-${String(r.status)[0]}xx`}>{r.status}</span>
              </td>
              <td className="mono">{r.type}</td>
              <td>{r.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="view-caption">Every response carries a correlationId for end-to-end tracing.</p>
    </div>
  )
}

function EndpointsView({ view }) {
  return (
    <div className="api-view">
      <ul className="endpoint-list">
        {view.endpoints.map((e) => (
          <li key={`${e.method} ${e.path}`}>
            <span className={`method m-${e.method.toLowerCase()}`}>{e.method}</span>
            <code>{e.path}</code>
            <span className="endpoint-note">{e.note}</span>
          </li>
        ))}
      </ul>
      <p className="view-caption">
        Admin listener on <span className="mono">:8081</span>. Failed events stay replayable inside Salesforce&apos;s 72-hour
        replay window.
      </p>
    </div>
  )
}

function ProjectView({ project, view, onZoom }) {
  const viewId = `${project.id}-${view.id}`
  switch (view.type) {
    case 'flow':
      return (
        <>
          <div className="flow-scroll">
            <FlowDiagram id={viewId} flow={view.flow} />
          </div>
          <p className="view-caption">Simplified schematic · animated packets show the direction of data flow</p>
        </>
      )
    case 'states':
      return <StateMachineView id={viewId} flow={view.flow} />
    case 'image':
      return (
        <button type="button" className="diagram-btn" onClick={() => onZoom(view)}>
          <img src={view.src} alt={view.alt} loading="lazy" />
          <span className="zoom-hint">
            <Icon name="expand" size={14} /> click to expand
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

function ProjectCard({ project, onZoom }) {
  const [viewId, setViewId] = useState(project.views[0]?.id)
  const view = project.views.find((v) => v.id === viewId)

  return (
    <article className="project panel spot reveal" id={`project-${project.id}`}>
      <header className="window-bar">
        <span className="dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="window-path">{project.path}</span>
        <span className="window-code">{project.code}</span>
      </header>

      <div className="project-grid">
        <div className="project-info">
          <p className="project-kind">{project.kind}</p>
          <h3 className="project-title">{project.title}</h3>
          <p className="project-desc">{project.description}</p>
          {project.impact && (
            <p className="impact">
              <span className="impact-label">impact</span>
              {project.impact}
            </p>
          )}
          <ul className="check-list">
            {project.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <div className="tags">
            {project.tags.map((t) => (
              <span key={t} className="tag">
                {t}
              </span>
            ))}
          </div>
          <div className="project-actions">
            {project.repo ? (
              <a className="btn btn-primary" href={project.repo} target="_blank" rel="noreferrer">
                <Icon name="github" size={16} /> View on GitHub <Icon name="arrow-up-right" size={14} />
              </a>
            ) : (
              <span className="private-badge">
                <Icon name="lock" size={14} /> Private · work project
              </span>
            )}
          </div>
        </div>

        {view && (
          <div className="project-viz">
            <div className="tabs" role="tablist" aria-label={`${project.title} views`}>
              {project.views.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  role="tab"
                  aria-selected={v.id === viewId}
                  className={`tab${v.id === viewId ? ' is-active' : ''}`}
                  onClick={() => setViewId(v.id)}
                >
                  {v.label}
                </button>
              ))}
            </div>
            <div className="viz-panel" role="tabpanel">
              <ProjectView project={project} view={view} onZoom={onZoom} />
            </div>
          </div>
        )}
      </div>
    </article>
  )
}

export default function Projects({ projects, onZoom }) {
  return (
    <div className="projects">
      {projects.map((p) => (
        <ProjectCard key={p.id} project={p} onZoom={onZoom} />
      ))}
    </div>
  )
}
