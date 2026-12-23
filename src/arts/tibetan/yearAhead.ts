// The Tibetan art in Year ahead: the five results of each Tibetan year, from Losar to Losar, and Losar itself.
// It rates no month and nothing here is combined. A careful year is told for the present year and the next,
// never as a list of years to come.
import { TIBETAN_RANGE, newYear, yearOn } from '../../core/tibetan/calendar.ts'
import { addDays, type YMD } from '../../core/time/index.ts'
import type { GdPerson } from '../../calendar/gooddays/person.ts'
import { pick, type Lang } from '../../i18n/lang.ts'
import type { ArtYear, YaEvent } from '../../yearahead/types.ts'
import { msOf, ymdOf } from '../../yearahead/dates.ts'
import type { YaWords } from '../../yearahead/words.types.ts'
import { TH } from '../../yearahead/words.th.ts'
import { FORCES, animalOf, carefulYear, elementOf, meetYear, tibetanOf, yearOpening, type YearResults } from './tibetan.ts'
import { TIBETAN_WORDS } from './words.ts'

const langOf = (w: YaWords): Lang => (w === TH ? 'th' : 'en')

/** "Fire Horse". */
export const signOf = (year: number, lang: Lang): string => {
  const w = pick(TIBETAN_WORDS, lang)
  return w.sign(w.element[elementOf(year)], w.animals[animalOf(year)].name)
}

/** The first line of a year: what is best supported and what to go gently with. Never a count or a total. */
export function openingOf(r: YearResults, lang: Lang, later = false): string {
  const w = pick(TIBETAN_WORDS, lang)
  const o = yearOpening(r)
  if (o.small) return w.opening.small
  const names = (xs: typeof o.best) => w.list(xs.map((f) => w.force[f].short))
  const gently = !o.gently.length ? '' : o.gently.length > 2 && o.best.length + o.gently.length === 5 ? w.opening.gentlyRest : w.opening.gently(names(o.gently))
  return [w.opening.best(names(o.best), later), gently].filter(Boolean).join(' ')
}

/** The Tibetan years from one date to another that the calendar covers, each with its first and last day. */
export function yearsBetween(from: YMD, to: YMD): { year: number; from: YMD; to: YMD }[] {
  const out = []
  for (let year = Math.max(yearOn(from), TIBETAN_RANGE.from - 1); year <= Math.min(yearOn(to), TIBETAN_RANGE.to); year++) out.push({ year, from: newYear(year), to: addDays(newYear(year + 1), -1) })
  return out
}

export function tibetanYears(p: GdPerson, from: number, to: number, ya: YaWords): ArtYear[] {
  const me = tibetanOf(p.chart)
  if (!me) return []
  const lang = langOf(ya)
  const w = pick(TIBETAN_WORDS, lang)
  return yearsBetween(ymdOf(from), ymdOf(to - 1))
    .filter((y) => y.year > me.year)
    .map((y, i) => {
      const r = meetYear(me.year, y.year)
      const careful = i < 2 && !yearOpening(r).small ? carefulYear(me.year, y.year) : null
      return {
        art: 'tibetan', from: y.from, to: y.to, heading: w.yearCard.heading, intro: w.yearCard.intro(signOf(me.year, lang)), title: w.yearCard.title(signOf(y.year, lang)), summary: openingOf(r, lang, i > 0),
        rows: [...FORCES.map((f) => ({ name: w.force[f].name, text: `${w.result[r[f]]}${lang === 'th' ? '' : '.'} ${w.force[f].lines[r[f]]}` })), ...(careful ? [{ name: w.careful.title, text: w.careful[careful] }] : [])],
        notes: w.yearCard.notes,
      }
    })
}

export function tibetanDates(p: GdPerson, from: number, to: number, ya: YaWords): YaEvent[] {
  if (!tibetanOf(p.chart)) return []
  const lang = langOf(ya)
  const w = pick(TIBETAN_WORDS, lang)
  return yearsBetween(ymdOf(from), ymdOf(to - 1))
    .filter((y) => msOf(y.from) >= from)
    .map((y) => ({ art: 'tibetan', date: y.from, tone: 'neutral', title: w.yearCard.turns, text: w.yearCard.turnsText(signOf(y.year, lang)), term: 'ལོ་གསར' }))
}
