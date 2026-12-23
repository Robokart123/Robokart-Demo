import { AnimatePresence, motion } from 'framer-motion'
import { CalendarCheck, CircleAlert, CircleCheck, LoaderCircle, Mail, MessageCircle, Phone } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { sendForm } from '../lib/sendForm'
import { emailError, findCountry, fullPhone, phoneError } from '../lib/phone'
import { PhoneField } from '../components/PhoneField'
import { company } from '../content/company'
import type { Lab } from '../content/labs'
import { cn, telHref } from '../lib/utils'

type F = { name: string; organisation: string; designation: string; phone: string; email: string; city: string; date: string; message: string; website: string }
const empty: F = { name: '', organisation: '', designation: '', phone: '', email: '', city: '', date: '', message: '', website: '' }
const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)

function validate(f: F, iso: string) {
  const e: Partial<Record<keyof F, string>> = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your name.'
  if (f.organisation.trim().length < 2) e.organisation = 'Please enter your school or organisation.'
  e.phone = phoneError(f.phone, findCountry(iso))
  e.email = emailError(f.email)
  if (f.city.trim().length < 2) e.city = 'Please enter your city.'
  if (f.date && f.date < today()) e.date = 'Please choose today or a future date.'
  for (const k of Object.keys(e) as (keyof F)[]) if (!e[k]) delete e[k]
  return e
}

const FIELDS: [keyof F, string, string, string, boolean][] = [
  ['name', 'Full name', 'text', 'name', true],
  ['organisation', 'Organisation / School', 'text', 'organization', true],
  ['designation', 'Designation', 'text', 'organization-title', false],
  ['phone', 'Phone', 'tel', 'tel', true],
  ['email', 'Email', 'email', 'email', true],
  ['city', 'City', 'text', 'address-level2', true],
]

export function BookDemoTab({ lab }: { lab: Lab }) {
  const [f, setF] = useState<F>(empty)
  const [err, setErr] = useState<Partial<Record<keyof F, string>>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'mailto' | 'error'>('idle')
  const [iso, setIso] = useState('IN')
  const check = (k: 'email' | 'phone') => setErr((x) => ({ ...x, [k]: k === 'email' ? emailError(f.email) : phoneError(f.phone, findCountry(iso)) }))
  const set = (k: keyof F) => (e: { target: { value: string } }) => {
    const v = k === 'email' ? e.target.value.replace(/\s/g, '') : e.target.value
    setF((x) => ({ ...x, [k]: v.slice(0, k === 'message' ? 2000 : 160) }))
    if (err[k]) setErr((x) => ({ ...x, [k]: undefined }))
  }

  const body = () => [
    `Lab: ${lab.name}`, `Name: ${f.name}`, `Organisation: ${f.organisation}`, `Designation: ${f.designation || '-'}`,
    `Phone: ${fullPhone(f.phone, findCountry(iso))}`, `Email: ${f.email}`, `City: ${f.city}`, `Preferred date: ${f.date || '-'}`, '', f.message || '-',
  ].join('\n')
  const subject = () => `Live demo request — ${lab.name} — ${f.organisation || f.name}`
  const wa = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(`Hello Robokart, I'd like a live demo of the ${lab.name}.${f.name ? `\nName: ${f.name}` : ''}${f.organisation ? `\nOrganisation: ${f.organisation}` : ''}${f.city ? `\nCity: ${f.city}` : ''}${f.date ? `\nPreferred date: ${f.date}` : ''}`)}`

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (f.website) return
    const v = validate(f, iso)
    setErr(v)
    if (Object.keys(v).length) { document.getElementById(`bd-${Object.keys(v)[0]}`)?.focus(); return }
    setStatus('sending')
    try {
      await sendForm(subject(), { ...f, phone: fullPhone(f.phone, findCountry(iso)), lab: lab.name }, 'Robokart Website — Lab Demo')
      setStatus('sent'); setF(empty)
    } catch {
      // No internet, or the forwarder refused (e.g. inside the desktop app): hand over to the email app
      window.location.href = `mailto:${company.enquiryEmail}?subject=${encodeURIComponent(subject())}&body=${encodeURIComponent(body())}`
      setStatus('mailto')
    }
  }

  const input = 'w-full rounded-xl border bg-surface-2/60 px-4 py-3 text-fg outline-none transition duration-300 placeholder:text-muted/60 hover:border-brand/40 focus:border-brand focus:bg-surface focus:ring-4 focus:ring-brand/15'

  return (
    <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
      <div className="relative overflow-hidden rounded-[28px] border border-line bg-ink p-7 text-white sm:p-9">
        <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-teal/30 blur-[80px]" />
        <div className="relative">
          <CalendarCheck className="h-8 w-8 text-mint" />
          <h2 className="mt-4 text-3xl font-semibold">Book a live demo</h2>
          <p className="mt-3 text-white/70">Our team will show you the {lab.name} working and answer every question on equipment, training and installation.</p>
          <ul className="mt-7 space-y-3 text-white/85">
            <li><a href={telHref(company.contacts[0].phone)} className="inline-flex items-center gap-2 transition hover:text-white"><Phone className="h-4 w-4 text-mint" /> {company.contacts[0].phone} ({company.contacts[0].person})</a></li>
            <li><a href={`mailto:${company.enquiryEmail}`} className="inline-flex items-center gap-2 transition hover:text-white"><Mail className="h-4 w-4 text-mint" /> {company.enquiryEmail}</a></li>
          </ul>
          <a href={wa} target="_blank" rel="noopener noreferrer" data-ripple className="btn mt-8 w-full !bg-[#25D366] !py-3.5 text-ink">
            <MessageCircle className="h-4 w-4" /> Enquire on WhatsApp
          </a>
        </div>
      </div>

      <form noValidate onSubmit={submit} aria-describedby="bd-status" className="card spotlight p-7 sm:p-9">
        <div className="grid gap-5 sm:grid-cols-2">
          {FIELDS.map(([k, label, type, ac, req]) => (
            <div key={k}>
              <label htmlFor={`bd-${k}`} className="mb-1.5 block text-sm font-semibold">{label}{req && <span className="text-brand"> *</span>}</label>
              {k === 'phone' ? (
                <PhoneField id="bd-phone" iso={iso} number={f.phone} onIso={setIso} inputClass={input}
                  onNumber={(n) => { setF((x) => ({ ...x, phone: n })); if (err.phone) setErr((x) => ({ ...x, phone: undefined })) }}
                  onBlur={() => f.phone && check('phone')} error={err.phone} errorId="bde-phone" />
              ) : (
              <input id={`bd-${k}`} type={type} autoComplete={ac} value={f[k]} onChange={set(k)} required={req}
                onBlur={k === 'email' ? () => f.email && check('email') : undefined}
                aria-invalid={!!err[k]} aria-describedby={err[k] ? `bde-${k}` : undefined} className={cn(input, err[k] ? 'border-red-400' : 'border-line')} />
              )}
              {err[k] && <p id={`bde-${k}`} className="mt-1.5 text-sm text-red-500">{err[k]}</p>}
            </div>
          ))}
          <div>
            <label htmlFor="bd-date" className="mb-1.5 block text-sm font-semibold">Preferred date</label>
            <input id="bd-date" type="date" min={today()} value={f.date} onChange={set('date')} aria-invalid={!!err.date}
              className={cn(input, err.date ? 'border-red-400' : 'border-line')} />
            {err.date && <p className="mt-1.5 text-sm text-red-500">{err.date}</p>}
          </div>
          <div>
            <p className="mb-1.5 block text-sm font-semibold">Lab</p>
            <p className={cn(input, 'border-line font-semibold')}>{lab.name}</p>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="bd-message" className="mb-1.5 block text-sm font-semibold">Message</label>
            <textarea id="bd-message" rows={4} value={f.message} onChange={set('message')} placeholder="e.g. number of schools, grades, timeline or tender details"
              className={cn(input, 'resize-y border-line')} />
          </div>
          <div className="hidden" aria-hidden="true">
            <label htmlFor="bd-website">Website</label>
            <input id="bd-website" tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} />
          </div>
        </div>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted">We use your details only to arrange this demo.</p>
          <button type="submit" disabled={status === 'sending'} data-ripple className="btn btn-primary !px-7 !py-3.5 disabled:opacity-60">
            {status === 'sending' ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <CalendarCheck className="h-4 w-4" />}
            {status === 'sending' ? 'Sending…' : 'Request live demo'}
          </button>
        </div>
        <div id="bd-status" aria-live="polite">
          <AnimatePresence>
            {status === 'sent' && <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-6 flex gap-2 rounded-xl bg-mint/15 p-4 text-sm"><CircleCheck className="h-5 w-5 shrink-0 text-mint" />Thank you — your demo request has been sent. Our team will call you to confirm the date.</motion.p>}
            {status === 'mailto' && <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-6 flex gap-2 rounded-xl bg-brand/10 p-4 text-sm"><CircleCheck className="h-5 w-5 shrink-0 text-brand" /><span>Your email app has opened with the request filled in — just press send. If nothing opened, write to <a className="font-semibold text-brand underline" href={`mailto:${company.enquiryEmail}`}>{company.enquiryEmail}</a> or <a className="font-semibold text-brand underline" href={wa} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.</span></motion.p>}
            {status === 'error' && <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="mt-6 flex gap-2 rounded-xl bg-red-500/10 p-4 text-sm text-red-600 dark:text-red-300"><CircleAlert className="h-5 w-5 shrink-0" />Sorry, the request couldn’t be sent. Please call {company.contacts[0].phone} or use WhatsApp.</motion.p>}
          </AnimatePresence>
        </div>
      </form>
    </div>
  )
}
