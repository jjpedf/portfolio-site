'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Logo from '@/components/brand/Logo'
import { href, switchLocalePath, type Locale } from '@/lib/i18n/config'
import type { Dictionary } from '@/lib/i18n'

const SECTIONS = ['services', 'decisions', 'engine', 'offers', 'about', 'contact'] as const
/** Sections listed in the desktop bar (the rest stay reachable by scrolling and in the mobile menu). */
type SectionId = (typeof SECTIONS)[number]
const BAR: SectionId[] = ['services', 'decisions', 'offers', 'about']

export default function Header({ lang, nav }: { lang: Locale; nav: Dictionary['nav'] }) {
  const pathname = usePathname()
  const home = href(lang, '/')
  const isHome = pathname === home
  const other: Locale = lang === 'en' ? 'pt' : 'en'

  const [open, setOpen] = useState(false)
  const [active, setActive] = useState<SectionId | null>(null)

  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 })

  // Which section is on screen: drives the "tracking" dots in the nav.
  useEffect(() => {
    if (!isHome) {
      setActive(null)
      return
    }
    const els = SECTIONS.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el)
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id as SectionId)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [isHome, pathname])

  useEffect(() => setOpen(false), [pathname])

  const link = (id: SectionId) => (isHome ? `#${id}` : `${home}#${id}`)
  const activeIndex = active ? SECTIONS.indexOf(active) : -1

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line-dark/70 bg-ink/90 text-white backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-5 sm:px-8">
        <Link href={home} aria-label={nav.home} className="shrink-0">
          <Logo tone="dark" />
        </Link>

        <nav aria-label="Primary" className="ml-auto hidden items-center lg:flex">
          {BAR.map((id) => {
            const i = SECTIONS.indexOf(id)
            const next = BAR[BAR.indexOf(id) + 1]
            const end = next ? SECTIONS.indexOf(next) : SECTIONS.length - 1
            const state =
              activeIndex >= end ? 'done' : activeIndex >= i ? 'current' : 'todo'
            return (
              <a
                key={id}
                href={link(id)}
                aria-current={state === 'current' ? 'true' : undefined}
                className={`group flex items-center gap-2 px-3 py-2 text-[0.82rem] font-semibold transition-colors ${
                  state === 'current' ? 'text-white' : 'text-muted-dark hover:text-white'
                }`}
              >
                <span
                  aria-hidden
                  className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                    state === 'current'
                      ? 'animate-pulse-dot scale-125 bg-mint'
                      : state === 'done'
                        ? 'bg-sky'
                        : 'bg-line-dark group-hover:bg-muted-dark'
                  }`}
                />
                {nav[id]}
              </a>
            )
          })}
          <Link
            href={href(lang, '/work')}
            aria-current={pathname.startsWith(href(lang, '/work')) ? 'page' : undefined}
            className={`px-3 py-2 text-[0.82rem] font-semibold transition-colors ${
              pathname.startsWith(href(lang, '/work')) ? 'text-white' : 'text-muted-dark hover:text-white'
            }`}
          >
            {nav.work}
          </Link>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-2">
          <Link
            href={switchLocalePath(pathname, other)}
            hrefLang={other === 'pt' ? 'pt-BR' : 'en'}
            className="rounded-md px-2.5 py-1.5 font-mono text-[0.72rem] font-medium uppercase tracking-wider text-muted-dark transition-colors hover:text-white"
            aria-label={nav.switchTo}
            title={nav.switchTo}
          >
            {other}
          </Link>
          <a
            href={link('contact')}
            className="hidden rounded-md bg-blue px-4 py-2 text-[0.82rem] font-bold text-white transition-colors hover:bg-blue-2 sm:inline-flex"
          >
            {nav.cta}
          </a>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-white lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? nav.close : nav.menu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Scroll progress, like the status line of a shipment. */}
      <motion.div
        aria-hidden
        className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-gradient-to-r from-blue via-sky to-mint"
        style={{ scaleX: progress }}
      />

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.2, 0.7, 0.2, 1] }}
            className="overflow-hidden border-t border-line-dark/70 bg-ink lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col px-5 py-3 sm:px-8">
              {SECTIONS.map((id) => (
                <a
                  key={id}
                  href={link(id)}
                  onClick={() => setOpen(false)}
                  className="border-b border-line-dark/50 py-3.5 text-base font-semibold text-white"
                >
                  {nav[id]}
                </a>
              ))}
              <Link href={href(lang, '/work')} className="py-3.5 text-base font-semibold text-white">
                {nav.work}
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
