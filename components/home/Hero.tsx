import type { CSSProperties } from 'react'
import { ArrowRight } from 'lucide-react'
import CountUp from '@/components/motion/CountUp'
import HeroMorph from './HeroMorph'
import type { Dictionary } from '@/lib/i18n'

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export default function Hero({ t }: { t: Dictionary['hero'] }) {
  return (
    <section className="grid-dark relative overflow-hidden bg-ink pt-16 text-white">
      {/* Soft light behind the screen */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-10 h-[560px] w-[560px] rounded-full bg-blue/25 blur-[120px]"
      />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-14 pt-14 sm:px-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:pb-20 lg:pt-20">
        <div>
          <p
            className="rise mb-6 inline-flex items-center gap-2 rounded-full border border-line-dark bg-ink-2/70 px-3 py-1.5 font-mono text-[0.68rem] font-medium uppercase tracking-[0.14em] text-sky"
            style={d(0)}
          >
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-mint" aria-hidden />
            {t.eyebrow}
          </p>
          <h1
            className="rise text-balance text-[2.35rem] font-extrabold leading-[1.05] tracking-[-0.025em] sm:text-5xl lg:text-[3.3rem]"
            style={d(90)}
          >
            <span className="text-sky">{t.title[0]}</span> {t.title.slice(1).join(' ')}
          </h1>
          <p className="rise mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-dark" style={d(420)}>
            {t.sub}
          </p>
          <div className="rise mt-8 flex flex-wrap items-center gap-3" style={d(520)}>
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-md bg-blue px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-2"
            >
              {t.ctaPrimary}
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 rounded-md border border-line-dark px-5 py-3 text-sm font-bold text-white transition-colors hover:border-sky hover:text-sky"
            >
              {t.ctaSecondary}
            </a>
          </div>
          <p className="rise mt-8 max-w-xl border-l-2 border-blue pl-4 text-sm leading-relaxed text-white/80" style={d(620)}>
            {t.credibility}
          </p>
        </div>

        <div className="rise" style={d(300)}>
          <HeroMorph t={t.morph} />
        </div>
      </div>

      {/* Facts strip */}
      <div className="relative border-t border-line-dark/70 bg-ink-2/60">
        <dl className="mx-auto grid max-w-7xl grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
          {t.stats.map((s, i) => (
            <div
              key={s.label}
              className={`py-6 pr-4 ${i % 2 === 1 ? 'pl-5' : ''} ${i > 1 ? 'border-t border-line-dark/70 lg:border-t-0' : ''} ${
                i > 0 ? 'lg:border-l lg:border-line-dark/70 lg:pl-8' : 'lg:pl-0'
              } ${i % 2 === 1 ? 'border-l border-line-dark/70' : ''}`}
            >
              <dd className="font-mono text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                <CountUp value={s.value} suffix={s.suffix} />
              </dd>
              <dt className="mt-1.5 text-sm text-muted-dark">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
