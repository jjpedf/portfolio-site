import { en, type Dictionary } from './en'
import { pt } from './pt'
import type { Locale } from './config'

const dictionaries: Record<Locale, Dictionary> = { en, pt }

export function getDictionary(lang: Locale): Dictionary {
  return dictionaries[lang]
}

export type { Dictionary }
export * from './config'
