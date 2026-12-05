// Global micro-interactions: click ripples and cursor spotlights (no scroll-driven effects).
export function installEffects() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  document.addEventListener('pointerdown', (e) => {
    if (reduce) return
    const el = (e.target as HTMLElement).closest<HTMLElement>('[data-ripple]')
    if (!el) return
    const r = el.getBoundingClientRect()
    const size = Math.max(r.width, r.height)
    const span = document.createElement('span')
    span.className = 'ripple'
    span.style.width = span.style.height = `${size}px`
    span.style.left = `${e.clientX - r.left - size / 2}px`
    span.style.top = `${e.clientY - r.top - size / 2}px`
    el.appendChild(span)
    span.addEventListener('animationend', () => span.remove())
  })

  document.addEventListener('pointermove', (e) => {
    const el = (e.target as HTMLElement).closest<HTMLElement>('.spotlight')
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }, { passive: true })
}
