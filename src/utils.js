export const scrollToId = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

export const openUrl = (url) => window.open(url, '_blank', 'noopener,noreferrer')
