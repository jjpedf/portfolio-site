'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export type WorkCard = {
  slug: string
  n: string
  title: string
  tagline: string
  group: string
  groupLabel: string
  platform: string
  proof: string
  href: string
  cover: { src: string; width: number; height: number } | null
}

type Props = {
  cards: WorkCard[]
  groups: { id: string; label: string; count: number }[]
  allLabel: string
  readLabel: string
}

export default function WorkGallery({ cards, groups, allLabel, readLabel }: Props) {
  const [filter, setFilter] = useState<string>('all')
  const visible = filter === 'all' ? cards : cards.filter((c) => c.group === filter)
  const chips = [{ id: 'all', label: allLabel, count: cards.length }, ...groups]

  return (
    <LayoutGroup id="work">
      <div role="tablist" aria-label={allLabel} className="flex flex-wrap gap-2">
        {chips.map((g) => (
          <button
            key={g.id}
            role="tab"
            type="button"
            aria-selected={filter === g.id}
            onClick={() => setFilter(g.id)}
            className={`relative rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              filter === g.id ? 'border-ink text-white' : 'border-line bg-panel text-ink hover:border-ink'
            }`}
          >
            {filter === g.id && (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 rounded-full bg-ink"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                aria-hidden
              />
            )}
            <span className="relative">
              {g.label}
              <span className={`ml-2 font-mono text-xs ${filter === g.id ? 'text-sky' : 'text-muted'}`}>{g.count}</span>
            </span>
          </button>
        ))}
      </div>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((c) => (
            <motion.li
              key={c.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 260, damping: 30 }}
            >
              <Link
                href={c.href}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-panel transition-shadow duration-300 hover:shadow-[0_24px_50px_-28px_rgba(11,31,58,0.5)]"
              >
                <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-paper">
                  {c.cover && (
                    <Image
                      src={c.cover.src}
                      width={c.cover.width}
                      height={c.cover.height}
                      alt=""
                      sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                      className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  )}
                  <span className="absolute left-3 top-3 rounded-md bg-ink/90 px-2 py-1 font-mono text-[0.64rem] font-medium text-white backdrop-blur">
                    {c.n} · {c.platform}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="font-mono text-[0.66rem] font-medium uppercase tracking-[0.16em] text-blue">{c.groupLabel}</p>
                  <h3 className="mt-1.5 text-lg font-extrabold tracking-tight">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{c.tagline}</p>
                  <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                    <span className="font-mono text-[0.78rem] font-semibold text-ink">{c.proof}</span>
                    <span className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-blue">
                      {readLabel}
                      <ArrowUpRight
                        size={15}
                        className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </LayoutGroup>
  )
}
