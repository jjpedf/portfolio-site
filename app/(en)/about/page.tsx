import type { Metadata } from 'next'
import AboutPage from '@/components/pages/AboutPage'
import { getDictionary } from '@/lib/i18n'
import { buildMetadata } from '@/lib/metadata'

const lang = 'en' as const

export function generateMetadata(): Metadata {
  const d = getDictionary(lang)
  return buildMetadata({ lang, title: d.meta.aboutTitle, description: d.meta.aboutDescription, path: '/about' })
}

export default function Page() {
  return <AboutPage lang={lang} />
}
