'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import ShotFrame from '@/components/work/ShotFrame'
import SavedSearchMock from './SavedSearchMock'
import type { Dictionary } from '@/lib/i18n'

type T = Dictionary['services']

export type PillarTab = {
  id: string
  kicker: string
  title: string
  body: string
  tools: readonly string[]
  proof?: {
    project: string
    platform: string
    value: string
    label: string
    href: string
    cover: { src: string; width: number; height: number; caption: string }
  }
}

/** The four pillars in one panel: pick one on the left, see its proof on the right. */
export default function PillarTabs({ items, t }: { items: PillarTab[]; t: T }) {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const item = items[active]

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
      <div className="lg:col-span-5" role="tablist" aria-orientation="vertical" aria-label={t.label}>
        {items.map((p, i) => {
          const on = i === active
          return (
            <div key={p.id} className={`border-b border-line ${i === 0 ? 'border-t' : ''}`}>
              <button
                type="button"
                role="tab"
                id={`pillar-tab-${p.id}`}
                aria-selected={on}
                aria-controls="pillar-panel"
                onClick={() => setActive(i)}
                className="group flex w-full items-center gap-4 py-4 text-left"
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md font-mono text-[0.76rem] font-semibold transition-colors ${
                    on ? 'bg-blue text-white' : 'bg-ink/5 text-muted group-hover:bg-ink/10'
                  }`}
                >
                  {i + 1}
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[0.66rem] font-medium uppercase tracking-[0.16em] text-muted">
                    {p.kicker}
                  </span>
                  <span
                    className={`block text-xl font-extrabold tracking-tight transition-colors sm:text-2xl ${
                      on ? 'text-ink' : 'text-ink/55 group-hover:text-ink'
                    }`}
                  >
                    {p.title}
                  </span>
                </span>
              </button>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div
                    initial={reduce ? false : { height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={reduce ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: 0.32, ease: [0.2, 0.7, 0.2, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-5 pl-12">
                      <p className="text-pretty text-[0.95rem] leading-relaxed text-muted">{p.body}</p>
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {p.tools.map((tool) => (
                          <li
                            key={tool}
                            className="rounded-md border border-line bg-panel px-2 py-1 font-mono text-[0.68rem] font-medium text-ink"
                          >
                            {tool}
                          </li>
                        ))}
                      </ul>
                      {p.proof ? (
                        <p className="mt-4 text-sm leading-relaxed text-muted">
                          <span className="font-mono font-semibold text-ink">{p.proof.value}</span> {p.proof.label}{' '}
                          <Link
                            href={p.proof.href}
                            className="group/link inline-flex items-center gap-0.5 whitespace-nowrap font-bold text-blue hover:text-blue-2"
                          >
                            {t.open}
                            <ArrowUpRight size={14} className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
                          </Link>
                        </p>
                      ) : (
                        <p className="mt-4 inline-flex items-center gap-2 text-sm text-muted">
                          <span className="h-1.5 w-1.5 rounded-full bg-warn" aria-hidden />
                          {t.soon}
                        </p>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )
        })}
      </div>

      <div id="pillar-panel" role="tabpanel" aria-labelledby={`pillar-tab-${item.id}`} className="lg:col-span-7">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={item.id}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
          >
            {item.proof ? (
              <Link href={item.proof.href} aria-label={`${t.open}: ${item.proof.project}`} className="group block">
                <ShotFrame
                  src={item.proof.cover.src}
                  width={item.proof.cover.width}
                  height={item.proof.cover.height}
                  alt={item.proof.cover.caption}
                  label={`${item.proof.project} · ${item.proof.platform}`}
                  sizes="(min-width: 1024px) 720px, 100vw"
                  parallax={false}
                  className="transition-transform duration-500 ease-out group-hover:-translate-y-1"
                />
              </Link>
            ) : (
              <SavedSearchMock t={t.search} note={t.illustration} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
