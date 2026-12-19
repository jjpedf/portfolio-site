'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { Check, TriangleAlert } from 'lucide-react'
import type { Dictionary } from '@/lib/i18n'

type T = Dictionary['services']['search']

const LOCATIONS = ['Houston', 'Phoenix', 'Atlanta', 'Denver']
/** Open lines per location after each criterion is added. */
const LINES = [
  [412, 318, 296, 258],
  [131, 104, 97, 80],
  [44, 31, 28, 24],
  [26, 18, 16, 13],
]
const UNITS = [2, 2, 1.4, 1.2]

/**
 * Illustration of the "NetSuite analytics" pillar: the same saved search,
 * criterion by criterion, until its total agrees with the warehouse.
 */
export default function SavedSearchMock({ t, note }: { t: T; note: string }) {
  const last = LINES.length - 1
  const [step, setStep] = useState(last)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.5 })
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!inView || reduce) return
    const id = window.setTimeout(() => setStep((s) => (s === last ? 0 : s + 1)), step === last ? 3800 : 1500)
    return () => window.clearTimeout(id)
  }, [inView, reduce, step, last])

  const total = LINES[step].reduce((a, b) => a + b, 0)
  const ok = step === last

  return (
    <div ref={ref}>
      <div className="overflow-hidden rounded-xl border border-line bg-white shadow-[0_24px_60px_-28px_rgba(11,31,58,0.45)]">
        <div className="flex items-center justify-between gap-3 border-b border-line bg-paper px-4 py-2.5">
          <span className="truncate text-[0.82rem] font-bold">{t.title}</span>
          <span className="shrink-0 rounded bg-ink/5 px-1.5 py-0.5 font-mono text-[0.6rem] font-semibold tracking-wider text-muted">
            DEMO CO.
          </span>
        </div>

        <div className="px-4 py-3.5">
          <p className="mb-2 font-mono text-[0.62rem] font-medium uppercase tracking-[0.16em] text-muted">{t.criteria}</p>
          <ul className="flex flex-wrap gap-1.5">
            {t.chips.map((chip, i) => (
              <li
                key={chip}
                className={`rounded-md border px-2 py-1 font-mono text-[0.68rem] transition-all duration-300 ${
                  i <= step
                    ? 'border-blue/40 bg-blue-soft text-blue'
                    : 'border-dashed border-line bg-white text-muted/60'
                }`}
              >
                {chip}
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-line">
          <div className="grid grid-cols-[1.4fr_1fr_1fr] bg-paper px-4 py-1.5 font-mono text-[0.6rem] font-semibold uppercase tracking-wider text-muted">
            {t.cols.map((c, i) => (
              <span key={c} className={i > 0 ? 'text-right' : ''}>
                {c}
              </span>
            ))}
          </div>
          {LOCATIONS.map((loc, i) => (
            <div
              key={loc}
              className="grid grid-cols-[1.4fr_1fr_1fr] border-t border-line/70 px-4 py-2 font-mono text-[0.78rem]"
            >
              <span className="font-sans font-semibold">{loc}</span>
              <span className="tabular text-right">{LINES[step][i]}</span>
              <span className="tabular text-right text-muted">{Math.round(LINES[step][i] * UNITS[step])}</span>
            </div>
          ))}
        </div>

        <div
          className={`flex items-center justify-between gap-3 border-t px-4 py-3 transition-colors duration-300 ${
            ok ? 'border-ok/30 bg-ok-soft' : 'border-warn/30 bg-warn-soft'
          }`}
        >
          <span className="tabular font-mono text-sm">
            {t.results}: <b className="text-lg font-semibold">{total.toLocaleString('en-US')}</b> {t.rows}
          </span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={step}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={`inline-flex items-center gap-1.5 text-right text-[0.74rem] font-bold ${ok ? 'text-ok' : 'text-warn'}`}
            >
              {ok ? <Check size={14} strokeWidth={3} aria-hidden /> : <TriangleAlert size={14} aria-hidden />}
              {t.verdict[step]}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
      <p className="mt-3 text-xs text-muted">{note}</p>
    </div>
  )
}
