// What Home's card says about hours when no good one is left today (ROADMAP J69): whether today had
// any at all, and when the next ones are.
import type { ArtId } from '../../arts/types.ts'
import type { DayCtx } from '../../calendar/gooddays/types.ts'
import { hm } from '../../calendar/gooddays/types.ts'
import type { TraditionId } from '../../core/agree/index.ts'
import { useWords } from '../../core/text/t.ts'
import { longDate } from '../../i18n/dates.ts'
import type { Lang } from '../../i18n/lang.ts'
import { useInSteps } from '../../shared/useInSteps.ts'
import { nextGoodHoursWork } from './nextGoodHours.ts'
import { YOUR_DAY_WORDS } from './yourDayWords.ts'

export default function NextHours({ had, ctx, arts, own, lang }: { had: boolean; ctx: DayCtx; arts: readonly ArtId[]; own: TraditionId | null; lang: Lang }) {
  const w = useWords(YOUR_DAY_WORDS)
  const next = useInSteps(nextGoodHoursWork(ctx, arts, own))
  return (
    <>
      <span className="yd-line">{had ? w.hoursOver : w.hoursNone}</span>
      <span className="yd-line" aria-live="polite">
        {next === undefined ? w.hoursLooking : next && w.hoursNext(next.days === 1 ? null : longDate(next.iso, lang), w.stretch(hm(next.from), hm(next.to)))}
      </span>
    </>
  )
}
