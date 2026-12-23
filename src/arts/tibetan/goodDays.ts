// Choosing days the Tibetan way (docs/world-2026/arts/tibetan/rules.md, part 10). The day's pair of
// elements is the same for everyone (Berzin); the weekday goes by the birth animal; moving, trips and
// weddings have lists of their own in a handbook Henning translated. The order of good and bad is sourced;
// the points and the way the three are put together are the app's own. No source says never, so nothing is a
// ban (Tally.block). For a matter no source names, the art has no view: health, study, children, funerals,
// parting and gambling among them.
import { inTibetanRange, tibetanDay } from '../../core/tibetan/calendar.ts'
import { Tally, type ArtDay, type DayCtx } from '../../calendar/gooddays/types.ts'
import { withTerm } from '../../calendar/gooddays/term.ts'
import { PAIR_POINTS, dayPair, tibetanOf, weekdaysOf, type Pair } from './tibetan.ts'
import { TIBETAN_WORDS } from './words.ts'

type Event = 'move' | 'travel' | 'wedding'
/** The handbook's lists: weekdays 0 to 6, dates of the Tibetan month, day animals 0 to 11. Anything else is neutral. */
const HANDBOOK: Record<Event, Record<'weekday' | 'date' | 'animal', readonly [good: readonly number[], less: readonly number[]]>> = {
  move: { weekday: [[1, 2, 3, 4, 5, 6], [0]], date: [[3, 7, 11, 12, 14, 15, 17, 19, 25], [10, 20, 22, 30]], animal: [[], []] },
  // Monday and a Monkey day are good for some directions alone, so they are told in a note and count nothing.
  travel: { weekday: [[3, 4, 5], [0, 2, 6]], date: [[], []], animal: [[9], [6, 10, 0, 7]] },
  wedding: { weekday: [[1, 4, 5], [0, 2, 3, 6]], date: [[], [1, 3, 4, 5, 6, 7, 8, 12, 15, 17, 19, 21, 27, 28, 30]], animal: [[8, 3, 7], [9, 5, 6, 0, 10, 1]] },
}

const BUILD = ['groundbreaking', 'firstpillar', 'beam', 'door', 'property']
const TRADE = ['business', 'signboard', 'launch', 'announce', 'contract', 'stock', 'ship', 'sellproperty']
const TRAVEL = ['travel', 'flight', 'boat', 'roadtrip', 'hiking', 'emigrate']
/** Which matters each pair of elements suits, by the purposes' own ids (Berzin's list, without medicine and offerings). */
const SUITS: Partial<Record<Pair, readonly string[]>> = {
  build: [...BUILD, 'renovation'],
  people: ['proposal', 'engagement', 'marriagereg', 'wedding', 'firstdate', 'visitfamily', ...TRADE],
  fun: ['banquet', 'clothes', 'gaming'],
  grow: ['clothes', 'merit', 'planting', ...TRADE],
  mend: ['renovation', 'settle', ...TRAVEL],
  go: ['settle', 'merit'],
}
const EVENT: Record<string, Event> = { move: 'move', housewarming: 'move', wedding: 'wedding', ...Object.fromEntries(TRAVEL.map((id) => [id, 'travel' as const])) }
/** Every matter the art reads, by its own id: `ruleId` would read separating as moving house. */
export const READS: ReadonlySet<string> = new Set([
  'any', ...Object.keys(EVENT), ...Object.values(SUITS).flat(),
  // Starting something new, which is what the personal weekdays are for.
  ...['job', 'promotion', 'project', 'sidehustle', 'posting', 'stream', 'moveoffice', 'car', 'gold', 'collectibles', 'lease', 'loan', 'machinery'],
])

/** Very good, good and ordinary from these scores. A wedding day is never worse than "less favoured": the list is strict, and it is the couple's choice. */
const CUT: Record<'any' | Event, [number, number, number]> = { any: [3, 1, -1], move: [4, 2, -3], travel: [4, 2, -3], wedding: [4, 2, -99] }

export function tibetanGoodDay(ctx: DayCtx): ArtDay | null {
  const { date, purpose, weekday } = ctx
  if (!inTibetanRange(date.year)) return null
  const lang = ctx.lang ?? 'en'
  const all = TIBETAN_WORDS[lang]
  const w = all.days
  const own = (k: 'noRuleWord' | 'quietWord' | 'lessWord') => ({ en: TIBETAN_WORDS.en.days[k], th: TIBETAN_WORDS.th.days[k] })
  const t = new Tally()
  if (!READS.has(purpose.id)) return { ...t.done('tibetan', CUT.any, { slotsNote: w.noRule }), noView: true, word: own('noRuleWord') }

  // The Good days screen keeps the terms apart; elsewhere they follow in brackets.
  const say = (text: string, term: string) => (ctx.plain ? withTerm(text, term) : `${text.replace(/\.$/, '')} (${term})${lang === 'th' ? '' : '.'}`)
  const event = EVENT[purpose.id]
  const cut = CUT[event ?? 'any']
  const notes: string[] = []

  if (event) {
    const book = HANDBOOK[event]
    const day = tibetanDay(date)
    const name = w.event[event]
    const by = (list: readonly [readonly number[], readonly number[]], n: number, good: string, less: string) => {
      if (list[0].includes(n)) t.good(2, say(good, w.handbook))
      else if (list[1].includes(n)) t.bad(2, say(less, w.handbook))
    }
    // Six weekdays in seven are good for a move, so a good one is counted and not told.
    if (event === 'move' && weekday !== 0) t.score += 2
    else by(book.weekday, weekday, w.weekdayGood(all.weekday[weekday], name), w.weekdayBad(all.weekday[weekday], name))
    by(book.date, day.day, w.dateGood(day.day, name), w.dateBad(day.day, name))
    by(book.animal, day.animal, w.animalGood(all.animals[day.animal].name, name), w.animalBad(all.animals[day.animal].name, name))
    if (event === 'travel') {
      const toward = ({ 1: 'mon', 3: 'wed', 4: 'thu', 5: 'fri' } as const)[weekday as 1 | 3 | 4 | 5]
      if (toward) notes.push(w.toward[toward])
      if (day.animal === 8) notes.push(w.toward.monkey)
    }
    if (event === 'wedding') notes.push(w.wedding)
  }

  // Beside a list of its own, the pair and the personal weekday count half.
  const part = event ? 0.5 : 1
  const { pair, weekday: el, moon } = dayPair(date)
  const points = PAIR_POINTS[pair] * part
  const line = say(w.pair[pair].text, w.pairTerm(w.dayElement[el], w.dayElement[moon]))
  if (points > 0) t.good(points, line)
  else t.bad(-points, line)
  if (SUITS[pair]?.includes(purpose.id)) t.good(part, w.suits)

  const me = ctx.person && tibetanOf(ctx.person.chart)
  if (me) {
    const mine = weekdaysOf(me.animal)
    const name = all.weekday[weekday]
    if (weekday === mine.best) t.good(part, w.best(name))
    else if (weekday === mine.good) t.good(part, w.good(name))
    // It lowers a day by a step and never makes it one to put off.
    else if (weekday === mine.light) t.bad(t.score >= cut[2] && t.score - part < cut[2] ? 0 : part, w.light(name))
  }

  t.heaviestFirst()
  // The source's own word is "poor"; "Mixed" would say less than it does, and "avoid" more.
  const word = t.score >= 0 ? null : pair === 'quiet' && !event ? own('quietWord') : own('lessWord')
  return t.done('tibetan', cut, {
    slotsNote: w.wholeDay,
    ...(word ? { word } : {}),
    ...(notes.length ? { notes: [{ kind: 'tibetan' as const, text: notes.join(' ') }] } : {}),
  })
}
