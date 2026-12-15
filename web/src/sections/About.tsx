import { RotateCw } from 'lucide-react'
import { useState } from 'react'
import { Media } from '../components/Media'
import { SectionHeading } from '../components/SectionHeading'
import { about, company, purpose } from '../content/company'
import { useHoverPlay } from '../hooks/useHoverPlay'
import { Icon } from '../lib/icons'
import { cn } from '../lib/utils'

function VideoTile({ video, alt, label, className }: { video: string; alt: string; label: string; className?: string }) {
  const hp = useHoverPlay()
  return (
    <figure {...hp.bind} tabIndex={0} className={cn('glow tile group relative overflow-hidden rounded-[28px] border border-line', className)} aria-label={alt}>
      <Media video={video} alt={alt} videoRef={hp.ref} playing={hp.playing} className="absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      <figcaption className="absolute bottom-4 left-4 translate-y-1 text-sm font-medium text-white opacity-90 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">{label}</figcaption>
    </figure>
  )
}

function FlipCard({ i, icon, title, text }: { i: number; icon: string; title: string; text: string }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <li className="[perspective:1200px]">
      <button onClick={() => setFlipped((f) => !f)} aria-pressed={flipped} aria-label={`${title}: ${text}`}
        className="group relative block h-60 w-full text-left transition-transform duration-700 [transform-style:preserve-3d] [transition-timing-function:var(--ease-out-expo)] active:scale-[0.97]"
        style={{ transform: flipped ? 'rotateY(180deg)' : 'none' }}>
        <span className="spotlight glow card absolute inset-0 flex flex-col p-6 [backface-visibility:hidden]">
          <span className="flex items-center justify-between font-display text-sm text-muted">
            0{i + 1}
            <RotateCw className="h-4 w-4 opacity-0 transition duration-500 group-hover:rotate-180 group-hover:opacity-60" />
          </span>
          <span className="mt-auto grid h-12 w-12 place-items-center rounded-2xl bg-surface-2 text-brand ring-1 ring-line transition duration-500 group-hover:-rotate-6 group-hover:scale-110 group-hover:bg-brand group-hover:text-white">
            <Icon name={icon} className="h-6 w-6" />
          </span>
          <span className="mt-4 text-lg font-semibold leading-snug">{title}</span>
          <span className="mt-1 text-xs text-muted">Tap to read more</span>
        </span>
        <span className="absolute inset-0 flex flex-col justify-center rounded-[28px] bg-brand-gradient p-6 text-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <span className="font-display text-lg font-semibold">{title}</span>
          <span className="mt-2 text-sm leading-relaxed text-white/90">{text}</span>
        </span>
      </button>
    </li>
  )
}

export function About() {
  return (
    <section id="about" className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-4 lg:grid-cols-12 lg:grid-rows-[auto_auto]">
          <div className="card spotlight p-8 sm:p-10 lg:col-span-7 lg:row-span-2">
            <SectionHeading eyebrow="About Robokart" title={about.heading} />
            <div className="mt-7 space-y-4 text-[1.02rem] leading-relaxed text-muted">
              {about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
            </div>
            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Technology areas">
              {about.topics.map((t) => <li key={t} className="chip">{t}</li>)}
            </ul>
          </div>
          <VideoTile video="astro-teacher" alt="Teacher-led activity in a Robokart astronomy lab" label="Astronomy lab · Uttar Pradesh" className="min-h-[260px] lg:col-span-5" />
          <div className="grid grid-cols-2 gap-4 lg:col-span-5">
            <div className="card flex min-h-[200px] flex-col overflow-hidden">
              <div className="relative min-h-[120px] flex-1 overflow-hidden">
                <video src="video/robokart-logo-intro-light.mp4" poster="video/robokart-logo-intro-light.jpg" muted loop autoPlay playsInline aria-label="Robokart logo animation" className="absolute inset-0 h-full w-full object-cover dark:hidden" />
                <video src="video/robokart-logo-intro-dark.mp4" poster="video/robokart-logo-intro-dark.jpg" muted loop autoPlay playsInline aria-hidden="true" className="absolute inset-0 hidden h-full w-full object-cover dark:block" />
              </div>
              <div className="px-6 pb-5 pt-3">
                <p className="font-display text-5xl font-semibold"><span className="text-gradient">{new Date().getFullYear() - company.founded}+</span></p>
                <p className="mt-1 text-sm text-muted">years since we started in {company.founded}</p>
              </div>
            </div>
            <VideoTile video="park-floor" alt="Students playing a learning game at the BMC Science Park" label="Science Park · BMC" className="min-h-[200px]" />
          </div>
        </div>

        {/* Mission */}
        <div className="glow group relative mt-4 overflow-hidden rounded-[28px] border border-line bg-ink px-6 py-14 text-white sm:px-14 sm:py-20" data-active="true">
          <video src="video/vr-earth.mp4" muted loop autoPlay playsInline aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-40 transition duration-[2s] group-hover:scale-105 group-hover:opacity-60" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-transparent" />
          <div className="relative grid gap-8 lg:grid-cols-[auto_1fr] lg:items-center">
            <p className="eyebrow !border-white/15 !bg-white/5 !text-white/70">Our mission</p>
            <blockquote>
              <p className="text-balance font-display text-3xl font-medium leading-tight sm:text-5xl">
                Transform kids from{' '}
                <span className="relative inline-block text-white/45">
                  consumers
                  <span className="absolute left-0 top-1/2 h-[3px] w-full origin-left scale-x-50 bg-white/40 transition-transform duration-700 group-hover:scale-x-100" />
                </span>{' '}
                to <span className="text-gradient">creators</span> of technology.
              </p>
            </blockquote>
          </div>
        </div>

        {/* Why it matters */}
        <div className="mt-14">
          <SectionHeading eyebrow="Why it matters" title="Filling the gaps in how children learn." lead="Tap a card to see why each one matters." />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {purpose.map((p, i) => <FlipCard key={p.title} i={i} {...p} />)}
          </ul>
        </div>
      </div>
    </section>
  )
}
