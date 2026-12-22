// The next good day for something put off (ROADMAP J30): looked for a day at a time after the page
// has drawn, with the way to Good days beside it. On Home's card and Today's answer card.
import type { ArtId } from '../../arts/types.ts'
import type { Purpose } from '../../calendar/purposes.ts'
import type { DayCtx } from '../../calendar/gooddays/types.ts'
import type { TraditionId } from '../../core/agree/index.ts'
import { useWords } from '../../core/text/t.ts'
import { longDate } from '../../i18n/dates.ts'
import type { Lang } from '../../i18n/lang.ts'
import { useInSteps } from '../../shared/useInSteps.ts'
import { askGoodDays } from '../gooddays/handoff.ts'
import { NEXT_DAYS, nextGoodDayWork } from './nextGoodDay.ts'
import { nowIn } from './today.ts'
import { useClock } from './useClock.ts'
import { YOUR_DAY_WORDS } from './yourDayWords.ts'

/** Nothing to look for. A constant, so useInSteps does not start again. */
const NONE = function* (): Generator<void, string | null> {
  return null
}

export default function NextGoodDay({ ctx, purpose, arts, own, lang, className = '' }: { ctx: DayCtx; purpose: Purpose; arts: readonly ArtId[]; own: TraditionId | null; lang: Lang; className?: string }) {
  const w = useWords(YOUR_DAY_WORDS)
  const today = nowIn(ctx.place.timeZone, useClock())
  // With no birth date the arts seldom call a day good for everyone, so it points to the birth date instead (ROADMAP J76).
  const work = nextGoodDayWork(ctx, purpose, arts, own, today)
  const found = useInSteps(ctx.person ? work : NONE)
  return (
    <span className={`next-good${className ? ` ${className}` : ''}`}>
      <span className="next-good-day" aria-live="polite">
        {!ctx.person ? <a className="yd-link" href="#people">{w.ownGoodDays}</a> : found === undefined ? w.looking : found ? w.nextDay(longDate(found, lang)) : w.noNextDay(NEXT_DAYS)}
      </span>{' '}
      <a className="btn secondary next-good-btn" data-no-ask href="#gooddays" onClick={() => askGoodDays({ purpose: purpose.id, from: ctx.iso < today.iso ? today.iso : ctx.iso, days: NEXT_DAYS + 1 })}>
        {w.otherDays}
      </a>
    </span>
  )
}
