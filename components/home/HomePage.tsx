import Intro from './Intro'
import PillarsCompact from './PillarsCompact'
import DecisionsCompact from './DecisionsCompact'
import OffersCompact from './OffersCompact'
import AboutCompact from './AboutCompact'
import Contact from './Contact'
import { getDictionary, type Locale } from '@/lib/i18n'

/** Short home: an opening scene and five compact blocks. Depth lives on /work, /offers and /about. */
export default function HomePage({ lang }: { lang: Locale }) {
  const d = getDictionary(lang)
  return (
    <>
      <Intro t={d.intro} hero={d.hero} />
      <PillarsCompact lang={lang} t={d.services} />
      <DecisionsCompact lang={lang} t={d.decisions} />
      <OffersCompact lang={lang} t={d.offers} />
      <AboutCompact lang={lang} t={d.about} />
      <Contact t={d.contact} />
    </>
  )
}
