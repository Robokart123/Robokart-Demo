import { MotionConfig } from 'framer-motion'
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
  return (
    <MotionConfig reducedMotion="user">
      <LightboxProvider>
        <Header />
        <main id="main">
          <Hero />
          <About />
          <Solutions />
          <Platforms />
          <Work />
          <Training />
          <Sectors />
          <Clients />
          <Gallery />
          <Contact />
        </main>
        <Footer />
        <FloatingActions />
      </LightboxProvider>
    </MotionConfig>
  )
}
