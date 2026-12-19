import type { Metadata } from 'next'
import WorkIndexPage from '@/components/work/WorkIndexPage'
import { getDictionary } from '@/lib/i18n'
import { buildMetadata } from '@/lib/metadata'

const lang = 'pt' as const

export function generateMetadata(): Metadata {
  const d = getDictionary(lang)
  return buildMetadata({ lang, title: d.meta.workTitle, description: d.meta.workDescription, path: '/work' })
}

export default function Page() {
  return <WorkIndexPage lang={lang} />
}
