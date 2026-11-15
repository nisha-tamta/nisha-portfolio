import { useReducedMotion } from '../hooks'

const NODE_H = 54

function anchor(n, side, offset = 0) {
  const h = n.h ?? NODE_H
  switch (side) {
    case 'l':
      return [n.x, n.y + h / 2 + offset]
    case 't':
      return [n.x + n.w / 2 + offset, n.y]
    case 'b':
      return [n.x + n.w / 2 + offset, n.y + h]
    default:
      return [n.x + n.w, n.y + h / 2 + offset]
  }
}

const isHorizontal = (side) => side === 'l' || side === 'r'

function edgePath(edge, byId) {
  if (edge.d) return edge.d
  const fs = edge.fs ?? 'r'
  const ts = edge.ts ?? 'l'
  const [sx, sy] = anchor(byId[edge.from], fs, edge.fo)
  const [ex, ey] = anchor(byId[edge.to], ts, edge.to_o)

  if (isHorizontal(fs) && isHorizontal(ts)) {
    if (sy === ey) return `M${sx} ${sy} H${ex}`
    const mx = (sx + ex) / 2
    return `M${sx} ${sy} H${mx} V${ey} H${ex}`
  }
  if (!isHorizontal(fs) && !isHorizontal(ts)) {
    if (sx === ex) return `M${sx} ${sy} V${ey}`
    const my = (sy + ey) / 2
    return `M${sx} ${sy} V${my} H${ex} V${ey}`
  }
  if (isHorizontal(fs)) return `M${sx} ${sy} H${ex} V${ey}`
  return `M${sx} ${sy} V${ey} H${ex}`
}

/**
 * Schematic architecture diagram drawn in SVG. Event "packets" travel along
 * every edge via SMIL animateMotion (skipped when reduced motion is on).
 */
export default function FlowDiagram({ id, flow, activeId }) {
  const reduced = useReducedMotion()
  const byId = Object.fromEntries(flow.nodes.map((n) => [n.id, n]))

  return (
    <svg
      className="flow"
      viewBox={`0 0 ${flow.width} ${flow.height}`}
      role="img"
      aria-label={flow.label}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        {['default', 'warn', 'fail', 'store'].map((tone) => (
          <marker
            key={tone}
            id={`${id}-arrow-${tone}`}
            className={`flow-arrow tone-${tone}`}
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M0 0.5 L7.5 4 L0 7.5 Z" />
          </marker>
        ))}
      </defs>

      {flow.bands?.map((band) => (
        <g key={band.label} className="flow-band">
          <rect x={band.x} y={14} width={band.w} height={flow.height - 28} rx={10} />
          <text x={band.x + 10} y={32}>
            {band.label}
          </text>
        </g>
      ))}

      {flow.edges.map((edge, i) => {
        const pathId = `${id}-e${i}`
        const tone = edge.tone ?? 'default'
        const dur = edge.dur ?? 2.4
        return (
          <g key={pathId} className={`flow-edge tone-${tone}`}>
            <path
              id={pathId}
              d={edgePath(edge, byId)}
              className={edge.dashed ? 'is-dashed' : undefined}
              markerEnd={`url(#${id}-arrow-${tone})`}
            />
            {edge.label && (
              <text x={edge.lx} y={edge.ly} textAnchor={edge.anchor ?? 'start'} className="flow-edge-label">
                {edge.label}
              </text>
            )}
            {!reduced &&
              [0, 0.5].map((phase) => (
                <circle key={phase} r="2.6" className="flow-packet">
                  <animateMotion
                    dur={`${dur}s`}
                    begin={`-${((i * 0.37 + phase) * dur).toFixed(2)}s`}
                    repeatCount="indefinite"
                    rotate="auto"
                  >
                    <mpath href={`#${pathId}`} />
                  </animateMotion>
                </circle>
              ))}
          </g>
        )
      })}

      {flow.nodes.map((n) => {
        const h = n.h ?? NODE_H
        return (
          <g key={n.id} className={`flow-node tone-${n.tone}${activeId === n.id ? ' is-active' : ''}`}>
            <rect className="flow-node-box" x={n.x} y={n.y} width={n.w} height={h} rx={8} />
            <rect className="flow-node-tick" x={n.x} y={n.y + 12} width={2.5} height={h - 24} rx={1} />
            <text x={n.x + 12} y={n.y + 23} className="flow-node-label">
              {n.label}
            </text>
            <text x={n.x + 12} y={n.y + 40} className="flow-node-sub">
              {n.sub}
            </text>
            <circle className="flow-node-led" cx={n.x + n.w - 10} cy={n.y + 10} r={2.5} />
          </g>
        )
      })}
    </svg>
  )
}
