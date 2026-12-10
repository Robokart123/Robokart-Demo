import { AnimatePresence, motion } from 'framer-motion'
import {
  CalendarCheck, ChevronLeft, ChevronRight, Download, Expand, Film, GraduationCap, List, Mail, MapPin, MessageCircle,
  Minimize, Phone, Play, Target, Users, X,
} from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { company } from '../content/company'
import { findLab, isPlaceholder, type BoqRow, type Kit, type Lab } from '../content/labs'
import { Icon } from '../lib/icons'
import { demoHref, presentHref } from '../lib/route'
import { cn, telHref } from '../lib/utils'
import { BookDemoTab } from './BookDemo'
import { Ph, PhBadge } from './Placeholder'

/* Slides are drawn on a fixed 1600 x 900 canvas that is scaled to fit the screen, like a PPT. */
const W = 1600, H = 900

type Slide = { section: string; title: string; body: ReactNode }

/* ------------------------------------------------------------------ helpers */

const chunk = <T,>(a: T[], n: number) => Array.from({ length: Math.ceil(a.length / n) }, (_, i) => a.slice(i * n, i * n + n))

/** Packs BOQ rows into slides by estimated height, spreading each group evenly over its pages. */
function packBoq(rows: BoqRow[], groups: string[]) {
  const pages: { group: string; rows: BoqRow[] }[] = []
  const LIMIT = 560
  const rh = (r: BoqRow) => 18 + Math.max(Math.min(2, Math.ceil(r.specification.length / 110)), Math.ceil(r.item.length / 32)) * 21
  for (const g of groups) {
    const gr = rows.filter((r) => r.group === g)
    const total = gr.reduce((a, r) => a + rh(r), 0)
    const size = Math.ceil(gr.length / Math.ceil(total / LIMIT)) // spread rows evenly over the pages this group needs
    let cur: BoqRow[] = [], h = 0
    for (const r of gr) {
      const x = rh(r)
      if (cur.length && (h + x > LIMIT || cur.length >= size)) { pages.push({ group: g, rows: cur }); cur = []; h = 0 }
      cur.push(r); h += x
    }
    if (cur.length) pages.push({ group: g, rows: cur })
  }
  return pages
}

function SlideTitle({ eyebrow, title, sub }: { eyebrow: string; title: ReactNode; sub?: ReactNode }) {
  return (
    <div>
      <p className="text-[15px] font-bold uppercase tracking-[0.28em] text-mint">{eyebrow}</p>
      <h2 className="mt-3 font-display text-[52px] font-semibold leading-[1.05] text-white">{title}</h2>
      {sub && <p className="mt-3 max-w-[1100px] text-[20px] leading-relaxed text-white/65">{sub}</p>}
    </div>
  )
}

function Frame({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('absolute inset-0 px-[90px] pb-[110px] pt-[80px]', className)}>{children}</div>
}

/* ------------------------------------------------------------------ video slide */

function VideoSlide({ lab }: { lab: Lab }) {
  const ready = lab.videos.filter((v) => v.url)
  const pending = lab.videos.filter((v) => !v.url)
  const [i, setI] = useState(0)
  const cur = ready[i]
  const yt = cur?.url.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/)?.[1]
  return (
    <Frame>
      <SlideTitle eyebrow="See it in action" title={`${lab.name} — in our schools`} />
      <div className="mt-8 grid grid-cols-[1000px_1fr] gap-7">
        <div className="relative h-[562px] overflow-hidden rounded-[28px] bg-black ring-1 ring-white/10">
          {cur ? (yt
            ? <iframe title={cur.title} src={`https://www.youtube-nocookie.com/embed/${yt}?rel=0&autoplay=1&mute=1`} allow="autoplay; encrypted-media; fullscreen" className="h-full w-full" />
            : <video key={cur.url} src={cur.url} poster={cur.poster} autoPlay muted loop playsInline controls className="h-full w-full object-cover" />)
            : <div className="grid h-full place-items-center"><PhBadge label="VIDEO LINKS NEEDED" /></div>}
          {cur && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-6 pt-16">
              <p className="text-[24px] font-semibold text-white">{cur.title}</p>
              <p className="text-[17px] text-white/70">{cur.description}</p>
            </div>
          )}
        </div>
        <div className="no-scrollbar flex h-[562px] flex-col gap-2.5 overflow-y-auto">
          {ready.map((v, k) => (
            <button key={v.url} onClick={() => setI(k)}
              className={cn('flex items-center gap-4 rounded-2xl p-2.5 text-left transition', k === i ? 'bg-white/15 ring-2 ring-mint' : 'bg-white/5 hover:bg-white/10')}>
              <span className="relative h-[58px] w-[104px] shrink-0 overflow-hidden rounded-xl bg-white/10">
                {v.poster && <img src={v.poster} alt="" className="h-full w-full object-cover" />}
                <Play className="absolute bottom-1.5 left-1.5 h-4 w-4 text-white" fill="currentColor" />
              </span>
              <span className="text-[17px] font-semibold leading-snug text-white">{v.title}</span>
            </button>
          ))}
          {pending.length > 0 && (
            <div className="mt-2 rounded-2xl border-2 border-dashed border-amber-400/50 p-4">
              <p className="text-[13px] font-bold uppercase tracking-wider text-amber-300">To be added</p>
              {pending.map((v) => <p key={v.title} className="mt-1.5 flex items-center gap-2 text-[16px] text-white/75"><Film className="h-4 w-4 shrink-0 text-amber-300" /> {v.title}</p>)}
            </div>
          )}
        </div>
      </div>
    </Frame>
  )
}

/* ------------------------------------------------------------------ slides */

function buildSlides(lab: Lab, openKit: (k: Kit) => void, openForm: () => void): Slide[] {
  const s: Slide[] = []
  const wa = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(`Hello Robokart, I'd like a live demo of the ${lab.name}.`)}`

  // 1. Cover
  s.push({
    section: 'Introduction', title: lab.name, body: (
      <div className="absolute inset-0">
        <img src={lab.thumbnail} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/10" />
        <div className="absolute left-[90px] top-[80px]"><img src="brand/robokart-logo-light.png" alt="Robokart" className="h-[64px] w-auto" /></div>
        <div className="absolute bottom-[150px] left-[90px] max-w-[860px]">
          <p className="text-[17px] font-bold uppercase tracking-[0.3em] text-mint">{lab.category} · Lab demo</p>
          <h1 className="mt-5 flex items-center gap-6 font-display text-[104px] font-semibold leading-none text-white">
            <span className="grid h-[104px] w-[104px] shrink-0 place-items-center rounded-[28px] bg-brand-gradient"><Icon name={lab.icon} className="h-14 w-14" /></span>
            {lab.name}
          </h1>
          <p className="mt-7 text-[26px] leading-snug text-white/80">{lab.shortDescription}</p>
          <p className="mt-8 inline-flex items-center gap-3 rounded-full bg-white/10 px-5 py-2.5 text-[17px] text-white/80">Press <kbd className="rounded bg-white/20 px-2 font-sans">→</kbd> or click <b className="text-white">Next</b> to begin</p>
        </div>
      </div>
    ),
  })

  // 2. Video
  if (lab.videos.length) s.push({ section: 'Videos', title: 'See it in action', body: <VideoSlide lab={lab} /> })

  // 3. Why this lab
  const why = lab.features.slice(0, 4)
  s.push({
    section: 'Why this lab', title: 'Why this lab', body: (
      <Frame>
        <div className="grid h-full grid-cols-[1fr_640px] gap-14">
          <div>
            <SlideTitle eyebrow="Why this lab" title="Bringing the universe into the classroom" />
            <p className="mt-6 text-[22px] leading-[1.6] text-white/75">{lab.fullDescription}</p>
          </div>
          <div className="grid content-center gap-4">
            {why.map((f, k) => (
              <div key={f.title} className="flex gap-5 rounded-3xl bg-white/[0.06] p-6 ring-1 ring-white/10">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-gradient font-display text-[22px] font-bold text-white">{k + 1}</span>
                <div><p className="text-[23px] font-semibold text-white">{f.title}</p><p className="mt-1 text-[17px] leading-snug text-white/65">{f.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </Frame>
    ),
  })

  // 4. Highlights + who it's for
  const hl = lab.features.slice(4)
  if (hl.length) s.push({
    section: 'Why this lab', title: 'Highlights', body: (
      <Frame>
        <SlideTitle eyebrow="Highlights" title="What the lab gives your school" />
        <div className="mt-10 grid grid-cols-2 gap-5">
          {hl.map((f) => (
            <div key={f.title} className="rounded-3xl bg-white/[0.06] p-7 ring-1 ring-white/10">
              <p className="text-[26px] font-semibold text-white">{f.title}</p>
              <p className="mt-2 text-[19px] leading-snug text-white/65">{f.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-9 flex flex-wrap items-center gap-3">
          <span className="mr-2 inline-flex items-center gap-2 text-[19px] font-semibold text-white"><Users className="h-6 w-6 text-mint" /> Designed for</span>
          {lab.targetUsers.map((u) => <span key={u} className="rounded-full bg-mint/15 px-5 py-2 text-[18px] font-medium text-mint ring-1 ring-mint/40">{u}</span>)}
        </div>
      </Frame>
    ),
  })

  // 5. Outcomes
  if (lab.learningOutcomes?.length) s.push({
    section: 'Outcomes', title: 'Learning outcomes', body: (
      <Frame>
        <SlideTitle eyebrow="Outcomes" title="After these sessions, students will be able to" />
        <ol className="mt-9 grid grid-cols-2 gap-x-10 gap-y-4">
          {lab.learningOutcomes.map((o, k) => (
            <li key={o} className="flex gap-4 text-[20px] leading-snug text-white/85">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-mint/20 text-[16px] font-bold text-mint">{k + 1}</span>{o}
            </li>
          ))}
        </ol>
      </Frame>
    ),
  })
  if (lab.subjects?.length) s.push({
    section: 'Outcomes', title: 'Curriculum links', body: (
      <Frame>
        <SlideTitle eyebrow="Outcomes" title="Linked to the curriculum" />
        <div className="mt-10 grid grid-cols-5 gap-4">
          {lab.subjects.map((x) => (
            <div key={x.subject} className="flex flex-col rounded-3xl bg-gradient-to-b from-white/[0.09] to-white/[0.03] p-7 ring-1 ring-white/10">
              <Target className="h-8 w-8 text-mint" />
              <p className="mt-5 font-display text-[28px] font-semibold text-white">{x.subject}</p>
              <p className="mt-3 text-[18px] leading-snug text-white/65">{x.outcome}</p>
            </div>
          ))}
        </div>
      </Frame>
    ),
  })

  // 6. BOQ overview + pages
  const groups = lab.boqGroups ?? [...new Set(lab.boq.map((r) => r.group))]
  const pages = packBoq(lab.boq, groups)
  const unitsMissing = lab.boq.filter((r) => isPlaceholder(r.unit)).length
  s.push({
    section: 'BOQ', title: 'Bill of Quantities', body: (
      <Frame>
        <div className="flex items-end justify-between gap-8">
          <SlideTitle eyebrow="Bill of Quantities" title={`${lab.boq.length} items in one lab`} sub={lab.boqNote} />
          {lab.boqPdf && <a href={lab.boqPdf} download className="btn btn-primary shrink-0 !px-7 !py-4 !text-[18px]"><Download className="h-5 w-5" /> Download BOQ (PDF)</a>}
        </div>
        <div className="mt-9 grid grid-cols-4 gap-4">
          {groups.map((g) => {
            const rows = lab.boq.filter((r) => r.group === g)
            return (
              <div key={g} className="flex h-[250px] flex-col overflow-hidden rounded-3xl bg-white/[0.06] p-6 ring-1 ring-white/10">
                <p className="font-display text-[46px] font-semibold leading-none text-mint">{rows.length}</p>
                <p className="mt-2 text-[19px] font-semibold leading-tight text-white">{g}</p>
                <p className="mt-2 line-clamp-3 text-[15px] leading-snug text-white/55">{rows.map((r) => r.item).join(' · ')}</p>
              </div>
            )
          })}
        </div>
        <p className="mt-6 text-[16px] text-white/50">Pricing is shared on request.{unitsMissing > 0 && <> <span className="ph !text-[13px]">UNIT NEEDED</span> marks {unitsMissing} rows whose unit is still to be confirmed.</>}</p>
      </Frame>
    ),
  })
  pages.forEach((p, k) => {
    const of = pages.filter((x) => x.group === p.group)
    const part = of.length > 1 ? ` (${of.indexOf(p) + 1}/${of.length})` : ''
    s.push({
      section: 'BOQ', title: `BOQ — ${p.group}${part}`, body: (
        <Frame>
          <div className="flex items-baseline justify-between">
            <p className="text-[15px] font-bold uppercase tracking-[0.28em] text-mint">Bill of Quantities · page {k + 1} of {pages.length}</p>
          </div>
          <h2 className="mt-2 font-display text-[40px] font-semibold text-white">{p.group}{part}</h2>
          <div className="mt-6 overflow-hidden rounded-3xl ring-1 ring-white/10">
            <div className="grid grid-cols-[60px_320px_1fr_80px_130px] bg-white/10 px-5 py-3 text-[15px] font-bold uppercase tracking-wider text-white/70">
              <span>#</span><span>Item</span><span>Specification</span><span className="text-center">Qty</span><span>Unit</span>
            </div>
            {p.rows.map((r) => (
              <div key={r.sr} className="grid grid-cols-[60px_320px_1fr_80px_130px] items-start border-t border-white/10 px-5 py-2 text-[16px]">
                <span className="text-white/45">{r.sr}</span>
                <span className="pr-4 font-semibold leading-snug text-white">{r.item}</span>
                <span title={r.specification} className="line-clamp-2 pr-4 text-[15px] leading-snug text-white/65"><Ph text={r.specification} /></span>
                <span className="text-center text-[18px] font-semibold text-white">{r.quantity}</span>
                <span>{isPlaceholder(r.unit) ? <span className="ph !text-[12px]">UNIT NEEDED</span> : <span className="text-white">{r.unit}</span>}</span>
              </div>
            ))}
          </div>
        </Frame>
      ),
    })
  })

  // 7. Inside the lab — kits
  const kits = lab.equipment ?? []
  chunk(kits, 8).forEach((group, k, all) => s.push({
    section: 'Inside the lab', title: `Inside the lab${all.length > 1 ? ` (${k + 1}/${all.length})` : ''}`, body: (
      <Frame>
        <SlideTitle eyebrow={`Inside the lab · ${k + 1} of ${all.length}`} title="What each kit does" sub="Click any kit to see how it works." />
        <div className="mt-7 grid grid-cols-4 gap-4">
          {group.map((kit) => (
            <button key={kit.name} onClick={() => openKit(kit)} className="group overflow-hidden rounded-3xl bg-white/[0.06] text-left ring-1 ring-white/10 transition hover:-translate-y-1 hover:ring-mint">
              <span className="block h-[170px] bg-white p-3"><img src={kit.image} alt="" className="h-full w-full object-contain transition duration-500 group-hover:scale-105" /></span>
              <span className="block px-4 pb-4 pt-3">
                <span className="block text-[18px] font-semibold leading-tight text-white">{kit.name}</span>
                <span className="mt-1 line-clamp-2 block text-[14.5px] leading-snug text-white/60">{kit.use}</span>
              </span>
            </button>
          ))}
        </div>
      </Frame>
    ),
  }))

  // 8. AR charts
  if (lab.arCharts?.length) s.push({
    section: 'Inside the lab', title: 'AR charts', body: (
      <Frame>
        <SlideTitle eyebrow="Inside the lab" title="AR charts that come alive in 3D" sub="Point the tablet at a chart and the planet, mission or monument appears in 3D with narration." />
        <div className="mt-8 grid grid-cols-5 gap-3">
          {lab.arCharts.slice(0, 15).map((src) => <img key={src} src={src} alt="" className="h-[150px] w-full rounded-2xl object-cover ring-1 ring-white/10" />)}
        </div>
      </Frame>
    ),
  })

  // 9. How it works
  s.push({
    section: 'How it works', title: 'How it works', body: (
      <Frame>
        <SlideTitle eyebrow="How it works" title="From delivery to daily use" />
        <div className="relative mt-10 grid grid-cols-5 gap-5">
          <div className="absolute left-[8%] right-[8%] top-[36px] h-[3px] bg-gradient-to-r from-brand via-teal to-mint" />
          {lab.howItWorks.map((st) => (
            <div key={st.step} className="relative flex flex-col items-center text-center">
              <span className="relative z-[1] grid h-[72px] w-[72px] place-items-center rounded-full bg-brand-gradient font-display text-[30px] font-bold text-white ring-8 ring-ink">{st.step}</span>
              <div className="mt-5 h-[170px] w-full overflow-hidden rounded-2xl ring-1 ring-white/10">
                {st.image ? <img src={st.image} alt="" className="h-full w-full object-cover" /> : <span className="grid h-full place-items-center"><PhBadge label="IMAGE NEEDED" /></span>}
              </div>
              <p className="mt-4 text-[21px] font-semibold text-white">{st.title}</p>
              <p className="mt-1.5 text-[15.5px] leading-snug text-white/60">{st.description}</p>
            </div>
          ))}
        </div>
      </Frame>
    ),
  })
  if (lab.training?.length) s.push({
    section: 'How it works', title: 'Teacher training', body: (
      <Frame>
        <SlideTitle eyebrow="Training" title={`${lab.training.length}-day hands-on teacher training`} />
        <div className="mt-10 grid grid-cols-3 gap-6">
          {lab.training.map((d) => {
            const dayKits = kits.filter((k) => k.trainingDay === d.day)
            return (
              <div key={d.day} className="flex flex-col rounded-[28px] bg-white/[0.06] p-8 ring-1 ring-white/10">
                <p className="flex items-center gap-2 text-[16px] font-bold uppercase tracking-[0.25em] text-mint"><GraduationCap className="h-5 w-5" /> Day {d.day}</p>
                <p className="mt-3 font-display text-[32px] font-semibold leading-tight text-white">{d.title}</p>
                <p className="mt-3 text-[18px] leading-snug text-white/65">{d.summary}</p>
                {dayKits.length > 0 && (
                  <div className="mt-auto flex -space-x-3 pt-6">
                    {dayKits.slice(0, 7).map((k) => <img key={k.name} src={k.image} alt="" title={k.name} className="h-14 w-14 rounded-full bg-white object-contain p-1 ring-2 ring-ink" />)}
                    {dayKits.length > 7 && <span className="grid h-14 w-14 place-items-center rounded-full bg-white/15 text-[15px] font-semibold text-white ring-2 ring-ink">+{dayKits.length - 7}</span>}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </Frame>
    ),
  })

  // 10. Installations
  s.push({
    section: 'Installations', title: 'Where we have set it up', body: (
      <Frame>
        <SlideTitle eyebrow="Where we have set it up" title="Installed and running in schools" />
        <div className="mt-9 grid grid-cols-[1fr_560px] gap-8">
          <div className="flex flex-col gap-5">
            {lab.installations.map((ins) => (
              <div key={ins.client} className="flex gap-6 rounded-3xl bg-white/[0.06] p-5 ring-1 ring-white/10">
                <span className="grid h-[130px] w-[200px] shrink-0 place-items-center overflow-hidden rounded-2xl bg-white/5">
                  {ins.photo ? <img src={ins.photo} alt="" className="h-full w-full object-cover" /> : <PhBadge label="PHOTO NEEDED" />}
                </span>
                <div>
                  <p className="flex items-center gap-2 text-[16px] font-bold uppercase tracking-[0.2em] text-mint"><MapPin className="h-5 w-5" /> {ins.state}</p>
                  <p className="mt-2 text-[22px] font-semibold leading-snug text-white">{ins.client}</p>
                  <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[17px] text-white/70">
                    <span>City: <Ph text={ins.city} /></span><span>Year: <Ph text={ins.year} /></span>{ins.labs && <span>Labs: <Ph text={ins.labs} /></span>}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="grid h-[600px] grid-rows-2 gap-4">
            {lab.images.slice(0, 2).map((src) => <img key={src} src={src} alt="" className="h-full min-h-0 w-full rounded-3xl object-cover ring-1 ring-white/10" />)}
          </div>
        </div>
      </Frame>
    ),
  })

  // 11. Book a demo
  s.push({
    section: 'Book a demo', title: 'Book a live demo', body: (
      <div className="absolute inset-0">
        <img src={lab.images[1] ?? lab.thumbnail} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/90 to-ink/60" />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-[120px] pb-[60px] text-center">
          <CalendarCheck className="h-16 w-16 text-mint" />
          <h2 className="mt-6 font-display text-[76px] font-semibold leading-none text-white">See it working, live.</h2>
          <p className="mt-6 max-w-[900px] text-[24px] leading-snug text-white/75">Book a live demo of the {lab.name}. Our team will walk you through the equipment, training and installation.</p>
          <div className="mt-12 flex gap-5">
            <button onClick={openForm} className="btn btn-primary !px-10 !py-5 !text-[22px]"><CalendarCheck className="h-6 w-6" /> Book a live demo</button>
            <a href={wa} target="_blank" rel="noopener noreferrer" className="btn !bg-[#25D366] !px-10 !py-5 !text-[22px] text-ink"><MessageCircle className="h-6 w-6" /> WhatsApp us</a>
          </div>
          <div className="mt-12 flex gap-10 text-[21px] text-white/80">
            <a href={telHref(company.contacts[0].phone)} className="inline-flex items-center gap-3 hover:text-white"><Phone className="h-6 w-6 text-mint" /> {company.contacts[0].phone}</a>
            <a href={`mailto:${company.enquiryEmail}`} className="inline-flex items-center gap-3 hover:text-white"><Mail className="h-6 w-6 text-mint" /> {company.enquiryEmail}</a>
          </div>
          <img src="brand/robokart-logo-light.png" alt="Robokart" className="mt-14 h-[54px] w-auto opacity-90" />
        </div>
      </div>
    ),
  })
  return s
}

/* ------------------------------------------------------------------ player */

function useScale() {
  const [scale, setScale] = useState(1)
  useEffect(() => {
    const on = () => setScale(Math.min(window.innerWidth / W, window.innerHeight / H))
    on(); window.addEventListener('resize', on)
    return () => window.removeEventListener('resize', on)
  }, [])
  return scale
}

export function Presentation({ labId, slide }: { labId: string; slide: number }) {
  const lab = findLab(labId)
  const scale = useScale()
  const [kit, setKit] = useState<Kit | null>(null)
  const [form, setForm] = useState(false)
  const [menu, setMenu] = useState(false)
  const [full, setFull] = useState(!!document.fullscreenElement)
  const dir = useRef(1)
  const slides = useMemo(() => (lab ? buildSlides(lab, setKit, () => setForm(true)) : []), [lab])
  const n = slides.length
  const i = Math.min(slide, Math.max(0, n - 1))
  const cur = slides[i]
  const sections = useMemo(() => [...new Set(slides.map((s) => s.section))], [slides])

  const go = useCallback((k: number) => {
    if (!lab) return
    const t = Math.max(0, Math.min(n - 1, k))
    if (t === i) return
    dir.current = t > i ? 1 : -1
    window.location.replace(presentHref(lab.id, t + 1))
  }, [lab, n, i])

  const exit = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {})
    window.location.hash = demoHref()
  }, [])

  const toggleFull = () => {
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {})
    else void document.documentElement.requestFullscreen?.().catch(() => {})
  }

  useEffect(() => {
    const on = () => setFull(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', on)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('fullscreenchange', on); document.body.style.overflow = '' }
  }, [])

  useEffect(() => { if (lab && cur) document.title = `${cur.title} — ${lab.name} — Robokart` }, [lab, cur])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement
      if (form || /INPUT|TEXTAREA|SELECT/.test(t.tagName)) return
      if (kit || menu) { if (e.key === 'Escape') { setKit(null); setMenu(false) } return }
      if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(e.key) && !(e.key === 'Enter' && t.tagName === 'BUTTON')) { e.preventDefault(); go(i + 1) }
      else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); go(i - 1) }
      else if (e.key === 'Home') go(0)
      else if (e.key === 'End') go(n - 1)
      else if (e.key.toLowerCase() === 'f') toggleFull()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, i, n, kit, menu, form])

  // Swipe on touch screens
  const touch = useRef<number | null>(null)

  if (!lab) {
    return (
      <div className="fixed inset-0 z-[100] grid place-items-center bg-ink text-white">
        <div className="text-center"><p className="text-2xl">Lab not found.</p><a href={demoHref()} className="btn btn-primary mt-6">All lab demos</a></div>
      </div>
    )
  }

  const secIndex = sections.indexOf(cur.section)

  return (
    <div className="fixed inset-0 z-[100] select-none overflow-hidden bg-[#050915] text-white"
      onTouchStart={(e) => { touch.current = e.touches[0].clientX }}
      onTouchEnd={(e) => { if (touch.current === null) return; const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 60) go(i + (d < 0 ? 1 : -1)); touch.current = null }}>

      {/* Stage */}
      <div className="absolute left-1/2 top-1/2" style={{ width: W, height: H, transform: `translate(-50%, -50%) scale(${scale})` }}>
        <div className="absolute inset-0 overflow-hidden bg-ink">
          <div className="absolute inset-0 opacity-70 [background-image:radial-gradient(circle_at_85%_10%,rgba(22,160,212,0.28),transparent_45%),radial-gradient(circle_at_10%_95%,rgba(82,191,152,0.18),transparent_40%)]" />
          <div className="absolute inset-0 opacity-50 [background-image:linear-gradient(rgba(122,162,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(122,162,255,0.06)_1px,transparent_1px)] [background-size:60px_60px]" />
          <AnimatePresence initial={false} custom={dir.current} mode="popLayout">
            <motion.div key={i} className="absolute inset-0" custom={dir.current}
              initial={{ opacity: 0, x: dir.current * 80 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir.current * -80 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}>
              {cur.body}
            </motion.div>
          </AnimatePresence>
          {i > 0 && i < n - 1 && <img src="brand/robokart-logo-light.png" alt="" className="pointer-events-none absolute right-[90px] top-[34px] h-[34px] w-auto opacity-80" />}
        </div>
      </div>

      {/* Top bar */}
      <div className="absolute inset-x-0 top-0 z-10 flex items-center gap-3 p-3">
        <div className="flex flex-1 gap-1.5">
          {sections.map((sec, k) => {
            const idx = slides.findIndex((s) => s.section === sec)
            const count = slides.filter((s) => s.section === sec).length
            const done = k < secIndex ? 1 : k === secIndex ? (slides.slice(idx, i + 1).length) / count : 0
            return (
              <button key={sec} onClick={() => go(idx)} title={sec} className="group relative h-6 flex-1">
                <span className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 overflow-hidden rounded-full bg-white/15">
                  <span className="block h-full bg-mint transition-all duration-500" style={{ width: `${done * 100}%` }} />
                </span>
                <span className="absolute left-0 top-6 hidden whitespace-nowrap rounded bg-black/70 px-2 py-0.5 text-xs group-hover:block">{sec}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Bottom controls */}
      <div className="absolute inset-x-0 bottom-0 z-10 flex items-center justify-between gap-3 bg-gradient-to-t from-black/60 to-transparent px-4 pb-4 pt-10 sm:px-6">
        <div className="flex items-center gap-2">
          <button onClick={exit} className="icon-btn !border-white/20 !bg-white/10 text-white" aria-label="Exit demo" title="Exit (back to labs)"><X className="h-5 w-5" /></button>
          <button onClick={() => setMenu(true)} className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20">
            <List className="h-4 w-4" /> <span className="hidden sm:inline">{cur.section}</span>
          </button>
          <button onClick={toggleFull} className="icon-btn !border-white/20 !bg-white/10 text-white" aria-label={full ? 'Exit full screen' : 'Full screen'} title={full ? 'Exit full screen (F)' : 'Full screen (F)'}>
            {full ? <Minimize className="h-5 w-5" /> : <Expand className="h-5 w-5" />}
          </button>
        </div>
        <p className="text-sm tabular-nums text-white/70">{i + 1} / {n}</p>
        <div className="flex items-center gap-2">
          <button onClick={() => go(i - 1)} disabled={i === 0} className="icon-btn !h-12 !w-12 !border-white/20 !bg-white/10 text-white disabled:opacity-30" aria-label="Previous slide"><ChevronLeft className="h-6 w-6" /></button>
          {i < n - 1
            ? <button onClick={() => go(i + 1)} data-ripple className="btn btn-primary !px-6 !py-3 sm:!px-8">Next <ChevronRight className="h-5 w-5" /></button>
            : <button onClick={exit} className="btn btn-primary !px-6 !py-3">Finish <X className="h-5 w-5" /></button>}
        </div>
      </div>

      {/* Section menu */}
      <AnimatePresence>
        {menu && (
          <motion.div className="absolute inset-0 z-20 flex bg-black/60 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMenu(false)}>
            <motion.nav initial={{ x: -40 }} animate={{ x: 0 }} exit={{ x: -40 }} onClick={(e) => e.stopPropagation()} aria-label="Slides"
              className="h-full w-[340px] overflow-y-auto border-r border-white/10 bg-ink p-5">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-mint">{lab.name}</p>
              {sections.map((sec) => (
                <div key={sec} className="mb-3">
                  <p className="px-2 text-[11px] font-bold uppercase tracking-[0.2em] text-white/40">{sec}</p>
                  {slides.map((s, k) => s.section === sec && (
                    <button key={k} onClick={() => { go(k); setMenu(false) }}
                      className={cn('mt-0.5 flex w-full gap-3 rounded-lg px-2 py-1.5 text-left text-sm transition', k === i ? 'bg-brand/25 text-white' : 'text-white/70 hover:bg-white/10')}>
                      <span className="w-6 tabular-nums text-white/40">{k + 1}</span>{s.title}
                    </button>
                  ))}
                </div>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Kit detail */}
      <AnimatePresence>
        {kit && (
          <motion.div className="absolute inset-0 z-20 grid place-items-center bg-black/70 p-4 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setKit(null)}>
            <motion.div onClick={(e) => e.stopPropagation()} initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.97, opacity: 0 }}
              role="dialog" aria-modal="true" aria-label={kit.name}
              className="relative grid max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[28px] bg-ink ring-1 ring-white/15 md:grid-cols-2">
              <div className="grid place-items-center bg-white p-8"><img src={kit.image} alt={kit.name} className="max-h-[380px] object-contain" /></div>
              <div className="p-8">
                {kit.trainingDay && <p className="text-xs font-bold uppercase tracking-[0.25em] text-mint">Training day {kit.trainingDay}</p>}
                <h3 className="mt-2 pr-10 font-display text-3xl font-semibold text-white">{kit.name}</h3>
                {([['What it is', kit.whatItIs], ['How it works', kit.howItWorks], ['Use in class', kit.use]] as const).map(([h, t]) => (
                  <div key={h} className="mt-5"><p className="font-semibold text-mint">{h}</p><p className="mt-1 text-lg leading-relaxed text-white/80">{t}</p></div>
                ))}
              </div>
              <button onClick={() => setKit(null)} className="icon-btn absolute right-4 top-4 !border-white/20 !bg-white/10 text-white" aria-label="Close"><X className="h-5 w-5" /></button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Booking form */}
      <AnimatePresence>
        {form && (
          <motion.div className="absolute inset-0 z-30 overflow-y-auto bg-black/75 p-4 backdrop-blur-sm sm:p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="mx-auto max-w-6xl">
              <div className="mb-4 flex justify-end"><button onClick={() => setForm(false)} className="icon-btn !border-white/20 !bg-white/10 text-white" aria-label="Close form"><X className="h-5 w-5" /></button></div>
              <div className="rounded-[32px] bg-bg p-4 text-fg sm:p-6"><BookDemoTab lab={lab} /></div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
