import { ArrowRight, CalendarCheck, FileText, MapPin, MonitorPlay, PlayCircle, Wrench } from 'lucide-react'
import { labs } from '../content/labs'
import { demoHref, presentHref, startPresentation } from '../lib/route'

/** Home-page band that leads visitors into the self-guided lab demos. */
export function DemoTeaser() {
  const lab = labs[0]
  if (!lab) return null
  return (
    <section id="demo" aria-labelledby="demo-title" className="relative py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="glow relative grid overflow-hidden rounded-[32px] border border-line bg-ink text-white lg:grid-cols-[1.1fr_0.9fr]" data-active="true">
          <div className="absolute inset-0 opacity-60 [background-image:linear-gradient(rgba(122,162,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(122,162,255,0.07)_1px,transparent_1px)] [background-size:48px_48px]" />
          <div className="relative p-8 sm:p-12">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-mint"><MonitorPlay className="h-3.5 w-3.5" /> Self-guided demo</p>
            <h2 id="demo-title" className="mt-5 text-balance text-3xl font-semibold leading-tight sm:text-5xl">Explore a lab yourself — <span className="text-mint">no visit needed.</span></h2>
            <p className="mt-4 max-w-xl text-white/70">Watch the lab working, check the full equipment list, see where it is installed and how it works — then book a live demo with our team.</p>
            <ul className="mt-6 flex flex-wrap gap-2 text-sm text-white/80">
              {[[PlayCircle, 'Videos'], [FileText, 'BOQ'], [MapPin, 'Installations'], [Wrench, 'How it works'], [CalendarCheck, 'Book a live demo']].map(([I, t]) => {
                const C = I as typeof PlayCircle
                return <li key={t as string} className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5"><C className="h-4 w-4 text-mint" />{t as string}</li>
              })}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={demoHref()} data-ripple className="btn btn-primary !px-7 !py-3.5">Open lab demos <ArrowRight className="h-4 w-4" /></a>
              <a href={presentHref(lab.id)} onClick={(e) => { e.preventDefault(); startPresentation(lab.id) }} className="btn !border !border-white/20 !px-6 !py-3.5 text-white hover:!bg-white/10">Start {lab.name} demo</a>
            </div>
          </div>
          <a href={presentHref(lab.id)} onClick={(e) => { e.preventDefault(); startPresentation(lab.id) }} className="group relative min-h-[260px] overflow-hidden" aria-label={`Start the ${lab.name} demo`}>
            <img src={lab.thumbnail} alt="" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <span className="absolute inset-0 bg-gradient-to-r from-ink via-ink/20 to-transparent" />
            <span className="absolute bottom-6 right-6 rounded-full bg-mint px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink">Now live: {lab.name}</span>
          </a>
        </div>
      </div>
    </section>
  )
}
