// Mahabote in Year ahead: the house of each Burmese year for the person's weekday, from April to April, and
// the day it changes. It rates nothing and has no word on single months.
import { burmeseNewYear, burmeseYear } from '../../core/burmese/calendar.ts'
import { addDays, type YMD } from '../../core/time/index.ts'
import type { GdPerson } from '../../calendar/gooddays/person.ts'
import { pick, type Lang } from '../../i18n/lang.ts'
import type { ArtYear, YaEvent } from '../../yearahead/types.ts'
import { msOf, ymdOf } from '../../yearahead/dates.ts'
import type { YaWords } from '../../yearahead/words.types.ts'
import { TH } from '../../yearahead/words.th.ts'
import { houseOf, inRange, mahaboteOf, remainderOf } from './mahabote.ts'
import { MAHABOTE_WORDS, type MahaboteWords } from './words.ts'

const langOf = (w: YaWords): Lang => (w === TH ? 'th' : 'en')
/** "A year of moves and changes. Leave room for plans to shift." */
export function yearLine(house: keyof MahaboteWords['house'], lang: Lang): string {
  const h = pick(MAHABOTE_WORDS, lang).house[house]
  return lang === 'th' ? [h.year, h.yearTodo].filter(Boolean).join(' ') : [`${h.year}.`, h.yearTodo].filter(Boolean).join(' ')
}

/** The years from one date to another: each Burmese year's first and last day and the person's house in it. */
export function yearsBetween(weekday: number, from: YMD, to: YMD) {
  const out = []
  for (let my = burmeseYear(from); my <= burmeseYear(to); my++) out.push({ my, from: burmeseNewYear(my), to: addDays(burmeseNewYear(my + 1), -1), house: houseOf(my, weekday) })
  return out
}

export function mahaboteYears(p: GdPerson, from: number, to: number, ya: YaWords): ArtYear[] {
  const me = mahaboteOf(p.chart)
  if (!me || !inRange(ymdOf(from).year)) return []
  const lang = langOf(ya)
  const w = pick(MAHABOTE_WORDS, lang)
  return yearsBetween(me.weekday, ymdOf(from), ymdOf(to - 1)).map((y) => ({
    art: 'mahabote', from: y.from, to: y.to,
    heading: w.yearCard.heading, intro: w.yearCard.intro(w.weekday[me.weekday]),
    title: w.house[y.house].year, summary: yearLine(y.house, lang), rows: [], notes: w.yearCard.notes,
  }))
}

export function mahaboteDates(p: GdPerson, from: number, to: number, ya: YaWords): YaEvent[] {
  const me = mahaboteOf(p.chart)
  if (!me || !inRange(ymdOf(from).year)) return []
  const lang = langOf(ya)
  const w = pick(MAHABOTE_WORDS, lang)
  return yearsBetween(me.weekday, ymdOf(from), ymdOf(to - 1))
    .filter((y) => msOf(y.from) >= from)
    .map((y) => ({ art: 'mahabote', date: y.from, tone: 'neutral', title: w.yearCard.turns, text: w.yearCard.turnsText(w.house[y.house].year.replace(/^A /, 'a ')), term: `${lang === 'th' ? 'ปีพม่า' : 'Burmese year'} ${y.my} (${remainderOf(y.my)})` }))
}
