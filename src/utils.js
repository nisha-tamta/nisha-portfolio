export const scrollToId = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

export const openUrl = (url) => window.open(url, '_blank', 'noopener,noreferrer')

/** Which world a URL path belongs to. */
export const routeFor = (path) =>
  /^\/portfolio\/?$/.test(path) || path.startsWith('/portfolio/') ? 'portfolio' : 'home'
