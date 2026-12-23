// Mahabote on the card of main results (systems/together.ts): its headline and its facts.
import { burmeseYear } from '../../core/burmese/calendar.ts'
import { todayYmd } from '../../core/time/today.ts'
import { pick } from '../../i18n/lang.ts'
import type { ArtResult, Context } from '../../systems/context.ts'
import { houseOf, mahaboteOf } from './mahabote.ts'
import { MAHABOTE_WORDS } from './words.ts'

export function mahaboteResult(x: Context): ArtResult {
  const w = pick(MAHABOTE_WORDS, x.lang)
  const me = mahaboteOf(x.base)
  if (!me) return { headline: w.reading.outside, facts: [] }
  return {
    headline: w.house[me.house].title,
    facts: [
      { label: w.together.year, value: w.house[houseOf(burmeseYear(todayYmd(x.today)), me.weekday)].year },
      { label: w.together.corner, value: me.days.length > 1 ? w.together.either : w.birthDay[me.days[0]].corner },
    ],
  }
}
