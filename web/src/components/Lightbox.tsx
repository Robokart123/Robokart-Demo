import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { vid } from '../lib/media'

export type LightboxItem = { src: string; alt: string; caption?: string; video?: string }
type Ctx = { open: (items: LightboxItem[], index?: number) => void }
const LightboxCtx = createContext<Ctx>({ open: () => {} })
export const useLightbox = () => useContext(LightboxCtx)

export function LightboxProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<LightboxItem[]>([])
  const [index, setIndex] = useState(0)
  const [isOpen, setOpen] = useState(false)
  const lastFocus = useRef<HTMLElement | null>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)

  const open = useCallback((list: LightboxItem[], i = 0) => {
    lastFocus.current = document.activeElement as HTMLElement
    setItems(list); setIndex(i); setOpen(true)
  }, [])
  const close = useCallback(() => { setOpen(false); lastFocus.current?.focus() }, [])
  const go = useCallback((d: number) => setIndex((i) => (i + d + items.length) % items.length), [items.length])

  useEffect(() => {
    if (!isOpen) return
    document.body.style.overflow = 'hidden'
    closeBtn.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [isOpen, close, go])

  const cur = items[index]
  return (
    <LightboxCtx.Provider value={{ open }}>
      {children}
      <AnimatePresence>
        {isOpen && cur && (
          <motion.div role="dialog" aria-modal="true" aria-label="Media viewer"
            className="fixed inset-0 z-[100] flex flex-col bg-[#04071a]/92 backdrop-blur-xl"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
            <div className="flex items-center justify-between px-5 py-4 text-sm text-white/70">
              <span className="font-display tabular-nums">{String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span>
              <button ref={closeBtn} onClick={close} aria-label="Close viewer" data-ripple
                className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-full bg-white/10 text-white transition hover:rotate-90 hover:bg-white/20 active:scale-90">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative flex flex-1 items-center justify-center px-4 pb-4 sm:px-20" onClick={(e) => e.stopPropagation()}>
              <AnimatePresence mode="wait">
                <motion.figure key={cur.video ?? cur.src} className="flex max-h-full w-full flex-col items-center"
                  initial={{ opacity: 0, scale: 0.94, y: 12 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}>
                  {cur.video ? (
                    <video src={vid(cur.video)} poster={cur.src} autoPlay muted loop playsInline controls
                      className="max-h-[74vh] w-auto max-w-full rounded-2xl shadow-2xl" />
                  ) : (
                    <img src={cur.src} alt={cur.alt} className="max-h-[74vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl" />
                  )}
                  <figcaption className="mt-4 max-w-2xl text-center text-sm text-white/75">{cur.caption ?? cur.alt}</figcaption>
                </motion.figure>
              </AnimatePresence>
              {items.length > 1 && (
                <>
                  <button onClick={() => go(-1)} aria-label="Previous" data-ripple
                    className="absolute left-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center overflow-hidden rounded-full bg-white/10 text-white transition hover:-translate-x-1 hover:bg-white/25 active:scale-90 sm:left-6">
                    <ChevronLeft className="h-6 w-6" />
                  </button>
                  <button onClick={() => go(1)} aria-label="Next" data-ripple
                    className="absolute right-2 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center overflow-hidden rounded-full bg-white/10 text-white transition hover:translate-x-1 hover:bg-white/25 active:scale-90 sm:right-6">
                    <ChevronRight className="h-6 w-6" />
                  </button>
                </>
              )}
            </div>
            {items.length > 1 && (
              <div className="no-scrollbar mx-auto flex max-w-full gap-2 overflow-x-auto px-5 pb-5" onClick={(e) => e.stopPropagation()}>
                {items.map((it, k) => (
                  <button key={k} onClick={() => setIndex(k)} aria-label={`Show item ${k + 1}`}
                    className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg ring-2 transition ${k === index ? 'ring-mint' : 'opacity-50 ring-transparent hover:opacity-100'}`}>
                    <img src={it.src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </LightboxCtx.Provider>
  )
}
