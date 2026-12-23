// The person's own day as facts (ROADMAP J75): money, work and love, the day in a sentence, and what
// it is best used for. Home, Today, tomorrow and the week all read it from here, so they can't differ.
// It rests on the day's answer (dayAnswer.ts) and, where one art answers and has one, that art's own
// daily reading (ArtModule.daily). An art without one gets the three rows from its topics alone.
// An art's daily reading never moves the day's grade, and a row never says the opposite of what
// Today says of its topic: `areaLevel` holds that.
import { DAILY_AREAS, type AreaSigns, type ArtDaily, type DailyArea } from '../../arts/daily.types.ts'
import { ARTS } from '../../arts/registry.ts'
import type { ArtId } from '../../arts/types.ts'
import { DAY_TOPICS, type DayTopic, type RowResult, type Verdict } from '../../core/agree/index.ts'
import { memoBy } from '../../shared/agree/memo.ts'
import type { DayAnswer } from './dayAnswer.ts'
import type { AreaLevel } from './dailyWords.types.ts'

export interface DailyRow {
  area: DailyArea
  level: AreaLevel
  /** What the day's own rules say of the area, for the reasons. */
  rule: 'good' | 'avoid' | null
  signs?: AreaSigns
}

export interface Daily {
  /** Empty when the arts give the day one mood and say nothing of these areas. */
  rows: DailyRow[]
  /** The art whose own daily reading this is, and what it says. */
  art: ArtId | null
  own: ArtDaily | null
  /** Leave big things alone: `best` then uses its smaller words. */
  careful: boolean
}

const isGood = (v: Verdict | null) => v === 'good' || v === 'veryGood'

/**
 * An area's level. The signs of the day are added up: the art's rules for the topic (when they single
 * it out), and the person's own signs. If they cancel out, the slow signs settle it. A topic the day
 * is good for never asks for care, and one to avoid is never plainly good.
 */
export function areaLevel(verdict: Verdict | null, distinct: boolean, signs?: AreaSigns): AreaLevel {
  if (!signs) return isGood(verdict) ? 'good' : verdict === 'avoid' ? 'care' : 'ordinary'
  // When every topic is to be avoided the grade says so already; the rows are about everyday things.
  const rule = isGood(verdict) ? 1 : verdict === 'avoid' && distinct ? -1 : 0
  const said = [rule, ...signs.day].filter((x) => x !== 0)
  if (!said.length) return 'ordinary'
  const score = said.reduce((n, x) => n + x, 0) || signs.slow
  if (score === 0) return 'ordinary'
  if (score > 0) return verdict === 'avoid' ? 'small' : 'good'
  return isGood(verdict) ? 'ordinary' : 'care'
}

/** With several arts, the one that gives the day's sentence: Thai when it is there, as before, or else the first that can. */
export const dailyArt = (ids: readonly ArtId[]): ArtId | null => (ids.includes('thai') && ARTS.thai.daily ? 'thai' : ids.find((id) => ARTS[id].daily)) ?? null

export function dailyOf(a: DayAnswer): Daily | null {
  const { ag, grade, ctx } = a
  if (!ag || !grade) return null
  return memoBy(ag, 'daily', () => {
    const alone = a.arts.length === 1 ? a.arts[0].art : null
    const art = dailyArt(a.arts.map((x) => x.art))
    const own = (art && ARTS[art].daily!(ctx)) || null
    // One mood for the whole day says nothing about money, work or love.
    const mood = a.arts.every((x) => ARTS[x.art].topics?.day === 'mood' || (ARTS[x.art].topics?.voice ?? 1) < 1)
    const of = (t: DayTopic): RowResult | null | undefined => ag.topics[t] ?? (ag.purposeTopics.includes(t) ? ag.purposeRow : null)
    const distinct = new Set(DAY_TOPICS.map((t) => of(t)?.verdict)).size > 1
    const rows = mood
      ? []
      : DAILY_AREAS.map((area): DailyRow => {
          const verdict = of(area)?.verdict ?? null
          // With several arts put together, their combined answer stands; one art's signs don't weigh more.
          const signs = alone && own ? (own.areas[area] ?? { day: [], slow: 0, why: [] }) : undefined
          return { area, level: areaLevel(verdict, distinct, signs), rule: isGood(verdict) ? 'good' : verdict === 'avoid' ? 'avoid' : null, signs }
        })
    const bestRow = own?.best?.area ? of(own.best.area)?.verdict : null
    return { rows, art: own ? art : null, own, careful: grade === 'Avoid' || bestRow === 'avoid' }
  })
}

/** Which of an area's lines a date gets. They take turns day by day, each area from its own start. */
export function lineAt(iso: string, area: DailyArea, lines: readonly string[]): string {
  const day = Math.floor(Date.parse(`${iso}T00:00:00Z`) / 86_400_000)
  return lines[(day + DAILY_AREAS.indexOf(area) * 3) % lines.length]
}
