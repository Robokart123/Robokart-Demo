import { AnimatePresence, motion } from 'framer-motion'
import { Building2, CalendarDays, Download, Film, GraduationCap, Layers, MapPin, Play, Search, Target, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { isPlaceholder, type Kit, type Lab, type LabVideo } from '../content/labs'
import { cn } from '../lib/utils'
import { Ph, PhBadge } from './Placeholder'

function TabHeading({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="max-w-3xl">
      <h2 className="text-3xl font-semibold sm:text-4xl">{title}</h2>
      {lead && <p className="mt-3 text-pretty text-muted">{lead}</p>}
    </div>
  )
}

/* ------------------------------------------------------------------ Videos */

const ytId = (url: string) => url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)?.[1]

function Player({ v, title }: { v: LabVideo; title: string }) {
  const yt = ytId(v.url)
  if (yt) {
    return <iframe title={v.title} src={`https://www.youtube-nocookie.com/embed/${yt}?rel=0`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      allowFullScreen className="h-full w-full" />
  }
  return <video key={v.url} src={v.url} poster={v.poster} controls autoPlay muted loop playsInline className="h-full w-full bg-black object-contain" aria-label={`${title}: ${v.title}`} />
}

export function VideosTab({ lab }: { lab: Lab }) {
  const ready = lab.videos.filter((v) => v.url)
  const pending = lab.videos.filter((v) => !v.url)
  const [i, setI] = useState(0)
  const cur = ready[i]

  return (
    <div>
      <TabHeading title="See the lab in action" lead="Short clips from our installed labs. Select any clip to play it." />
      {cur ? (
        <div className="mt-8 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <div className="glow relative aspect-video overflow-hidden rounded-[28px] border border-line bg-black" data-active="true">
              <Player v={cur} title={lab.name} />
            </div>
            <h3 className="mt-4 text-xl font-semibold">{cur.title}</h3>
            <p className="mt-1 text-muted">{cur.description}</p>
          </div>
          <ol className="flex max-h-[560px] flex-col gap-2 overflow-y-auto pr-1">
            {ready.map((v, k) => (
              <li key={v.url}>
                <button onClick={() => setI(k)} data-ripple aria-current={k === i}
                  className={cn('flex w-full items-center gap-3 rounded-2xl border p-2.5 text-left transition', k === i ? 'border-brand bg-brand/10' : 'border-line hover:border-brand/50 hover:bg-surface-2')}>
                  <span className="relative h-16 w-28 shrink-0 overflow-hidden rounded-xl bg-surface-2">
                    {v.poster ? <img src={v.poster} alt="" className="h-full w-full object-cover" /> : <Film className="m-auto mt-5 h-6 w-6 text-muted" />}
                    <Play className="absolute bottom-1.5 left-1.5 h-3.5 w-3.5 text-white drop-shadow" fill="currentColor" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold leading-snug">{k + 1}. {v.title}</span>
                    <span className="mt-0.5 line-clamp-2 block text-xs text-muted">{v.description}</span>
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      ) : (
        <p className="mt-8"><PhBadge label="VIDEO LINKS NEEDED" /></p>
      )}

      {pending.length > 0 && (
        <>
          <p className="mt-12 text-xs font-semibold uppercase tracking-[0.2em] text-muted">More demo videos — to be added</p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {pending.map((v) => (
              <li key={v.title} className="rounded-2xl border-2 border-dashed border-amber-400/60 p-5">
                <Film className="h-6 w-6 text-amber-500" />
                <p className="mt-3 font-semibold">{v.title}</p>
                <p className="mt-1 text-sm text-muted"><Ph text={v.description} /></p>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ BOQ */

export function BoqTab({ lab }: { lab: Lab }) {
  const [q, setQ] = useState('')
  const [group, setGroup] = useState('All')
  const groups = lab.boqGroups ?? [...new Set(lab.boq.map((r) => r.group))]
  const query = q.trim().toLowerCase()
  const rows = lab.boq.filter((r) => (group === 'All' || r.group === group) &&
    (!query || r.item.toLowerCase().includes(query) || r.specification.toLowerCase().includes(query)))
  const grouped = groups.map((g) => ({ g, rows: rows.filter((r) => r.group === g) })).filter((x) => x.rows.length)
  const unitMissing = lab.boq.some((r) => isPlaceholder(r.unit))

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <TabHeading title="Bill of Quantities" lead={`${lab.boq.length} line items for one ${lab.name}. ${lab.boqNote ?? ''}`} />
        {lab.boqPdf && (
          <a href={lab.boqPdf} download data-ripple className="btn btn-primary shrink-0 !px-6 !py-3.5"><Download className="h-4 w-4" /> Download BOQ (PDF)</a>
        )}
      </div>

      <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center">
        <label className="relative block lg:w-80">
          <span className="sr-only">Search the BOQ</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the BOQ"
            className="w-full rounded-full border border-line bg-surface-2/60 py-2.5 pl-11 pr-4 outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/15" />
        </label>
        <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
          {['All', ...groups].map((g) => (
            <button key={g} onClick={() => setGroup(g)} aria-pressed={group === g}
              className={cn('shrink-0 rounded-full border px-3.5 py-2 text-xs font-semibold transition', group === g ? 'border-brand bg-brand text-white' : 'border-line text-muted hover:border-brand/50 hover:text-fg')}>
              {g}{g !== 'All' && <span className="ml-1.5 opacity-70">{lab.boq.filter((r) => r.group === g).length}</span>}
            </button>
          ))}
        </div>
      </div>
      {unitMissing && <p className="mt-3 text-xs text-muted"><PhBadge label="UNIT NEEDED" /> marks rows where the unit is still to be confirmed.</p>}

      <div className="mt-6 overflow-hidden rounded-3xl border border-line bg-surface/80">
        <table className="w-full text-left text-sm">
          <thead className="hidden bg-ink text-white md:table-header-group">
            <tr>
              <th scope="col" className="w-12 px-4 py-3 font-semibold">#</th>
              <th scope="col" className="w-64 px-4 py-3 font-semibold">Item</th>
              <th scope="col" className="px-4 py-3 font-semibold">Specification</th>
              <th scope="col" className="w-16 px-4 py-3 text-center font-semibold">Qty</th>
              <th scope="col" className="w-28 px-4 py-3 font-semibold">Unit</th>
            </tr>
          </thead>
          {grouped.map(({ g, rows }) => (
            <tbody key={g}>
              <tr><th colSpan={5} scope="colgroup" className="bg-brand/10 px-4 py-2.5 text-left text-xs font-bold uppercase tracking-[0.14em] text-brand">{g}</th></tr>
              {rows.map((r) => (
                <tr key={r.sr} className="grid grid-cols-[auto_1fr_auto] gap-x-3 border-t border-line px-4 py-3 transition hover:bg-surface-2/60 md:table-row md:p-0">
                  <td className="text-muted md:px-4 md:py-3 md:align-top">{r.sr}</td>
                  <td className="font-semibold md:px-4 md:py-3 md:align-top">{r.item}</td>
                  <td className="col-span-3 row-start-2 mt-1 text-muted md:mt-0 md:px-4 md:py-3 md:align-top md:leading-relaxed"><Ph text={r.specification} /></td>
                  <td className="col-start-3 row-start-1 text-right font-semibold md:px-4 md:py-3 md:text-center md:align-top">
                    <span className="md:hidden">Qty </span>{r.quantity}
                    <span className="ml-1 md:hidden">{isPlaceholder(r.unit) ? <PhBadge label="UNIT" /> : r.unit}</span>
                  </td>
                  <td className="hidden md:table-cell md:px-4 md:py-3 md:align-top">{isPlaceholder(r.unit) ? <PhBadge label="UNIT NEEDED" /> : r.unit}</td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
        {grouped.length === 0 && <p className="p-8 text-center text-muted">No items match “{q}”.</p>}
      </div>
      <p className="mt-4 text-sm text-muted">Pricing is shared only on request. Use “Book a Live Demo” or contact our team for a quotation.</p>
    </div>
  )
}

/* ------------------------------------------------------------------ Installations */

export function InstallationsTab({ lab }: { lab: Lab }) {
  const [sel, setSel] = useState(0)
  const [zoom, setZoom] = useState<string | null>(null)
  const cur = lab.installations[sel]
  const states = [...new Set(lab.installations.map((i) => i.state))]

  useEffect(() => {
    if (!zoom) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setZoom(null)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [zoom])

  return (
    <div>
      <TabHeading title="Where we have set it up" lead={`Installed in ${states.join(' and ')}. Select an installation to see it on the map.`} />
      <div className="mt-8 grid gap-5 lg:grid-cols-[1fr_1fr]">
        <ul className="flex flex-col gap-3">
          {lab.installations.map((ins, k) => (
            <li key={ins.client}>
              <button onClick={() => setSel(k)} data-ripple aria-pressed={k === sel}
                className={cn('glow flex w-full gap-4 rounded-3xl border p-4 text-left transition', k === sel ? 'border-brand bg-brand/5' : 'border-line bg-surface/70 hover:border-brand/50')}>
                <span className="relative h-24 w-32 shrink-0 overflow-hidden rounded-2xl bg-surface-2">
                  {ins.photo ? <img src={ins.photo} alt={`${lab.name} at ${ins.state}`} className="h-full w-full object-cover" />
                    : <span className="grid h-full place-items-center p-2 text-center"><PhBadge label="PHOTO NEEDED" /></span>}
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-brand"><MapPin className="h-3.5 w-3.5" /> {ins.state}</span>
                  <span className="mt-1 block font-semibold leading-snug">{ins.client}</span>
                  <span className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                    <span className="inline-flex items-center gap-1"><Building2 className="h-3.5 w-3.5" /> <Ph text={ins.city} /></span>
                    <span className="inline-flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" /> <Ph text={ins.year} /></span>
                    {ins.labs && <span className="inline-flex items-center gap-1"><Layers className="h-3.5 w-3.5" /> <Ph text={ins.labs} /></span>}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="overflow-hidden rounded-3xl border border-line">
          <iframe key={cur?.state} title={`Map: ${cur?.state}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(`${isPlaceholder(cur?.city) ? '' : cur?.city + ', '}${cur?.state}, India`)}&z=6&output=embed`}
            className="h-full min-h-[340px] w-full grayscale-[25%]" />
        </div>
      </div>

      <p className="mt-12 text-xs font-semibold uppercase tracking-[0.2em] text-muted">Inside our {lab.name}s</p>
      <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {lab.images.map((src, k) => (
          <li key={src}>
            <button onClick={() => setZoom(src)} className="tile block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-line" aria-label={`Enlarge photo ${k + 1}`}>
              <img src={src} alt={`${lab.name} photo ${k + 1}`} loading="lazy" className="h-full w-full object-cover" />
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {zoom && (
          <motion.div className="fixed inset-0 z-[95] grid place-items-center bg-black/85 p-4 backdrop-blur" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setZoom(null)}>
            <img src={zoom} alt="" className="max-h-[88vh] max-w-full rounded-2xl" />
            <button className="icon-btn absolute right-5 top-5 !bg-white/10 text-white" aria-label="Close"><X className="h-5 w-5" /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ------------------------------------------------------------------ How it works */

function KitCard({ k, onOpen }: { k: Kit; onOpen: () => void }) {
  return (
    <li>
      <button onClick={onOpen} data-ripple className="glow tile group flex h-full w-full flex-col overflow-hidden rounded-2xl border border-line bg-surface text-left">
        <span className="block h-40 bg-white p-3">
          <img src={k.image} alt="" loading="lazy" className="h-full w-full object-contain transition duration-500 group-hover:scale-110" />
        </span>
        <span className="border-t border-line px-3 py-2.5 text-sm font-semibold leading-snug">{k.name}</span>
      </button>
    </li>
  )
}

export function HowItWorksTab({ lab }: { lab: Lab }) {
  const [day, setDay] = useState(0)
  const [open, setOpen] = useState<Kit | null>(null)
  const kits = useMemo(() => (lab.equipment ?? []).filter((k) => !day || k.trainingDay === day), [lab.equipment, day])

  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open])

  return (
    <div>
      <TabHeading title="How it works" lead="From delivery to daily use — how we set up the lab, train your teachers and support you afterwards." />
      <ol className="relative mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
        {lab.howItWorks.map((s) => (
          <li key={s.step} className="card spotlight flex flex-col overflow-hidden !p-0">
            <div className="relative aspect-[4/3] overflow-hidden bg-white">
              {s.image ? <img src={s.image} alt="" loading="lazy" className="h-full w-full object-cover" /> : <span className="grid h-full place-items-center"><PhBadge label="IMAGE NEEDED" /></span>}
              <span className="absolute left-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-brand-gradient font-display font-bold text-white shadow-lg">{s.step}</span>
            </div>
            <div className="p-5">
              <h3 className="font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.description}</p>
            </div>
          </li>
        ))}
      </ol>

      {lab.training && (
        <>
          <h3 className="mt-16 flex items-center gap-2 text-2xl font-semibold"><GraduationCap className="h-6 w-6 text-brand" /> Teacher training programme</h3>
          <ul className="mt-5 grid gap-3 md:grid-cols-3">
            {lab.training.map((d) => (
              <li key={d.day} className="rounded-3xl border border-line bg-ink p-6 text-white">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-mint">Day {d.day}</p>
                <p className="mt-2 font-display text-xl font-semibold">{d.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{d.summary}</p>
              </li>
            ))}
          </ul>
        </>
      )}

      {lab.equipment && lab.equipment.length > 0 && (
        <>
          <div className="mt-16 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h3 className="text-2xl font-semibold">Explore every kit</h3>
              <p className="mt-1 text-muted">Tap a kit to see what it is, how it works and how it is used in class.</p>
            </div>
            {lab.training && (
              <div className="flex flex-wrap gap-2">
                {[0, ...lab.training.map((t) => t.day)].map((d) => (
                  <button key={d} onClick={() => setDay(d)} aria-pressed={day === d}
                    className={cn('rounded-full border px-3.5 py-2 text-xs font-semibold transition', day === d ? 'border-brand bg-brand text-white' : 'border-line text-muted hover:text-fg')}>
                    {d ? `Day ${d}` : 'All kits'}
                  </button>
                ))}
              </div>
            )}
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {kits.map((k) => <KitCard key={k.name} k={k} onOpen={() => setOpen(k)} />)}
          </ul>
        </>
      )}

      {lab.arCharts && lab.arCharts.length > 0 && (
        <>
          <h3 className="mt-16 text-2xl font-semibold">AR charts in the lab</h3>
          <div className="no-scrollbar mt-5 flex gap-3 overflow-x-auto pb-2">
            {lab.arCharts.map((src) => <img key={src} src={src} alt="" loading="lazy" className="h-40 shrink-0 rounded-xl border border-line object-cover" />)}
          </div>
        </>
      )}

      <div className="mt-16 grid gap-5 lg:grid-cols-2">
        {lab.learningOutcomes && (
          <div className="card p-7">
            <h3 className="flex items-center gap-2 text-xl font-semibold"><Target className="h-5 w-5 text-brand" /> What students will be able to do</h3>
            <ol className="mt-4 space-y-2.5">
              {lab.learningOutcomes.map((o, k) => (
                <li key={o} className="flex gap-3 text-sm leading-relaxed"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand/10 text-xs font-bold text-brand">{k + 1}</span>{o}</li>
              ))}
            </ol>
          </div>
        )}
        {lab.subjects && (
          <div className="card p-7">
            <h3 className="text-xl font-semibold">Curriculum links</h3>
            <dl className="mt-4 divide-y divide-line">
              {lab.subjects.map((s) => (
                <div key={s.subject} className="grid gap-1 py-3 sm:grid-cols-[130px_1fr]">
                  <dt className="font-semibold">{s.subject}</dt><dd className="text-sm text-muted">{s.outcome}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[95] grid place-items-center bg-black/60 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <motion.div role="dialog" aria-modal="true" aria-label={open.name} onClick={(e) => e.stopPropagation()}
              initial={{ y: 30, scale: 0.97 }} animate={{ y: 0, scale: 1 }} exit={{ y: 20, opacity: 0 }}
              className="relative grid max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[28px] border border-line bg-bg md:grid-cols-[0.9fr_1.1fr]">
              <div className="grid place-items-center bg-white p-6"><img src={open.image} alt={open.name} className="max-h-72 object-contain" /></div>
              <div className="p-7">
                {open.trainingDay && <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Training day {open.trainingDay}</p>}
                <h4 className="mt-1 pr-10 text-2xl font-semibold">{open.name}</h4>
                {([['What it is', open.whatItIs], ['How it works', open.howItWorks], ['Use in class', open.use]] as const).map(([h, t]) => (
                  <div key={h} className="mt-4">
                    <p className="text-sm font-semibold">{h}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted">{t}</p>
                  </div>
                ))}
              </div>
              <button onClick={() => setOpen(null)} className="icon-btn absolute right-4 top-4" aria-label="Close"><X className="h-5 w-5" /></button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
