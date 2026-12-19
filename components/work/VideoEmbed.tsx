'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Play } from 'lucide-react'

type Props = {
  youtubeId: string
  title: string
  playLabel: string
  poster: { src: string; width: number; height: number } | null
}

/** Loads the YouTube player only after a click, so the page stays light and cookie-free. */
export default function VideoEmbed({ youtubeId, title, playLabel, poster }: Props) {
  const [playing, setPlaying] = useState(false)
  return (
    <div className="relative aspect-video overflow-hidden rounded-xl border border-line bg-ink">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`${playLabel}: ${title}`} className="group absolute inset-0">
          {poster && (
            <Image
              src={poster.src}
              width={poster.width}
              height={poster.height}
              alt=""
              sizes="(min-width: 1024px) 900px, 100vw"
              className="h-full w-full object-cover object-top opacity-60 transition-opacity group-hover:opacity-75"
            />
          )}
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex items-center gap-3 rounded-full bg-blue px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-transform group-hover:scale-105">
              <Play size={18} fill="currentColor" aria-hidden />
              {playLabel}
            </span>
          </span>
        </button>
      )}
    </div>
  )
}
