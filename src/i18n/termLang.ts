// The language of a term in its own script (八字, 사주, पञ्चाङ्ग), told from its letters, so a screen reader
// says it with that language's voice. The small components that draw terms put it on them (J118).
import type { ReactNode } from 'react'

const SCRIPTS = [
  ['my', /\p{Script=Myanmar}/u],
  ['bo', /\p{Script=Tibetan}/u],
  ['sa', /\p{Script=Devanagari}/u],
  ['th', /\p{Script=Thai}/u],
  // Korean and Japanese write Han characters beside their own.
  ['ko', /\p{Script=Hangul}/u],
  ['ja', /[\p{Script=Hiragana}\p{Script=Katakana}]|日本|九星|六曜|宿曜/u],
] as const
const HAN = /\p{Script=Han}/u

/** The words of what a component was given, without the elements in it. */
const wordsOf = (x: ReactNode): string => (Array.isArray(x) ? x.map(wordsOf).join('') : typeof x === 'string' || typeof x === 'number' ? String(x) : '')

/** The language to mark a term with, or none when it isn't in one language: `page` is the page's own, `han` what Han characters alone are. */
export function termLang(term: ReactNode, page: string, han: 'zh' | 'ja' | 'ko' = 'zh'): string | undefined {
  const said = wordsOf(term)
  if (/\p{Script=Latin}/u.test(said)) return undefined
  const own: string[] = SCRIPTS.filter(([, letters]) => letters.test(said)).map(([id]) => id)
  if (HAN.test(said) && !own.includes('ko') && !own.includes('ja')) own.push(han)
  return own.length === 1 && own[0] !== page ? own[0] : undefined
}
