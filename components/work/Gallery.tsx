'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

type Shot = { src: string; width: number; height: number; caption: string }
type Props = { images: Shot[]; zoomLabel: string; closeLabel: string; prevLabel: string; nextLabel: string }

/** Screenshot grid that opens each image in a keyboard-friendly lightbox. */
export default function Gallery({ images, zoomLabel, closeLabel, prevLabel, nextLabel }: Props) {
  const [open, setOpen] = useState<number | null>(null)
  const close = useCallback(() => setOpen(null), [])
  const step = useCallback(
    (delta: number) => setOpen((i) => (i === null ? i : (i + delta + images.length) % images.length)),
    [images.length],
  )

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') step(1)
      if (e.key === 'ArrowLeft') step(-1)
    }
    document.addEventListener('keydown', onKey)
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
    }
  }, [open, close, step])

  const current = open === null ? null : images[open]

  return (
    <>
      <ul className="grid gap-5 sm:grid-cols-2">
        {images.map((img, i) => {
          const wide = i === 0 && images.length % 2 === 1
          return (
          <li key={img.src} className={wide ? 'sm:col-span-2' : ''}>
            <figure>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`${zoomLabel}: ${img.caption}`}
                className="group block w-full cursor-zoom-in overflow-hidden rounded-xl border border-line bg-white text-left"
              >
                <motion.div layoutId={`shot-${img.src}`}>
                  <Image
                    src={img.src}
                    width={img.width}
                    height={img.height}
                    alt={img.caption}
                    sizes={wide ? '(min-width: 1152px) 1088px, 100vw' : '(min-width: 1024px) 600px, 100vw'}
                    className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </motion.div>
              </button>
              <figcaption className="mt-2.5 flex gap-2 text-sm leading-relaxed text-muted">
                <span className="font-mono text-xs text-ink/50">{String(i + 1).padStart(2, '0')}</span>
                {img.caption}
              </figcaption>
            </figure>
          </li>
          )
        })}
      </ul>

      <AnimatePresence>
        {current && open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={current.caption}
            className="fixed inset-0 z-[80] flex flex-col bg-ink/95 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
          >
            <div className="flex items-center justify-between gap-4 px-4 py-3 text-white sm:px-6">
              <p className="truncate text-sm">
                <span className="mr-3 font-mono text-xs text-muted-dark">
                  {open + 1} / {images.length}
                </span>
                {current.caption}
              </p>
              <button
                type="button"
                autoFocus
                onClick={close}
                aria-label={closeLabel}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line-dark text-white hover:border-sky hover:text-sky"
              >
                <X size={18} />
              </button>
            </div>
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 pb-6 sm:px-16">
              <motion.div
                key={current.src}
                layoutId={`shot-${current.src}`}
                className="max-h-full overflow-hidden rounded-lg bg-white"
                onClick={(e) => e.stopPropagation()}
              >
                <Image
                  src={current.src}
                  width={current.width}
                  height={current.height}
                  alt={current.caption}
                  sizes="100vw"
                  className="max-h-[calc(100vh-7rem)] w-auto object-contain"
                />
              </motion.div>
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      step(-1)
                    }}
                    aria-label={prevLabel}
                    className="absolute left-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:left-4"
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      step(1)
                    }}
                    aria-label={nextLabel}
                    className="absolute right-2 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 sm:right-4"
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
