// Good days: opening a business, by a village count in Java, and nothing else (ROADMAP J61: Po left the Balinese
// task days out of the first version). For every other matter the art has no view: the day gets its two names and,
// for a person, their own Balinese count (daily.ts), which moves no grade. The count gives no "very good" and
// nothing is a ban, so this art can't hold a combined answer down.
import { Tally, type ArtDay, type DayCtx } from '../../calendar/gooddays/types.ts'
import { inRange } from './birth.ts'
import { dayName } from './calendarWords.ts'
import { openingOn } from './javabali.ts'
import { JAVABALI_WORDS } from './words.ts'

/** Looked up by the matter's own id: `ruleId` would send others to a rule of the same family. */
export const OPENING: ReadonlySet<string> = new Set(['business', 'sidehustle'])

export function javabaliDay({ date, purpose, lang = 'en' }: DayCtx): ArtDay | null {
  if (!inRange(date.year)) return null
  const w = JAVABALI_WORDS[lang].days
  const both = (k: 'anotherWord' | 'noRuleWord' | 'noMarkWord') => ({ en: JAVABALI_WORDS.en.days[k], th: JAVABALI_WORDS.th.days[k] })
  const [java, bali] = [dayName(date, 'java', lang), dayName(date, 'bali', lang)]
  const notes: ArtDay['notes'] = [{ kind: 'javabali', text: java === bali ? w.sameName(java) : w.names(java, bali), own: w.sunset }]
  const t = new Tally()
  const cut: [number, number, number] = [99, 2, -1.5]
  if (!OPENING.has(purpose.id)) {
    const any = purpose.id === 'any'
    return { ...t.done('javabali', cut, { slotsNote: any ? w.noMark : w.noRule, notes }), noView: true, word: both(any ? 'noMarkWord' : 'noRuleWord') }
  }
  const day = openingOn(date)
  if (day === 'another') t.bad(2, w.another)
  else t.good(2, w[day])
  return t.done('javabali', cut, { slotsNote: `${w.expert} ${w.whole}`, notes, ...(day === 'another' ? { word: both('anotherWord') } : {}) })
}
