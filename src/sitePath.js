export function getSitePathname() {
  const basePath = import.meta.env.BASE_URL.replace(/\/+$/, '') || '/'
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/'

  if (basePath !== '/' && pathname.startsWith(basePath)) {
    return pathname.slice(basePath.length) || '/'
  }

  return pathname
}

export function sitePath(path = '/') {
  const baseUrl = import.meta.env.BASE_URL
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path

  if (baseUrl === '/') {
    return `/${normalizedPath}`
  }

  const [route, hash] = normalizedPath.split('#')
  const normalizedRoute = route.replace(/\/+$/, '')

  if (!normalizedRoute) {
    return `${baseUrl}${hash ? `#${hash}` : ''}`
  }

  return `${baseUrl}?route=${encodeURIComponent(normalizedRoute)}${hash ? `#${hash}` : ''}`
}
