// The next good day for something, looked for a day at a time so the page stays quick (ROADMAP
// J30). A day counts when the chosen arts grade it Good or better, the same grade the Good days
// page gives it.
import { dayAgree, readInSteps, run } from '../../calendar/gooddays/agree.ts'
import { gradeOfRow } from '../../calendar/gooddays/finder.ts'
import type { ArtDay, DayCtx } from '../../calendar/gooddays/types.ts'
import type { ArtId } from '../../arts/types.ts'
import type { TraditionId } from '../../core/agree/index.ts'
import type { Purpose } from '../../calendar/purposes.ts'
import { memoBy } from '../../shared/agree/memo.ts'
import { addDays, isoOf, type YMD } from '../../core/time/index.ts'
import { weekdayOf } from './dayParts.ts'

/** How far ahead to look: the same month the button to Good days asks for. */
export const NEXT_DAYS = 30

/** The search as one stable function for each question. A day already gone is looked on from today. */
export function nextGoodDayWork(ctx: DayCtx, purpose: Purpose, ids: readonly ArtId[], own: TraditionId | null, today: { iso: string; date: YMD }): () => Generator<void, string | null> {
  const from = ctx.iso < today.iso ? today : { iso: ctx.iso, date: ctx.date }
  const key = `next|${from.iso}|${purpose.id}|${ids.join(',')}|${own}|${ctx.lang}|${ctx.place.name}|${ctx.place.latitude}|${ctx.daytimeOnly}`
  return memoBy(ctx.person, key, () => () => nextGoodDaySteps({ ...ctx, ...from, purpose }, ids, own))
}

/** The ISO date of the next good day after `ctx`'s day for `ctx.purpose`, or null when there is none in reach. */
export function* nextGoodDaySteps(ctx: DayCtx, ids: readonly ArtId[], own: TraditionId | null): Generator<void, string | null> {
  for (let i = 1; i <= NEXT_DAYS; i++) {
    const date = addDays(ctx.date, i)
    const c: DayCtx = { ...ctx, date, iso: isoOf(date), weekday: weekdayOf(date) }
    yield* readInSteps(c, ids)
    const arts = ids.map((a) => run(a, c, c.purpose)).filter((a): a is ArtDay => !!a)
    if (!arts.length) continue
    const { grade } = gradeOfRow(dayAgree(c, arts, { own }).head)
    if (grade === 'Good' || grade === 'Excellent') return c.iso
  }
  return null
}
