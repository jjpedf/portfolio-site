import Reveal from '@/components/motion/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import DecisionTabs from './DecisionTabs'
import { href, type Locale } from '@/lib/i18n/config'
import type { Dictionary } from '@/lib/i18n'

export default function DecisionsCompact({ lang, t }: { lang: Locale; t: Dictionary['decisions'] }) {
  return (
    <section id="decisions" className="border-y border-line bg-panel">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <SectionHeading label={t.label} title={t.title} sub={t.short} />
        <Reveal delay={100} className="mt-10">
          <DecisionTabs
            t={t}
            links={{
              pay: href(lang, '/work/payment-release-tower'),
              stock: href(lang, '/work/sale-inventory-availability'),
              late: href(lang, '/work/import-follow-up'),
            }}
          />
        </Reveal>
      </div>
    </section>
  )
}
