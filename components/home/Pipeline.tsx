'use client'

import { useEffect, useRef, useState } from 'react'
import { LayoutGroup, motion, useInView, useReducedMotion } from 'framer-motion'
import { Check } from 'lucide-react'
import type { Dictionary } from '@/lib/i18n'

type T = Dictionary['engine']

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * The production pipeline as a loop: a run starts on the half hour, moves
 * through every layer and is published only after the tests pass.
 */
export default function Pipeline({ t }: { t: T }) {
  const last = t.stages.length - 1
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.35 })
  const reduce = useReducedMotion()

  // Server render and reduced motion show the finished run.
  const [active, setActive] = useState(last + 1)
  const [run, setRun] = useState(0)

  useEffect(() => {
    if (!inView || reduce) return
    const done = active > last
    const id = window.setTimeout(
      () => {
        if (done) {
          setRun((r) => r + 1)
          setActive(0)
        } else {
          setActive((a) => a + 1)
        }
      },
      done ? 2200 : 760,
    )
    return () => window.clearTimeout(id)
  }, [inView, reduce, active, last])

  const minutes = 6 * 60 + run * 30
  const clock = `${pad(Math.floor(minutes / 60) % 24)}:${pad(minutes % 60)}`
  const published = active > last

  return (
    <div ref={ref}>
      <div
        className="mb-6 inline-flex items-center gap-3 rounded-lg border border-line-dark bg-ink-2 px-3.5 py-2 font-mono text-[0.76rem] text-muted-dark"
        aria-live="off"
      >
        <span className={`h-2 w-2 rounded-full ${published ? 'bg-mint' : 'animate-pulse-dot bg-sky'}`} aria-hidden />
        <span>
          {t.running} <b className="tabular font-medium text-white">{clock}</b>
        </span>
        <span aria-hidden className="text-line-dark">
          │
        </span>
        <span className={published ? 'text-mint' : 'text-white'}>
          {published ? `${t.published} ✓` : t.stages[Math.min(active, last)].name}
        </span>
      </div>

      <LayoutGroup id="pipeline">
        <ol className="relative grid gap-0 lg:grid-cols-7 lg:gap-3">
          {t.stages.map((s, i) => {
            const state = i < active ? 'done' : i === active ? 'active' : 'todo'
            return (
              <li key={s.name} className="relative flex gap-4 pb-6 last:pb-0 lg:block lg:pb-0">
                {/* connector */}
                {i < last && (
                  <span
                    aria-hidden
                    className="absolute left-[15px] top-8 h-[calc(100%-2rem)] w-px lg:left-[calc(2rem+4px)] lg:right-[-0.75rem] lg:top-[15px] lg:h-px lg:w-auto"
                  >
                    <span className="absolute inset-0 bg-line-dark" />
                    <span
                      className={`absolute inset-0 origin-top bg-mint transition-transform duration-500 ease-out lg:origin-left ${
                        i < active ? 'scale-100' : 'scale-y-0 lg:scale-x-0 lg:scale-y-100'
                      }`}
                    />
                  </span>
                )}

                <span
                  className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 font-mono text-[0.7rem] font-semibold transition-colors duration-300 ${
                    state === 'done'
                      ? 'border-mint bg-mint text-ink'
                      : state === 'active'
                        ? 'border-sky bg-ink text-white'
                        : 'border-line-dark bg-ink text-muted-dark'
                  }`}
                >
                  {state === 'done' ? <Check size={15} strokeWidth={3} /> : i + 1}
                  {state === 'active' && (
                    <motion.span
                      layoutId="packet"
                      transition={{ type: 'spring', stiffness: 200, damping: 26 }}
                      className="absolute -inset-1.5 rounded-full border-2 border-sky/70 shadow-[0_0_18px_2px_rgba(143,180,255,0.55)]"
                      aria-hidden
                    />
                  )}
                </span>

                <div className="lg:mt-4 lg:pr-2">
                  <p
                    className={`text-[0.95rem] font-bold transition-colors duration-300 ${
                      state === 'todo' ? 'text-white/70' : 'text-white'
                    }`}
                  >
                    {s.name}
                  </p>
                  <p className="mt-0.5 text-[0.8rem] leading-snug text-muted-dark">{s.detail}</p>
                  <p className="mt-2 inline-block rounded border border-line-dark bg-ink-2 px-1.5 py-0.5 font-mono text-[0.66rem] text-sky">
                    {s.meta}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      </LayoutGroup>
    </div>
  )
}
