import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import { href, type Locale } from '@/lib/i18n/config'
import type { Dictionary } from '@/lib/i18n'

/** Who is behind the work, in one paragraph and four stops. The long version lives on /about. */
export default function AboutCompact({ lang, t }: { lang: Locale; t: Dictionary['about'] }) {
  return (
    <section id="about" className="border-t border-line bg-panel">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:py-24">
        <div className="lg:col-span-6">
          <SectionHeading label={t.label} title={t.title} />
          <Reveal as="p" delay={60} className="mt-6 text-pretty text-base leading-relaxed text-ink/85 sm:text-[1.05rem]">
            {t.short}
          </Reveal>
          <Reveal delay={120} className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href={href(lang, '/about')}
              className="group inline-flex items-center gap-2 text-sm font-bold text-blue hover:text-blue-2"
            >
              {t.more}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <span className="font-mono text-sm text-muted">{t.signature}</span>
          </Reveal>
        </div>

        {/* Career as a route with four stops */}
        <Reveal as="ol" delay={100} className="grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:col-span-6">
          {t.timeline.map((step, i) => (
            <li key={step.period} className="border-t-2 border-line pt-4">
              <p className="flex items-center gap-2 font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-muted">
                <span
                  aria-hidden
                  className={`h-[9px] w-[9px] rounded-full border-2 ${
                    i === t.timeline.length - 1 ? 'border-blue bg-blue' : 'border-ink bg-panel'
                  }`}
                />
                {step.period}
              </p>
              <p className="mt-1.5 text-base font-bold">{step.title}</p>
              <p className="mt-0.5 text-sm leading-relaxed text-muted">{step.body}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
