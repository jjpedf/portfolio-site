'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'

type Props = {
  src: string
  width: number
  height: number
  alt: string
  /** Label shown in the window bar, e.g. the platform. */
  label?: string
  priority?: boolean
  sizes?: string
  parallax?: boolean
  className?: string
}

/** A screenshot inside a window frame. The whole frame drifts a few pixels as the page scrolls; the image is never cropped. */
export default function ShotFrame({
  src,
  width,
  height,
  alt,
  label,
  priority,
  sizes = '(min-width: 1024px) 640px, 100vw',
  parallax = true,
  className,
}: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [14, -14])
  const move = parallax && !reduce

  return (
    <motion.div
      ref={ref}
      style={move ? { y } : undefined}
      className={`overflow-hidden rounded-xl border border-line bg-white shadow-[0_24px_60px_-28px_rgba(11,31,58,0.45)] ${className ?? ''}`}
    >
      <div className="flex items-center gap-1.5 border-b border-line bg-paper px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-line" aria-hidden />
        <span className="h-2 w-2 rounded-full bg-line" aria-hidden />
        <span className="h-2 w-2 rounded-full bg-line" aria-hidden />
        {label && <span className="ml-2 truncate font-mono text-[0.64rem] text-muted">{label}</span>}
      </div>
      <Image
        src={src}
        width={width}
        height={height}
        alt={alt}
        priority={priority}
        sizes={sizes}
        className="block h-auto w-full"
      />
    </motion.div>
  )
}
