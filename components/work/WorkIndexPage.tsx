import SectionHeading from '@/components/ui/SectionHeading'
import Reveal from '@/components/motion/Reveal'
import WorkGallery, { type WorkCard } from './WorkGallery'
import CaseCta from './CaseCta'
import { getShots, groupOrder, projects } from '@/content/projects'
import { getDictionary, href, type Locale } from '@/lib/i18n'

export default function WorkIndexPage({ lang }: { lang: Locale }) {
  const d = getDictionary(lang)
  const t = d.work

  const cards: WorkCard[] = projects.map((p) => ({
    slug: p.slug,
    n: p.n,
    title: p.title,
    tagline: p.tagline[lang],
    group: p.group,
    groupLabel: t.groups[p.group],
    platform: p.platform,
    proof: p.proof.value[lang],
    href: href(lang, `/work/${p.slug}`),
    cover: getShots(p, lang).cover,
  }))

  const groups = groupOrder
    .map((id) => ({ id, label: t.groups[id], count: projects.filter((p) => p.group === id).length }))
    .filter((g) => g.count > 0)

  return (
    <>
      <section className="grid-dark bg-ink pt-16 text-white">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-14 sm:px-8 lg:pb-20 lg:pt-20">
          <SectionHeading as="h1" tone="dark" label={d.nav.work} title={t.pageTitle} sub={t.pageSub} />
          <Reveal as="p" delay={100} className="mt-6 inline-flex items-center gap-2 rounded-md border border-line-dark bg-ink-2 px-3 py-2 text-xs text-muted-dark">
            <span className="h-1.5 w-1.5 rounded-full bg-mint" aria-hidden />
            {t.fictional}
          </Reveal>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:py-20">
        <WorkGallery cards={cards} groups={groups} allLabel={t.filterAll} readLabel={t.read} />
      </section>
      <CaseCta lang={lang} />
    </>
  )
}
