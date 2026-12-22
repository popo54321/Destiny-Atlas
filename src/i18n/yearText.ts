// The arts write their readings with the Western year in them ("2026", "1994-04-15"). These turn the
// years inside a finished text into the count the reader chose (years.ts), as it is shown. The text
// copied for an AI chat keeps the Western year, so the chat can't take 2569 for a year far ahead.
import { monthYear, shortDate } from './dates.ts'
import type { Lang } from './langChoice.ts'
import { mapText } from './thatDay.ts'
import { getYears, yearIn } from './years.ts'

const ISO = /\b(1[89]\d\d|2[01]\d\d)-\d\d-\d\d\b/g
/** A month standing alone, "2027-06". */
const ISO_MONTH = /(?<![\d-])(1[89]\d\d|2[01]\d\d)-(0[1-9]|1[0-2])(?![\d-])/g
/** A Western year standing alone. One marked ค.ศ. or AD is meant as such and stays; so do 2026°, 20.26 and 2026%. */
const WESTERN = /(?<![\d./-]|ค\.ศ\. ?|\bAD )\b(1[89]\d\d|2[01]\d\d)\b(?![-/.]?\d|°|%)/g

/** "พ.ศ. 2499", and both years of "พ.ศ. 2382–2385" and "พ.ศ. 2382 ถึง 2385". The dictionary's edition is part of its name. */
const BUDDHIST = /(?<!ราชบัณฑิตยสถาน )พ\.ศ\. ?(\d{3,4})(?:( ?(?:–|-|ถึง) ?)(2\d{3}))?/g
/** A พ.ศ. year with no label, after ปี or a month: "ปี 2566", "ธันวาคม 2569", "ปี 2567 ถึง 2586". */
const BARE = /((?:ปี|ชง|คม|ยน|พันธ์|\.[คยพ]\.) ?)(2[3-7]\d\d)(?!\d)(?:( ?(?:–|-|ถึง) ?)(2[3-7]\d\d)(?!\d))?/g
/** "2027 (ค.ศ. 2027)", left when both counts were given and the first has been turned. */
const TWICE = /(\d{4}) \(ค\.ศ\. \1\)/g

/** English text that gives a year in both counts: "2345 BE (1802)", "2539 to 2551 BE (1996 to 2008)", "1942 (2485 BE)". */
const BOTH_BE_FIRST = /\b(\d{4}(?: to \d{4})?) BE \((\d{4}(?: to \d{4})?)\)/g
const BOTH_AD_FIRST = /\b(\d{4}) \((\d{4}) BE\)/g

/**
 * A text with its years typed into it (a temple's history, an article), in the count the reader
 * chose. Thai is written in พ.ศ., so it changes only under ค.ศ.; years marked ค.ศ. always stay.
 * English gives both counts where it gives พ.ศ. at all, and one of them is shown. Other years in
 * English history stay as written: a plain rule would also catch numbers that are not years.
 */
export function writtenYears(text: string, lang: Lang): string {
  if (lang === 'en') {
    if (!text.includes(' BE')) return text
    const be = getYears(lang) === 'be'
    return text.replace(BOTH_BE_FIRST, be ? '$1 BE' : '$2').replace(BOTH_AD_FIRST, be ? '$2 BE' : '$1')
  }
  if (getYears(lang) === 'be') return text
  const western = (_: string, before: string, a: string, dash?: string, b?: string) => `${before}${Number(a) - 543}${dash && b ? `${dash}${Number(b) - 543}` : ''}`
  return text
    .replace(BUDDHIST, (_, a: string, dash?: string, b?: string) => western(_, 'ค.ศ. ', a, dash, b))
    .replace(BARE, western)
    .replace(TWICE, '$1')
}

/** A finished reading's text, whose years are Western whatever the language. */
export function yearsIn(text: string, lang: Lang): string {
  const dated = text
    .replace(ISO, (iso) => shortDate(iso, lang))
    .replace(ISO_MONTH, (_, y: string, m: string) => monthYear(Number(y), Number(m), lang))
  if (getYears(lang) === 'be') return dated.replace(WESTERN, (y) => String(yearIn(Number(y), lang)))
  return writtenYears(dated, lang)
}

/** Everything a reading says, with its years as the reader counts them. */
export const yearsFor = <T>(x: T, lang: Lang): T => mapText(x, (s) => yearsIn(s, lang))
