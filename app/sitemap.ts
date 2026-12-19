import type { MetadataRoute } from 'next'
import { projects } from '@/content/projects'
import { href, locales } from '@/lib/i18n/config'
import { site } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/work', '/offers', '/about', ...projects.map((p) => `/work/${p.slug}`)]
  return paths.flatMap((path) =>
    locales.map((lang) => ({
      url: `${site.url}${href(lang, path)}`,
      changeFrequency: 'monthly' as const,
      priority: path === '/' ? 1 : path === '/work' || path === '/offers' || path === '/about' ? 0.8 : 0.6,
    })),
  )
}
