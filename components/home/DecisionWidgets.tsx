'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import { Check } from 'lucide-react'
import type { Dictionary } from '@/lib/i18n'

type T = Dictionary['decisions']
const EASE = [0.2, 0.7, 0.2, 1] as const
const usd = (n: number) => `$${n.toLocaleString('en-US')}`

/** Runs `onEnter` the first time the element is comfortably on screen. */
function useEnter(onEnter: () => void) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const reduce = useReducedMotion()
  const fired = useRef(false)
  useEffect(() => {
    if (inView && !reduce && !fired.current) {
      fired.current = true
      onEnter()
    }
  }, [inView, reduce, onEnter])
  return ref
}

// ── 01 · What do we pay today? ───────────────────────────────────────────────

const AMOUNTS = [8070, 7500, 940, 640, 8630]
const CAP = 20000

export function PayWidget({ t, sample }: { t: T['pay']; sample: string }) {
  // Rendered complete on the server; replays from empty when it scrolls in.
  const [step, setStep] = useState(AMOUNTS.length)
  const [playing, setPlaying] = useState(false)

  const play = () => {
    setStep(0)
    setPlaying(true)
  }
  const ref = useEnter(play)

  useEffect(() => {
    if (!playing) return
    if (step >= AMOUNTS.length) {
      setPlaying(false)
      return
    }
    const id = window.setTimeout(() => setStep((s) => s + 1), step === 0 ? 500 : 420)
    return () => window.clearTimeout(id)
  }, [playing, step])

  let running = 0
  const rows = AMOUNTS.map((amount, i) => {
    const fits = running + amount <= CAP
    if (fits) running += amount
    return { amount, fits, reached: i < step, cumulative: running }
  })
  const total = rows.reduce((sum, r) => (r.reached && r.fits ? sum + r.amount : sum), 0)

  return (
    <div ref={ref} className="flex h-full flex-col">
      <div className="mb-3 flex items-center justify-between text-xs">
        <span className="text-muted">
          {t.cap} <b className="tabular font-mono font-semibold text-ink">{usd(CAP)}</b>
        </span>
        <span className="font-mono text-[0.62rem] uppercase tracking-wider text-muted">{sample}</span>
      </div>

      <ul className="space-y-1.5">
        {rows.map((r, i) => {
          const selected = r.reached && r.fits
          const held = r.reached && !r.fits
          return (
            <li
              key={t.rows[i].po}
              className={`relative flex items-center gap-2.5 rounded-lg border px-2.5 py-2 text-[0.8rem] transition-colors duration-300 ${
                selected ? 'border-blue/40 bg-blue-soft' : 'border-line bg-white'
              }`}
            >
              <span
                aria-hidden
                className={`flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5px] border transition-colors duration-200 ${
                  selected ? 'border-blue bg-blue text-white' : 'border-line bg-white text-transparent'
                }`}
              >
                <Check size={12} strokeWidth={3.5} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-mono text-[0.76rem] font-semibold text-ink">{t.rows[i].po}</span>
                <span className="block truncate text-[0.7rem] text-muted">{t.rows[i].vendor}</span>
              </span>
              <span
                className={`hidden rounded px-1.5 py-0.5 text-[0.6rem] font-bold uppercase tracking-wide ring-1 ring-inset sm:inline ${
                  i < 3
                    ? 'bg-urgent-soft text-urgent ring-urgent/30'
                    : i === 3
                      ? 'bg-warn-soft text-warn ring-warn/30'
                      : 'bg-paper text-muted ring-line'
                }`}
              >
                {t.rows[i].tag}
              </span>
              <span className="tabular w-[62px] text-right font-mono text-[0.8rem] font-semibold">
                {usd(r.amount)}
              </span>
              <AnimatePresence>
                {held && (
                  <motion.span
                    initial={{ opacity: 0, x: 6 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute -top-2 right-2 rounded bg-ink px-1.5 py-0.5 text-[0.58rem] font-bold uppercase tracking-wide text-white"
                  >
                    {t.held}
                  </motion.span>
                )}
              </AnimatePresence>
            </li>
          )
        })}
      </ul>

      <div className="mt-auto pt-4">
        <div className="mb-1.5 flex items-baseline justify-between text-xs">
          <span className="font-semibold">{t.batch}</span>
          <span className="tabular font-mono text-muted">
            <b className="font-semibold text-ink">{usd(total)}</b> {t.of} {usd(CAP)}
          </span>
        </div>
        <div className="relative h-2.5 overflow-hidden rounded-full bg-line">
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full bg-blue"
            initial={false}
            animate={{ width: `${(total / CAP) * 100}%` }}
            transition={{ duration: 0.45, ease: EASE }}
          />
        </div>
        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={play}
            disabled={playing}
            className="inline-flex items-center gap-1.5 rounded-md bg-ink px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-ink-3 disabled:opacity-60"
          >
            {t.fill}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false)
              setStep(0)
            }}
            className="rounded-md border border-line px-3 py-1.5 text-xs font-semibold text-muted transition-colors hover:border-ink hover:text-ink"
          >
            {t.reset}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── 02 · What can we actually sell? ──────────────────────────────────────────

const ON_HAND = 18
const NOT_SELLABLE = 6
const INBOUND = 8
const HEADLINE = ['18', '12', '0', '+5']

export function StockWidget({ t, sample }: { t: T['stock']; sample: string }) {
  const [step, setStep] = useState(3)
  const [auto, setAuto] = useState(false)
  const ref = useEnter(() => {
    setStep(0)
    setAuto(true)
  })

  useEffect(() => {
    if (!auto) return
    if (step >= 3) {
      setAuto(false)
      return
    }
    const id = window.setTimeout(() => setStep((s) => s + 1), 1700)
    return () => window.clearTimeout(id)
  }, [auto, step])

  const unitClass = (i: number) => {
    const broken = i >= ON_HAND - NOT_SELLABLE
    if (step >= 1 && broken) return 'bg-line hatch border-line'
    if (step >= 2) return 'bg-warn/85 border-warn'
    return 'bg-blue border-blue'
  }

  return (
    <div ref={ref} className="flex h-full flex-col">
      <div className="mb-3 flex items-center justify-between text-xs">
        <span className="font-mono font-medium text-ink">{t.sku}</span>
        <span className="font-mono text-[0.62rem] uppercase tracking-wider text-muted">{sample}</span>
      </div>

      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-[0.7rem] font-semibold uppercase tracking-wider text-muted">{t.result[step]}</p>
          <div className="relative h-[3.4rem] overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.p
                key={step}
                initial={{ y: 28, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -28, opacity: 0 }}
                transition={{ duration: 0.4, ease: EASE }}
                className={`tabular font-mono text-5xl font-semibold leading-none tracking-tight ${
                  step === 2 ? 'text-urgent' : step === 3 ? 'text-ok' : 'text-ink'
                }`}
              >
                {HEADLINE[step]}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
        <ul className="grid grid-cols-2 gap-x-3 gap-y-1 pb-1 text-[0.66rem] text-muted">
          {t.legend.map((l, i) => (
            <li key={l} className="flex items-center gap-1.5">
              <span
                aria-hidden
                className={`h-2.5 w-2.5 rounded-[3px] border ${
                  i === 0
                    ? 'border-blue bg-blue'
                    : i === 1
                      ? 'hatch border-line bg-line'
                      : i === 2
                        ? 'border-warn bg-warn/85'
                        : 'border-dashed border-ok bg-ok-soft'
                }`}
              />
              {l}
            </li>
          ))}
        </ul>
      </div>

      {/* The yard: one block per container */}
      <div className="mt-4 grid grid-cols-9 gap-1.5" aria-hidden>
        {Array.from({ length: ON_HAND }, (_, i) => (
          <span
            key={i}
            className={`h-6 rounded-[4px] border transition-colors duration-500 ${unitClass(i)}`}
            style={{ transitionDelay: `${(i % 9) * 25}ms` }}
          />
        ))}
        {Array.from({ length: 9 }, (_, i) => (
          <motion.span
            key={`in-${i}`}
            initial={false}
            animate={{ opacity: step >= 3 && i < INBOUND ? 1 : 0, y: step >= 3 ? 0 : 8 }}
            transition={{ duration: 0.35, delay: step >= 3 ? i * 0.04 : 0, ease: EASE }}
            className="h-6 rounded-[4px] border border-dashed border-ok bg-ok-soft"
          />
        ))}
      </div>

      <div className="relative mt-3 min-h-[2.6rem] text-[0.82rem] leading-snug text-ink">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={step}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {t.captions[step]}
          </motion.p>
        </AnimatePresence>
      </div>

      <div className="mt-auto flex gap-1 pt-3" role="tablist">
        {t.steps.map((label, i) => (
          <button
            key={label}
            type="button"
            role="tab"
            aria-selected={step === i}
            onClick={() => {
              setAuto(false)
              setStep(i)
            }}
            className={`flex-1 rounded-md border px-1.5 py-1.5 text-[0.66rem] font-bold transition-colors ${
              step === i
                ? 'border-ink bg-ink text-white'
                : i < step
                  ? 'border-line bg-paper text-ink'
                  : 'border-line bg-white text-muted hover:border-ink hover:text-ink'
            }`}
          >
            {i > 0 && <span aria-hidden>{i === 3 ? '+ ' : '− '}</span>}
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}

// ── 03 · What's running late? ────────────────────────────────────────────────

type LateStatus = 'ok' | 'late' | 'critical'
const ORDERS: { id: string; stage: number; day: number; target: number; status: LateStatus }[] = [
  { id: 'PO-7741', stage: 2, day: 12, target: 5, status: 'critical' },
  { id: 'PO-7748', stage: 3, day: 1, target: 2, status: 'ok' },
  { id: 'PO-7755', stage: 1, day: 31, target: 28, status: 'late' },
  { id: 'PO-7760', stage: 0, day: 9, target: 20, status: 'ok' },
]
const WEIGHT: Record<LateStatus, number> = { critical: 0, late: 1, ok: 2 }
const TONE: Record<LateStatus, { bar: string; chip: string }> = {
  ok: { bar: 'bg-ok', chip: 'bg-ok-soft text-ok ring-ok/30' },
  late: { bar: 'bg-warn', chip: 'bg-warn-soft text-warn ring-warn/30' },
  critical: { bar: 'bg-urgent', chip: 'bg-urgent-soft text-urgent ring-urgent/30' },
}

export function LateWidget({ t, sample }: { t: T['late']; sample: string }) {
  const [worstFirst, setWorstFirst] = useState(true)
  const [grown, setGrown] = useState(true)
  const ref = useEnter(() => {
    setWorstFirst(false)
    setGrown(false)
    window.setTimeout(() => setGrown(true), 150)
    window.setTimeout(() => setWorstFirst(true), 1500)
  })

  const list = worstFirst
    ? [...ORDERS].sort((a, b) => WEIGHT[a.status] - WEIGHT[b.status] || b.day / b.target - a.day / a.target)
    : ORDERS

  return (
    <div ref={ref} className="flex h-full flex-col">
      <div className="mb-3 flex items-center justify-between text-xs">
        <div className="inline-flex rounded-md border border-line bg-white p-0.5 text-[0.68rem] font-bold">
          {[true, false].map((w) => (
            <button
              key={String(w)}
              type="button"
              aria-pressed={worstFirst === w}
              onClick={() => setWorstFirst(w)}
              className={`rounded px-2 py-1 transition-colors ${
                worstFirst === w ? 'bg-ink text-white' : 'text-muted hover:text-ink'
              }`}
            >
              {w ? t.sortWorst : t.sortId}
            </button>
          ))}
        </div>
        <span className="font-mono text-[0.62rem] uppercase tracking-wider text-muted">{sample}</span>
      </div>

      <div className="mb-1.5 grid grid-cols-4 gap-1 pl-[4.4rem] text-[0.58rem] font-semibold uppercase tracking-wider text-muted">
        {t.stages.map((s) => (
          <span key={s} className="truncate">
            {s}
          </span>
        ))}
      </div>

      <ul className="space-y-2">
        {list.map((o) => {
          const tone = TONE[o.status]
          const fill = Math.min(o.day / o.target, 1)
          return (
            <motion.li
              key={o.id}
              layout
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              className="rounded-lg border border-line bg-white px-2.5 py-2"
            >
              <div className="flex items-center gap-2">
                <span className="w-[3.6rem] shrink-0 font-mono text-[0.74rem] font-semibold">{o.id}</span>
                <div className="grid flex-1 grid-cols-4 gap-1">
                  {t.stages.map((s, i) => (
                    <span key={s} className="relative h-2 overflow-hidden rounded-full bg-line">
                      {i < o.stage && <span className="absolute inset-0 rounded-full bg-ink/25" />}
                      {i === o.stage && (
                        <span
                          className={`absolute inset-y-0 left-0 rounded-full transition-[width] duration-700 ease-out ${tone.bar}`}
                          style={{ width: grown ? `${fill * 100}%` : '0%' }}
                        />
                      )}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-1.5 flex items-center justify-between gap-2 pl-[4.1rem] text-[0.68rem]">
                <span className="tabular font-mono text-muted">
                  {t.day} <b className="font-semibold text-ink">{o.day}</b> {t.of} {o.target} · {t.owners[o.stage]}
                </span>
                <span
                  className={`rounded px-1.5 py-0.5 text-[0.58rem] font-bold uppercase tracking-wide ring-1 ring-inset ${tone.chip}`}
                >
                  {t.status[o.status]}
                </span>
              </div>
            </motion.li>
          )
        })}
      </ul>
    </div>
  )
}
