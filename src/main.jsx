import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './modes.css'
import Root from './Root.jsx'
import { routeFor } from './utils'

// Set the theme before first paint so neither world flashes the other's colors.
document.documentElement.dataset.mode = routeFor(window.location.pathname)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
