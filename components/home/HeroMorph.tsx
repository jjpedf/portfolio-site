'use client'

import { useEffect, useRef, useState } from 'react'
import { LayoutGroup, motion, useInView, useReducedMotion } from 'framer-motion'
import type { Dictionary } from '@/lib/i18n'

type Mode = 'sheet' | 'tower'
type Status = 'urgent' | 'paid' | 'double' | 'shared' | 'next'

/** Sample rows. `rank` is the position once the tower sorts them by urgency. */
const ROWS: {
  so: string
  po: string
  amount: string
  paid: string
  paint: '' | 'yellow' | 'red'
  status: Status
  days?: string
  unpaid: string
  rank: number
}[] = [
  { so: 'SO-24136', po: 'PO-38055', amount: '$6,990', paid: 'yes?', paint: '', status: 'paid', unpaid: '$0', rank: 4 },
  { so: 'SO-24100', po: 'PO-38001', amount: '$940', paid: 'no', paint: 'yellow', status: 'urgent', days: '3d', unpaid: '$940', rank: 2 },
  { so: 'SO-24103', po: 'PO-38006', amount: '$16,700', paid: '???', paint: 'red', status: 'urgent', days: '4d', unpaid: '$16,700', rank: 0 },
  { so: 'SO-24502', po: 'PO-38114', amount: '$1,500', paid: '2x?', paint: '', status: 'double', unpaid: '$0', rank: 3 },
  { so: 'SO-24503', po: 'PO-38116', amount: '$7,500', paid: 'no', paint: 'yellow', status: 'shared', days: '4d', unpaid: '$7,500', rank: 1 },
  { so: 'SO-24501', po: 'PO-38113', amount: '$640', paid: 'no', paint: '', status: 'next', unpaid: '$640', rank: 5 },
]

const CHIP: Record<Status, string> = {
  urgent: 'bg-urgent-soft text-urgent ring-urgent/30',
  paid: 'bg-ok-soft text-ok ring-ok/30',
  double: 'bg-warn-soft text-warn ring-warn/30',
  shared: 'bg-blue-soft text-blue ring-blue/30',
  next: 'bg-paper text-muted ring-line',
}

const SPRING = { type: 'spring', stiffness: 170, damping: 24, mass: 0.9 } as const

export default function HeroMorph({ t }: { t: Dictionary['hero']['morph'] }) {
  const [mode, setMode] = useState<Mode>('sheet')
  const [auto, setAuto] = useState(true)
  const [touched, setTouched] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.4 })
  const reduce = useReducedMotion()

  // Plays by itself until the visitor takes over.
  useEffect(() => {
    if (!auto || !inView || reduce) return
    const id = window.setTimeout(
      () => {
        setTouched(true)
        setMode((m) => (m === 'sheet' ? 'tower' : 'sheet'))
      },
      mode === 'sheet' ? 2600 : 5200,
    )
    return () => window.clearTimeout(id)
  }, [auto, inView, reduce, mode])

  const choose = (m: Mode) => {
    setAuto(false)
    setTouched(true)
    setMode(m)
  }

  // Elements that only exist in one view fade in; shared ones fly.
  const fade = (delay = 0) =>
    touched && !reduce
      ? { initial: { opacity: 0, y: 6 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35, delay } }
      : { initial: false as const }

  const sorted = [...ROWS].sort((a, b) => a.rank - b.rank)

  return (
    <div ref={ref} className="w-full">
      <LayoutGroup id="hero-morph">
        {/* Toggle */}
        <div
          role="tablist"
          aria-label={t.caption}
          className="mb-3 inline-flex rounded-lg border border-line-dark bg-ink-2 p-1 text-[0.78rem] font-semibold"
        >
          {(['sheet', 'tower'] as const).map((m) => (
            <button
              key={m}
              role="tab"
              type="button"
              aria-selected={mode === m}
              onClick={() => choose(m)}
              className={`relative rounded-md px-3.5 py-1.5 transition-colors ${
                mode === m ? 'text-ink' : 'text-muted-dark hover:text-white'
              }`}
            >
              {mode === m && (
                <motion.span
                  layoutId="pill"
                  transition={SPRING}
                  className="absolute inset-0 rounded-md bg-white"
                  aria-hidden
                />
              )}
              <span className="relative">{t[m]}</span>
            </button>
          ))}
        </div>

        {/* Screen */}
        <div
          role="tabpanel"
          className="relative h-[372px] overflow-hidden rounded-xl border border-line-dark bg-white text-ink shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)] sm:h-[404px]"
        >
          {mode === 'sheet' ? (
            <div key="sheet" className="flex h-full flex-col">
              <motion.div
                {...fade()}
                className="flex items-center gap-2 border-b border-[#cfe3d6] bg-[#e9f5ee] px-3 py-2 font-mono text-[0.68rem] text-[#1d6b43]"
              >
                <span className="inline-block h-3 w-3 rounded-sm bg-[#1d6b43]" aria-hidden />
                <span className="truncate">{t.fileName}</span>
              </motion.div>

              <div className="grid flex-1 grid-rows-[auto_repeat(6,minmax(0,1fr))] grid-cols-[1.1fr_1.1fr_0.9fr_0.7fr] text-[0.7rem] sm:grid-cols-[1.1fr_1.1fr_0.9fr_0.7fr_1.5fr] sm:text-[0.74rem]">
                {t.cols.map((c, i) => (
                  <motion.div
                    key={c}
                    {...fade(0.03 * i)}
                    className={`border-b border-r border-[#d9dee6] bg-[#f1f3f6] px-2 py-1.5 font-semibold text-muted ${
                      i === 4 ? 'hidden sm:block' : ''
                    }`}
                  >
                    {c}
                  </motion.div>
                ))}
                {ROWS.map((r, i) => {
                  const paint =
                    r.paint === 'yellow' ? 'bg-[#fff59a]' : r.paint === 'red' ? 'bg-[#ffc9c9]' : 'bg-white'
                  const cell = `flex items-center border-b border-r border-[#e3e7ee] px-2 font-mono ${paint}`
                  return (
                    <div key={r.so} className="contents">
                      <div className={cell}>
                        <motion.span layoutId={`so-${i}`} layout="position" transition={SPRING}>
                          {r.so}
                        </motion.span>
                      </div>
                      <div className={cell}>
                        <motion.span layoutId={`po-${i}`} layout="position" transition={SPRING}>
                          {r.po}
                        </motion.span>
                      </div>
                      <div className={`${cell} justify-end`}>
                        <motion.span layoutId={`amt-${i}`} layout="position" transition={SPRING}>
                          {r.amount}
                        </motion.span>
                      </div>
                      <motion.div {...fade(0.05 + 0.03 * i)} className={`${cell} text-muted`}>
                        {r.paid}
                      </motion.div>
                      <motion.div
                        {...fade(0.08 + 0.03 * i)}
                        className={`${cell} hidden min-w-0 font-sans italic text-muted sm:flex`}
                      >
                        <span className="truncate">{t.notes[i]}</span>
                      </motion.div>
                    </div>
                  )
                })}
              </div>

              <motion.div
                {...fade(0.15)}
                className="flex gap-1 border-t border-[#d9dee6] bg-[#f1f3f6] px-2 pt-1 text-[0.66rem] font-medium text-muted"
              >
                {t.tabs.map((tab, i) => (
                  <span
                    key={tab}
                    className={`rounded-t-md border border-b-0 border-[#d9dee6] px-2.5 py-1 ${
                      i === 0 ? 'bg-white text-ink' : 'bg-[#e6e9ee]'
                    }`}
                  >
                    {tab}
                  </span>
                ))}
              </motion.div>
            </div>
          ) : (
            <div key="tower" className="flex h-full flex-col bg-paper">
              <motion.div {...fade()} className="flex items-center gap-2.5 bg-ink px-3 py-2 text-white">
                <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[0.6rem] font-semibold tracking-wider">
                  DEMO CO.
                </span>
                <span className="truncate text-[0.78rem] font-bold">{t.towerName}</span>
                <span className="ml-auto inline-flex items-center gap-1.5 whitespace-nowrap text-[0.64rem] font-medium text-mint">
                  <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-mint" aria-hidden />
                  {t.live}
                </span>
              </motion.div>

              <div className="grid grid-cols-3 gap-2 px-3 pt-3">
                {t.kpis.map((k, i) => (
                  <motion.div
                    key={k.label}
                    {...fade(0.12 + 0.07 * i)}
                    className={`rounded-lg border border-line bg-white px-2.5 py-2 ${
                      i === 0
                        ? 'border-l-[3px] border-l-urgent'
                        : i === 1
                          ? 'border-l-[3px] border-l-ok'
                          : 'border-l-[3px] border-l-warn'
                    }`}
                  >
                    <p className="truncate font-mono text-[0.56rem] font-semibold uppercase tracking-wider text-muted sm:text-[0.6rem]">
                      {k.label}
                    </p>
                    <p className="tabular mt-0.5 font-mono text-[0.95rem] font-semibold sm:text-lg">{k.value}</p>
                    <p className="hidden truncate text-[0.62rem] text-muted sm:block">{k.note}</p>
                  </motion.div>
                ))}
              </div>

              <div className="mx-3 mt-2.5 flex-1 overflow-hidden rounded-lg border border-line bg-white">
                <motion.div
                  {...fade(0.1)}
                  className="grid grid-cols-[1.15fr_1.15fr_1.2fr_0.8fr] border-b border-line bg-paper px-2.5 py-1.5 font-mono text-[0.58rem] font-semibold uppercase tracking-wider text-muted"
                >
                  {t.queueHead.map((h, i) => (
                    <span key={h} className={i === 3 ? 'text-right' : ''}>
                      {h}
                    </span>
                  ))}
                </motion.div>
                {sorted.map((r, pos) => {
                  const i = ROWS.indexOf(r)
                  return (
                    <div
                      key={r.so}
                      className="grid grid-cols-[1.15fr_1.15fr_1.2fr_0.8fr] items-center border-b border-line/70 px-2.5 py-[5px] font-mono text-[0.7rem] last:border-0 sm:py-[7px] sm:text-[0.74rem]"
                    >
                      <motion.span
                        layoutId={`so-${i}`}
                        layout="position"
                        transition={SPRING}
                        className="font-semibold text-blue"
                      >
                        {r.so}
                      </motion.span>
                      <motion.span layoutId={`po-${i}`} layout="position" transition={SPRING}>
                        {r.po}
                      </motion.span>
                      <motion.span {...fade(0.18 + 0.05 * pos)}>
                        <span
                          className={`inline-flex items-center rounded px-1.5 py-0.5 font-sans text-[0.6rem] font-bold uppercase tracking-wide ring-1 ring-inset ${CHIP[r.status]}`}
                        >
                          {t.status[r.status]}
                          {r.status === 'urgent' && r.days ? ` · ${r.days}` : ''}
                        </span>
                      </motion.span>
                      <span className="text-right">
                        <motion.span
                          layoutId={`amt-${i}`}
                          layout="position"
                          transition={SPRING}
                          className={`tabular inline-block font-semibold ${
                            r.unpaid === '$0' ? 'text-ok' : r.status === 'next' ? 'text-ink' : 'text-urgent'
                          }`}
                        >
                          {r.unpaid}
                        </motion.span>
                      </span>
                    </div>
                  )
                })}
              </div>

              <motion.div {...fade(0.3)} className="flex items-center gap-3 px-3 py-2.5 text-[0.68rem]">
                <span className="whitespace-nowrap font-semibold">{t.batch}</span>
                <span className="relative h-2 flex-1 overflow-hidden rounded-full bg-line">
                  <motion.span
                    className="absolute inset-y-0 left-0 rounded-full bg-blue"
                    initial={touched && !reduce ? { width: '0%' } : false}
                    animate={{ width: '84%' }}
                    transition={{ duration: 0.9, delay: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
                  />
                </span>
                <span className="tabular whitespace-nowrap font-mono text-muted">
                  <b className="font-semibold text-ink">$25,140</b> {t.cap}
                </span>
              </motion.div>
            </div>
          )}
        </div>
      </LayoutGroup>

      <p className="mt-3 text-xs text-muted-dark">{t.caption}</p>
    </div>
  )
}
