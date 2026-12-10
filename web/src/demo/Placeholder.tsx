import { PLACEHOLDER } from '../content/labs'
import { cn } from '../lib/utils'

/** Renders text, highlighting any "[… NEEDED]" style placeholder so missing data is obvious. */
export function Ph({ text, className }: { text: string | number | null | undefined; className?: string }) {
  const s = text === null || text === undefined || text === '' ? '[NOT PROVIDED]' : String(text)
  const parts = s.split(PLACEHOLDER)
  return (
    <span className={className}>
      {parts.map((p, i) => /^\[[^\]]+\]$/.test(p)
        ? <span key={i} className="ph">{p.slice(1, -1)}</span>
        : <span key={i}>{p}</span>)}
    </span>
  )
}

export function PhBadge({ label, className }: { label: string; className?: string }) {
  return <span className={cn('ph', className)}>{label}</span>
}
