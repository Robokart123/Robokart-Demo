// Sends a website form to the enquiry inbox through FormSubmit (https://formsubmit.co),
// a free form-to-email forwarder that needs no account or API key.
// The very first submission makes FormSubmit email an activation link to the inbox;
// forms are delivered after that link is clicked once.
import { company } from '../content/company'

export const FORM_ENDPOINT = `https://formsubmit.co/ajax/${company.enquiryEmail}`

export async function sendForm(subject: string, fields: Record<string, string | undefined>): Promise<void> {
  const data: Record<string, string> = { _subject: subject, _template: 'table', _captcha: 'false' }
  for (const [k, v] of Object.entries(fields)) if (v && k !== 'website') data[k] = v
  if (fields.email) data._replyto = fields.email
  const res = await fetch(FORM_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(data),
  })
  const out = await res.json().catch(() => ({} as { success?: string | boolean; message?: string }))
  if (!res.ok || String(out.success) !== 'true') throw new Error(out.message || 'Request failed')
}
