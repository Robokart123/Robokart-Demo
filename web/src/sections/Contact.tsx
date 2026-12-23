import { AnimatePresence, motion } from 'framer-motion'
import { CircleAlert, CircleCheck, Download, LoaderCircle, Mail, MapPin, MessageCircle, Phone, Send, User } from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { SectionHeading } from '../components/SectionHeading'
import { SocialIcons } from '../components/SocialIcons'
import { sendForm } from '../lib/sendForm'
import { emailError, findCountry, fullPhone, phoneError } from '../lib/phone'
import { PhoneField } from '../components/PhoneField'
import { company, solutions } from '../content/company'
import { cn, telHref } from '../lib/utils'

type Fields = { name: string; organisation: string; email: string; phone: string; city: string; interest: string; message: string; website: string }
const empty: Fields = { name: '', organisation: '', email: '', phone: '', city: '', interest: '', message: '', website: '' }

function validate(f: Fields, iso: string) {
  const e: Partial<Record<keyof Fields, string>> = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your name.'
  e.email = emailError(f.email)
  e.phone = phoneError(f.phone, findCountry(iso))
  for (const k of Object.keys(e) as (keyof Fields)[]) if (!e[k]) delete e[k]
  if (f.message.trim().length < 10) e.message = 'Please tell us a little about your requirement (10+ characters).'
  return e
}

function composeBody(f: Fields, iso: string) {
  return [
    `Name: ${f.name}`, `Organisation: ${f.organisation || '-'}`, `Email: ${f.email}`, `Phone: ${fullPhone(f.phone, findCountry(iso))}`,
    `City / State: ${f.city || '-'}`, `Interested in: ${f.interest || '-'}`, '', f.message,
  ].join('\n')
}

export function Contact() {
  const [f, setF] = useState<Fields>(empty)
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'mailto' | 'error'>('idle')

  useEffect(() => {
    const onInterest = (e: Event) => setF((x) => ({ ...x, interest: (e as CustomEvent<string>).detail }))
    window.addEventListener('robokart:interest', onInterest)
    return () => window.removeEventListener('robokart:interest', onInterest)
  }, [])

  const [iso, setIso] = useState('IN')
  const check = (k: 'email' | 'phone') => setErrors((x) => ({ ...x, [k]: k === 'email' ? emailError(f.email) : phoneError(f.phone, findCountry(iso)) }))
  const set = (k: keyof Fields) => (e: { target: { value: string } }) => {
    const v = k === 'email' ? e.target.value.replace(/\s/g, '') : e.target.value
    setF((x) => ({ ...x, [k]: v.slice(0, k === 'message' ? 2000 : 160) }))
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }))
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (f.website) return // honeypot: bots fill hidden fields
    const v = validate(f, iso)
    setErrors(v)
    if (Object.keys(v).length) {
      document.getElementById(`f-${Object.keys(v)[0]}`)?.focus()
      return
    }
    const subject = `Website enquiry — ${f.interest || 'General'} — ${f.name}`
    const mailto = () => {
      window.location.href = `mailto:${company.enquiryEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(composeBody(f, iso))}`
      setStatus('mailto')
    }
    setStatus('sending')
    try {
      await sendForm(subject, { ...f, phone: fullPhone(f.phone, findCountry(iso)) })
      setStatus('sent'); setF(empty)
    } catch {
      // No internet, or the forwarder refused (e.g. inside the desktop app): hand over to the email app
      mailto()
    }
  }

  const waText = encodeURIComponent(`Hello Robokart, I'd like to know more about ${f.interest || 'your labs'}.`)
  const input = 'w-full rounded-xl border bg-surface-2/60 px-4 py-3 text-fg outline-none transition duration-300 placeholder:text-muted/60 hover:border-brand/40 focus:-translate-y-0.5 focus:border-brand focus:bg-surface focus:ring-4 focus:ring-brand/15'

  return (
    <section id="contact" className="relative overflow-hidden py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="Contact us" title={<>Let’s plan your <span className="text-gradient">next lab.</span></>}
          lead="Tell us about your schools, budget or tender. Our team will get back to you with the right solution." />

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Details */}
          <div>
            <div className="glow relative flex h-full flex-col overflow-hidden rounded-[32px] border border-line bg-ink p-7 text-white sm:p-10" data-active="true">
              <div className="absolute inset-0 opacity-60 [background-image:linear-gradient(rgba(122,162,255,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(122,162,255,0.07)_1px,transparent_1px)] [background-size:48px_48px]" />
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-teal/30 blur-[90px]" />
              <div className="relative space-y-7">
                {company.contacts.map((c) => (
                  <div key={c.label}>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mint">{c.label}</p>
                    <p className="mt-2 flex items-center gap-2 text-lg font-semibold"><User className="h-4 w-4 text-white/50" /> {c.person}</p>
                    <div className="mt-2 flex flex-col gap-1.5">
                      <a href={telHref(c.phone)} className="inline-flex w-fit items-center gap-2 text-white/80 transition hover:text-white"><Phone className="h-4 w-4" /> {c.phone}</a>
                      {c.email && <a href={`mailto:${c.email}`} className="inline-flex w-fit items-center gap-2 text-white/80 transition hover:text-white"><Mail className="h-4 w-4" /> {c.email}</a>}
                    </div>
                  </div>
                ))}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mint">Head office</p>
                  <p className="mt-2 flex gap-2 text-white/80"><MapPin className="mt-1 h-4 w-4 shrink-0" /><span>{company.address.lines.map((l) => <span key={l} className="block">{l}</span>)}</span></p>
                </div>
                <div className="flex flex-wrap gap-2 pt-1">
                  <a href={`https://wa.me/${company.whatsapp}?text=${waText}`} target="_blank" rel="noopener noreferrer"
                    data-ripple className="btn !bg-[#25D366] !px-4 !py-2.5 text-ink">
                    <MessageCircle className="h-4 w-4" /> WhatsApp us
                  </a>
                  {company.profilePdf && (
                    <a href={company.profilePdf} download className="btn !border !border-white/20 !px-4 !py-2.5 text-white hover:!bg-white/10">
                      <Download className="h-4 w-4" /> Company profile
                    </a>
                  )}
                </div>
                <SocialIcons />
              </div>
              <div className="relative mt-8 overflow-hidden rounded-2xl ring-1 ring-white/10 lg:mt-auto">
                <iframe title="Robokart head office on Google Maps" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                  src={`https://maps.google.com/maps?q=${encodeURIComponent(company.address.mapQuery)}&z=15&output=embed`}
                  className="h-56 w-full grayscale-[35%]" />
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            <form noValidate onSubmit={submit} aria-describedby="form-status"
              className="card spotlight h-full p-7 sm:p-10">
              <div className="grid gap-5 sm:grid-cols-2">
                {([
                  ['name', 'Full name', 'text', 'name', true],
                  ['organisation', 'School / Organisation', 'text', 'organization', false],
                  ['email', 'Email', 'email', 'email', true],
                  ['phone', 'Phone', 'tel', 'tel', true],
                ] as const).map(([k, label, type, ac, req]) => (
                  <div key={k}>
                    <label htmlFor={`f-${k}`} className="mb-1.5 block text-sm font-semibold">{label}{req && <span className="text-brand"> *</span>}</label>
                    {k === 'phone' ? (
                      <PhoneField id="f-phone" iso={iso} number={f.phone} onIso={setIso} inputClass={input}
                        onNumber={(n) => { setF((x) => ({ ...x, phone: n })); if (errors.phone) setErrors((x) => ({ ...x, phone: undefined })) }}
                        onBlur={() => f.phone && check('phone')} error={errors.phone} errorId="e-phone" />
                    ) : (
                    <input id={`f-${k}`} type={type} autoComplete={ac} value={f[k]} onChange={set(k)} required={req}
                      onBlur={k === 'email' ? () => f.email && check('email') : undefined}
                      aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `e-${k}` : undefined}
                      className={cn(input, errors[k] ? 'border-red-400' : 'border-line')} />
                    )}
                    {errors[k] && <p id={`e-${k}`} className="mt-1.5 text-sm text-red-500">{errors[k]}</p>}
                  </div>
                ))}
                <div>
                  <label htmlFor="f-city" className="mb-1.5 block text-sm font-semibold">City / State</label>
                  <input id="f-city" autoComplete="address-level2" value={f.city} onChange={set('city')} className={cn(input, 'border-line')} />
                </div>
                <div>
                  <label htmlFor="f-interest" className="mb-1.5 block text-sm font-semibold">Interested in</label>
                  <select id="f-interest" value={f.interest} onChange={set('interest')} className={cn(input, 'border-line appearance-none bg-[url("data:image/svg+xml;utf8,<svg xmlns=%27http://www.w3.org/2000/svg%27 width=%2716%27 height=%2716%27 fill=%27none%27 stroke=%27%235b6785%27 stroke-width=%272%27><path d=%27m4 6 4 4 4-4%27/></svg>")] bg-[right_1rem_center] bg-no-repeat pr-10')}>
                    <option value="">Select a solution</option>
                    {solutions.map((s) => <option key={s.id} value={s.title}>{s.title}</option>)}
                    <option value="Modern School programme">Modern School programme</option>
                    <option value="Training">Teacher / student training</option>
                    <option value="AR & VR content / software">AR & VR content / software</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="f-message" className="mb-1.5 block text-sm font-semibold">Your requirement<span className="text-brand"> *</span></label>
                  <textarea id="f-message" rows={5} value={f.message} onChange={set('message')} required
                    aria-invalid={!!errors.message} aria-describedby={errors.message ? 'e-message' : undefined}
                    placeholder="e.g. number of schools, grades, timeline or tender details"
                    className={cn(input, 'resize-y', errors.message ? 'border-red-400' : 'border-line')} />
                  {errors.message && <p id="e-message" className="mt-1.5 text-sm text-red-500">{errors.message}</p>}
                </div>
                {/* honeypot */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="f-website">Website</label>
                  <input id="f-website" tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} />
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-muted">We use your details only to respond to this enquiry.</p>
                <button type="submit" disabled={status === 'sending'}
                  data-ripple className="btn btn-primary group !px-7 !py-3.5 disabled:opacity-60">
                  {status === 'sending' ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
                  {status === 'sending' ? 'Sending…' : 'Send enquiry'}
                </button>
              </div>

              <div id="form-status" aria-live="polite">
                <AnimatePresence>
                  {status === 'sent' && (
                    <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                      className="mt-6 flex items-start gap-2 rounded-xl bg-mint/15 p-4 text-sm text-fg"><CircleCheck className="h-5 w-5 shrink-0 text-mint" />
                      Thank you — your enquiry has been sent. Our team will contact you shortly.</motion.p>
                  )}
                  {status === 'mailto' && (
                    <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                      className="mt-6 flex items-start gap-2 rounded-xl bg-brand/10 p-4 text-sm text-fg"><CircleCheck className="h-5 w-5 shrink-0 text-brand" />
                      <span>Your email app has opened with the enquiry filled in — just press send. If nothing opened, write to{' '}
                        <a className="font-semibold text-brand underline" href={`mailto:${company.enquiryEmail}`}>{company.enquiryEmail}</a> or{' '}
                        <a className="font-semibold text-brand underline" href={`https://wa.me/${company.whatsapp}?text=${waText}`} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.</span></motion.p>
                  )}
                  {status === 'error' && (
                    <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                      className="mt-6 flex items-start gap-2 rounded-xl bg-red-500/10 p-4 text-sm text-red-600 dark:text-red-300"><CircleAlert className="h-5 w-5 shrink-0" />
                      <span>Sorry, the enquiry couldn’t be sent. Please call {company.contacts[0].phone} or email{' '}
                        <a className="font-semibold underline" href={`mailto:${company.enquiryEmail}`}>{company.enquiryEmail}</a>.</span></motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
