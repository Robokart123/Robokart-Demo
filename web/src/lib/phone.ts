// Country codes for the phone field. `len` is the allowed length of the national number (digits only, no leading 0).
export type Country = { iso: string; name: string; dial: string; len: [number, number]; start?: RegExp }

export const COUNTRIES: Country[] = [
  { iso: 'IN', name: 'India', dial: '+91', len: [10, 10], start: /^[6-9]/ },
  { iso: 'AE', name: 'United Arab Emirates', dial: '+971', len: [9, 9] },
  { iso: 'SA', name: 'Saudi Arabia', dial: '+966', len: [9, 9] },
  { iso: 'QA', name: 'Qatar', dial: '+974', len: [8, 8] },
  { iso: 'KW', name: 'Kuwait', dial: '+965', len: [8, 8] },
  { iso: 'OM', name: 'Oman', dial: '+968', len: [8, 8] },
  { iso: 'BH', name: 'Bahrain', dial: '+973', len: [8, 8] },
  { iso: 'NP', name: 'Nepal', dial: '+977', len: [10, 10] },
  { iso: 'BD', name: 'Bangladesh', dial: '+880', len: [10, 10] },
  { iso: 'LK', name: 'Sri Lanka', dial: '+94', len: [9, 9] },
  { iso: 'BT', name: 'Bhutan', dial: '+975', len: [8, 8] },
  { iso: 'SG', name: 'Singapore', dial: '+65', len: [8, 8] },
  { iso: 'MY', name: 'Malaysia', dial: '+60', len: [9, 10] },
  { iso: 'TH', name: 'Thailand', dial: '+66', len: [9, 9] },
  { iso: 'ID', name: 'Indonesia', dial: '+62', len: [9, 12] },
  { iso: 'PH', name: 'Philippines', dial: '+63', len: [10, 10] },
  { iso: 'HK', name: 'Hong Kong', dial: '+852', len: [8, 8] },
  { iso: 'JP', name: 'Japan', dial: '+81', len: [10, 10] },
  { iso: 'AU', name: 'Australia', dial: '+61', len: [9, 9] },
  { iso: 'NZ', name: 'New Zealand', dial: '+64', len: [8, 10] },
  { iso: 'US', name: 'United States', dial: '+1', len: [10, 10] },
  { iso: 'CA', name: 'Canada', dial: '+1', len: [10, 10] },
  { iso: 'GB', name: 'United Kingdom', dial: '+44', len: [10, 10] },
  { iso: 'IE', name: 'Ireland', dial: '+353', len: [9, 9] },
  { iso: 'DE', name: 'Germany', dial: '+49', len: [10, 11] },
  { iso: 'FR', name: 'France', dial: '+33', len: [9, 9] },
  { iso: 'NL', name: 'Netherlands', dial: '+31', len: [9, 9] },
  { iso: 'IT', name: 'Italy', dial: '+39', len: [9, 10] },
  { iso: 'ES', name: 'Spain', dial: '+34', len: [9, 9] },
  { iso: 'ZA', name: 'South Africa', dial: '+27', len: [9, 9] },
  { iso: 'KE', name: 'Kenya', dial: '+254', len: [9, 9] },
  { iso: 'NG', name: 'Nigeria', dial: '+234', len: [10, 10] },
]

export const findCountry = (iso: string) => COUNTRIES.find((c) => c.iso === iso) ?? COUNTRIES[0]

/** Keeps digits only and never more than the country allows. */
export const cleanPhone = (v: string, c: Country) => v.replace(/\D/g, '').replace(/^0+/, '').slice(0, c.len[1])

export function phoneError(number: string, c: Country): string | undefined {
  if (!number) return 'Please enter your phone number.'
  if (!/^\d+$/.test(number)) return 'Use numbers only.'
  const [min, max] = c.len
  if (number.length < min || number.length > max)
    return min === max ? `Enter a ${min}-digit ${c.name} number.` : `Enter a ${min}–${max} digit ${c.name} number.`
  if (c.start && !c.start.test(number)) return `Enter a valid ${c.name} mobile number.`
  return undefined
}

/** Strict email: one @, a name, a domain with a dot and a 2+ letter ending, no spaces. */
export const EMAIL_RE = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/
export function emailError(v: string): string | undefined {
  const s = v.trim()
  if (!s) return 'Please enter your email address.'
  if (!s.includes('@')) return 'Email must contain @.'
  if (!EMAIL_RE.test(s) || s.includes('..')) return 'Please enter a valid email address, e.g. name@school.com.'
  return undefined
}

export const fullPhone = (number: string, c: Country) => `${c.dial} ${number}`
