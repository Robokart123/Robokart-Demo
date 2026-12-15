import { AnimatePresence, motion } from 'framer-motion'
import { Expand, Play } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useLightbox } from '../components/Lightbox'
import { Media } from '../components/Media'
import { SectionHeading } from '../components/SectionHeading'
import { clients, gallery, img, imgSm, sectors, type GalleryCategory } from '../content/company'
import { useHoverPlay } from '../hooks/useHoverPlay'
import { Icon } from '../lib/icons'
import { poster } from '../lib/media'
import { cn } from '../lib/utils'

export function Sectors() {
  return (
    <section id="sectors" aria-labelledby="sectors-h" className="pb-12 sm:pb-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading id="sectors-h" eyebrow="Who we serve" title="Built for public education — and the people who deliver it." />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {sectors.map((s) => (
            <li key={s.title} className="glow spotlight tile card group p-7">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-surface-2 text-brand ring-1 ring-line transition duration-500 group-hover:-translate-y-1 group-hover:rotate-6 group-hover:bg-brand-gradient group-hover:text-white">
                <Icon name={s.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-lg font-semibold">{s.title}</h3>
              <p className="mt-1.5 text-sm text-muted">{s.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Clients() {
  const half = Math.ceil(clients.length / 2)
  const rows = [clients.slice(0, half), clients.slice(half)]
  return (
    <section id="clients" aria-labelledby="clients-h" className="overflow-hidden border-y border-line bg-surface/70 py-12 sm:py-14 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading id="clients-h" align="center" eyebrow="Our clients" title="Trusted by governments and public institutions." />
      </div>
      <div className="pause-on-hover mt-10 space-y-4 [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
        {rows.map((r, ri) => (
          <div key={ri} className="flex overflow-hidden">
            <ul className={cn('flex shrink-0 gap-4 pr-4', ri ? 'animate-marquee-slow [animation-direction:reverse]' : 'animate-marquee-slow')}>
              {[...r, ...r].map((c, i) => (
                <li key={i} aria-hidden={i >= r.length}
                  className="glow group flex h-24 w-72 shrink-0 items-center gap-4 rounded-2xl border border-line bg-surface px-4 transition duration-500 hover:-translate-y-1">
                  <span className="grid h-16 w-20 shrink-0 place-items-center rounded-xl bg-white p-1.5">
                    <img src={c.logo} alt="" className="max-h-full max-w-full object-contain grayscale-[40%] transition duration-500 group-hover:scale-110 group-hover:grayscale-0" />
                  </span>
                  <span className="text-sm font-semibold leading-snug text-fg/80 group-hover:text-fg">{c.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <ul className="sr-only">{clients.map((c) => <li key={c.name}>{c.name}</li>)}</ul>
    </section>
  )
}

const cats: ('All' | 'Videos' | GalleryCategory)[] = ['Videos', 'Labs', 'Students', 'Training', 'Milestones', 'All']
type G = (typeof gallery)[number]
const srcOf = (g: G, big: boolean) => (g.video ? poster(g.src) : big ? img(g.src) : imgSm(g.src))

function GalleryItem({ g, big, tall, onOpen }: { g: G; big: boolean; tall: boolean; onOpen: () => void }) {
  const hp = useHoverPlay()
  return (
    <motion.li layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }} className={cn(big && 'col-span-2 row-span-2', !big && tall && 'row-span-2')}>
      <button {...hp.bind} onClick={onOpen} data-ripple aria-label={`Open ${g.video ? 'video' : 'photo'}: ${g.alt}`}
        className="glow group relative block h-full w-full overflow-hidden rounded-2xl border border-line text-white transition duration-300 active:scale-[0.97]">
        <Media video={g.video ? g.src : undefined} image={g.video ? undefined : srcOf(g, big)} alt={g.alt} videoRef={hp.ref} playing={hp.playing} showBadge={false} className="absolute inset-0" />
        {g.video && (
          <span className={cn('absolute left-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-black/45 backdrop-blur transition duration-300', hp.playing && 'scale-0')}>
            <Play className="h-3.5 w-3.5 translate-x-px" fill="currentColor" />
          </span>
        )}
        <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
        <span className="absolute bottom-3 left-3 right-3 flex translate-y-3 items-end justify-between gap-2 text-left text-sm font-medium opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          {g.alt} <Expand className="h-4 w-4 shrink-0" />
        </span>
      </button>
    </motion.li>
  )
}

export function Gallery() {
  const [cat, setCat] = useState<(typeof cats)[number]>('Videos')
  const { open } = useLightbox()
  const shown = useMemo(() => (cat === 'All' ? gallery : cat === 'Videos' ? gallery.filter((g) => g.video) : gallery.filter((g) => g.cat === cat)), [cat])
  const items = shown.map((g) => ({ src: srcOf(g, true), alt: g.alt, video: g.video ? g.src : undefined }))
  return (
    <section id="gallery" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Gallery" title="Inside Robokart labs." lead="Real labs, real classrooms, real students. Videos play on hover." />
          <div className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto rounded-full px-5 lg:mx-0 lg:border lg:border-line lg:bg-surface/70 lg:p-1.5" role="tablist" aria-label="Filter gallery">
            {cats.map((c) => (
              <button key={c} role="tab" aria-selected={c === cat} onClick={() => setCat(c)} data-ripple
                className={cn('relative shrink-0 overflow-hidden rounded-full px-4 py-2 text-sm font-semibold transition active:scale-95', c === cat ? 'text-white' : 'text-muted hover:text-fg')}>
                {c === cat && <motion.span layoutId="gal-pill" className="absolute inset-0 rounded-full bg-brand-gradient" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
        </div>
        <motion.ul layout className="mt-12 grid auto-rows-[170px] grid-cols-2 gap-3 [grid-auto-flow:dense] sm:auto-rows-[210px] md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {shown.map((g, i) => <GalleryItem key={g.src} g={g} big={i % 7 === 0} tall={i % 5 === 2} onOpen={() => open(items, i)} />)}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  )
}
