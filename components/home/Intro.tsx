'use client'

import { useEffect, useState } from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { useReducedMotion } from 'framer-motion'
import CountUp from '@/components/motion/CountUp'
import IntroScene from './IntroScene'
import type { Dictionary } from '@/lib/i18n'

type Step = 0 | 1 | 2

/**
 * Opening screen. Three short lines and one scene that plays them:
 * the goods, the spreadsheet they end up in, and the answer.
 */
export default function Intro({ t, hero }: { t: Dictionary['intro']; hero: Dictionary['hero'] }) {
  const reduce = useReducedMotion()
  const [step, setStep] = useState<Step>(0)
  const [auto, setAuto] = useState(true)

  // Plays once by itself, then waits for the visitor.
  useEffect(() => {
    if (!auto) return
    if (reduce) {
      setStep(2)
      setAuto(false)
      return
    }
    if (step === 2) {
      setAuto(false)
      return
    }
    const id = window.setTimeout(() => setStep((s) => (s + 1) as Step), step === 0 ? 2100 : 2500)
    return () => window.clearTimeout(id)
  }, [auto, reduce, step])

  const choose = (s: Step) => {
    setAuto(false)
    setStep(s)
  }

  return (
    <section className="grid-dark relative overflow-hidden bg-ink pt-16 text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-10 h-[560px] w-[560px] rounded-full bg-blue/25 blur-[120px]"
      />
      <div className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col px-5 sm:px-8">
        <div className="grid flex-1 content-center gap-x-12 gap-y-7 py-8 lg:grid-cols-[1.06fr_1fr] lg:py-8">
          <div className="lg:col-start-1 lg:row-start-1 lg:self-end">
            <p className="rise mb-6 hidden items-center sm:inline-flex gap-2 rounded-full border border-line-dark bg-ink-2/70 px-3 py-1.5 font-mono text-[0.68rem] font-medium uppercase tracking-[0.14em] text-sky">
              <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-mint" aria-hidden />
              {hero.eyebrow}
            </p>
            <h1 className="text-[2.05rem] font-extrabold leading-[1.12] tracking-[-0.025em] sm:text-[2.6rem] lg:text-[2.3rem] xl:text-[2.6rem]">
              {t.lines.map((line, i) => (
                <span
                  key={line}
                  className={`intro-line block transition-colors duration-700 ${
                    i > step ? 'text-white/30' : i === 2 ? 'text-sky' : 'text-white'
                  }`}
                >
                  {line}
                </span>
              ))}
            </h1>
          </div>

          <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
            <IntroScene t={t} step={step} onStep={choose} />
          </div>

          <div className="lg:col-start-1 lg:row-start-2 lg:self-start">
            <p className="max-w-lg text-pretty text-lg leading-relaxed text-muted-dark">
              <strong className="font-bold text-white">JX2 Tech.</strong> {hero.title.join(' ')}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-md bg-blue px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-2"
              >
                {hero.ctaPrimary}
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#services"
                className="group inline-flex items-center gap-2 rounded-md border border-line-dark px-5 py-3 text-sm font-bold text-white transition-colors hover:border-sky hover:text-sky"
              >
                {t.scroll}
                <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Facts strip */}
        <dl className="grid grid-cols-2 border-t border-line-dark/70 lg:grid-cols-4">
          {hero.stats.map((s, i) => (
            <div
              key={s.label}
              className={`py-5 pr-4 ${i % 2 === 1 ? 'border-l border-line-dark/70 pl-5' : ''} ${
                i > 1 ? 'border-t border-line-dark/70 lg:border-t-0' : ''
              } ${i > 0 ? 'lg:border-l lg:border-line-dark/70 lg:pl-8' : ''}`}
            >
              <dd className="font-mono text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                <CountUp value={s.value} suffix={s.suffix} />
              </dd>
              <dt className="mt-1 text-sm text-muted-dark">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
