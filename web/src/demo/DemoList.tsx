import { ArrowRight, Clock, FileText, MonitorPlay, PlayCircle, Wrench } from 'lucide-react'
import { useEffect } from 'react'
import { solutions } from '../content/company'
import { labs } from '../content/labs'
import { Icon } from '../lib/icons'
import { demoHref, presentHref, startPresentation } from '../lib/route'

/** Lab categories that already have a live demo are hidden from the "coming soon" list. */
const covered = new Set(['astronomy'])

export function DemoList() {
  useEffect(() => { document.title = 'Lab Demos — Robokart' }, [])
  const upcoming = solutions.filter((s) => !covered.has(s.id))

  return (
    <section className="relative pb-24 pt-32 sm:pb-32 sm:pt-40">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <a href="#top" className="transition hover:text-brand">Home</a> <span className="mx-1.5">/</span> <span className="text-fg">Lab demos</span>
        </nav>
        <div className="halo mt-6 max-w-3xl">
          <p className="eyebrow">Self-guided demo</p>
          <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.04] sm:text-5xl lg:text-6xl">
            See every lab <span className="text-gradient">before we visit.</span>
          </h1>
          <p className="mt-5 text-pretty text-lg leading-relaxed text-muted">
            Choose a lab and click View Demo. It opens full screen like a presentation — click Next to go through the videos,
            why the lab matters, outcomes, the BOQ, how it works and where it is installed, then book a live demo.
          </p>
        </div>

        <ul className="mt-10 flex flex-wrap gap-2 text-sm">
          {[[PlayCircle, 'Videos'], [FileText, 'BOQ (no pricing)'], [Wrench, 'How it works'], [MonitorPlay, 'Book a live demo']].map(([I, t]) => {
            const C = I as typeof PlayCircle
            return <li key={t as string} className="chip"><C className="h-4 w-4 text-brand" /> {t as string}</li>
          })}
        </ul>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {labs.map((l) => (
            <li key={l.id}>
              <div className="glow tile card group flex h-full flex-col overflow-hidden !p-0">
                <a href={presentHref(l.id)} onClick={(e) => { e.preventDefault(); startPresentation(l.id) }} aria-label={`Start the ${l.name} demo`} className="relative block aspect-[16/10] overflow-hidden">
                  <img src={l.thumbnail} alt={`${l.name} set up in a school`} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-mint px-2.5 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-ink">Demo available</span>
                  <span className="absolute bottom-4 left-4 flex items-center gap-2 text-white">
                    <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/15 backdrop-blur"><Icon name={l.icon} className="h-5 w-5" /></span>
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">{l.category}</span>
                  </span>
                </a>
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="text-2xl font-semibold">{l.name}</h2>
                  <p className="mt-2 flex-1 text-muted">{l.shortDescription}</p>
                  <p className="mt-4 text-xs text-muted">{l.videos.filter((v) => v.url).length} videos · {l.boq.length} BOQ lines · {l.equipment?.length ?? 0} kits explained</p>
                  <a href={presentHref(l.id)} onClick={(e) => { e.preventDefault(); startPresentation(l.id) }} data-ripple className="btn btn-primary mt-5 w-full !py-3">
                    View Demo <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </a>
                  <a href={demoHref(l.id)} className="mt-3 text-center text-sm font-semibold text-muted transition hover:text-brand">or open the detailed page</a>
                </div>
              </div>
            </li>
          ))}
          {upcoming.map((s) => (
            <li key={s.id} className="card flex flex-col gap-3 p-6 opacity-75">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-surface-2 text-brand"><Icon name={s.icon} className="h-5 w-5" /></span>
              <h2 className="text-lg font-semibold">{s.title}</h2>
              <p className="flex-1 text-sm text-muted">{s.short}</p>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted"><Clock className="h-3.5 w-3.5" /> Demo coming soon</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
