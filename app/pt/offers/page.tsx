import type { Metadata } from 'next'
import OffersPage from '@/components/pages/OffersPage'
import { getDictionary } from '@/lib/i18n'
import { buildMetadata } from '@/lib/metadata'

const lang = 'pt' as const

export function generateMetadata(): Metadata {
  const d = getDictionary(lang)
  return buildMetadata({ lang, title: d.meta.offersTitle, description: d.meta.offersDescription, path: '/offers' })
}

export default function Page() {
  return <OffersPage lang={lang} />
}
