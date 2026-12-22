// Zi Wei Dou Shu's words on the Year ahead page (yearahead/words.ts puts them under `ziwei`). The
// palace themes come from the art's own word set (PALACE_TEXT), so the page says what Readings says.
import type { PalaceName } from './chart.ts'
import type { DayReason } from './flow.ts'
import { andList } from '../../core/text/index.ts'
import { PALACE_TEXT } from './texts.ts'

export interface ZiweiYaWords {
  monthTitle: (name: PalaceName) => string
  monthText: (good: number, caution: number, why: DayReason[]) => string
  monthTerm: (name: PalaceName, why: DayReason[]) => string
  yearTitle: (name: PalaceName) => string
  yearText: (name: PalaceName) => string
  yearTerm: (name: PalaceName) => string
}

/** What makes the month, in a few plain words each. */
const WHY: Record<DayReason['kind'], string> = {
  'lu-in': 'luck and gain come straight to it',
  'lu-near': 'some gain reaches it from nearby',
  'hua-in': 'it brings a chance to lead or be noticed',
  'ji-in': 'a snag lands right on it',
  'ji-near': 'a snag nearby weighs on it',
  'ji-ming': 'a snag touches you personally',
  lucky: 'helpful stars sit there',
  harsh: 'harsh stars sit there',
}
/** The stars behind it, for the small note. */
export const monthStars = (why: DayReason[]) => why.map((r) => (r.kind === 'ji-ming' ? '化忌 命宮' : 'stars' in r ? r.stars.join(' ') : `${r.star} 化${r.kind === 'hua-in' ? r.hua : r.kind.startsWith('lu') ? '祿' : '忌'}`)).filter((x, i, a) => a.indexOf(x) === i)

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`

export const ZIWEI_YA_EN: ZiweiYaWords = {
  monthTitle: (name) => `The month ${PALACE_TEXT[name].period}`,
  monthText: (good, caution, why) => `${why.length ? `${cap(andList([...new Set(why.map((r) => WHY[r.kind]))]))}. ` : ''}${good ? cap(plural(good, 'good day')) : 'No good days'} and ${caution ? plural(caution, 'day') : 'no days'} to take care.`,
  monthTerm: (name, why) => `Month palace (流月) ${name}, ${PALACE_TEXT[name].en}, by the lunar month${why.length ? `: ${monthStars(why).join(', ')}` : ''}`,
  yearTitle: (name) => `Lunar New Year: the year ${PALACE_TEXT[name].period}`,
  yearText: (name) => `This part of your life covers ${PALACE_TEXT[name].theme}.`,
  yearTerm: (name) => `Year palace (流年) ${name}, ${PALACE_TEXT[name].en}`,
}
