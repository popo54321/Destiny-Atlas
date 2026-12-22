// The next good hours after today's, for Home's "Your day" card when today has none left or never had
// any (ROADMAP J69). Looked for a day at a time in waking hours, and never on a day to avoid.
import { dayAgree, readInSteps, run } from '../../calendar/gooddays/agree.ts'
import { gradeOfRow } from '../../calendar/gooddays/finder.ts'
import { wakingSlots, type ArtDay, type DayCtx } from '../../calendar/gooddays/types.ts'
import type { ArtId } from '../../arts/types.ts'
import type { TraditionId } from '../../core/agree/index.ts'
import { memoBy } from '../../shared/agree/memo.ts'
import { addDays, isoOf } from '../../core/time/index.ts'
import { weekdayOf } from './dayParts.ts'
import { goodStretches } from './dayCard.ts'

/** How far ahead to look. */
const HOURS_DAYS = 14

export interface NextHours {
  iso: string
  /** Days from today: 1 is tomorrow. */
  days: number
  from: number
  to: number
}

export function* nextGoodHoursSteps(ctx: DayCtx, ids: readonly ArtId[], own: TraditionId | null): Generator<void, NextHours | null> {
  for (let days = 1; days <= HOURS_DAYS; days++) {
    const date = addDays(ctx.date, days)
    const c: DayCtx = { ...ctx, date, iso: isoOf(date), weekday: weekdayOf(date) }
    yield* readInSteps(c, ids)
    const arts = ids.map((a) => run(a, c, c.purpose)).filter((a): a is ArtDay => !!a)
    if (!arts.length || gradeOfRow(dayAgree(c, arts, { own }).head).grade === 'Avoid') continue
    const [s] = wakingSlots(goodStretches({ arts, ctx: c }, own))
    if (s) return { iso: c.iso, days, from: s.from, to: s.to }
  }
  return null
}

/** The search as one stable function for each question. */
export function nextGoodHoursWork(ctx: DayCtx, ids: readonly ArtId[], own: TraditionId | null): () => Generator<void, NextHours | null> {
  const key = `nextHours|${ctx.iso}|${ctx.purpose.id}|${ids.join(',')}|${own}|${ctx.lang}|${ctx.place.name}|${ctx.place.latitude}|${ctx.daytimeOnly}`
  return memoBy(ctx.person, key, () => () => nextGoodHoursSteps(ctx, ids, own))
}
