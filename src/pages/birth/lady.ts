// What the pages and the calendar file share about the Songkran lady (ROADMAP J66).
import type { YMD } from '../../core/time/date.ts'
import { pick, type Lang } from '../../i18n/lang.ts'
import type { SongkranLady } from '../../sections/festivals/songkranLady.ts'
import { LADY_WORDS } from './ladyWords.ts'

export const namesOf = (l: SongkranLady, lang: Lang) => l.ladies.map((x) => pick(x.lady.name, lang))

/** Her name for a calendar file or a sentence: both names in the one year that could have either. */
export const ladyName = (l: SongkranLady, lang: Lang) => pick(LADY_WORDS, lang).or(namesOf(l, lang))

/** A birth as this rule needs it: the Thai date and second of the day, or the date alone when the time isn't known. */
export function thaiBirth(views: { timeKnown: boolean; chart: { utcMillis: number } }, birth: YMD): { date: YMD; second: number | null } {
  if (!views.timeKnown) return { date: birth, second: null }
  const t = new Date(views.chart.utcMillis + 7 * 3_600_000)
  return { date: { year: t.getUTCFullYear(), month: t.getUTCMonth() + 1, day: t.getUTCDate() }, second: t.getUTCHours() * 3600 + t.getUTCMinutes() * 60 + t.getUTCSeconds() }
}
