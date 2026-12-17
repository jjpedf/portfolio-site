import type { Metadata } from 'next'
import { site } from './site'
import { href, locales, ogLocale, type Locale } from './i18n/config'

type Input = {
  lang: Locale
  title: string
  description: string
  /** Path without the locale prefix, e.g. "/work/payment-release-tower". */
  path?: string
  image?: string
}

export function buildMetadata({ lang, title, description, path = '/', image }: Input): Metadata {
  const url = href(lang, path)
  const languages = Object.fromEntries(locales.map((l) => [l === 'pt' ? 'pt-BR' : l, href(l, path)]))
  const images = image ? [image] : [{ url: '/opengraph-image', width: 1200, height: 630, alt: title }]
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    alternates: {
      canonical: url,
      languages: { ...languages, 'x-default': href('en', path) },
    },
    openGraph: {
      type: 'website',
      siteName: site.name,
      title,
      description,
      url,
      locale: ogLocale[lang],
      images,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images,
    },
  }
}
