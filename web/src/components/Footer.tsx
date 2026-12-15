import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { company, nav, solutions } from '../content/company'
import { telHref } from '../lib/utils'
import { Logo } from './Logo'
import { SocialIcons } from './SocialIcons'

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-surface/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-5 pt-20 lg:px-8">
        <div className="grid gap-12 border-b border-line pb-14 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Logo className="h-11" />
            <p className="mt-6 max-w-xs text-muted">{company.promise}. Transforming kids from consumers to creators of technology since {company.founded}.</p>
            <SocialIcons className="mt-6" />
          </div>
          <nav aria-label="Footer">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Explore</p>
            <ul className="mt-5 space-y-2.5">
              {nav.map((n) => <li key={n.href}><a href={n.href} className="inline-block text-fg/80 transition duration-300 hover:translate-x-1 hover:text-brand">{n.label}</a></li>)}
              {company.profilePdf && <li><a href={company.profilePdf} download className="inline-block text-fg/80 transition duration-300 hover:translate-x-1 hover:text-brand">Company profile (PDF)</a></li>}
            </ul>
          </nav>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Labs</p>
            <ul className="mt-5 space-y-2.5">
              {solutions.slice(0, 7).map((s) => <li key={s.id}><a href="#solutions" className="inline-block text-fg/80 transition duration-300 hover:translate-x-1 hover:text-brand">{s.title}</a></li>)}
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Get in touch</p>
            <ul className="mt-5 space-y-3 text-fg/80">
              {company.contacts.map((c) => (
                <li key={c.phone}>
                  <p className="text-xs font-semibold text-muted">{c.label}</p>
                  <a href={telHref(c.phone)} className="mt-1 flex items-center gap-2 transition hover:text-brand"><Phone className="h-4 w-4" />{c.phone}</a>
                  {c.email && <a href={`mailto:${c.email}`} className="mt-0.5 flex items-center gap-2 transition hover:text-brand"><Mail className="h-4 w-4" />{c.email}</a>}
                </li>
              ))}
              <li className="flex gap-2"><MapPin className="mt-1 h-4 w-4 shrink-0" /><span>{company.address.lines.join(', ')}</span></li>
            </ul>
            <a href="#contact" data-ripple className="btn btn-primary group mt-6 !py-2.5">
              Send an enquiry <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" />
            </a>
          </div>
        </div>
        <div className="flex flex-col items-center justify-between gap-3 border-t border-line py-6 text-sm text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Robokart. All rights reserved.</p>
          <p>Your Results · Your Privacy · Our Responsibility</p>
        </div>
      </div>
    </footer>
  )
}
