// The days Rahu, Saturn and Jupiter change sign (ราหูย้าย เสาร์ย้าย พฤหัสย้าย, ROADMAP J77), and
// which part of a person's chart each one then stands in. The dates come from สุริยยาตร์
// (suriyayatra), as in Thai almanacs, in Thai clock time. No React and no words.
import * as S from 'suriyayatra'
import { birthdayIn } from '../../core/time/age.ts'
import { addDays, hhmm, isoOf, type YMD } from '../../core/time/index.ts'
import { momentMs, thaiDateOf, type ThaiChart } from './thai.ts'

export const MOVERS = ['rahu', 'saturn', 'jupiter'] as const
export type Mover = (typeof MOVERS)[number]
/** The mover's number among the eight planets of ทักษา. */
const MOVER_PLANET: Record<Mover, S.DayPlanet> = { rahu: 8, saturn: 7, jupiter: 5 }

export interface Move {
  planet: Mover
  /** The moment, and the same as a date and clock time in Thailand. */
  ms: number
  date: YMD
  time: string
  /** Signs 0 to 11, เมษ to มีน. */
  from: number
  to: number
  /** Jupiter or Saturn stepping back for a few months. Rahu always runs backwards, so for Rahu it is never set. */
  back: boolean
}

/** A date and clock time in Thailand. */
export function thaiClock(ms: number): { date: YMD; time: string } {
  const { hour, minute, ...date } = thaiDateOf(ms)
  return { date, time: hhmm(hour * 60 + minute) }
}
const signAt = (planet: Mover, at: S.Moment) => Math.floor(S.longitude(planet, at) / 1800)

/** One planet's moves. Reads one place a day, and asks for the minute only round the days the sign changed: many times faster than `ingresses` over years. */
function movesOf(planet: Mover, first: number, last: number): Move[] {
  const spans: [number, number][] = []
  let sign = signAt(planet, { jdn: first, minute: 0 })
  for (let jdn = first; jdn <= last; jdn++) {
    const next = signAt(planet, { jdn: jdn + 1, minute: 0 })
    if (next === sign) continue
    sign = next
    const open = spans.at(-1)
    // The library drops a change undone within a day, so it needs the days around it too.
    if (open && jdn - 2 <= open[1]) open[1] = jdn + 2
    else spans.push([jdn - 2, jdn + 2])
  }
  return spans
    .flatMap(([a, b]) => S.ingresses(planet, S.fromJdn(a), S.fromJdn(b)))
    .map((x) => {
      const ms = momentMs(x.at)
      return { planet, ms, ...thaiClock(ms), from: x.from, to: x.to, back: planet !== 'rahu' && (x.from - x.to + 12) % 12 === 1 }
    })
}

/** Every move from one date to another, both included, in time order. */
export function movesBetween(from: YMD, to: YMD, planets: readonly Mover[] = MOVERS): Move[] {
  const [a, b] = [isoOf(from), isoOf(to)]
  return planets
    .flatMap((p) => movesOf(p, S.toJdn(from) - 1, S.toJdn(to) + 1))
    .filter((m) => a <= isoOf(m.date) && isoOf(m.date) <= b)
    .sort((x, y) => x.ms - y.ms)
}

/** Home speaks of a move from this many days before it until this many days after. */
export const MOVE_LEAD = 14
export const MOVE_AFTER = 7
let near: { iso: string; moves: Move[] } | null = null
/** The moves close enough to a day for Home to speak of them. */
export function movesNear(today: YMD): Move[] {
  const iso = isoOf(today)
  if (near?.iso !== iso) near = { iso, moves: movesBetween(addDays(today, -MOVE_AFTER), addDays(today, MOVE_LEAD)) }
  return near.moves
}

/** The sign a planet is in at a moment. */
export function signNow(planet: Mover, ms: number): number {
  const minutes = Math.floor(ms / 60_000) + 402
  const day = Math.floor(minutes / 1440)
  return signAt(planet, { jdn: day + 2_440_588, minute: minutes - day * 1440 })
}

/** The planet is strong in the sign (อุจ, or มหาจักร for Rahu). */
export const isStrong = (planet: Mover, sign: number) => S.dignities(planet, sign).some((d) => d === 'uch' || d === 'mahachak')

/**
 * The planet's part in the person's year of life (ทักษาจร): the one to be careful with (กาลกิณีจร)
 * or the lucky one (ศรีจร), and the birthday when that changes. Null for most planets in most years.
 */
export function yearRole(chart: ThaiChart, planet: Mover, on: YMD): { role: 'care' | 'lucky'; until: YMD } | null {
  const year = S.taksaTransitYear(chart.taksa['บริวาร'], S.runningAge(chart.birth, on))
  const p = MOVER_PLANET[planet]
  const role = year.places['กาลกิณี'] === p ? 'care' : year.places['ศรี'] === p ? 'lucky' : null
  if (!role) return null
  const birthday = birthdayIn(chart.birth, on.year)
  return { role, until: isoOf(on) < isoOf(birthday) ? birthday : birthdayIn(chart.birth, on.year + 1) }
}
