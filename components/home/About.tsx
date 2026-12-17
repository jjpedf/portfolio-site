import { Check, X } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import type { Dictionary } from '@/lib/i18n'

export default function About({ t }: { t: Dictionary['about'] }) {
  return (
    <section id="about" className="border-t border-line bg-panel">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading label={t.label} title={t.title} />
            <div className="mt-8 space-y-5 text-base leading-relaxed text-ink/85 sm:text-[1.05rem]">
              {t.paragraphs.map((p, i) => (
                <Reveal as="p" key={i} delay={i * 60}>
                  {p}
                </Reveal>
              ))}
            </div>
            <Reveal as="p" className="mt-7 font-mono text-sm text-muted">
              {t.signature}
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            {/* Career as a route with four stops */}
            <Reveal as="ol" className="relative ml-1.5">
              <span aria-hidden className="grow-y absolute bottom-3 left-0 top-2 w-px origin-top bg-line" />
              {t.timeline.map((step, i) => (
                <li key={step.period} className="relative pb-7 pl-7 last:pb-0">
                  <span
                    aria-hidden
                    className={`absolute left-[-5px] top-1.5 h-[11px] w-[11px] rounded-full border-2 ${
                      i === t.timeline.length - 1 ? 'border-blue bg-blue' : 'border-ink bg-panel'
                    }`}
                  />
                  <p className="font-mono text-[0.7rem] font-medium uppercase tracking-[0.14em] text-muted">{step.period}</p>
                  <p className="mt-1 text-base font-bold">{step.title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-muted">{step.body}</p>
                </li>
              ))}
            </Reveal>

            <Reveal delay={100} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div>
                <h3 className="mb-3 font-mono text-[0.7rem] font-medium uppercase tracking-[0.16em] text-ok">{t.goodAt}</h3>
                <ul className="space-y-2 text-sm leading-relaxed">
                  {t.goodAtItems.map((item) => (
                    <li key={item} className="flex gap-2">
                      <Check size={15} strokeWidth={2.8} className="mt-0.5 shrink-0 text-ok" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="mb-3 font-mono text-[0.7rem] font-medium uppercase tracking-[0.16em] text-urgent">
                  {t.dontDo}
                </h3>
                <ul className="space-y-2 text-sm leading-relaxed">
                  {t.dontDoItems.map((item) => (
                    <li key={item} className="flex gap-2">
                      <X size={15} strokeWidth={2.8} className="mt-0.5 shrink-0 text-urgent" aria-hidden />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-16">
          <Reveal as="h3" className="mb-6 font-mono text-[0.72rem] font-medium uppercase tracking-[0.18em] text-blue">
            {t.how}
          </Reveal>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {t.howItems.map((item, i) => (
              <Reveal key={item.title} delay={i * 70} className="bg-paper p-6">
                <p className="font-mono text-[0.68rem] text-muted">0{i + 1}</p>
                <h4 className="mt-2 text-base font-bold">{item.title}</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
