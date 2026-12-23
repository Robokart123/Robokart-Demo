import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Search } from 'lucide-react'
import { COUNTRIES, cleanPhone, findCountry } from '../lib/phone'
import { cn } from '../lib/utils'

type Props = {
  id: string
  iso: string
  number: string
  onIso: (iso: string) => void
  onNumber: (n: string) => void
  onBlur?: () => void
  error?: string
  errorId?: string
  inputClass: string
}

const Flag = ({ iso }: { iso: string }) => (
  <img src={`flags/${iso}.svg`} alt="" width={22} height={15} className="h-[15px] w-[22px] shrink-0 rounded-[2px] object-cover ring-1 ring-black/10" />
)

/** Phone input with a country-code picker (flags) and digits-only, length-limited number. */
export function PhoneField({ id, iso, number, onIso, onNumber, onBlur, error, errorId, inputClass }: Props) {
  const c = findCountry(iso)
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const box = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false) }
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', esc)
    return () => { document.removeEventListener('mousedown', close); document.removeEventListener('keydown', esc) }
  }, [open])

  const term = q.trim().toLowerCase().replace(/^\+/, '')
  const list = COUNTRIES.filter((x) => !term || x.name.toLowerCase().includes(term) || x.dial.slice(1).startsWith(term) || x.iso.toLowerCase() === term)

  const pick = (iso2: string) => {
    onIso(iso2); setOpen(false); setQ('')
    onNumber(cleanPhone(number, findCountry(iso2)))
    setTimeout(() => input.current?.focus(), 0)
  }

  return (
    <div ref={box} className="relative">
      <div className={cn(inputClass, 'flex items-stretch !p-0', error ? 'border-red-400' : 'border-line')}>
        <button type="button" onClick={() => setOpen((o) => !o)} aria-haspopup="listbox" aria-expanded={open}
          aria-label={`Country code ${c.name} ${c.dial}`}
          className="flex shrink-0 items-center gap-1.5 rounded-l-xl border-r border-line px-3 text-sm font-semibold text-fg transition hover:bg-brand/5">
          <Flag iso={c.iso} /> {c.dial} <ChevronDown className={cn('h-3.5 w-3.5 text-muted transition', open && 'rotate-180')} />
        </button>
        <input ref={input} id={id} type="tel" inputMode="numeric" autoComplete="tel-national" value={number}
          onChange={(e) => onNumber(cleanPhone(e.target.value, c))} onBlur={onBlur}
          onKeyDown={(e) => { if (e.key.length === 1 && !/\d/.test(e.key) && !e.ctrlKey && !e.metaKey) e.preventDefault() }}
          maxLength={c.len[1]} placeholder={c.len[0] === c.len[1] ? `${c.len[0]}-digit number` : `${c.len[0]}–${c.len[1]} digit number`}
          required aria-invalid={!!error} aria-describedby={error ? errorId : undefined}
          className="min-w-0 flex-1 rounded-r-xl bg-transparent px-4 py-3 text-fg outline-none placeholder:text-muted/60" />
      </div>
      {open && (
        <div className="absolute left-0 top-full z-30 mt-2 w-72 overflow-hidden rounded-xl border border-line bg-surface shadow-xl">
          <div className="flex items-center gap-2 border-b border-line px-3 py-2">
            <Search className="h-4 w-4 text-muted" />
            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search country or code"
              className="w-full bg-transparent py-1 text-sm text-fg outline-none placeholder:text-muted/60" />
          </div>
          <ul role="listbox" className="max-h-64 overflow-y-auto py-1">
            {list.map((x) => (
              <li key={x.iso} role="option" aria-selected={x.iso === c.iso}>
                <button type="button" onClick={() => pick(x.iso)}
                  className={cn('flex w-full items-center gap-3 px-3 py-2 text-left text-sm transition hover:bg-brand/10', x.iso === c.iso && 'bg-brand/10 font-semibold')}>
                  <Flag iso={x.iso} /><span className="flex-1 truncate">{x.name}</span><span className="text-muted">{x.dial}</span>
                </button>
              </li>
            ))}
            {!list.length && <li className="px-3 py-3 text-sm text-muted">No match</li>}
          </ul>
        </div>
      )}
    </div>
  )
}
