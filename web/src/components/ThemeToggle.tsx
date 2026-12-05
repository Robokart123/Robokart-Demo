import { useTheme } from '../hooks/useTheme'

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  const dark = theme === 'dark'
  return (
    <button onClick={(e) => toggle(e)} role="switch" aria-checked={dark} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      title={dark ? 'Light mode' : 'Dark mode'}
      className="group relative flex h-11 w-[76px] items-center rounded-full border border-line bg-surface/70 p-1 backdrop-blur transition hover:border-brand/60 active:scale-95">
      <span className="absolute inset-y-1 left-1 w-9 rounded-full bg-brand-gradient shadow-lg transition-transform duration-500 [transition-timing-function:var(--ease-spring)]"
        style={{ transform: dark ? 'translateX(30px)' : 'translateX(0)' }} />
      {/* sun */}
      <span className="relative z-10 grid h-9 w-9 place-items-center">
        <svg viewBox="0 0 24 24" className={`h-[18px] w-[18px] transition duration-500 ${dark ? 'text-muted' : 'rotate-90 text-white'}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      </span>
      {/* moon */}
      <span className="relative z-10 grid h-9 w-9 place-items-center">
        <svg viewBox="0 0 24 24" className={`h-[17px] w-[17px] transition duration-500 ${dark ? '-rotate-12 text-white' : 'text-muted'}`} fill="currentColor" aria-hidden="true">
          <path d="M20.4 14.5A8.5 8.5 0 0 1 9.5 3.6a8.5 8.5 0 1 0 10.9 10.9Z" />
        </svg>
      </span>
    </button>
  )
}
