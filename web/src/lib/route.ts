import { useEffect, useState } from 'react'

/**
 * Tiny hash router so the same build works on any web host and inside the Electron app (file://).
 *   #/demo                     → labs listing
 *   #/demo/<lab-id>[/<tab>]    → lab detail page
 *   anything else (#about …)   → home page, scrolled to that section
 */
export type Route =
  | { view: 'home'; anchor: string }
  | { view: 'demo' }
  | { view: 'lab'; labId: string; tab: string }
  | { view: 'present'; labId: string; slide: number }

export function parseHash(hash: string): Route {
  const h = decodeURIComponent(hash.replace(/^#/, ''))
  if (h.startsWith('/present/')) {
    const [, , labId, n] = h.split('/')
    return { view: 'present', labId, slide: Math.max(0, (parseInt(n, 10) || 1) - 1) }
  }
  if (h.startsWith('/demo')) {
    const [, , labId, tab] = h.split('/')
    return labId ? { view: 'lab', labId, tab: tab || 'videos' } : { view: 'demo' }
  }
  return { view: 'home', anchor: h }
}

export const demoHref = (labId?: string, tab?: string) => `#/demo${labId ? `/${labId}` : ''}${tab ? `/${tab}` : ''}`

/** Full-screen slideshow for a lab. Slide numbers in the URL start at 1. */
export const presentHref = (labId: string, slide = 1) => `#/present/${labId}/${slide}`

/** Opens the slideshow and asks the browser / desktop app for full screen (needs a click to be allowed). */
export function startPresentation(labId: string) {
  try { if (!document.fullscreenElement) void document.documentElement.requestFullscreen?.().catch(() => {}) } catch { /* not allowed */ }
  window.location.hash = presentHref(labId)
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash))
  useEffect(() => {
    const on = () => setRoute(parseHash(window.location.hash))
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}
