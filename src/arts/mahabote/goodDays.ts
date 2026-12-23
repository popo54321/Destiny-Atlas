// Choosing days by the Burmese calendar: the good and slow weekdays of each Burmese month. The sources
// mark a day for beginnings and important work and name no purposes, so which matters count as a beginning
// (STARTS) is the app's own choice, and so are the points. For anything else the art has no view: never
// put off a doctor, an operation or a funeral because of this table. Nothing is a ban (Tally.block), since
// no source forbids anything, so the art can't hold a combined answer down.
import { CONFIRMED_TO, burmeseDate } from '../../core/burmese/calendar.ts'
import { Tally, type ArtDay, type DayCtx, type DayNote, type TimeSlot } from '../../calendar/gooddays/types.ts'
import { withTerm } from '../../calendar/gooddays/term.ts'
import { MAHABOTE_WORDS } from './words.ts'
import { getThaiRegion } from '../../shared/thaiRegion/thaiRegion.ts'
import { NORTH_COUNTS, northernDay } from '../thai/northernDays.ts'
import { monthName } from './calendarWords.ts'
import { dayMark, inRange, mahaboteOf, nagaTail, weddingMonth } from './mahabote.ts'

/** The matters that count as starting something, by their own ids: `ruleId` would read separating as moving house. */
const WEDDING = ['wedding', 'marriagereg', 'banquet']
const TRAVEL = ['travel', 'flight', 'boat', 'roadtrip', 'hiking', 'emigrate']
export const STARTS: ReadonlySet<string> = new Set([
  'any',
  ...WEDDING,
  ...TRAVEL,
  ...['proposal', 'engagement', 'firstdate', 'bridalbed', 'soninlaw'],
  ...['move', 'housewarming', 'moveoffice', 'property', 'sellproperty', 'lease', 'renovation', 'groundbreaking', 'firstpillar', 'beam', 'door', 'stove', 'well', 'bed'],
  ...['job', 'promotion', 'interview', 'vip', 'pitch', 'project', 'hiring'],
  ...['business', 'signboard', 'launch', 'announce', 'contract', 'car', 'invest', 'loan', 'stock', 'machinery', 'newplate', 'newphone'],
  ...['study', 'enrol', 'skill', 'creative'],
  ...['sidehustle', 'stream', 'challenge'],
])

const GOOD_TERM = 'Yatyaza ရက်ရာဇာ'
const SLOW_TERM = 'Pyathada ပြဿဒါး'
const CUT: [number, number, number] = [3, 2, -1.5]

export function mahaboteDay(ctx: DayCtx): ArtDay | null {
  const { date, purpose } = ctx
  if (!inRange(date.year)) return null
  const lang = ctx.lang ?? 'en'
  const w = MAHABOTE_WORDS[lang].days
  const t = new Tally()
  if (!STARTS.has(purpose.id)) return { ...t.done('mahabote', CUT, { slotsNote: w.noRule }), noView: true, word: { en: MAHABOTE_WORDS.en.days.noRuleWord, th: MAHABOTE_WORDS.th.days.noRuleWord } }

  // The Good days screen keeps the terms apart; elsewhere they follow in brackets.
  const say = (text: string, term: string) => (ctx.plain ? withTerm(text, term) : `${text.replace(/\.$/, '')} (${term})${lang === 'th' ? '' : '.'}`)
  const mark = dayMark(date)
  const notes: DayNote[] = []
  const extra: Partial<ArtDay> = {}
  if (mark === 'good') {
    t.good(2, say(w.good, GOOD_TERM))
    const me = ctx.person && mahaboteOf(ctx.person.chart)
    if (me?.weekday === ctx.weekday) t.good(0, w.ownDay)
  } else if (mark === 'slow') {
    t.bad(3, say(w.slow, SLOW_TERM))
    // Thai astrology's northern days free of celebrations are the same weekdays. Where Thai counts one for
    // this matter, it keeps the vote (core: ArtDay.sharedWith).
    if (getThaiRegion() === 'chiangmai' && NORTH_COUNTS.includes(purpose.id) && northernDay(date).free) {
      extra.sharedWith = 'thai'
      notes.push({ kind: 'burmese', text: w.north })
    }
  } else if (mark) {
    if (mark === 'untilNoon') t.good(0, say(w.morning, GOOD_TERM))
    t.bad(0, say(w.afternoon, SLOW_TERM))
    const half = (from: number, to: number, rating: TimeSlot['rating'], label: string): TimeSlot => ({ from, to, rating, label })
    extra.slots = [half(0, 720, mark === 'untilNoon' ? 'good' : 'fair', w.before), half(720, 1440, 'poor', w.after)]
  }

  const month = burmeseDate(date)
  if (WEDDING.includes(purpose.id)) {
    const said = weddingMonth(date)
    if (said === 'good') t.good(1, w.monthGood(monthName(month, lang)))
    else if (said === 'lent') t.bad(1, w.lent)
    else notes.push({ kind: 'burmese', text: w.monthNone })
  }
  if (TRAVEL.includes(purpose.id)) notes.push({ kind: 'burmese', text: w.naga[nagaTail(date)] })

  t.heaviestFirst()
  const nothing = !mark && !t.reasons.length && !t.warnings.length
  if (nothing) extra.word = { en: MAHABOTE_WORDS.en.days.noneWord, th: MAHABOTE_WORDS.th.days.noneWord }
  extra.slotsNote = [mark ? '' : w.none, extra.slots ? w.split : w.wholeDay, date.year > CONFIRMED_TO ? w.expected : ''].filter(Boolean).join(' ')
  // One line for each kind of note, so two that meet on a day stand together.
  if (notes.length) extra.notes = [{ kind: 'burmese', text: notes.map((n) => n.text).join(' ') }]
  return t.done('mahabote', CUT, extra)
}
