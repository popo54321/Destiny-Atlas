// Choosing days by Sukuyō: only what the sutra says, about the day's own station (DAY_LINES) and about
// what the day is to the person (三九の秘法). It judges whole days. For a matter the sutra doesn't
// speak of, and for illness, funerals and court cases, the art has no view (ArtDay.noView).
// The points are the app's own: the text gives words, not numbers.
import { Tally, type ArtDay, type DayCtx } from '../../calendar/gooddays/types.ts'
import { withTerm } from '../../calendar/gooddays/term.ts'
import { ruleId } from '../../calendar/purposes.ts'
import { pick } from '../../i18n/lang.ts'
import { spellNote, stationLabel } from './reading.ts'
import { DAY_LINES, STATIONS, placeOf, stationOf, stationOn, type Place } from './sukuyo.ts'
import { SUKUYO_WORDS } from './words.ts'

/** Purposes with rules of their own that the text never speaks of, or that the app keeps out. */
const SILENT = new Set(['medical', 'funeral', 'lawsuit'])
const SILENT_ID = new Set(['visitsick', 'separation', 'gaming', 'pests'])

const HOME = ['move', 'renovation', 'bed']
const MEETING = ['wedding', 'engagement']
const TRADE = ['business', 'contract', 'property', 'launch']
/** 衰, 危 and 壊: "not for long trips, going out or moving, buying and selling, new clothes, hair or nails". */
const LEAVE = new Set(['travel', 'move', 'haircut', 'invest', 'gold', 'collectibles', ...TRADE])

/** What each of your own days is for. */
const FOR: Partial<Record<Place, ReadonlySet<string>>> = {
  栄: new Set(['any', 'job', 'interview', 'clothes', 'prayer', ...MEETING, ...TRADE]),
  安: new Set(['any', 'travel', ...HOME]),
  危: new Set([...MEETING, 'firstdate', 'visitfamily']),
  成: new Set(['any', 'study']),
  友: new Set(['any', ...MEETING, 'firstdate', 'visitfamily']),
  親: new Set(['any', ...MEETING, 'firstdate', 'visitfamily']),
}

/** What the person's own day counts for a matter. */
export function placePoints(place: Place, id: string, base: string): number {
  const fits = (s: ReadonlySet<string> | undefined) => !!s && (s.has(id) || s.has(base))
  if (place === '命' || place === '胎') return -3.5
  if (place === '業') return 0
  if (fits(FOR[place])) return id === 'any' && place !== '栄' ? 2 : 3
  // "… and all lucky matters", the text ends.
  if (place === '栄') return 2
  if (place === '衰' || place === '危' || place === '壊') return fits(LEAVE) ? -3 : place === '壊' ? -2 : -1
  return 0
}

export function sukuyoDay(ctx: DayCtx): ArtDay {
  const w = pick(SUKUYO_WORDS, ctx.lang)
  const { id } = ctx.purpose
  const base = ruleId(ctx.purpose)
  // The Good days screen keeps the terms apart; elsewhere they follow in brackets.
  const say = (text: string, term: string) => (ctx.plain ? withTerm(text, term) : `${text.replace(/\.$/, '')} (${term})${ctx.lang === 'th' ? '' : '.'}`)
  const t = new Tally()
  const day = stationOn(ctx.date)
  const note = spellNote(ctx.date, ctx.lang ?? 'en')
  const extra: Partial<ArtDay> = { slotsNote: w.goodDays.wholeDay, ...(note ? { notes: [note] } : {}) }
  if (SILENT.has(base) || SILENT_ID.has(id)) return { ...t.done('sukuyo', [4, 2, -1], extra), noView: true, slotsNote: w.goodDays.noLine }

  const me = ctx.person ? stationOf(ctx.person.chart) : null
  if (me) {
    const place = placeOf(me.i, day.i)
    const points = placePoints(place, id, base)
    const text = say(w.day[place].text, `三九の秘法 ${place}`)
    if (points < 0) t.bad(-points, text)
    else t.good(points, text)
  }
  // Its own line, else its broader matter's; a new phone number or a side job has none and is read as any matter only if its base says so.
  const key = DAY_LINES[id] ? id : base
  const lines = DAY_LINES[key]
  const label = stationLabel(day.i, ctx.lang ?? 'en')
  if (lines?.good?.includes(STATIONS[day.i])) t.good(2, say(w.goodDays.lineGood(w.purpose[key]), label))
  if (lines?.bad?.includes(STATIONS[day.i])) t.bad(2, say(w.goodDays.lineBad(w.purpose[key]), label))
  t.heaviestFirst()
  return t.done('sukuyo', [4, 2, -1], extra)
}

/** A day's lines for the calendar: what its station is good for, and what to leave. */
export function stationUses(i: number): { good: string[]; bad: string[] } {
  const k = STATIONS[i]
  const has = (s: 'good' | 'bad') => Object.keys(DAY_LINES).filter((p) => p !== 'engagement' && p !== 'contract' && DAY_LINES[p][s]?.includes(k))
  return { good: has('good'), bad: has('bad') }
}
