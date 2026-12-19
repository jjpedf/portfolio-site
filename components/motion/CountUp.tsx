'use client'

import { useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

type Props = {
  value: number
  prefix?: string
  suffix?: string
  duration?: number
  className?: string
}

/**
 * Counts up when scrolled into view. The server renders the final value, so
 * crawlers, previews and no-JS visitors never see a zero.
 */
export default function CountUp({ value, prefix = '', suffix = '', duration = 1.4, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const reduce = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || !inView || reduce) return
    const format = (n: number) => `${prefix}${Math.round(n).toLocaleString('en-US')}${suffix}`
    const controls = animate(0, value, {
      duration,
      ease: [0.2, 0.7, 0.2, 1],
      onUpdate: (n) => {
        el.textContent = format(n)
      },
    })
    return () => {
      controls.stop()
      el.textContent = format(value)
    }
  }, [inView, reduce, value, prefix, suffix, duration])

  return (
    <span ref={ref} className={`tabular ${className ?? ''}`}>
      {prefix}
      {value.toLocaleString('en-US')}
      {suffix}
    </span>
  )
}
