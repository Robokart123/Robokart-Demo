import { ArrowLeft, CalendarCheck, Check, FileText, MapPin, PlayCircle, Users, Wrench } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { findLab, labs } from '../content/labs'
import { Icon } from '../lib/icons'
import { demoHref, startPresentation } from '../lib/route'
import { cn } from '../lib/utils'
import { BookDemoTab } from './BookDemo'
import { BoqTab, HowItWorksTab, InstallationsTab, VideosTab } from './LabTabs'

export const TABS = [
  { id: 'videos', label: 'Videos', icon: PlayCircle },
  { id: 'boq', label: 'BOQ', icon: FileText },
  { id: 'installations', label: 'Where We Have Set It Up', icon: MapPin },
  { id: 'how-it-works', label: 'How It Works', icon: Wrench },
  { id: 'book', label: 'Book a Live Demo', icon: CalendarCheck },
] as const

export function LabDetail({ labId, tab }: { labId: string; tab: string }) {
  const lab = findLab(labId)
  const tabsRef = useRef<HTMLDivElement>(null)
  const active = TABS.some((t) => t.id === tab) ? tab : 'videos'

  useEffect(() => { if (lab) document.title = `${lab.name} Demo — Robokart` }, [lab])

  if (!lab) {
    return (
      <section className="mx-auto max-w-3xl px-5 pb-32 pt-40 text-center">
        <h1 className="text-3xl font-semibold">Lab not found</h1>
        <p className="mt-3 text-muted">This demo isn’t available. Please choose a lab from the list.</p>
        <a href={demoHref()} className="btn btn-primary mt-8">All lab demos</a>
      </section>
    )
  }

  const go = (id: string) => {
    window.location.hash = demoHref(lab.id, id)
    requestAnimationFrame(() => tabsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }

  return (
    <article className="relative pb-24 pt-28 sm:pt-32">
      {/* Header */}
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-muted">
          <a href="#top" className="transition hover:text-brand">Home</a><span>/</span>
          <a href={demoHref()} className="transition hover:text-brand">Lab demos</a><span>/</span>
          <span className="text-fg">{lab.name}</span>
        </nav>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="halo">
            <p className="eyebrow">{lab.category}</p>
            <h1 className="mt-5 flex items-center gap-4 text-4xl font-semibold leading-[1.04] sm:text-5xl lg:text-6xl">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-gradient text-white"><Icon name={lab.icon} className="h-7 w-7" /></span>
              {lab.name}
            </h1>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-muted">{lab.fullDescription}</p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold"><Users className="h-4 w-4 text-brand" /> For:</span>
              {lab.targetUsers.map((u) => <span key={u} className="chip">{u}</span>)}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => startPresentation(lab.id)} data-ripple className="btn btn-primary !px-6 !py-3.5"><PlayCircle className="h-4 w-4" /> Start the demo (full screen)</button>
              <button onClick={() => go('book')} data-ripple className="btn btn-ghost !px-6 !py-3.5"><CalendarCheck className="h-4 w-4" /> Book a live demo</button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {lab.images.slice(0, 4).map((src, i) => (
              <div key={src} className={cn('overflow-hidden rounded-3xl border border-line', i === 0 ? 'col-span-2 aspect-[16/8]' : 'aspect-[4/3]', i === 3 && 'hidden')}>
                <img src={src} alt={`${lab.name} — photo ${i + 1}`} className="h-full w-full object-cover transition duration-700 hover:scale-105" />
              </div>
            ))}
          </div>
        </div>

        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {lab.features.map((f) => (
            <li key={f.title} className="card spotlight !rounded-2xl p-5">
              <p className="flex items-center gap-2 font-semibold"><span className="grid h-5 w-5 place-items-center rounded-full bg-mint/20 text-mint"><Check className="h-3 w-3" strokeWidth={3} /></span>{f.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{f.text}</p>
            </li>
          ))}
        </ul>
      </div>

      {/* Tabs */}
      <div ref={tabsRef} className="sticky top-[72px] z-30 mt-14 scroll-mt-[72px] border-y border-line bg-glass backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-2 lg:px-6">
          <div role="tablist" aria-label={`${lab.name} demo sections`} className="no-scrollbar flex gap-1 overflow-x-auto py-2">
            {TABS.map((t, i) => {
              const on = t.id === active
              return (
                <a key={t.id} role="tab" aria-selected={on} href={demoHref(lab.id, t.id)} data-ripple
                  className={cn('group flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition',
                    on ? 'bg-brand-gradient text-white shadow-lg' : 'text-muted hover:bg-surface-2 hover:text-fg')}>
                  <span className={cn('grid h-5 w-5 place-items-center rounded-full text-[0.65rem]', on ? 'bg-white/25' : 'bg-surface-2 ring-1 ring-line')}>{i + 1}</span>
                  <t.icon className="h-4 w-4" /> {t.label}
                </a>
              )
            })}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 pt-10 lg:px-8" role="tabpanel" key={active}>
        <div className="animate-rise">
          {active === 'videos' && <VideosTab lab={lab} />}
          {active === 'boq' && <BoqTab lab={lab} />}
          {active === 'installations' && <InstallationsTab lab={lab} />}
          {active === 'how-it-works' && <HowItWorksTab lab={lab} />}
          {active === 'book' && <BookDemoTab lab={lab} />}
        </div>

        {/* Next / previous */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-8">
          {(() => {
            const i = TABS.findIndex((t) => t.id === active)
            const prev = TABS[i - 1], next = TABS[i + 1]
            return (
              <>
                {prev ? <button onClick={() => go(prev.id)} className="btn btn-ghost !py-3"><ArrowLeft className="h-4 w-4" /> {prev.label}</button>
                  : <a href={demoHref()} className="btn btn-ghost !py-3"><ArrowLeft className="h-4 w-4" /> All lab demos</a>}
                {next && <button onClick={() => go(next.id)} data-ripple className="btn btn-primary !py-3">Next: {next.label} <next.icon className="h-4 w-4" /></button>}
              </>
            )
          })()}
        </div>
        {labs.length > 1 && (
          <p className="mt-6 text-sm text-muted">Other demos: {labs.filter((l) => l.id !== lab.id).map((l) => <a key={l.id} href={demoHref(l.id)} className="mr-3 font-semibold text-brand hover:underline">{l.name}</a>)}</p>
        )}
      </div>
    </article>
  )
}
