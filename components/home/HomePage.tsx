import Hero from './Hero'
import Ticker from './Ticker'
import Pillars from './Pillars'
import Decisions from './Decisions'
import Engine from './Engine'
import Offers from './Offers'
import About from './About'
import Contact from './Contact'
import { getDictionary, type Locale } from '@/lib/i18n'

export default function HomePage({ lang }: { lang: Locale }) {
  const d = getDictionary(lang)
  return (
    <>
      <Hero t={d.hero} />
      <Ticker items={d.ticker} />
      <Pillars lang={lang} t={d.services} />
      <div className="border-t border-line bg-panel">
        <Decisions lang={lang} t={d.decisions} />
      </div>
      <Engine t={d.engine} />
      <Offers t={d.offers} />
      <About t={d.about} />
      <Contact t={d.contact} />
    </>
  )
}
