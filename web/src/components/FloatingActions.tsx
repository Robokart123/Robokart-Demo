import { ArrowUp, MessageCircle } from 'lucide-react'
import { useEffect, useState } from 'react'
import { company } from '../content/company'
import { cn } from '../lib/utils'

export function FloatingActions() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > 700)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top" tabIndex={show ? 0 : -1} data-ripple
        className={cn('icon-btn !h-12 !w-12 shadow-xl transition-all duration-500', show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0')}>
        <ArrowUp className="h-5 w-5" />
      </button>
      <a href={`https://wa.me/${company.whatsapp}?text=${encodeURIComponent('Hello Robokart, I would like to know more about your labs.')}`}
        target="_blank" rel="noopener noreferrer" aria-label="Chat with Robokart on WhatsApp" data-ripple
        className="group relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/30 transition duration-300 hover:scale-110 active:scale-90">
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366]/40 [animation-duration:2.4s]" />
        <MessageCircle className="relative h-6 w-6 group-hover:wiggle" fill="currentColor" strokeWidth={1.5} />
        <span className="pointer-events-none absolute right-16 translate-x-2 whitespace-nowrap rounded-full bg-fg px-3 py-1.5 text-sm font-medium text-bg opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100">Chat on WhatsApp</span>
      </a>
    </div>
  )
}
