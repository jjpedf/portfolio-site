'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { LateWidget, PayWidget, StockWidget } from './DecisionWidgets'
import type { Dictionary } from '@/lib/i18n'

type T = Dictionary['decisions']
const IDS = ['pay', 'stock', 'late'] as const
type Id = (typeof IDS)[number]

/** One question at a time: pick it, then play with the screen that answers it. */
export default function DecisionTabs({ t, links }: { t: T; links: Record<Id, string> }) {
  const [active, setActive] = useState<Id>('pay')
  const reduce = useReducedMotion()
  const item = t[active]

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-panel">
      <div role="tablist" aria-label={t.label} className="grid grid-cols-1 bg-ink text-white sm:grid-cols-3">
        {IDS.map((id) => {
          const on = id === active
          return (
            <button
              key={id}
              type="button"
              role="tab"
              id={`decision-tab-${id}`}
              aria-selected={on}
              aria-controls="decision-panel"
              onClick={() => setActive(id)}
              className={`relative border-b border-line-dark/70 px-5 py-4 text-left transition-colors sm:border-b-0 sm:border-r sm:last:border-r-0 ${
                on ? 'bg-ink-2' : 'hover:bg-ink-2/60'
              }`}
            >
              <span className="block font-mono text-[0.64rem] font-medium uppercase tracking-[0.16em] text-sky">
                {t[id].kicker}
              </span>
              <span className={`mt-0.5 block text-base font-extrabold tracking-tight sm:text-lg ${on ? 'text-white' : 'text-white/60'}`}>
                {t[id].title}
              </span>
              {on && (
                <motion.span
                  layoutId="decision-underline"
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-[3px] bg-mint"
                  transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                />
              )}
            </button>
          )
        })}
      </div>

      <div id="decision-panel" role="tabpanel" aria-labelledby={`decision-tab-${active}`} className="p-5 sm:p-7">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.26, ease: [0.2, 0.7, 0.2, 1] }}
            className="grid items-center gap-7 lg:grid-cols-12 lg:gap-10"
          >
            <div className="lg:col-span-5">
              <p className="text-pretty text-lg leading-relaxed text-ink/85">{item.body}</p>
              <Link
                href={links[active]}
                className="group mt-5 inline-flex items-center gap-1 text-sm font-bold text-blue hover:text-blue-2"
              >
                {t.seeCase}
                <ArrowUpRight size={15} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
            <div className="rounded-xl border border-line bg-paper p-3.5 sm:p-4 lg:col-span-7">
              {active === 'pay' && <PayWidget t={t.pay} sample={t.sample} />}
              {active === 'stock' && <StockWidget t={t.stock} sample={t.sample} />}
              {active === 'late' && <LateWidget t={t.late} sample={t.sample} />}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
