import { MotionConfig } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { DemoList } from './demo/DemoList'
import { LabDetail } from './demo/LabDetail'
import { Presentation } from './demo/Presentation'
import { DemoTeaser } from './sections/DemoTeaser'
import { useRoute } from './lib/route'
import { FloatingActions } from './components/FloatingActions'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { LightboxProvider } from './components/Lightbox'
import { About } from './sections/About'
import { Clients, Gallery, Sectors } from './sections/Clients'
import { Contact } from './sections/Contact'
import { Hero } from './sections/Hero'
import { Platforms } from './sections/Platforms'
import { Solutions } from './sections/Solutions'
import { Training, Work } from './sections/Work'

export default function App() {
  const route = useRoute()
  const prev = useRef(route)

  // Scroll handling when switching between the home page and the demo pages.
  useEffect(() => {
    const before = prev.current
    prev.current = route
    if (route.view === 'home') {
      document.title = 'Robokart — Robotics, STEM, AI, AR/VR & Astronomy Labs for Schools in India'
      if (before.view === 'home') return
      requestAnimationFrame(() => {
        const el = route.anchor ? document.getElementById(route.anchor) : null
        if (el) el.scrollIntoView({ behavior: 'instant' as ScrollBehavior }); else window.scrollTo({ top: 0 })
      })
      return
    }
    if (route.view === 'present') return
    // New page (not just a tab change on the same lab) → start at the top.
    if (!(before.view === 'lab' && route.view === 'lab' && before.labId === route.labId)) window.scrollTo({ top: 0 })
  }, [route])

  // Home page: Page Up / Page Down snap to the previous / next section (also works with presentation clickers).
  useEffect(() => {
    if (route.view !== 'home') return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'PageDown' && e.key !== 'PageUp') return
      if (/INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement).tagName)) return
      const header = 96
      const tops = [...document.querySelectorAll<HTMLElement>('main > section, main > div > section, footer')]
        .map((el) => {
          if (el.id === 'top') return 0
          const pad = Math.min(parseFloat(getComputedStyle(el).paddingTop) || 0, 96)
          return Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY + pad - header - 16))
        })
        .sort((x, y) => x - y)
      const y = window.scrollY
      const target = e.key === 'PageDown' ? tops.find((t) => t > y + 8) : [...tops].reverse().find((t) => t < y - 8)
      e.preventDefault()
      window.scrollTo({ top: target ?? (e.key === 'PageDown' ? document.body.scrollHeight : 0), behavior: 'smooth' })
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [route.view])

  if (route.view === 'present') {
    return <MotionConfig reducedMotion="user"><Presentation labId={route.labId} slide={route.slide} /></MotionConfig>
  }

  return (
    <MotionConfig reducedMotion="user">
      <LightboxProvider>
        <Header />
        <main id="main">
          {route.view === 'demo' && <DemoList />}
          {route.view === 'lab' && <LabDetail labId={route.labId} tab={route.tab} />}
          {route.view === 'home' && <>
          <Hero />
          <About />
          <Solutions />
          <DemoTeaser />
          <Platforms />
          <Work />
          <Training />
          <Sectors />
          <Clients />
          <Gallery />
          <Contact />
          </>}
        </main>
        <Footer />
        <FloatingActions />
      </LightboxProvider>
    </MotionConfig>
  )
}
