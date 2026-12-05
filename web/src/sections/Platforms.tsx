import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useLightbox } from '../components/Lightbox'
import { SectionHeading } from '../components/SectionHeading'
import { company, img, platforms } from '../content/company'
import { poster, vid } from '../lib/media'
import { cn } from '../lib/utils'

function ClipCycler({ clips, label }: { clips: string[]; label: string }) {
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % clips.length), 4500); return () => clearInterval(t) }, [clips.length])
  return (
    <div className="relative aspect-video">
      <AnimatePresence initial={false}>
        <motion.video key={clips[i]} src={vid(clips[i])} poster={poster(clips[i])} autoPlay muted loop playsInline aria-label={label}
          className="absolute inset-0 h-full w-full rounded-2xl object-cover"
          initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }} />
      </AnimatePresence>
      <div className="absolute bottom-3 left-3 flex gap-1.5">
        {clips.map((c, k) => (
          <button key={c} onClick={() => setI(k)} aria-label={`Show clip ${k + 1}`}
            className={cn('h-1.5 rounded-full transition-all duration-500', k === i ? 'w-7 bg-white' : 'w-2.5 bg-white/45 hover:bg-white/80')} />
        ))}
      </div>
    </div>
  )
}

export function Platforms() {
  const [active, setActive] = useState(platforms[0].id)
  const p = platforms.find((x) => x.id === active)!
  const { open } = useLightbox()
  return (
    <section id="platforms" className="relative overflow-hidden py-24 sm:py-32">
      <div className="animate-aurora absolute left-1/2 top-10 -z-10 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-brand/15 blur-[140px]" />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="In-house technology" align="center"
          title={<>Software built by us, <span className="text-gradient">for Indian classrooms.</span></>}
          lead="Our labs come with our own learning content and apps — in the languages students speak." />

        <div className="mx-auto mt-12 flex w-fit flex-wrap justify-center gap-1 rounded-full border border-line bg-surface/70 p-1.5 backdrop-blur" role="tablist" aria-label="Robokart platforms">
          {platforms.map((x) => (
            <button key={x.id} role="tab" aria-selected={x.id === active} onClick={() => setActive(x.id)} data-ripple
              className={cn('relative overflow-hidden rounded-full px-5 py-2.5 text-sm font-semibold transition active:scale-95', x.id === active ? 'text-white' : 'text-muted hover:text-fg')}>
              {x.id === active && <motion.span layoutId="plat-pill" className="absolute inset-0 rounded-full bg-brand-gradient" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
              <span className="relative">{x.name}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={p.id} role="tabpanel" initial={{ opacity: 0, y: 16, filter: 'blur(6px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }} transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mt-12 grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">{p.kicker}</p>
              <h3 className="mt-3 text-4xl font-semibold sm:text-5xl">{p.name}</h3>
              <p className="mt-5 text-lg leading-relaxed text-muted">{p.text}</p>
              {p.id === 'codiokids' ? (
                <>
                  <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-muted">Available in</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {p.features.map((f, k) => <li key={f} className="chip animate-pop" style={{ animationDelay: `${k * 0.04}s` }}>{f}</li>)}
                  </ul>
                </>
              ) : (
                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {p.features.map((f, k) => (
                    <li key={f} className="animate-pop flex items-start gap-2.5" style={{ animationDelay: `${k * 0.06}s` }}>
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-mint/20 text-mint"><Check className="h-3 w-3" strokeWidth={3} /></span>{f}
                    </li>
                  ))}
                </ul>
              )}
              {p.id === 'app' && company.playStore && (
                <a href={company.playStore} target="_blank" rel="noopener noreferrer" data-ripple className="btn btn-primary group mt-8">
                  Get it on Google Play <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
                </a>
              )}
            </div>
            <div className="glow group relative rounded-[30px] border border-line bg-surface p-2 shadow-2xl" data-active="true">
              <div className="absolute -inset-6 -z-10 rounded-[40px] bg-brand-gradient opacity-20 blur-3xl transition duration-700 group-hover:opacity-35" />
              <div className="flex items-center gap-1.5 px-3 pb-2 pt-1">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" /><span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" /><span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              </div>
              {p.clips.length ? <ClipCycler clips={p.clips} label={`${p.name} preview`} /> : (
                <button onClick={() => open([{ src: img(p.image), alt: `${p.name} screenshot` }])} aria-label={`Enlarge ${p.name} screenshot`} className="block w-full overflow-hidden rounded-2xl">
                  <img src={img(p.image)} alt={`${p.name} screenshot`} loading="lazy" className="w-full rounded-2xl bg-white transition duration-700 group-hover:scale-[1.03]" />
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
