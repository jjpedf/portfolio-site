import type { Metadata } from 'next'
import HomePage from '@/components/home/HomePage'
import { getDictionary } from '@/lib/i18n'
import { buildMetadata } from '@/lib/metadata'

const lang = 'pt' as const

export function generateMetadata(): Metadata {
  const d = getDictionary(lang)
  return buildMetadata({ lang, title: d.meta.title, description: d.meta.description, path: '/' })
}

export default function Page() {
  return <HomePage lang={lang} />
}
