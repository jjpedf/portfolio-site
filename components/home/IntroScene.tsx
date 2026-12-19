'use client'

import { useEffect, useMemo, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import type { Dictionary } from '@/lib/i18n'

type T = Dictionary['intro']
type Step = 0 | 1 | 2
type Form = 'wide' | 'tall'
type Box = { x: number; y: number; w: number; h: number; c: string; r: number }
type Grid = { x: number; y: number; cols: number; rows: number; w: number; h: number; gx: number; gy: number }

/**
 * The same 60 blocks tell the whole story:
 *   0  containers in a yard, on the road and at the port (the operation)
 *   1  cells of an exported spreadsheet (where the numbers end up)
 *   2  tiles, bars and status rows of a live screen (the answer)
 * Coordinates are in a virtual canvas and rendered as percentages, so the
 * scene scales with its container. Phones get a taller canvas.
 */
const N = 60

const SPEC = {
  wide: {
    W: 760,
    H: 500,
    a: { x: 28, y: 150, cols: 4, rows: 6, w: 58, h: 24, gx: 8, gy: 10 },
    b: { x: 484, y: 104, cols: 4, rows: 5, w: 56, h: 24, gx: 8, gy: 10 },
    c: { x: 300, y: 420, cols: 4, rows: 2, w: 52, h: 22, gx: 8, gy: 10 },
    road: { from: [300, 366], to: [452, 128], bend: -34 },
    win: { x: 8, y: 8, w: 744, h: 484 },
    bar: { y: 20, h: 30 },
    sheet: { x: 26, y: 64, w: 708, rowH: 39, gap: 2 },
    tiles: { y: 68, h: 92, gap: 12 },
    chart: { x: 26, w: 414, base: 470, barW: 21, maxH: 226, titleY: 184 },
    list: { x: 476, w: 258, y: 226, step: 37, h: 12, titleY: 184 },
    font: { zone: 11, label: 10.5, value: 28, note: 10.5, title: 11, bar: 12.5 },
  },
  tall: {
    W: 600,
    H: 660,
    a: { x: 24, y: 120, cols: 4, rows: 6, w: 58, h: 26, gx: 8, gy: 10 },
    b: { x: 320, y: 120, cols: 4, rows: 5, w: 58, h: 26, gx: 8, gy: 10 },
    c: { x: 176, y: 510, cols: 4, rows: 2, w: 56, h: 26, gx: 8, gy: 10 },
    road: { from: [70, 440], to: [520, 372], bend: 34 },
    win: { x: 14, y: 30, w: 572, h: 616 },
    bar: { y: 42, h: 34 },
    sheet: { x: 28, y: 84, w: 544, rowH: 52, gap: 2 },
    tiles: { y: 90, h: 108, gap: 10 },
    chart: { x: 28, w: 544, base: 436, barW: 26, maxH: 176, titleY: 218 },
    list: { x: 28, w: 544, y: 492, step: 21, h: 9, titleY: 458 },
    font: { zone: 17, label: 13.5, value: 32, note: 13, title: 15.5, bar: 16 },
  },
} as const

const CONTAINER = ['#2d6bff', '#8fb4ff', '#3ddc97', '#f2a93b', '#e5645a', '#5b6f92']
const BARS = [0.42, 0.55, 0.48, 0.62, 0.57, 0.7, 0.66, 0.78, 0.72, 0.84, 0.8, 0.9, 0.95, 1]
/** Seven open orders: index of the stage each one is in, and how it is doing. */
const ORDERS: { at: number; state: 'ok' | 'warn' | 'urgent' }[] = [
  { at: 3, state: 'urgent' },
  { at: 2, state: 'warn' },
  { at: 4, state: 'ok' },
  { at: 1, state: 'ok' },
  { at: 5, state: 'ok' },
  { at: 2, state: 'urgent' },
  { at: 3, state: 'ok' },
]
const STATE = { ok: '#3ddc97', warn: '#f2a93b', urgent: '#e5645a' }

/** Stable pseudo-random number in [0, 1) so server and client agree. */
const rnd = (i: number, salt = 1) => {
  const v = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453
  return v - Math.floor(v)
}

const gridCell = (g: Grid, k: number) => ({
  x: g.x + (k % g.cols) * (g.w + g.gx),
  y: g.y + Math.floor(k / g.cols) * (g.h + g.gy),
})
const gridSize = (g: Grid) => ({
  w: g.cols * g.w + (g.cols - 1) * g.gx,
  h: g.rows * g.h + (g.rows - 1) * g.gy,
})

function layouts(form: Form) {
  const s = SPEC[form]
  const inner = { x: s.sheet.x, w: s.sheet.w }

  const yard: Box[] = []
  const sheet: Box[] = []
  const answer: Box[] = []

  for (let i = 0; i < N; i++) {
    // ── 0 · the operation
    let p: { x: number; y: number }
    let size = { w: 0, h: 0 }
    if (i < 24) {
      p = gridCell(s.a, i)
      size = { w: s.a.w, h: s.a.h }
    } else if (i < 32) {
      const t = (i - 24) / 7
      const [x0, y0] = s.road.from
      const [x1, y1] = s.road.to
      p = { x: x0 + (x1 - x0) * t, y: y0 + (y1 - y0) * t + Math.sin(t * Math.PI) * s.road.bend }
      size = { w: s.a.w * 0.72, h: s.a.h * 0.8 }
    } else if (i < 52) {
      p = gridCell(s.b, i - 32)
      size = { w: s.b.w, h: s.b.h }
    } else {
      p = gridCell(s.c, i - 52)
      size = { w: s.c.w, h: s.c.h }
    }
    yard.push({
      x: p.x + (rnd(i, 1) - 0.5) * 6,
      y: p.y + (rnd(i, 2) - 0.5) * 4,
      ...size,
      c: CONTAINER[Math.floor(rnd(i, 3) * CONTAINER.length)],
      r: 3,
    })

    // ── 1 · the spreadsheet
    const row = Math.floor(i / 6)
    const col = i % 6
    const cw = (s.sheet.w - 5 * s.sheet.gap) / 6
    sheet.push({
      x: s.sheet.x + col * (cw + s.sheet.gap),
      y: s.sheet.y + row * (s.sheet.rowH + s.sheet.gap),
      w: cw,
      h: s.sheet.rowH,
      c: row === 0 ? '#dfe6f0' : row === 2 || row === 7 ? '#fff59a' : row === 4 ? '#ffc9c9' : '#ffffff',
      r: 1,
    })

    // ── 2 · the answer
    if (i < 3) {
      const tw = (inner.w - 2 * s.tiles.gap) / 3
      answer.push({ x: inner.x + i * (tw + s.tiles.gap), y: s.tiles.y, w: tw, h: s.tiles.h, c: '#17345f', r: 10 })
    } else if (i < 17) {
      const k = i - 3
      const gap = (s.chart.w - BARS.length * s.chart.barW) / (BARS.length - 1)
      const h = BARS[k] * s.chart.maxH
      answer.push({
        x: s.chart.x + k * (s.chart.barW + gap),
        y: s.chart.base - h,
        w: s.chart.barW,
        h,
        c: k > 10 ? '#3ddc97' : '#2d6bff',
        r: 3,
      })
    } else if (i < 59) {
      const k = i - 17
      const r = Math.floor(k / 6)
      const j = k % 6
      const sw = (s.list.w - 5 * 6) / 6
      const order = ORDERS[r]
      answer.push({
        x: s.list.x + j * (sw + 6),
        y: s.list.y + r * s.list.step,
        w: sw,
        h: s.list.h,
        c: j < order.at ? '#5b6f92' : j === order.at ? STATE[order.state] : '#23406c',
        r: s.list.h / 2,
      })
    } else {
      answer.push({ x: inner.x, y: s.bar.y + s.bar.h + 4, w: inner.w, h: 3, c: '#3ddc97', r: 2 })
    }
  }
  return [yard, sheet, answer] as const
}

export default function IntroScene({
  t,
  step,
  onStep,
}: {
  t: T
  step: Step
  /** Called when the visitor picks a step (stops the autoplay). */
  onStep: (s: Step) => void
}) {
  const reduce = useReducedMotion()
  const [form, setForm] = useState<Form>('wide')
  const [ready, setReady] = useState(false)

  // Phones use the tall canvas. The stage stays hidden until this is settled.
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)')
    const apply = () => setForm(mq.matches ? 'tall' : 'wide')
    apply()
    setReady(true)
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [])

  const s = SPEC[form]
  const all = useMemo(() => layouts(form), [form])
  const boxes = all[step]

  const pctX = (v: number) => `${((v / s.W) * 100).toFixed(3)}%`
  const pctY = (v: number) => `${((v / s.H) * 100).toFixed(3)}%`
  const at = (x: number, y: number, w?: number, h?: number) => ({
    left: pctX(x),
    top: pctY(y),
    ...(w !== undefined ? { width: pctX(w) } : {}),
    ...(h !== undefined ? { height: pctY(h) } : {}),
  })
  /** Font size in canvas units, so text scales with the stage. */
  const fs = (u: number) => ({ fontSize: `${((u / s.W) * 100).toFixed(3)}cqw` })
  const layer = (on: boolean) => ({
    initial: false as const,
    animate: { opacity: on ? 1 : 0 },
    transition: reduce ? { duration: 0 } : { duration: on ? 0.45 : 0.2, delay: on ? 0.5 : 0 },
  })

  const a = { ...s.a, ...gridSize(s.a) }
  const b = { ...s.b, ...gridSize(s.b) }
  const c = { ...s.c, ...gridSize(s.c) }
  const zones = [
    { g: a, label: t.zones[0] },
    { g: b, label: t.zones[2] },
    { g: c, label: t.zones[3] },
  ]
  const [rx0, ry0] = s.road.from
  const [rx1, ry1] = s.road.to
  const tw = (s.sheet.w - 2 * s.tiles.gap) / 3
  const cw = (s.sheet.w - 5 * s.sheet.gap) / 6

  return (
    <div>
      <div
        data-ready={ready}
        className="intro-stage relative aspect-[600/660] w-full sm:aspect-[760/500]"
        style={{ containerType: 'inline-size' }}
        role="img"
        aria-label={t.alt}
      >
        {/* 0 · zones of the yard */}
        <motion.div {...layer(step === 0)} className="absolute inset-0" aria-hidden>
          {zones.map(({ g, label }) => (
            <div
              key={label}
              className="absolute rounded-lg border border-dashed border-line-dark"
              style={at(g.x - 12, g.y - 12, g.w + 24, g.h + 24)}
            >
              <span
                className="absolute bottom-full left-0 mb-[0.5em] whitespace-nowrap font-mono font-medium uppercase tracking-[0.14em] text-muted-dark"
                style={fs(s.font.zone)}
              >
                {label}
              </span>
            </div>
          ))}
          <svg viewBox={`0 0 ${s.W} ${s.H}`} className="absolute inset-0 h-full w-full" fill="none">
            <path
              d={`M${rx0} ${ry0 + 12} Q ${(rx0 + rx1) / 2} ${(ry0 + ry1) / 2 + s.road.bend * 2 + 12} ${rx1 + 30} ${ry1 + 12}`}
              stroke="#23406c"
              strokeWidth={form === 'tall' ? 2.4 : 2}
              strokeDasharray="6 6"
              className="animate-flow"
            />
          </svg>
          <span
            className="absolute whitespace-nowrap font-mono font-medium uppercase tracking-[0.14em] text-muted-dark"
            style={{ ...at((rx0 + rx1) / 2 + (form === 'tall' ? -60 : 34), (ry0 + ry1) / 2 + (form === 'tall' ? 62 : 26)), ...fs(s.font.zone) }}
          >
            {t.zones[1]}
          </span>
        </motion.div>

        {/* 1 + 2 · the window both screens live in */}
        <motion.div
          {...layer(step > 0)}
          className="absolute rounded-xl border border-line-dark bg-ink-2 shadow-[0_30px_80px_-30px_rgba(0,0,0,0.7)]"
          style={at(s.win.x, s.win.y, s.win.w, s.win.h)}
          aria-hidden
        />

        {/* the 60 blocks */}
        {boxes.map((box, i) => (
          <motion.div
            key={i}
            aria-hidden
            className="absolute"
            initial={false}
            animate={{
              left: pctX(box.x),
              top: pctY(box.y),
              width: pctX(box.w),
              height: pctY(box.h),
              backgroundColor: box.c,
              borderRadius: box.r,
            }}
            transition={
              reduce || !ready
                ? { duration: 0 }
                : { type: 'spring', stiffness: 110, damping: 19, mass: 0.9, delay: (i % 12) * 0.014 + Math.floor(i / 12) * 0.03 }
            }
          />
        ))}

        {/* 1 · what a spreadsheet looks like from far away */}
        <motion.div {...layer(step === 1)} className="absolute inset-0" aria-hidden>
          <div
            className="absolute flex items-center gap-[0.6em] font-mono font-medium text-[#8fe0b4]"
            style={{ ...at(s.sheet.x, s.bar.y, s.sheet.w, s.bar.h), ...fs(s.font.bar) }}
          >
            <span className="inline-block aspect-square h-[0.9em] rounded-[2px] bg-[#1d9a5b]" />
            <span className="truncate">{t.file}</span>
          </div>
          {all[1].map((cell, i) => (
            <span
              key={i}
              className="absolute rounded-full"
              style={{
                ...at(cell.x + cw * 0.08, cell.y + s.sheet.rowH / 2 - 3, cw * (0.3 + rnd(i, 7) * 0.5), 6),
                backgroundColor: i < 6 ? 'rgba(11,31,58,0.55)' : 'rgba(11,31,58,0.26)',
              }}
            />
          ))}
        </motion.div>

        {/* 2 · labels of the live screen */}
        <motion.div {...layer(step === 2)} className="absolute inset-0" aria-hidden>
          <div
            className="absolute flex items-center justify-between font-semibold text-white"
            style={{ ...at(s.sheet.x, s.bar.y, s.sheet.w, s.bar.h), ...fs(s.font.bar) }}
          >
            <span className="flex items-center gap-[0.7em]">
              <span className="rounded-[0.3em] bg-white/10 px-[0.5em] py-[0.15em] font-mono text-[0.82em] tracking-wider">DEMO CO.</span>
              {t.screen}
            </span>
            <span className="flex items-center gap-[0.5em] font-mono text-[0.86em] font-medium text-mint">
              <span className="inline-block aspect-square h-[0.5em] animate-pulse-dot rounded-full bg-mint" />
              {t.live}
            </span>
          </div>

          {t.kpis.map((k, i) => (
            <div
              key={k.label}
              className="absolute flex flex-col justify-center px-[2.4%] sm:px-[1.6%]"
              style={at(s.sheet.x + i * (tw + s.tiles.gap), s.tiles.y, tw, s.tiles.h)}
            >
              <span className="truncate font-mono font-medium uppercase tracking-[0.1em] text-muted-dark" style={fs(s.font.label)}>
                {k.label}
              </span>
              <span className="font-mono font-semibold leading-tight tracking-tight text-white" style={fs(s.font.value)}>
                {k.value}
              </span>
              <span className="truncate text-muted-dark" style={fs(s.font.note)}>
                {k.note}
              </span>
            </div>
          ))}

          <span
            className="absolute whitespace-nowrap font-mono font-medium uppercase tracking-[0.1em] text-muted-dark"
            style={{ ...at(s.chart.x, s.chart.titleY), ...fs(s.font.title) }}
          >
            {t.chart}
          </span>
          <span
            className="absolute whitespace-nowrap font-mono font-medium uppercase tracking-[0.1em] text-muted-dark"
            style={{ ...at(s.list.x, s.list.titleY), ...fs(s.font.title) }}
          >
            {t.list}
          </span>
        </motion.div>
      </div>

      {/* Stepper */}
      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        <div className="flex gap-1.5" role="group" aria-label={t.stepsLabel}>
          {t.steps.map((label, i) => (
            <button
              key={label}
              type="button"
              aria-pressed={step === i}
              onClick={() => onStep(i as Step)}
              className={`group relative rounded-md px-3 py-2 text-left font-mono text-[0.72rem] font-medium uppercase tracking-[0.12em] transition-colors ${
                step === i ? 'bg-white/10 text-white' : 'text-muted-dark hover:text-white'
              }`}
            >
              <span className={step >= i ? 'text-mint' : ''}>0{i + 1}</span> {label}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted-dark">{t.caption}</p>
      </div>
    </div>
  )
}
