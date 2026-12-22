// Text in the reader's language. The choice itself is in langChoice.ts, apart from this file, because
// the years (years.ts, yearText.ts) need the language and the texts here need the years.
import { getLang, type Lang } from './langChoice.ts'
import { writtenYears } from './yearText.ts'

export { getLang, LANGS, setLang, useLang, type Lang } from './langChoice.ts'

/** A piece of interface text in each language; `th` may be missing while the translation is under way. */
export type Tr = { en: string; th?: string }

/** The text for the current language, falling back to English. Years typed into it are in the count the reader chose (years.ts). */
export const tr = (t: Tr, lang: Lang = getLang()): string => (lang === 'th' && t.th ? writtenYears(t.th, 'th') : writtenYears(t.en, 'en'))

/** Pick the word set for a language from a table that may not have Thai yet. A single text is treated as `tr` treats it. */
export function pick<T>(table: { en: T; th?: T }, lang: Lang = getLang()): T {
  const thai = lang === 'th' && !!table.th
  const x = thai ? table.th! : table.en
  return typeof x === 'string' ? (writtenYears(x, thai ? 'th' : 'en') as T) : x
}
