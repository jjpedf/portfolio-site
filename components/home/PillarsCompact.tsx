import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import PillarTabs, { type PillarTab } from './PillarTabs'
import { getProject, getShots } from '@/content/projects'
import { href, type Locale } from '@/lib/i18n/config'
import type { Dictionary } from '@/lib/i18n'

export default function PillarsCompact({ lang, t }: { lang: Locale; t: Dictionary['services'] }) {
  const items: PillarTab[] = t.items.map((item) => {
    const project = item.project ? getProject(item.project) : undefined
    const cover = project ? getShots(project, lang).images[0] : undefined
    return {
      id: item.id,
      kicker: item.kicker,
      title: item.title,
      body: item.body,
      tools: item.tools,
      proof:
        project && cover
          ? {
              project: project.title,
              platform: project.platform,
              value: project.proof.value[lang],
              label: project.proof.label[lang],
              href: href(lang, `/work/${project.slug}`),
              cover,
            }
          : undefined,
    }
  })

  return (
    <section id="services" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading label={t.label} title={t.title} />
        <Reveal>
          <Link
            href={href(lang, '/work')}
            className="group inline-flex items-center gap-2 rounded-md bg-ink px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-ink-3"
          >
            {t.all}
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </Reveal>
      </div>
      <Reveal delay={100} className="mt-10">
        <PillarTabs items={items} t={t} />
      </Reveal>
    </section>
  )
}
