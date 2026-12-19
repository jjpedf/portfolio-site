import SectionHeading from '@/components/ui/SectionHeading'
import Offers from '@/components/home/Offers'
import Engine from '@/components/home/Engine'
import CaseCta from '@/components/work/CaseCta'
import { getDictionary, type Locale } from '@/lib/i18n'

/** Full scope of the three offers, their sequence, and the pipeline behind the work. */
export default function OffersPage({ lang }: { lang: Locale }) {
  const d = getDictionary(lang)
  return (
    <>
      <section className="grid-dark bg-ink pt-16 text-white">
        <div className="mx-auto max-w-7xl px-5 pb-12 pt-14 sm:px-8 lg:pb-16 lg:pt-20">
          <SectionHeading as="h1" tone="dark" label={d.offers.pageLabel} title={d.offers.title} sub={d.offers.sub} />
        </div>
      </section>
      <Offers t={d.offers} />
      <Engine t={d.engine} />
      <CaseCta lang={lang} />
    </>
  )
}
