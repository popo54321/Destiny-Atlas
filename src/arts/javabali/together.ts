// Java and Bali on the card of main results (systems/together.ts): both days, one good line from each list, and
// when the Javanese day comes round.
import { nextReturn } from '../../core/javabali/cycle.ts'
import { todayYmd } from '../../core/time/today.ts'
import { shortDate } from '../../i18n/dates.ts'
import { pick } from '../../i18n/lang.ts'
import type { ArtResult, Context } from '../../systems/context.ts'
import { daysOf, type Island } from './birth.ts'
import { dayName } from './calendarWords.ts'
import { sidesOf } from './javabali.ts'
import { JAVABALI_WORDS } from './words.ts'

export function javabaliResult(x: Context): ArtResult {
  const w = pick(JAVABALI_WORDS, x.lang)
  const days = daysOf(x.base)
  if (!days) return { headline: w.reading.range, facts: [] }
  const fact = (i: Island) => ({ label: w.together[i], value: sidesOf(w, i, days[i].day)[0] })
  return {
    headline: (['java', 'bali'] as const).map((i) => `${w.island[i]}: ${dayName(days[i].day, i, x.lang)}`).join(' · '),
    facts: [fact('java'), fact('bali'), { label: w.together.next, value: shortDate(nextReturn(days.java.day, todayYmd(x.today), 35), x.lang) }],
  }
}
