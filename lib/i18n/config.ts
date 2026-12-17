export const locales = ['en', 'pt'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'en'

/** A piece of copy available in every locale. */
export type L<T = string> = Record<Locale, T>

/** English lives at the root, Portuguese under /pt. */
export function href(lang: Locale, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`
  if (lang === defaultLocale) return clean
  return clean === '/' ? `/${lang}` : `/${lang}${clean}`
}

/** Same page in the other locale. */
export function switchLocalePath(pathname: string, to: Locale): string {
  const stripped = pathname.replace(/^\/pt(?=\/|$)/, '') || '/'
  return href(to, stripped)
}

export const htmlLang: L = { en: 'en', pt: 'pt-BR' }
export const ogLocale: L = { en: 'en_US', pt: 'pt_BR' }
