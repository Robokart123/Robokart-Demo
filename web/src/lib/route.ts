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

export function parseHash(hash: string): Route {
  const h = decodeURIComponent(hash.replace(/^#/, ''))
  if (h.startsWith('/demo')) {
    const [, , labId, tab] = h.split('/')
    return labId ? { view: 'lab', labId, tab: tab || 'videos' } : { view: 'demo' }
  }
  return { view: 'home', anchor: h }
}

export const demoHref = (labId?: string, tab?: string) => `#/demo${labId ? `/${labId}` : ''}${tab ? `/${tab}` : ''}`

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash))
  useEffect(() => {
    const on = () => setRoute(parseHash(window.location.hash))
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}
