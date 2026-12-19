import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import ShotFrame from './ShotFrame'
import Gallery from './Gallery'
import VideoEmbed from './VideoEmbed'
import CaseCta from './CaseCta'
import { getShots, projects, type Project } from '@/content/projects'
import { getDictionary, href, type Locale } from '@/lib/i18n'

const label = 'font-mono text-[0.7rem] font-medium uppercase tracking-[0.18em]'

export default function CasePage({ lang, project }: { lang: Locale; project: Project }) {
  const d = getDictionary(lang)
  const t = d.work
  const { cover, images } = getShots(project, lang)
  const [first, ...rest] = images

  const index = projects.findIndex((p) => p.slug === project.slug)
  const prev = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]

  return (
    <article>
      {/* Header band */}
      <header className="grid-dark bg-ink pt-16 text-white">
        <div className="mx-auto max-w-7xl px-5 pb-28 pt-10 sm:px-8 lg:pb-40 lg:pt-14">
          <Link
            href={href(lang, '/work')}
            className="rise inline-flex items-center gap-1.5 text-sm font-semibold text-muted-dark hover:text-white"
          >
            <ArrowLeft size={15} aria-hidden />
            {t.back}
          </Link>
          <p className={`rise mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sky ${label}`} style={{ ['--d' as string]: '60ms' }}>
            <span className="rounded bg-white/10 px-1.5 py-0.5 text-white">{project.n}</span>
            {t.groups[project.group]}
            <span aria-hidden className="text-line-dark">
              /
            </span>
            <span className="text-muted-dark">{project.platform}</span>
          </p>
          <h1
            className="rise mt-4 max-w-4xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
            style={{ ['--d' as string]: '120ms' }}
          >
            {project.title}
          </h1>
          <p
            className="rise mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-muted-dark"
            style={{ ['--d' as string]: '200ms' }}
          >
            {project.tagline[lang]}
          </p>
        </div>
      </header>

      {/* Main screen, overlapping the band */}
      <div className="mx-auto -mt-20 max-w-6xl px-5 sm:px-8 lg:-mt-28">
        {first && (
          <div className="rise" style={{ ['--d' as string]: '300ms' }}>
            <ShotFrame
              src={first.src}
              width={first.width}
              height={first.height}
              alt={first.caption}
              label={`${project.title} · DEMO CO.`}
              priority
              parallax={false}
              sizes="(min-width: 1152px) 1088px, 100vw"
            />
          </div>
        )}
        <p className="mt-3 text-xs text-muted">{t.fictional}</p>
      </div>

      {/* Facts */}
      <div className="mx-auto mt-12 max-w-6xl px-5 sm:px-8">
        <Reveal as="dl" className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-3">
          <div className="bg-panel p-6">
            <dt className={`${label} text-blue`}>{t.result}</dt>
            <dd className="mt-2 font-mono text-xl font-semibold tracking-tight">{project.proof.value[lang]}</dd>
            <dd className="mt-1 text-sm leading-relaxed text-muted">{project.proof.label[lang]}</dd>
          </div>
          <div className="bg-panel p-6">
            <dt className={`${label} text-muted`}>{t.context}</dt>
            <dd className="mt-2 text-base font-semibold leading-snug">{t.contexts[project.context]}</dd>
          </div>
          <div className="bg-panel p-6">
            <dt className={`${label} text-muted`}>{t.stack}</dt>
            <dd className="mt-2.5 flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <span key={s} className="rounded-md border border-line bg-paper px-2 py-1 font-mono text-[0.7rem] font-medium">
                  {s}
                </span>
              ))}
            </dd>
          </div>
        </Reveal>
      </div>

      {/* Story */}
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:py-24">
        <Reveal as="section" className="lg:col-span-5">
          <h2 className={`${label} text-urgent`}>{t.problem}</h2>
          <blockquote className="mt-4 border-l-2 border-urgent pl-5 text-xl font-semibold leading-snug tracking-tight sm:text-2xl">
            “{project.quote[lang]}”
          </blockquote>
          <ul className="mt-7 space-y-3.5 text-base leading-relaxed text-ink/85">
            {project.problem[lang].map((item) => (
              <li key={item} className="flex gap-3">
                <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-urgent" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="space-y-12 lg:col-span-7">
          <Reveal as="section" delay={80}>
            <h2 className={`${label} text-blue`}>{t.solution}</h2>
            <p className="mt-4 text-pretty text-xl font-medium leading-relaxed tracking-tight">{project.solution[lang]}</p>
          </Reveal>
          <Reveal as="section" delay={120}>
            <h2 className={`${label} text-muted`}>{t.built}</h2>
            <ol className="mt-4 divide-y divide-line border-y border-line">
              {project.built[lang].map((item, i) => (
                <li key={item} className="flex gap-4 py-3.5 text-base leading-relaxed">
                  <span className="mt-0.5 font-mono text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
                  {item}
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal as="section" delay={160} className="rounded-2xl border border-ok/30 bg-ok-soft p-6">
            <h2 className={`${label} text-ok`}>{t.result}</h2>
            <p className="mt-3 text-lg leading-relaxed">{project.result[lang]}</p>
          </Reveal>
        </div>
      </div>

      {/* Walkthrough video (only once it is on YouTube) */}
      {project.youtubeId && (
        <section className="mx-auto max-w-5xl px-5 pb-16 sm:px-8 lg:pb-24">
          <Reveal as="h2" className={`mb-5 ${label} text-blue`}>
            {t.video}
          </Reveal>
          <Reveal>
            <VideoEmbed youtubeId={project.youtubeId} title={project.title} playLabel={t.playVideo} poster={cover} />
          </Reveal>
        </section>
      )}

      {/* More screens */}
      {rest.length > 0 && (
        <section className="border-t border-line bg-panel">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-24">
            <Reveal as="h2" className={`mb-8 ${label} text-blue`}>
              {t.gallery}
            </Reveal>
            <Gallery images={rest} zoomLabel={t.zoom} closeLabel={t.closeZoom} prevLabel={t.prev} nextLabel={t.next} />
          </div>
        </section>
      )}

      {/* Previous / next */}
      <nav aria-label={t.back} className="border-t border-line">
        <div className="mx-auto grid max-w-6xl sm:grid-cols-2">
          <Link href={href(lang, `/work/${prev.slug}`)} className="group px-5 py-8 transition-colors hover:bg-panel sm:px-8">
            <span className={`flex items-center gap-2 ${label} text-muted`}>
              <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" aria-hidden />
              {t.prev}
            </span>
            <span className="mt-2 block text-lg font-extrabold tracking-tight">{prev.title}</span>
          </Link>
          <Link
            href={href(lang, `/work/${next.slug}`)}
            className="group border-t border-line px-5 py-8 text-right transition-colors hover:bg-panel sm:border-l sm:border-t-0 sm:px-8"
          >
            <span className={`flex items-center justify-end gap-2 ${label} text-muted`}>
              {t.next}
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" aria-hidden />
            </span>
            <span className="mt-2 block text-lg font-extrabold tracking-tight">{next.title}</span>
          </Link>
        </div>
      </nav>

      <CaseCta lang={lang} />
    </article>
  )
}
