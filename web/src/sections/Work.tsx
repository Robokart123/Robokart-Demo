import { Award, ArrowLeft, ArrowRight, Play } from 'lucide-react'
import { useRef } from 'react'
import { useLightbox } from '../components/Lightbox'
import { Media } from '../components/Media'
import { SectionHeading } from '../components/SectionHeading'
import { achievements, img, imgSm, projects, training } from '../content/company'
import { useHoverPlay } from '../hooks/useHoverPlay'
import { poster } from '../lib/media'

type Project = (typeof projects)[number]

function ProjectCard({ p }: { p: Project }) {
  const { open } = useLightbox()
  const hp = useHoverPlay()
  const clip = p.clips?.[0]
  const items = [
    ...(p.clips ?? []).map((c) => ({ src: poster(c), alt: `${p.title} — ${p.region}`, video: c })),
    ...p.photos.map((ph) => ({ src: img(ph), alt: `${p.title} — ${p.region}` })),
  ]
  const thumbs = [...(p.clips ?? []).map(poster), ...p.photos.map(imgSm)].slice(1, 5)
  return (
    <article className="w-[84vw] max-w-[440px] shrink-0 snap-start">
      <button {...hp.bind} onClick={() => open(items)} data-ripple aria-label={`Open ${p.title}, ${p.region}`}
        className="glow tile group relative block w-full overflow-hidden rounded-[28px] border border-line bg-surface text-left">
        <div className="relative aspect-[4/3.4] overflow-hidden text-white">
          <Media video={clip} image={clip ? undefined : img(p.photos[0])} alt={`${p.title}, ${p.region}`} videoRef={hp.ref} playing={hp.playing} className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
          <span className="absolute right-4 top-4 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider backdrop-blur">{p.region}</span>
          {clip && (
            <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/20 backdrop-blur transition duration-500 group-hover:scale-50 group-hover:opacity-0">
              <Play className="h-6 w-6 translate-x-0.5" fill="currentColor" />
            </span>
          )}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <p className="font-display text-5xl font-semibold leading-none transition duration-500 group-hover:-translate-y-1 sm:text-6xl">{p.metric}</p>
            <p className="mt-1.5 text-xs uppercase tracking-wider text-white/70">{p.metricLabel}</p>
          </div>
        </div>
        <div className="p-6 pt-5">
          <h3 className="text-xl font-semibold">{p.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{p.detail}</p>
          <div className="mt-5 flex items-center justify-between">
            <div className="flex -space-x-3">
              {thumbs.map((t) => <img key={t} src={t} alt="" loading="lazy" className="h-10 w-10 rounded-full object-cover ring-2 ring-surface transition duration-300 group-hover:translate-x-1" />)}
            </div>
            <span className="text-xs font-semibold text-brand transition group-hover:translate-x-1">{items.length} {p.clips?.length ? 'clips' : 'photos'} →</span>
          </div>
        </div>
      </button>
    </article>
  )
}

export function Work() {
  const { open } = useLightbox()
  const track = useRef<HTMLDivElement>(null)
  const scroll = (d: number) => track.current?.scrollBy({ left: d * Math.min(460, window.innerWidth * 0.8), behavior: 'smooth' })
  const pad = 'max(1.25rem, calc((100vw - 80rem) / 2 + 2rem))'

  return (
    <section id="work" className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow="Our work" title="Programmes delivered at the scale of a state." lead="Hover a project to watch it — click to open the full reel." />
          <div className="flex gap-2">
            <button onClick={() => scroll(-1)} aria-label="Previous projects" data-ripple className="icon-btn !h-12 !w-12"><ArrowLeft className="h-5 w-5" /></button>
            <button onClick={() => scroll(1)} aria-label="Next projects" data-ripple className="icon-btn !h-12 !w-12"><ArrowRight className="h-5 w-5" /></button>
          </div>
        </div>
      </div>
      <div ref={track} className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-8 pt-2"
        style={{ paddingInline: pad, scrollPaddingInline: pad }}>
        {projects.map((p) => <ProjectCard key={p.id} p={p} />)}
      </div>

      {/* Achievements */}
      <div id="achievements" className="mx-auto mt-20 max-w-7xl scroll-mt-28 px-5 lg:px-8">
        <SectionHeading eyebrow="Achievements" title="Students who went on to build things." />
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          <div className="grid gap-4">
            {achievements.records.map((r) => (
              <div key={r.label} className="tile group relative overflow-hidden rounded-[28px] bg-brand-gradient p-8 text-white">
                <Award className="absolute -right-4 -top-4 h-28 w-28 text-white/15 transition duration-700 group-hover:rotate-12 group-hover:scale-110" />
                <p className="font-display text-6xl font-semibold">{r.metric}</p>
                <p className="mt-2 text-lg font-semibold">{r.label}</p>
                <p className="mt-1 text-white/85">{r.detail}</p>
              </div>
            ))}
          </div>
          {achievements.stories.map((s) => (
            <article key={s.id} className="glow tile card flex flex-col overflow-hidden">
              <button className="grid grid-cols-2 gap-1 bg-line" aria-label={`View photos: ${s.title}`}
                onClick={() => open(s.photos.map((ph, k) => ({ src: img(ph), alt: s.captions[k], caption: `${s.title} — ${s.captions[k]}` })))}>
                {s.photos.map((ph, k) => (
                  <figure key={ph} className="group relative aspect-[3/4] overflow-hidden bg-surface">
                    <img src={imgSm(ph)} alt={s.captions[k]} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                    <figcaption className="absolute bottom-3 left-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">{s.captions[k]}</figcaption>
                  </figure>
                ))}
              </button>
              <div className="flex flex-1 flex-col p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">{s.kicker}</p>
                <h3 className="mt-2 text-2xl font-semibold">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function TrainingCard({ t }: { t: typeof training.students & { metric?: string } }) {
  const hp = useHoverPlay()
  return (
    <article {...hp.bind} tabIndex={0} className="glow tile group relative overflow-hidden rounded-[32px] border border-line text-white">
      <Media video={t.clip} alt={`${t.title} training`} videoRef={hp.ref} playing={hp.playing} className="absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/10 transition duration-700 group-hover:via-black/40" />
      <div className="relative flex min-h-[500px] flex-col justify-end p-8 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mint">Training for</p>
        <div className="mt-2 flex items-end gap-4">
          <h3 className="text-4xl font-semibold sm:text-5xl">{t.title}</h3>
          {t.metric && <span className="mb-1 rounded-full bg-brand-gradient px-3 py-1 font-display text-sm font-semibold">{t.metric} trained</span>}
        </div>
        <ul className="mt-6 space-y-3">
          {t.points.map((p, k) => (
            <li key={p} className="flex gap-3 text-white/85 transition duration-500 group-hover:translate-x-1" style={{ transitionDelay: `${k * 40}ms` }}>
              <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mint" />{p}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export function Training() {
  return (
    <section id="training" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading eyebrow="Training & curriculum" align="center" title="Equipment is the start. Training makes it work."
          lead="Our R&D team’s curriculum is delivered through regular online and offline sessions for both students and teachers." />
        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          <TrainingCard t={training.students} />
          <TrainingCard t={training.teachers} />
        </div>
      </div>
    </section>
  )
}
