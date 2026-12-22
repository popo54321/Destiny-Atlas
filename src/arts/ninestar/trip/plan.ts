// Lucky trips (祐気取り) and moving house for one person: which board counts for a trip of this length,
// and when that board, and the smaller ones, are good towards a direction. No React, no words.
//
// Which board counts (curanzsounds.com/kyusei/rules, opened 22 December 2026; teachers draw the lines
// in other places, and the page says so):
//   out and back in a day, under 200 km    the day's
//   one to three nights, or 200 km and up  the month's
//   four nights and up, or 500 km and up   the year's
//   moving house                           the year's and the month's, both good; no good direction in
//                                          a year when your star is in the centre
import { addDays, type YMD } from '../../../core/time/index.ts'
import { boardsOn, dayDirections, dayInfo, monthPeriod, yearPeriod, type DirectionInfo, type NineStarChart } from '../ninestar.ts'
import { TOO_NEAR_KM, kmBetween, sidesOf, SIDES, type Side, type Spot } from './bearing.ts'

export const LENGTHS = ['day', 'short', 'long', 'move'] as const
export type Length = (typeof LENGTHS)[number]
export type Level = 'day' | 'month' | 'year' | 'move'

export function levelOf(length: Length, km: number | null): Level {
  if (length === 'move') return 'move'
  if (length === 'long' || (km ?? 0) >= 500) return 'year'
  if (length === 'short' || (km ?? 0) >= 200) return 'month'
  return 'day'
}

type Status = DirectionInfo['status']
const RANK: Status[] = ['best', 'good', 'neutral', 'mild', 'bad']
/** The status of a trip on a board: the worse one when it runs along the line between two directions. */
function statusOf(dirs: DirectionInfo[], sides: readonly Side[]): Status {
  return sides.map((s) => dirs.find((d) => d.palace === s)!.status).reduce((a, b) => (RANK.indexOf(b) > RANK.indexOf(a) ? b : a))
}
const whyOf = (dirs: DirectionInfo[], sides: readonly Side[]) => [...new Set(sides.flatMap((s) => dirs.find((d) => d.palace === s)!.reasons.map((r) => r.split(' ')[0])))]
const isGood = (s: Status) => s === 'best' || s === 'good'
const isMarked = (s: Status) => s === 'mild' || s === 'bad'

interface DayBoards {
  date: YMD
  key: string
  year: DirectionInfo[]
  month: DirectionInfo[]
  day: DirectionInfo[]
  /** The person's own star is in the centre of the year's board. */
  centre: boolean
}

/** How many days ahead each kind of trip is planned: day trips two months, the rest a year, a move two. */
const AHEAD: Record<Level, number> = { day: 60, month: 365, year: 365, move: 730 }

/** Every day from `today` with its three boards read for the person. Make it once and plan every direction from it. */
export function daysAhead(c: NineStarChart, today: YMD, level: Level): DayBoards[] {
  const periods = new Map<string, Pick<DayBoards, 'year' | 'month' | 'centre'>>()
  return Array.from({ length: AHEAD[level] }, (_, i) => {
    const date = addDays(today, i)
    const s = boardsOn(date)
    const key = `${s.year}-${s.month}`
    let p = periods.get(key)
    if (!p) {
      const y = yearPeriod(c, s.year)
      periods.set(key, (p = { year: y.dirs, month: monthPeriod(c, s.year, s.month).dirs, centre: y.mine === 'C' }))
    }
    return { date, key, ...p, day: dayDirections(c, dayInfo(date)) }
  })
}

/** good: go. fine: nothing for it, nothing against it. care: the board that counts is against it. */
export type State = 'good' | 'fine' | 'care'

export interface Window {
  from: YMD
  to: YMD
  state: State
  /** The month's board has no mark against the direction, which is the time to pick when the year's has. */
  monthClear: boolean
  /** The year's board has a mark against it, though the month's is what counts: keep the stay short. */
  yearAgainst: boolean
  /** Why the year's board is against it, by the term each reason starts with. */
  why: string[]
  /** Up to three days in the window when the day's board is good too. */
  days: YMD[]
}

export interface Plan {
  level: Level
  sides: readonly Side[]
  /** Solar months from today, in order. Empty for a day trip. */
  windows: Window[]
  /** Good days for a day trip, up to eight. */
  days: YMD[]
  /** The day a new year's board turns against a direction the present one leaves alone. */
  turns: { from: YMD; why: string[] } | null
  /** A move in a year when the person's star is in the centre: when that year ends. */
  centreUntil: YMD | null
}

function stateOf(level: Level, d: DayBoards, sides: readonly Side[]): State {
  const year = statusOf(d.year, sides)
  const month = statusOf(d.month, sides)
  if (level === 'month') return isGood(month) ? 'good' : isMarked(month) ? 'care' : 'fine'
  if (isMarked(year) || (level === 'move' && isMarked(month))) return 'care'
  if (level === 'move' && d.centre) return 'fine'
  if (isGood(year) && isGood(month)) return 'good'
  return isMarked(month) ? 'care' : 'fine'
}

export function planTrip(ahead: DayBoards[], level: Level, sides: readonly Side[]): Plan {
  const windows: Window[] = []
  const days: YMD[] = []
  let key = ''
  for (const d of ahead) {
    const dayGood = isGood(statusOf(d.day, sides))
    if (level === 'day') {
      if (dayGood && days.length < 8) days.push(d.date)
      continue
    }
    if (d.key !== key) {
      key = d.key
      windows.push({ from: d.date, to: d.date, state: stateOf(level, d, sides), monthClear: !isMarked(statusOf(d.month, sides)), yearAgainst: isMarked(statusOf(d.year, sides)), why: whyOf(d.year, sides), days: [] })
    }
    const w = windows[windows.length - 1]
    w.to = d.date
    if (dayGood && w.days.length < 3) w.days.push(d.date)
  }
  const now = ahead[0]
  const turn = windows[0]?.yearAgainst === false ? windows.find((w) => w.yearAgainst) : undefined
  const out = ahead.find((d) => !d.centre)
  return { level, sides, windows, days, turns: turn ? { from: turn.from, why: turn.why } : null, centreUntil: level === 'move' && now.centre && out ? out.date : null }
}

/** The windows to show for a plan: the good ones, or else those with nothing against them, or else, when the year is against it, the months that are clear. */
export function bestWindows(p: Plan, max: number): { kind: State; windows: Window[] } {
  const good = p.windows.filter((w) => w.state === 'good')
  // A month good on its own is better still when the year has nothing against it.
  if (good.length) return { kind: 'good', windows: [...good.filter((w) => !w.yearAgainst), ...good.filter((w) => w.yearAgainst)].slice(0, max).sort((a, b) => p.windows.indexOf(a) - p.windows.indexOf(b)) }
  const fine = p.windows.filter((w) => w.state === 'fine')
  if (fine.length) return { kind: 'fine', windows: fine.slice(0, max) }
  return { kind: 'care', windows: p.level === 'move' ? [] : p.windows.filter((w) => w.monthClear).slice(0, max) }
}

/** The next `max` solar months of twelve when a move is good, by rule E, and the directions for it. */
export function moveMonths(c: NineStarChart, from: { year: number; month: number }, max: number): { year: number; month: number; sides: Side[] }[] {
  const out: { year: number; month: number; sides: Side[] }[] = []
  for (let i = 0; i < 12 && out.length < max; i++) {
    const month = ((from.month - 1 + i) % 12) + 1
    const year = from.year + Math.floor((from.month - 1 + i) / 12)
    const y = yearPeriod(c, year)
    if (y.mine === 'C') continue
    const m = monthPeriod(c, year, month)
    const sides = SIDES.filter((s) => isGood(statusOf(y.dirs, [s])) && isGood(statusOf(m.dirs, [s])))
    if (sides.length) out.push({ year, month, sides })
  }
  return out
}

/** The directions with a good time ahead, the soonest first. */
export function goodSides(c: NineStarChart, today: YMD, length: Length): Plan[] {
  const level = levelOf(length, null)
  const ahead = daysAhead(c, today, level)
  // The window the page leads with, so the list runs in the order it is read.
  const best = (p: Plan) => {
    const { kind, windows } = bestWindows(p, 1)
    return kind === 'good' ? windows[0] : undefined
  }
  const first = (p: Plan) => (level === 'day' ? p.days[0] : best(p)?.from)
  const at = (d: YMD) => d.year * 10000 + d.month * 100 + d.day
  return SIDES.map((s) => planTrip(ahead, level, [s]))
    .filter(first)
    .sort((a, b) => at(first(a)!) - at(first(b)!))
}

/** Up to `max` towns to go to in a direction, the nearest first, none on the line between two directions; a day trip stays under 200 km and a short one under 500. */
export function townsTowards<T extends Spot>(from: Spot, towns: readonly T[], side: Side, length: Length, max: number): T[] {
  const top = length === 'day' ? 200 : length === 'short' ? 500 : Infinity
  return towns
    .map((t) => ({ t, km: kmBetween(from, t) }))
    .filter(({ t, km }) => {
      if (km < TOO_NEAR_KM || km >= top) return false
      const s = sidesOf(from, t)
      return s.length === 1 && s[0] === side
    })
    .sort((a, b) => a.km - b.km)
    .slice(0, max)
    .map(({ t }) => t)
}
