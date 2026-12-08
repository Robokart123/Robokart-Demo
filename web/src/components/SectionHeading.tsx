import { cn } from '../lib/utils'
import type { ReactNode } from 'react'

export function SectionHeading({ eyebrow, title, lead, align = 'left', className, id }:
  { eyebrow: string; title: ReactNode; lead?: ReactNode; align?: 'left' | 'center'; className?: string; id?: string }) {
  return (
    <div className={cn('halo max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="mt-5 text-balance text-4xl font-semibold leading-[1.04] sm:text-5xl lg:text-[3.3rem]">{title}</h2>
      {lead && <p className="mt-5 text-pretty text-lg leading-relaxed text-muted">{lead}</p>}
    </div>
  )
}
