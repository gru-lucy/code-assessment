const API_BASE =
  typeof window !== 'undefined' && window.resumeBot?.apiBase
    ? window.resumeBot.apiBase
    : ''

export function apiUrl(path) {
  return `${API_BASE}${path}`
}

export function isDesktopApp() {
  return Boolean(typeof window !== 'undefined' && window.resumeBot?.isDesktop)
}
