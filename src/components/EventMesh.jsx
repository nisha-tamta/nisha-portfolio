import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../hooks'

const STEP = 56
const PACKET_COLORS = ['195,245,60', '58,214,245', '155,140,255']

/**
 * Canvas "service mesh": a sparse Manhattan circuit of traces with event
 * packets routing across it. Junctions near the cursor light up.
 */
export default function EventMesh() {
  const canvasRef = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    let width = 0
    let height = 0
    let nodes = []
    let edges = []
    let neighbours = []
    let packets = []
    let staticLayer = null
    let ripples = []
    let raf = 0
    let visible = true
    const pointer = { x: -9999, y: -9999 }
    const BURST_COLOR = '226, 255, 150'

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const cols = Math.ceil(width / STEP) + 1
      const rows = Math.ceil(height / STEP) + 1
      nodes = []
      edges = []
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          nodes.push({ x: c * STEP + 12, y: r * STEP + 12 })
        }
      }
      neighbours = nodes.map(() => [])
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const i = r * cols + c
          if (c + 1 < cols && Math.random() < 0.42) edges.push([i, i + 1])
          if (r + 1 < rows && Math.random() < 0.3) edges.push([i, i + cols])
        }
      }
      edges.forEach(([a, b]) => {
        neighbours[a].push(b)
        neighbours[b].push(a)
      })

      // Pre-render traces + junction pads once.
      staticLayer = document.createElement('canvas')
      staticLayer.width = canvas.width
      staticLayer.height = canvas.height
      const s = staticLayer.getContext('2d')
      s.setTransform(dpr, 0, 0, dpr, 0, 0)
      s.strokeStyle = 'rgba(148, 163, 184, 0.075)'
      s.lineWidth = 1
      s.beginPath()
      edges.forEach(([a, b]) => {
        s.moveTo(nodes[a].x + 0.5, nodes[a].y + 0.5)
        s.lineTo(nodes[b].x + 0.5, nodes[b].y + 0.5)
      })
      s.stroke()
      s.fillStyle = 'rgba(148, 163, 184, 0.16)'
      nodes.forEach((n, i) => {
        if (neighbours[i].length >= 3) s.fillRect(n.x - 1.5, n.y - 1.5, 3, 3)
      })

      const count = Math.max(14, Math.round((width * height) / 22000))
      packets = Array.from({ length: count }, spawn)
      ripples = []
    }

    /** Publish an event at (x, y): packets fan out from the nearest junction. */
    const fire = (x, y) => {
      let best = -1
      let bestDist = Infinity
      nodes.forEach((n, i) => {
        if (!neighbours[i].length) return
        const d = (n.x - x) ** 2 + (n.y - y) ** 2
        if (d < bestDist) {
          bestDist = d
          best = i
        }
      })
      if (best < 0) return
      ripples.push({ x: nodes[best].x, y: nodes[best].y, t: 0 })
      neighbours[best].forEach((nb) => {
        for (let k = 0; k < 3; k += 1) {
          packets.push({ a: best, b: nb, t: 0, speed: 0.045 + k * 0.018, color: BURST_COLOR, trail: [], ttl: 6 + k * 2, burst: true })
        }
      })
    }

    function spawn() {
      const [a, b] = edges[Math.floor(Math.random() * edges.length)] || [0, 0]
      return {
        a,
        b,
        t: Math.random(),
        speed: 0.012 + Math.random() * 0.022,
        color: PACKET_COLORS[Math.random() < 0.6 ? 0 : Math.random() < 0.6 ? 1 : 2],
        trail: [],
      }
    }

    const advance = (p) => {
      p.t += p.speed
      if (p.t >= 1) {
        const options = neighbours[p.b].filter((n) => n !== p.a)
        const pool = options.length ? options : neighbours[p.b]
        if (!pool.length) {
          Object.assign(p, spawn(), { trail: [] })
          return
        }
        p.a = p.b
        p.b = pool[Math.floor(Math.random() * pool.length)]
        p.t = 0
        if (p.burst) {
          p.ttl -= 1
          if (p.ttl <= 0) p.dead = true
        }
      }
    }

    const draw = (animate) => {
      ctx.clearRect(0, 0, width, height)
      if (staticLayer) ctx.drawImage(staticLayer, 0, 0, width, height)

      // Junctions near the pointer light up.
      if (pointer.x > -999) {
        nodes.forEach((n, i) => {
          if (!neighbours[i].length) return
          const d = Math.hypot(n.x - pointer.x, n.y - pointer.y)
          if (d < 170) {
            const a = (1 - d / 170) * 0.85
            ctx.fillStyle = `rgba(195, 245, 60, ${a})`
            ctx.fillRect(n.x - 2, n.y - 2, 4, 4)
          }
        })
      }

      packets.forEach((p) => {
        if (animate) advance(p)
        const A = nodes[p.a]
        const B = nodes[p.b]
        if (!A || !B) return
        const x = A.x + (B.x - A.x) * p.t
        const y = A.y + (B.y - A.y) * p.t
        p.trail.push(x, y)
        if (p.trail.length > (p.burst ? 44 : 28)) p.trail.splice(0, 2)

        for (let i = 2; i < p.trail.length; i += 2) {
          const alpha = (i / p.trail.length) * 0.55
          ctx.strokeStyle = `rgba(${p.color}, ${alpha})`
          ctx.lineWidth = 1.5
          ctx.beginPath()
          ctx.moveTo(p.trail[i - 2] + 0.5, p.trail[i - 1] + 0.5)
          ctx.lineTo(p.trail[i] + 0.5, p.trail[i + 1] + 0.5)
          ctx.stroke()
        }
        const size = p.burst ? 4 : 3
        ctx.fillStyle = `rgba(${p.color}, 0.95)`
        ctx.shadowColor = `rgba(${p.color}, 0.9)`
        ctx.shadowBlur = p.burst ? 14 : 8
        ctx.fillRect(x - size / 2, y - size / 2, size, size)
        ctx.shadowBlur = 0
      })
      if (animate) packets = packets.filter((p) => !p.dead)

      // Expanding rings where events were published.
      ripples.forEach((r) => {
        if (animate) r.t += 0.013
        const radius = 6 + r.t * 170
        ctx.strokeStyle = `rgba(195, 245, 60, ${Math.max(0, 0.7 * (1 - r.t))})`
        ctx.lineWidth = 1.5
        ctx.beginPath()
        ctx.arc(r.x, r.y, radius, 0, Math.PI * 2)
        ctx.stroke()
        ctx.fillStyle = `rgba(226, 255, 150, ${Math.max(0, 1 - r.t * 2)})`
        ctx.fillRect(r.x - 4, r.y - 4, 8, 8)
      })
      ripples = ripples.filter((r) => r.t < 1)
    }

    const loop = () => {
      draw(true)
      raf = visible ? requestAnimationFrame(loop) : 0
    }

    build()
    if (reduced) {
      draw(false)
    } else {
      raf = requestAnimationFrame(loop)
    }

    const ro = new ResizeObserver(() => {
      build()
      if (reduced) draw(false)
    })
    ro.observe(canvas)

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible && !raf && !reduced) raf = requestAnimationFrame(loop)
    })
    io.observe(canvas)

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
      if (reduced) draw(false)
    }
    const onLeave = () => {
      pointer.x = -9999
      pointer.y = -9999
    }
    const onDown = (e) => {
      if (reduced || !(e.target instanceof Element)) return
      if (e.target.closest('a, button, input, label, .term, kbd')) return
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return
      fire(x, y)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown)
    document.addEventListener('pointerleave', onLeave)

    // Ambient traffic: an event gets published somewhere on the right side every few seconds.
    const ambient = reduced
      ? 0
      : setInterval(() => {
          if (!visible || document.hidden) return
          fire(width * (0.5 + Math.random() * 0.48), height * (0.08 + Math.random() * 0.84))
        }, 3600)

    return () => {
      cancelAnimationFrame(raf)
      clearInterval(ambient)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [reduced])

  return <canvas ref={canvasRef} className="mesh" aria-hidden="true" />
}
