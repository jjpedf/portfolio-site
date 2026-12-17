import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import { getDictionary, href, type Locale } from '@/lib/i18n'

export default function CaseCta({ lang }: { lang: Locale }) {
  const d = getDictionary(lang)
  return (
    <section className="grid-dark bg-ink text-white">
      <Reveal className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-5 py-16 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{d.work.ctaTitle}</h2>
          <p className="mt-2 text-muted-dark">{d.work.ctaBody}</p>
        </div>
        <Link
          href={`${href(lang, '/')}#contact`}
          className="group inline-flex shrink-0 items-center gap-2 rounded-md bg-blue px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-blue-2"
        >
          {d.nav.cta}
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      </Reveal>
    </section>
  )
}
