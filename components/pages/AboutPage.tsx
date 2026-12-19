import About from '@/components/home/About'
import CaseCta from '@/components/work/CaseCta'
import { getDictionary, type Locale } from '@/lib/i18n'

/** The long version: background, career, what I do and don't do, how I work. */
export default function AboutPage({ lang }: { lang: Locale }) {
  const d = getDictionary(lang)
  return (
    <>
      <About t={d.about} />
      <CaseCta lang={lang} />
    </>
  )
}
