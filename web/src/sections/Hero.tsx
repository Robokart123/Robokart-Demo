import { ArrowRight, Download, MapPin, MonitorPlay, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { useLightbox } from '../components/Lightbox'
import { company, solutions, stats } from '../content/company'
import { poster, vid } from '../lib/media'

function CircuitPulses() {
  const paths = [
    'M-20 120 H180 L230 170 H420 L460 130 H640',
    'M-20 520 H120 L170 470 H360 L400 510 H560',
    'M1460 200 H1240 L1190 250 H1010 L970 210 H860',
    'M1460 640 H1300 L1250 590 H1080',
    'M720 -20 V60 L770 110 V180',
  ]
  return (
    <svg className="pointer-events-none absolute inset-0 -z-10 h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="pulse" x1="0" x2="1"><stop stopColor="#52bf98" stopOpacity="0" /><stop offset=".5" stopColor="#16a0d4" /><stop offset="1" stopColor="#4285f4" stopOpacity="0" /></linearGradient>
      </defs>
      {paths.map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke="var(--color-brand)" strokeOpacity=".18" strokeWidth="1.5" />
          <path d={d} fill="none" stroke="url(#pulse)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="70 330" className="animate-dash" style={{ animationDelay: `${i * -1.3}s`, animationDuration: `${5 + i}s` }} />
        </g>
      ))}
      {[[230, 170], [460, 130], [170, 470], [400, 510], [1190, 250], [970, 210], [1250, 590], [770, 110]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="4.5" fill="var(--bg)" stroke="#16a0d4" strokeOpacity=".6" strokeWidth="1.6" />
      ))}
    </svg>
  )
}

const reel = [
  { video: 'atl-pi', caption: 'Tinkering lab · NMMC' },
  { video: 'astro-planets', caption: 'Astronomy lab · Uttar Pradesh' },
  { video: 'vr-solar', caption: 'AR & VR content' },
  { video: 'park-dna', caption: 'Science Park · BMC Mumbai' },
  { video: 'atl-circuit', caption: 'Electronics & coding' },
  { video: 'astro-vr', caption: 'VR in the classroom' },
]

function StatValue({ value, prefix, suffix, plain }: { value: number; prefix: string; suffix: string; plain?: boolean }) {
  return <>{prefix}{plain ? value : value.toLocaleString('en-IN')}{suffix}</>
}

export function Hero() {
  const { open } = useLightbox()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [cap, setCap] = useState(0)

  // Caption follows the reel (each shot is 2.5 s in hero-reel.mp4)
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    const on = () => setCap(Math.min(reel.length - 1, Math.floor(v.currentTime / 2.5)))
    v.addEventListener('timeupdate', on)
    return () => v.removeEventListener('timeupdate', on)
  }, [])

  return (
    <section id="top" className="relative isolate overflow-hidden pt-28 lg:pt-32">
      {/* ambient background */}
      <CircuitPulses />
      <div className="grid-bg absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="animate-aurora absolute -left-40 -top-40 -z-10 h-[560px] w-[560px] rounded-full bg-teal/25 blur-[130px]" />
      <div className="animate-aurora absolute -right-32 top-20 -z-10 h-[520px] w-[520px] rounded-full bg-brand/25 blur-[130px] [animation-delay:-6s]" />
      <div className="animate-aurora absolute bottom-0 left-1/3 -z-10 h-[380px] w-[380px] rounded-full bg-mint/20 blur-[120px] [animation-delay:-12s]" />

      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-[1.02fr_1fr] lg:px-8">
        <div className="halo">
          <p className="animate-rise inline-flex items-center gap-2.5 rounded-full border border-line bg-surface/60 py-1.5 pl-1.5 pr-4 text-sm text-muted backdrop-blur">
            <span className="rounded-full bg-brand-gradient px-2.5 py-0.5 text-xs font-semibold text-white">Since {company.founded}</span>
            <MapPin className="h-3.5 w-3.5" /> Mumbai · labs in 70+ cities
          </p>
          <h1 className="mt-7 text-balance text-[2.9rem] font-semibold leading-[0.98] sm:text-6xl lg:text-[4.4rem]">
            <span className="animate-rise inline-block [animation-delay:.08s]">Turning kids from</span>{' '}
            <span className="animate-rise inline-block [animation-delay:.16s]">consumers into</span>{' '}
            <span className="animate-rise relative inline-block [animation-delay:.24s]">
              <span className="text-gradient">creators</span>
              <svg viewBox="0 0 300 20" className="absolute -bottom-2 left-0 w-full" aria-hidden="true">
                <path d="M4 14 C 80 4, 200 4, 296 12" stroke="url(#ul)" strokeWidth="5" fill="none" strokeLinecap="round" strokeDasharray="320" strokeDashoffset="320"
                  style={{ animation: 'dash-in 1.2s .8s var(--ease-out-expo) forwards' }} />
                <defs><linearGradient id="ul" x1="0" x2="1"><stop stopColor="#52bf98" /><stop offset="1" stopColor="#4285f4" /></linearGradient></defs>
              </svg>
            </span>{' '}
            <span className="animate-rise inline-block [animation-delay:.32s]">of technology.</span>
          </h1>
          <p className="animate-rise mt-7 max-w-xl text-pretty text-lg leading-relaxed text-muted [animation-delay:.4s]">
            Robokart sets up and runs hands-on learning labs — Robotics, AI, STEM, Astronomy, AR/VR, Science and foundational
            learning — and trains the teachers and students who use them, across India.
          </p>
          <div className="animate-rise mt-9 flex flex-wrap items-center gap-3 [animation-delay:.5s]">
            <a href="#solutions" data-ripple className="btn btn-primary group !px-7 !py-3.5 text-[0.95rem]">
              Explore our labs <ArrowRight className="h-4 w-4 transition duration-300 group-hover:translate-x-1" />
            </a>
            <button data-ripple onClick={() => open(reel.map((r) => ({ src: poster(r.video), alt: r.caption, video: r.video })))}
              className="btn btn-ghost group !px-5 !py-3.5 text-[0.95rem]">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-brand-gradient text-white transition duration-300 group-hover:scale-110"><Play className="h-3 w-3 translate-x-px" fill="currentColor" /></span>
              Watch our labs
            </button>
            <a href="#/demo" data-ripple className="btn btn-ghost group !border-mint/60 !px-5 !py-3.5 text-[0.95rem]">
              <MonitorPlay className="h-4 w-4 text-mint" /> Lab demo
            </a>
            {company.profilePdf && (
              <a href={company.profilePdf} download className="group inline-flex items-center gap-2 px-2 py-3 text-sm font-medium text-muted transition hover:text-fg">
                <Download className="h-4 w-4 transition group-hover:translate-y-0.5" /> Company profile
              </a>
            )}
          </div>
        </div>

        {/* Video stage */}
        <div className="animate-rise relative mx-auto w-full max-w-[620px] [animation-delay:.3s]">
          <div className="pointer-events-none absolute -inset-10 -z-10 hidden animate-orbit rounded-full border border-dashed border-line lg:block" />
          <div className="glow group relative aspect-[4/3.3] overflow-hidden rounded-[34px] border border-line bg-surface-2 shadow-2xl" data-active="true">
            <video ref={videoRef} src={vid('hero-reel')} poster={poster('hero-reel')} autoPlay muted loop playsInline preload="auto"
              className="absolute inset-0 h-full w-full scale-[1.02] object-cover transition duration-[1.5s] group-hover:scale-110"
              aria-label="Montage of Robokart labs in use" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
              <span key={cap} className="animate-rise rounded-full bg-black/45 px-3.5 py-1.5 text-sm font-medium text-white backdrop-blur">{reel[cap].caption}</span>
              <span className="live-dot">Live from our labs</span>
            </div>
          </div>
          <div className="animate-float absolute -left-4 top-[14%] rounded-2xl border border-glass-line bg-glass px-4 py-3 shadow-xl backdrop-blur-xl sm:-left-10">
            <p className="font-display text-3xl font-semibold">10,000+</p>
            <p className="text-xs uppercase tracking-wider text-muted">labs set up</p>
          </div>
          <div className="animate-float absolute -right-3 bottom-[18%] rounded-2xl bg-brand-gradient px-4 py-3 text-white shadow-xl [animation-delay:-3s] sm:-right-8">
            <p className="font-display text-3xl font-semibold">20L+</p>
            <p className="text-xs uppercase tracking-wider text-white/85">students trained</p>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="mx-auto mt-16 max-w-7xl px-5 lg:px-8">
        <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[28px] border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
          {stats.map((s, i) => (
            <li key={s.label} className="spotlight animate-rise group relative bg-surface p-6 transition-colors duration-300 hover:bg-surface-2"
              style={{ animationDelay: `${0.55 + i * 0.06}s` }}>
              <p className="font-display text-3xl font-semibold tracking-tight transition duration-300 group-hover:text-brand sm:text-[2.2rem]">
                <StatValue {...s} />
              </p>
              <p className="mt-1.5 text-sm leading-snug text-muted">{s.label}</p>
              <span className="absolute bottom-0 left-6 right-6 h-[2px] origin-left scale-x-0 bg-brand-gradient transition-transform duration-500 group-hover:scale-x-100" />
            </li>
          ))}
        </ul>
      </div>

      {/* ticker */}
      <div className="pause-on-hover mt-14 flex overflow-hidden border-y border-line py-4 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
        <div className="animate-marquee flex shrink-0 gap-10 pr-10">
          {[...solutions, ...solutions].map((s, i) => (
            <a key={i} href="#solutions" tabIndex={i >= solutions.length ? -1 : 0}
              className="flex shrink-0 items-center gap-3 whitespace-nowrap font-display text-sm uppercase tracking-[0.18em] text-muted transition hover:text-fg">
              <span className="h-1.5 w-1.5 rotate-45 bg-mint" /> {s.title}
            </a>
          ))}
        </div>
      </div>
      <style>{'@keyframes dash-in { to { stroke-dashoffset: 0; } }'}</style>
    </section>
  )
}
