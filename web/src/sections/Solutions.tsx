import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Check, Play, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Media } from '../components/Media'
import { SectionHeading } from '../components/SectionHeading'
import { img, modernSchool, solutions, type Solution } from '../content/company'
import { useHoverPlay } from '../hooks/useHoverPlay'
import { Icon } from '../lib/icons'
import { poster, vid } from '../lib/media'
import { cn } from '../lib/utils'

function LabTile({ s, big, onOpen }: { s: Solution; big: boolean; onOpen: (el: HTMLElement) => void }) {
  const hp = useHoverPlay()
  const clip = s.clips?.[0]
  return (
    <li className={cn(big ? 'sm:col-span-2' : '', 'min-h-0')}>
      <button {...hp.bind} onClick={(e) => onOpen(e.currentTarget)} data-ripple aria-haspopup="dialog"
        className={cn('glow tile group relative block w-full overflow-hidden rounded-[28px] border border-line text-left text-white',
          big ? 'aspect-[16/10] sm:aspect-[16/9]' : 'aspect-[4/4.6]')}>
        <Media video={clip} image={clip ? undefined : img(s.photos[0].src)} alt={s.photos[0].alt} videoRef={hp.ref} playing={hp.playing} position={s.id === 'language-lab' ? '30% 20%' : undefined} className="absolute inset-0" />
        <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition duration-500 group-hover:from-black/70" />
        <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/15 backdrop-blur transition duration-500 group-hover:rotate-45 group-hover:bg-white group-hover:text-ink">
          <ArrowUpRight className="h-5 w-5" />
        </span>
        {clip && (
          <span className={cn('absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-black/40 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider backdrop-blur transition duration-300', hp.playing && 'opacity-0')}>
            <Play className="h-2.5 w-2.5" fill="currentColor" /> <span className="[@media(hover:none)]:hidden">Hover to play</span><span className="hidden [@media(hover:none)]:inline">Tap to explore</span>
          </span>
        )}
        <span className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
          <span className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-white/15 backdrop-blur transition duration-500 group-hover:scale-110 group-hover:bg-brand-gradient">
            <Icon name={s.icon} className="h-5 w-5" />
          </span>
          <span className={cn('block font-display font-semibold leading-tight', big ? 'text-2xl sm:text-3xl' : 'text-lg')}>{s.title}</span>
          <span className={cn('mt-1.5 block max-w-md text-sm text-white/75 transition-all duration-500', big ? '' : 'max-h-0 opacity-0 group-hover:max-h-20 group-hover:opacity-100 group-focus-visible:max-h-20 group-focus-visible:opacity-100')}>{s.short}</span>
        </span>
      </button>
    </li>
  )
}

function LabSheet({ s, onClose }: { s: Solution; onClose: () => void }) {
  const items = [
    ...(s.clips ?? []).map((c) => ({ type: 'video' as const, key: c, src: poster(c), alt: s.title })),
    ...s.photos.map((p) => ({ type: 'image' as const, key: p.src, src: img(p.src), alt: p.alt })),
  ]
  const [i, setI] = useState(0)
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [onClose])
  const cur = items[i]

  return (
    <motion.div className="fixed inset-0 z-[90] flex justify-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <motion.aside role="dialog" aria-modal="true" aria-label={s.title}
        className="relative flex h-full w-full max-w-[760px] flex-col overflow-y-auto border-l border-line bg-bg shadow-2xl"
        initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 260, damping: 32 }}>
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-glass px-6 py-4 backdrop-blur-xl">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-gradient text-white"><Icon name={s.icon} className="h-5 w-5" /></span>
            <h3 className="text-lg font-semibold sm:text-xl">{s.title}</h3>
          </div>
          <button ref={closeRef} onClick={onClose} aria-label="Close" data-ripple className="icon-btn hover:rotate-90"><X className="h-5 w-5" /></button>
        </div>

        <div className="p-6">
          <div className="relative aspect-video overflow-hidden rounded-3xl border border-line bg-surface-2">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div key={cur.key} className="absolute inset-0" initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
                {cur.type === 'video'
                  ? <video src={vid(cur.key)} poster={cur.src} autoPlay muted loop playsInline className="h-full w-full object-cover" aria-label={`${s.title} clip`} />
                  : <img src={cur.src} alt={cur.alt} className="h-full w-full object-cover" />}
              </motion.div>
            </AnimatePresence>
            {cur.type === 'video' && <span className="live-dot absolute left-4 top-4">Live</span>}
          </div>
          {items.length > 1 && (
            <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1">
              {items.map((it, k) => (
                <button key={it.key} onClick={() => setI(k)} aria-label={`Show ${it.type} ${k + 1}`} data-ripple
                  className={cn('relative h-16 w-24 shrink-0 overflow-hidden rounded-xl ring-2 transition duration-300 active:scale-90', k === i ? 'ring-brand' : 'opacity-60 ring-transparent hover:opacity-100')}>
                  <img src={it.src} alt="" className="h-full w-full object-cover" />
                  {it.type === 'video' && <Play className="absolute bottom-1.5 left-1.5 h-3 w-3 text-white drop-shadow" fill="currentColor" />}
                </button>
              ))}
            </div>
          )}

          <p className="mt-7 text-[1.05rem] leading-relaxed text-fg/85">{s.description}</p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {s.benefits.map((b, k) => (
              <li key={b.title} className="spotlight card animate-pop !rounded-2xl p-5" style={{ animationDelay: `${0.15 + k * 0.06}s` }}>
                <p className="flex items-center gap-2 font-semibold"><span className="grid h-5 w-5 place-items-center rounded-full bg-mint/20 text-mint"><Check className="h-3 w-3" strokeWidth={3} /></span>{b.title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{b.text}</p>
              </li>
            ))}
          </ul>

          {s.equipment.length > 0 && (
            <>
              <p className="mt-9 text-xs font-semibold uppercase tracking-[0.2em] text-muted">Equipment provided</p>
              <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {s.equipment.map((e, k) => (
                  <li key={e.name} className="glow tile animate-pop group overflow-hidden rounded-2xl border border-line bg-surface" style={{ animationDelay: `${0.25 + k * 0.05}s` }}>
                    <div className="grid aspect-[4/3] place-items-center bg-white p-4">
                      {e.image
                        ? <img src={e.image} alt="" loading="lazy" className="max-h-full max-w-full object-contain transition duration-500 group-hover:-rotate-3 group-hover:scale-110" />
                        : <Icon name={s.icon} className="h-9 w-9 text-brand transition duration-500 group-hover:scale-125" />}
                    </div>
                    <p className="border-t border-line px-3 py-2.5 text-sm font-medium leading-snug">{e.name}</p>
                  </li>
                ))}
              </ul>
            </>
          )}
          <a href="#contact" data-ripple onClick={() => { window.dispatchEvent(new CustomEvent('robokart:interest', { detail: s.title })); onClose() }}
            className="btn btn-primary group mt-9 w-full !py-4">
            Enquire about this lab <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
          </a>
        </div>
      </motion.aside>
    </motion.div>
  )
}

export function Solutions() {
  const [openId, setOpenId] = useState<string | null>(null)
  const lastBtn = useRef<HTMLElement | null>(null)
  const open = solutions.find((s) => s.id === openId)
  const withVideo = solutions.filter((s) => s.clips?.length)
  const rest = solutions.filter((s) => !s.clips?.length)

  const close = () => { setOpenId(null); lastBtn.current?.focus() }

  return (
    <section id="solutions" className="relative py-24 sm:py-32">
      <div className="grid-bg absolute inset-0 -z-10 [mask-image:linear-gradient(transparent,black_20%,black_80%,transparent)]" />
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Our labs" title={<>From ideation to execution lab, <span className="text-gradient">we handle it all.</span></>}
            lead="Each solution comes with equipment, curriculum and training. Hover to see the labs in action — click to explore." />
        </div>

        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {withVideo.map((s) => <LabTile key={s.id} s={s} big onOpen={(el) => { lastBtn.current = el; setOpenId(s.id) }} />)}
          {rest.map((s) => <LabTile key={s.id} s={s} big={false} onOpen={(el) => { lastBtn.current = el; setOpenId(s.id) }} />)}
        </ul>

        <div className="card spotlight mt-4 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="shrink-0">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand">Modern School programme</p>
            <p className="mt-1 font-display text-2xl font-semibold">Every lab a school needs, delivered together.</p>
          </div>
          <ul className="flex flex-wrap gap-2 sm:ml-auto sm:max-w-xl sm:justify-end">
            {modernSchool.map((m) => <li key={m} className="chip">{m}</li>)}
          </ul>
        </div>
      </div>

      <AnimatePresence>{open && <LabSheet key={open.id} s={open} onClose={close} />}</AnimatePresence>
    </section>
  )
}
