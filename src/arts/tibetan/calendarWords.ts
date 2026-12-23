// The Tibetan date in words, for the art's calendar, the month grid and Export (ROADMAP J60). Kept apart
// from words.ts so the month grid, which everyone loads, doesn't bring the art's own words with it.
import type { TibetanDay } from '../../core/tibetan/calendar.ts'
import type { Lang } from '../../i18n/lang.ts'

const ORDINAL = (n: number) => `${n}${n % 100 > 10 && n % 100 < 14 ? 'th' : (['th', 'st', 'nd', 'rd'][n % 10] ?? 'th')}`

/** "15th day of the 5th Tibetan month". */
export const longTibetan = (t: TibetanDay, lang: Lang): string =>
  lang === 'th' ? `วันที่ ${t.day} เดือน ${t.month}${t.leapMonth ? ' (เดือนแรกของสองเดือน)' : ''} แบบทิเบต` : `${ORDINAL(t.day)} day of the ${t.leapMonth ? 'first of two ' : ''}${ORDINAL(t.month)} Tibetan month${t.leapMonth ? 's' : ''}`

/** A date that stands twice or a number left out, which would look like a mistake without a word. */
export function oddTibetan(t: TibetanDay, lang: Lang): string {
  const next = (t.day % 30) + 1
  const th = lang === 'th'
  return [
    t.twice && (th ? `เดือนนี้มีวันที่ ${t.day} สองวัน วันนี้เป็นวัน${t.twice === 1 ? 'แรก' : 'ที่สอง'}` : `This month has two days numbered ${t.day}, and this is the ${t.twice === 1 ? 'first' : 'second'}.`),
    t.skipsNext && (th ? `เดือนนี้ไม่มีวันที่ ${next}` : `The number ${next} is left out after this day.`),
  ]
    .filter(Boolean)
    .join(' ')
}
