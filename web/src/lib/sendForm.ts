// Sends a website form to the enquiry inbox (abhishek@robokart.com) through Web3Forms (https://web3forms.com).
// Web3Forms needs a free access key created for that inbox. Put it in WEB3FORMS_KEY below,
// or set VITE_WEB3FORMS_KEY as an environment variable when building (e.g. on Vercel).
// Without a key, or if sending fails, the form opens the visitor's email app instead.

const WEB3FORMS_KEY = '04cd9c2b-dd82-4c63-975c-79e8ab7095b8'

export const formKey = ((import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim() || WEB3FORMS_KEY).trim()

export async function sendForm(subject: string, fields: Record<string, string | undefined>, fromName = 'Robokart Website'): Promise<void> {
  if (!formKey) throw new Error('No Web3Forms access key')
  const data: Record<string, string> = { access_key: formKey, subject, from_name: fromName }
  for (const [k, v] of Object.entries(fields)) if (v && k !== 'website') data[k] = v
  if (fields.email) data.replyto = fields.email
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(data),
  })
  const out = await res.json().catch(() => ({} as { success?: boolean; message?: string }))
  if (!res.ok || out.success !== true) throw new Error(out.message || 'Request failed')
}
