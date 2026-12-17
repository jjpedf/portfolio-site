import type { CSSProperties } from 'react'
import { Check } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import type { Dictionary } from '@/lib/i18n'

type T = Dictionary['offers']

const WEEKS = 16
const TAIL = 4 // "ongoing" columns after week 16
const COLS = WEEKS + TAIL

const span = (from: number, to: number, delay: number) =>
  ({ gridColumn: `${from} / ${to + 1}`, '--grow-delay': `${delay}ms` }) as CSSProperties

const ACCENT = ['border-t-blue', 'border-t-ink', 'border-t-ok'] as const

/** The three offers on one timeline: how they chain, in weeks. */
function Timeline({ t }: { t: T }) {
  const [audit, build, fractional] = t.items
  const grid = { gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }
  const row = 'grid items-center gap-y-0 py-2'
  const label = 'mb-1.5 flex items-baseline justify-between gap-3 text-[0.8rem]'

  return (
    <Reveal className="rounded-2xl border border-line bg-panel p-5 sm:p-7">
      <p className="mb-5 font-mono text-[0.68rem] font-medium uppercase tracking-[0.16em] text-muted">{t.timeline}</p>
      <div className="overflow-x-auto pb-1">
        <div className="min-w-[940px]">
          {/* week ruler */}
          <div className="grid border-b border-line pb-2 font-mono text-[0.62rem] text-muted" style={grid}>
            {Array.from({ length: COLS }, (_, i) => (
              <span key={i} className="whitespace-nowrap border-l border-line pl-1">
                {i < WEEKS ? (i === 0 ? `${t.week} 1` : i % 2 === 0 ? i + 1 : '') : i === WEEKS ? t.ongoing : ''}
              </span>
            ))}
          </div>

          <div className="relative pt-3">
            {/* vertical guides */}
            <div aria-hidden className="pointer-events-none absolute inset-0 grid" style={grid}>
              {Array.from({ length: COLS }, (_, i) => (
                <span key={i} className={`border-l ${i % 4 === 0 ? 'border-line' : 'border-line/40'}`} />
              ))}
            </div>

            {/* Audit */}
            <div className="relative">
              <p className={label}>
                <b className="font-bold">{audit.name}</b>
                <span className="font-mono text-[0.68rem] text-muted">{audit.duration}</span>
              </p>
              <div className={row} style={grid}>
                <div className="grow-x flex h-9 overflow-hidden rounded-md bg-blue text-white" style={span(1, 4, 100)}>
                  {audit.phases.map((p) => (
                    <span key={p} className="flex flex-1 items-center justify-center truncate border-l border-white/25 px-1 text-[0.62rem] font-semibold first:border-0">
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Build + hypercare */}
            <div className="relative mt-3">
              <p className={label}>
                <b className="font-bold">{build.name}</b>
                <span className="font-mono text-[0.68rem] text-muted">{build.duration}</span>
              </p>
              <div className={row} style={grid}>
                <div className="grow-x flex h-9 overflow-hidden rounded-l-md bg-ink text-white" style={span(5, 12, 450)}>
                  {build.phases.map((p) => (
                    <span key={p} className="flex flex-1 items-center justify-center truncate border-l border-white/20 px-1 text-[0.66rem] font-semibold first:border-0">
                      {p}
                    </span>
                  ))}
                </div>
                <div
                  className="grow-x hatch-light flex h-9 items-center justify-center rounded-r-md bg-ok text-[0.66rem] font-semibold text-white"
                  style={span(13, 16, 1000)}
                >
                  {t.hypercare}
                </div>
              </div>
            </div>

            {/* Fractional */}
            <div className="relative mt-3">
              <p className={label}>
                <b className="font-bold">{fractional.name}</b>
                <span className="font-mono text-[0.68rem] text-muted">{fractional.duration}</span>
              </p>
              <div className={row} style={grid}>
                <div
                  className="grow-x flex h-9 items-center rounded-l-md border border-r-0 border-dashed border-ok bg-ok-soft px-3 text-[0.66rem] font-semibold text-ok [mask-image:linear-gradient(to_right,black_55%,transparent)]"
                  style={span(17, COLS, 1350)}
                >
                  {fractional.phases[0]} →
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  )
}

export default function Offers({ t }: { t: T }) {
  return (
    <section id="offers" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
      <SectionHeading label={t.label} title={t.title} sub={t.sub} />
      <div className="mt-12">
        <Timeline t={t} />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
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
            <p className="mb-2.5 mt-5 font-mono text-[0.66rem] font-medium uppercase tracking-[0.16em] text-blue">
              {o.getLabel}
            </p>
            <ul className="space-y-2 text-sm leading-relaxed">
              {o.get.map((g) => (
                <li key={g} className="flex gap-2.5">
                  <Check size={16} strokeWidth={2.6} className="mt-0.5 shrink-0 text-ok" aria-hidden />
                  <span>{g}</span>
                </li>
              ))}
            </ul>
            {o.always && <p className="mt-4 text-sm leading-relaxed text-ink">{o.always}</p>}
            <p className="mt-auto pt-5 text-xs leading-relaxed text-muted">
              <span className="block border-t border-line pt-4">
                {i < 2 && <b className="font-semibold text-ink">{t.notIncluded}: </b>}
                {o.not}
              </span>
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
