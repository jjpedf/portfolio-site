import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import ShotFrame from '@/components/work/ShotFrame'
import SavedSearchMock from './SavedSearchMock'
import { getProject, getShots } from '@/content/projects'
import { href, type Locale } from '@/lib/i18n/config'
import type { Dictionary } from '@/lib/i18n'

export default function Pillars({ lang, t }: { lang: Locale; t: Dictionary['services'] }) {
  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
      <SectionHeading label={t.label} title={t.title} sub={t.sub} />

      <div className="mt-14 space-y-16 lg:space-y-24">
        {t.items.map((item, i) => {
          const project = item.project ? getProject(item.project) : undefined
          const shots = project ? getShots(project, lang) : undefined
          const cover = shots?.images[0]
          const to = project ? href(lang, `/work/${project.slug}`) : undefined
          const flip = i % 2 === 1

          return (
            <div key={item.id} className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
              <Reveal className={`lg:col-span-5 ${flip ? 'lg:order-2' : ''}`}>
                <p className="flex items-center gap-3 font-mono text-[0.72rem] font-medium uppercase tracking-[0.16em] text-muted">
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-ink text-[0.72rem] font-semibold text-white">
                    {i + 1}
                  </span>
                  {item.kicker}
                </p>
                <h3 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-[2.1rem]">{item.title}</h3>
                <p className="mt-3 text-pretty text-base leading-relaxed text-muted sm:text-lg">{item.body}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {item.tools.map((tool) => (
                    <li
                      key={tool}
                      className="rounded-md border border-line bg-panel px-2 py-1 font-mono text-[0.7rem] font-medium text-ink"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>

                {project && to ? (
                  <div className="mt-7 border-l-2 border-blue pl-4">
                    <p className="font-mono text-[0.66rem] font-medium uppercase tracking-[0.16em] text-blue">
                      {t.proof} · {project.title}
                    </p>
                    <p className="mt-1.5 font-mono text-xl font-semibold tracking-tight">{project.proof.value[lang]}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted">{project.proof.label[lang]}</p>
                    <Link
                      href={to}
                      className="group mt-3 inline-flex items-center gap-1 text-sm font-bold text-blue hover:text-blue-2"
                    >
                      {t.open}
                      <ArrowUpRight
                        size={15}
                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>
                ) : (
                  <p className="mt-7 inline-flex items-center gap-2 rounded-md border border-dashed border-line px-3 py-2 text-sm text-muted">
                    <span className="h-1.5 w-1.5 rounded-full bg-warn" aria-hidden />
                    {t.soon}
                  </p>
                )}
              </Reveal>

              <Reveal delay={120} className={`lg:col-span-7 ${flip ? 'lg:order-1' : ''}`}>
                {project && cover && to ? (
                  <Link href={to} aria-label={`${t.open}: ${project.title}`} className="group block">
                    <ShotFrame
                      src={cover.src}
                      width={cover.width}
                      height={cover.height}
                      alt={cover.caption}
                      label={`${project.title} · ${project.platform}`}
                      sizes="(min-width: 1024px) 720px, 100vw"
                      className="transition-transform duration-500 ease-out group-hover:-translate-y-1"
                    />
                  </Link>
                ) : (
                  <SavedSearchMock t={t.search} note={t.illustration} />
                )}
              </Reveal>
            </div>
          )
        })}
      </div>

      <Reveal className="mt-16 flex justify-center">
        <Link
          href={href(lang, '/work')}
          className="group inline-flex items-center gap-2 rounded-md bg-ink px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-ink-3"
        >
          {t.all}
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      </Reveal>
    </section>
  )
}
