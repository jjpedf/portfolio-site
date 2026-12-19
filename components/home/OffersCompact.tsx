import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import { href, type Locale } from '@/lib/i18n/config'
import type { Dictionary } from '@/lib/i18n'

const ACCENT = ['border-t-blue', 'border-t-ink', 'border-t-ok']

/** The three offers at a glance. The full scope of each lives on /offers. */
export default function OffersCompact({ lang, t }: { lang: Locale; t: Dictionary['offers'] }) {
  return (
    <section id="offers" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
      <SectionHeading label={t.label} title={t.title} sub={t.short} />
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {t.items.map((o, i) => (
          <Reveal
            key={o.id}
            delay={i * 90}
            as="article"
            className={`flex flex-col rounded-2xl border border-line border-t-4 bg-panel p-6 ${ACCENT[i]}`}
          >
            <p className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] text-muted">
              0{i + 1} · {o.duration}
            </p>
            <h3 className="mt-2 text-xl font-extrabold tracking-tight">{o.name}</h3>
            <p className="mt-3 text-sm font-semibold italic leading-relaxed text-ink">{o.forWho}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted">{o.pitch}</p>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-8">
        <Link
          href={href(lang, '/offers')}
          className="group inline-flex items-center gap-2 text-sm font-bold text-blue hover:text-blue-2"
        >
          {t.more}
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      </Reveal>
    </section>
  )
}
