// Thai astrology on the Year ahead page. Each year of life, from birthday to birthday, falls into
// eight periods (อนุทักษา), each run by one of the eight planets: that is the month's theme and mark.
// Added to it are the days when a slow planet's sign change (or the Sun's) sets off birth points
// (ดาวจร). The dates to note are the birthday, when the yearly wheel (ทักษาจร) moves on, and a change
// of ดาวเสวยอายุ. The whole window is worked out once (thaiWindow) and kept for its other months.
import * as S from 'suriyayatra'
import type { GdPerson } from '../../calendar/gooddays/person.ts'
import type { DayTopic } from '../../core/agree/types.ts'
import { birthdayIn } from '../../core/time/age.ts'
import type { Tone } from '../../core/tone/index.ts'
import { msOf, ymdOf } from '../../yearahead/dates.ts'
import type { ArtMonth, YaEvent } from '../../yearahead/types.ts'
import type { YaWords } from '../../yearahead/words.types.ts'
import { periodTone, placeOf } from './chapter.ts'
import { momentMs, thaiOf, upcomingTransits, type Body, type DayPlanet, type ThaiChart } from './thai.ts'
import type { ThaiPeriod, ThaiPoint, ThaiTrigger } from './yearAheadWords.ts'

type Highlight = ReturnType<typeof upcomingTransits>[number]
/** What the twelve months are read from. */
interface ThaiWindow {
  from: number
  to: number
  highlights: Highlight[]
  periods: ThaiPeriod[]
}

/** The อนุทักษา periods that touch the window. They start from the day the Sun comes back to its birth place, so they need the birth time. */
export function thaiPeriods(p: GdPerson, c: ThaiChart, from: number, to: number): ThaiPeriod[] {
  if (!p.timeKnown) return []
  const out: ThaiPeriod[] = []
  for (let y = ymdOf(from).year - 1; y <= ymdOf(to).year; y++) {
    if (y < c.birth.year) continue
    for (const x of S.anuTaksaYear(c.at, y).periods) {
      const [start, end] = [momentMs(x.start), momentMs(x.end)]
      if (end > from && start < to) out.push({ planet: x.planet, place: placeOf(c, x.planet), start, end })
    }
  }
  return out
}

function readWindow(p: GdPerson, from: number, to: number): ThaiWindow | null {
  const c = thaiOf(p.chart, new Date(from))
  if (!c) return null
  // A month over, so nothing at the end is missed; the library looks no further than 400 days.
  const highlights = upcomingTransits(c, Math.min(400, Math.round((to - from) / 86_400_000) + 31)).filter((h) => msOf(h.window.to) >= from && msOf(h.window.from) < to)
  return { from, to, highlights, periods: thaiPeriods(p, c, from, to) }
}
const windows = new WeakMap<GdPerson, ThaiWindow | null>()
/** The periods and triggers of the whole window, worked out once for its months. */
function thaiWindow(p: GdPerson, from: number, to: number): ThaiWindow | null {
  const had = windows.get(p)
  if (had?.from === from && had.to === to) return had
  const read = readWindow(p, from, to)
  windows.set(p, read)
  return read
}

/** One Thai trigger as facts: a slow planet's sign change (or the Sun's) setting off birth points. */
function thaiTrigger(h: Highlight): ThaiTrigger {
  const pts = (kum: boolean) => h.hits.filter((x) => (x.aspect === 'kum') === kum).map((x) => x.point as ThaiPoint)
  const houses = [...new Set(h.hits.flatMap((x) => x.effectHouses.map((e) => e.house)))]
  return { body: h.body as Body, sign: h.sign, joins: pts(true), faces: pts(false), houses, from: h.window.from, to: h.window.to }
}

/**
 * What each planet stands for (the reading's own words for its years, MAHA_TEXT), as topics: the Sun
 * work; the Moon home and love; Mars travel and health; Mercury study, travel and work; Jupiter study
 * and health; Venus love and money; Saturn work; Rahu money.
 */
const PLANET_TOPICS: Record<DayPlanet, DayTopic[]> = { 1: ['work'], 2: ['home', 'love'], 3: ['travel', 'health'], 4: ['study', 'travel', 'work'], 5: ['study', 'health'], 6: ['love', 'money'], 7: ['work'], 8: ['money'] }

/** The month's topics: its mark (good +1, hard −1) in every topic, doubled in the ones its planet stands for. */
function thaiMonthTopics(tone: Tone, planet: DayPlanet): Partial<Record<DayTopic, number>> {
  const s = tone === 'good' ? 1 : tone === 'hard' ? -1 : 0
  return Object.fromEntries((['work', 'money', 'love', 'health', 'travel', 'study', 'home'] as const).map((t) => [t, s * (PLANET_TOPICS[planet].includes(t) ? 2 : 1)]))
}

/** The month's word: its period and the triggers in it. */
export function yearMonth(p: GdPerson, { year: y, month: m, from: start, to: end }: { year: number; month: number; from: number; to: number }, w: YaWords): ArtMonth | null {
  const window = thaiWindow(p, start, end)
  if (!window) return null
  const { highlights, periods } = window
  const from = msOf({ year: y, month: m, day: 1 }, 0)
  const to = msOf(m === 12 ? { year: y + 1, month: 1, day: 1 } : { year: y, month: m + 1, day: 1 }, 0)
  const here = periods.filter((x) => x.end > from && x.start < to)
  const share = (x: ThaiPeriod) => Math.min(x.end, to) - Math.max(x.start, from)
  // The period that fills most of the month is the month's; another that starts or ends in it is told with its date.
  const main = [...here].sort((a, b) => share(b) - share(a))[0]
  const ts = highlights.filter((h) => h.window.from.year === y && h.window.from.month === m).map(thaiTrigger)
  if (!main) return null
  const tone = periodTone(main.place)
  const others = here.filter((x) => x !== main && share(x) >= 3 * 86_400_000)
  return {
    art: 'thai',
    tone,
    title: w.thai.title(main.planet),
    text: w.thai.join([w.thai.period(main.planet, tone), ...others.map((x) => (x.start < main.start ? w.thai.before(x.planet, ymdOf(main.start - 86_400_000)) : w.thai.after(x.planet, ymdOf(x.start)))), ...ts.map(w.thai.trigger)]),
    term: w.thai.joinTerms([w.thai.periodTerm(main.planet, main.place), ...ts.map(w.thai.term)]),
    topics: thaiMonthTopics(tone, main.planet),
  }
}

/** The birthday, when the running age and the yearly wheel (ทักษาจร) move on, and any change of ดาวเสวยอายุ. */
export function yearEvents(p: GdPerson, from: number, to: number, w: YaWords): YaEvent[] {
  const out: YaEvent[] = []
  const c = thaiOf(p.chart, new Date(from))
  if (!c) return out
  for (let year = ymdOf(from).year; year <= ymdOf(to).year; year++) {
    const date = birthdayIn(c.birth, year)
    const t = msOf(date)
    if (t < from || t >= to || year <= c.birth.year) continue
    const age = S.runningAge(c.birth, date)
    const y = S.taksaTransitYear(c.taksa['บริวาร'], age)
    const f = { age, planet: y.planet, sri: y.places['ศรี'], bad: y.places['กาลกิณี'] }
    out.push({ art: 'thai', date, tone: 'neutral', title: w.thai.yearTitle(f), text: w.thai.yearText(f), term: w.thai.yearTerm(f) })
  }
  for (const r of c.mahaRound) {
    const t = msOf(r.start)
    if (t >= from && t < to && r.startAge > 0) out.push({ art: 'thai', date: r.start, tone: periodTone(placeOf(c, r.lord)), title: w.thai.lifeTitle(r.lord), text: w.thai.lifeText(r.lord, r.end), term: w.thai.lifeTerm(r.lord) })
  }
  return out
}
