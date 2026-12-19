import type { ReactNode } from 'react'
import Reveal from '@/components/motion/Reveal'

type Props = {
  label: string
  title: ReactNode
  sub?: ReactNode
  tone?: 'light' | 'dark'
  align?: 'left' | 'center'
  as?: 'h1' | 'h2'
}

export default function SectionHeading({ label, title, sub, tone = 'light', align = 'left', as: H = 'h2' }: Props) {
  const dark = tone === 'dark'
  return (
    <Reveal className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}>
      <p
        className={`mb-4 inline-flex items-center gap-2 font-mono text-[0.72rem] font-medium uppercase tracking-[0.18em] ${
          dark ? 'text-sky' : 'text-blue'
        }`}
      >
        <span aria-hidden className={`h-px w-6 ${dark ? 'bg-sky' : 'bg-blue'}`} />
        {label}
      </p>
      <H
        className={`text-balance text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.75rem] ${
          dark ? 'text-white' : 'text-ink'
        }`}
      >
        {title}
      </H>
      {sub && (
        <p className={`mt-5 text-pretty text-base leading-relaxed sm:text-lg ${dark ? 'text-muted-dark' : 'text-muted'}`}>
          {sub}
        </p>
      )}
    </Reveal>
  )
}
