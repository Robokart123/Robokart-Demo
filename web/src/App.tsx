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
