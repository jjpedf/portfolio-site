import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import { LateWidget, PayWidget, StockWidget } from './DecisionWidgets'
import { href, type Locale } from '@/lib/i18n/config'
import type { Dictionary } from '@/lib/i18n'

type PanelProps = {
  kicker: string
  title: string
  body: string
  to: string
  linkLabel: string
  delay: number
  children: ReactNode
}

function Panel({ kicker, title, body, to, linkLabel, delay, children }: PanelProps) {
  return (
    <Reveal delay={delay} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-panel shadow-[0_1px_0_rgba(11,31,58,0.04)]">
      <div className="border-b border-line bg-ink px-5 py-4 text-white">
        <p className="font-mono text-[0.66rem] font-medium uppercase tracking-[0.16em] text-sky">{kicker}</p>
        <h3 className="mt-1 text-xl font-extrabold tracking-tight">{title}</h3>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="mb-5 text-sm leading-relaxed text-muted">{body}</p>
        <div className="flex-1 rounded-xl border border-line bg-paper p-3.5 sm:p-4">{children}</div>
        <Link
          href={to}
          className="group mt-4 inline-flex items-center gap-1 self-start text-sm font-bold text-blue hover:text-blue-2"
        >
          {linkLabel}
          <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </Reveal>
  )
}

export default function Decisions({ lang, t }: { lang: Locale; t: Dictionary['decisions'] }) {
  return (
    <section id="decisions" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
      <SectionHeading label={t.label} title={t.title} sub={t.sub} />
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        <Panel
          kicker={t.pay.kicker}
          title={t.pay.title}
          body={t.pay.body}
          to={href(lang, '/work/payment-release-tower')}
          linkLabel={t.seeCase}
          delay={0}
        >
          <PayWidget t={t.pay} sample={t.sample} />
        </Panel>
        <Panel
          kicker={t.stock.kicker}
          title={t.stock.title}
          body={t.stock.body}
          to={href(lang, '/work/sale-inventory-availability')}
          linkLabel={t.seeCase}
          delay={90}
        >
          <StockWidget t={t.stock} sample={t.sample} />
        </Panel>
        <Panel
          kicker={t.late.kicker}
          title={t.late.title}
          body={t.late.body}
          to={href(lang, '/work/import-follow-up')}
          linkLabel={t.seeCase}
          delay={180}
        >
          <LateWidget t={t.late} sample={t.sample} />
        </Panel>
      </div>
    </section>
  )
}
