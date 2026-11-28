import { useCallback, useEffect, useRef, useState } from 'react'
import Home from './home/Home'
import Portfolio from './Portfolio'
import { useReducedMotion } from './hooks'
import { routeFor } from './utils'

const PATHS = { home: '/', portfolio: '/portfolio' }
const META = {
  home: {
    title: 'Nisha Tamta',
    theme: '#2a2a6e',
    canonical: 'https://www.nishatamta.com/',
  },
  portfolio: {
    title: 'Nisha Tamta | Technical Lead, Backend & Integration',
    theme: '#05070a',
    canonical: 'https://www.nishatamta.com/portfolio',
  },
}


function applyMeta(route) {
  const meta = META[route]
  document.documentElement.dataset.mode = route
  document.title = meta.title
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', meta.theme)
  let canonical = document.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.appendChild(canonical)
  }
  canonical.href = meta.canonical
}

/** Full-screen moment between the two worlds. */
function ModeTransition({ to, phase }) {
  return (
    <div className={`mode-tx to-${to} is-${phase}`} aria-hidden="true">
      {to === 'portfolio' ? (
        <div className="tx-boot">
          <span className="tx-scan" />
          <div className="tx-text">
            <p className="tx-title">booting work mode</p>
            <p className="tx-log">
              <span>[ ok ] clocking in</span>
              <span>[ ok ] loading case studies</span>
              <span>[ ok ] mounting /portfolio</span>
            </p>
          </div>
        </div>
      ) : (
        <div className="tx-sunrise">
          <p className="tx-hand">back to real life</p>
        </div>
      )}
    </div>
  )
}

export default function Root() {
  const reduced = useReducedMotion()
  const [route, setRoute] = useState(() => routeFor(window.location.pathname))
  const [transition, setTransition] = useState(null)
  const busy = useRef(false)

  useEffect(() => {
    applyMeta(route)
  }, [route])

  useEffect(() => {
    const onPop = () => setRoute(routeFor(window.location.pathname))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = useCallback(
    (to) => {
      if (to === route || busy.current) return
      const go = () => {
        window.history.pushState({}, '', PATHS[to])
        setRoute(to)
        window.scrollTo({ top: 0, behavior: 'instant' })
      }
      if (reduced) {
        go()
        return
      }
      busy.current = true
      setTransition({ to, phase: 'in' })
      setTimeout(() => {
        go()
        setTransition({ to, phase: 'out' })
      }, 950)
      setTimeout(() => {
        setTransition(null)
        busy.current = false
      }, 1600)
    },
    [route, reduced],
  )

  return (
    <>
      {route === 'portfolio' ? <Portfolio onNavigate={navigate} /> : <Home onNavigate={navigate} />}
      {transition && <ModeTransition to={transition.to} phase={transition.phase} />}
    </>
  )
}
