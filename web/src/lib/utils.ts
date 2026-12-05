export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')
export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`
export const isElectron = typeof navigator !== 'undefined' && /Electron/i.test(navigator.userAgent)
