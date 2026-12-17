'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

declare global {
  interface Window {
    __revealReady?: boolean
  }
}

/** Adds .is-in to every [data-reveal] element once it enters the viewport. */
export default function RevealObserver() {
  const pathname = usePathname()

  useEffect(() => {
    window.__revealReady = true
    const root = document.documentElement

    if (!('IntersectionObserver' in window)) {
      root.classList.add('reveal-all')
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        }
      },
      // Fire as soon as a sliver is visible: tall blocks on phones must not wait
      // for a large share of their height.
      { threshold: 0, rootMargin: '0px 0px -8% 0px' },
    )

    const seen = new WeakSet<Element>()
    const scan = () => {
      document.querySelectorAll('[data-reveal]:not(.is-in)').forEach((el) => {
        if (!seen.has(el)) {
          seen.add(el)
          io.observe(el)
        }
      })
    }
    scan()

    const mo = new MutationObserver(scan)
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [pathname])

  return null
}
