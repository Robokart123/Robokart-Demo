import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, MonitorPlay, Phone, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { company, nav } from '../content/company'
import { demoHref, useRoute } from '../lib/route'
import { cn, telHref } from '../lib/utils'
import { Logo } from './Logo'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [compact, setCompact] = useState(false)
  const route = useRoute()
  const onDemo = route.view !== 'home'
  const links = nav.filter((n) => !n.href.startsWith('#/'))

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 40)
    onScroll(); window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    if (onDemo) { setActive(''); return () => obs.disconnect() }
    links.forEach((n) => { const el = document.getElementById(n.href.slice(1)); if (el) obs.observe(el) })
    return () => obs.disconnect()
  }, [onDemo]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-6 focus:z-10 focus:rounded-lg focus:bg-surface focus:px-4 focus:py-2">Skip to content</a>
      <div className={cn('relative z-10 mx-auto flex max-w-7xl items-center justify-between rounded-full border px-3 py-2 pl-5 transition-all duration-500',
        compact || open ? 'border-glass-line bg-glass shadow-[0_8px_30px_-12px_rgba(0,0,0,0.25)] backdrop-blur-xl' : 'border-transparent bg-transparent')}>
        <a href="#top" aria-label="Robokart — back to top" onClick={() => setOpen(false)} className="shrink-0 transition hover:opacity-80 active:scale-95">
          <Logo className="h-9" />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-0.5">
            {links.map((n) => {
              const isActive = active === n.href.slice(1)
              return (
                <li key={n.href} className="relative">
                  {isActive && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-surface-2 ring-1 ring-line" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                  <a href={n.href} className={cn('group relative block rounded-full px-4 py-2 text-sm font-medium transition-colors', isActive ? 'text-fg' : 'text-muted hover:text-fg')}>
                    {n.label}
                    <span className="absolute inset-x-4 bottom-1 h-px origin-left scale-x-0 bg-brand-gradient transition-transform duration-300 group-hover:scale-x-100" />
                  </a>
                </li>
              )
            })}
            <li className="ml-1">
              <a href={demoHref()} data-ripple aria-current={onDemo ? 'page' : undefined}
                className={cn('inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-sm font-semibold transition', onDemo ? 'border-transparent bg-mint text-ink' : 'border-mint/60 text-fg hover:bg-mint hover:text-ink')}>
                <MonitorPlay className="h-4 w-4" /> Demo
              </a>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a href={telHref(company.contacts[0].phone)} aria-label={`Call ${company.contacts[0].phone}`} data-ripple className="icon-btn hidden md:grid xl:hidden"><Phone className="h-4 w-4" /></a>
          <a href={telHref(company.contacts[0].phone)} className="hidden items-center gap-2 px-2 text-sm font-medium text-muted transition hover:text-fg xl:flex">
            <Phone className="h-4 w-4" /> {company.contacts[0].phone}
          </a>
          <a href={demoHref()} data-ripple className="btn hidden !border !border-mint/60 !px-4 !py-2.5 text-sm sm:inline-flex lg:hidden"><MonitorPlay className="h-4 w-4" /> Demo</a>
          <ThemeToggle />
          <a href="#contact" data-ripple className="btn btn-primary hidden !py-2.5 sm:inline-flex">
            Plan a lab <ArrowUpRight className="h-4 w-4 transition duration-300 group-hover:rotate-45" />
          </a>
          <button onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} data-ripple className="icon-btn lg:hidden">
            <span className={cn('transition duration-300', open ? 'rotate-90' : '')}>{open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-menu" aria-label="Mobile" className="fixed inset-0 z-0 flex flex-col bg-bg/95 px-6 pb-10 pt-28 backdrop-blur-xl lg:hidden"
            initial={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }} animate={{ clipPath: 'circle(150% at calc(100% - 40px) 40px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }} transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}>
            <ul>
              {nav.map((n, i) => (
                <li key={n.href} className="animate-rise" style={{ animationDelay: `${0.08 + i * 0.05}s` }}>
                  <a href={n.href} onClick={() => setOpen(false)} className="group flex items-center justify-between border-b border-line py-4 font-display text-3xl font-medium">
                    {n.label} <ArrowUpRight className="h-6 w-6 text-brand transition group-hover:rotate-45" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-auto space-y-3">
              <a href={telHref(company.contacts[0].phone)} className="flex items-center gap-3 text-lg"><Phone className="h-5 w-5 text-brand" /> {company.contacts[0].phone}</a>
              <a href="#contact" onClick={() => setOpen(false)} data-ripple className="btn btn-primary w-full !py-4">Plan a lab <ArrowUpRight className="h-5 w-5" /></a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
