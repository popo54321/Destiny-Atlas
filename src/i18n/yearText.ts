// The arts write their readings with the Western year in them ("2026", "1994-04-15"). These turn the
// years inside a finished text into the count the reader chose (years.ts), as it is shown. The text
// copied for an AI chat keeps the Western year, so the chat can't take 2569 for a year far ahead.
import { shortDate } from './dates.ts'
import type { Lang } from './lang.ts'
import { mapText } from './thatDay.ts'
import { eraName, getYears, yearIn } from './years.ts'

const ISO = /\b(1[89]\d\d|2[01]\d\d)-\d\d-\d\d\b/g
/** A Western year standing alone. One marked ค.ศ. or AD is meant as such and stays; so do 2026°, 20.26 and 2026%. */
const WESTERN = /(?<![\d./-]|ค\.ศ\. ?|\bAD )\b(1[89]\d\d|2[01]\d\d)\b(?![-/.]?\d|°|%)/g
/** "พ.ศ. 2499", and both years of "พ.ศ. 2382–2385" and "พ.ศ. 2382 ถึง 2385". */
const BUDDHIST = /พ\.ศ\. ?(\d{3,4})(?:( ?(?:–|-|ถึง) ?)(2\d{3}))?/g

export function yearsIn(text: string, lang: Lang): string {
  const dated = text.replace(ISO, (iso) => shortDate(iso, lang))
  if (getYears(lang) === 'be') return dated.replace(WESTERN, (y) => String(yearIn(Number(y), lang)))
  return dated.replace(BUDDHIST, (_, a: string, dash?: string, b?: string) => `${eraName('ad', 'th')} ${Number(a) - 543}${dash && b ? `${dash}${Number(b) - 543}` : ''}`)
}

/** Everything a reading says, with its years as the reader counts them. */
export const yearsFor = <T>(x: T, lang: Lang): T => mapText(x, (s) => yearsIn(s, lang))
