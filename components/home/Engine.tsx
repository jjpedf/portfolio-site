import Reveal from '@/components/motion/Reveal'
import SectionHeading from '@/components/ui/SectionHeading'
import Pipeline from './Pipeline'
import type { Dictionary } from '@/lib/i18n'

export default function Engine({ t }: { t: Dictionary['engine'] }) {
  return (
    <section id="engine" className="grid-dark bg-ink text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
        <SectionHeading tone="dark" label={t.label} title={t.title} sub={t.sub} />
        <Reveal delay={120} className="mt-12 rounded-2xl border border-line-dark bg-ink-2/60 p-5 sm:p-8">
          <Pipeline t={t} />
        </Reveal>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {t.facts.map((f, i) => (
            <Reveal key={f.title} delay={i * 90} className="border-t border-line-dark pt-5">
              <h3 className="text-base font-bold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-dark">{f.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
