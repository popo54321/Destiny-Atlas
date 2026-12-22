// ดาวเสวยอายุ and ดาวแทรก for one person (ROADMAP J78): the planet that rules this stretch of life, the
// one that runs a shorter stretch inside it, and what each stands for in the person's own ทักษา.
// The แทรก planet's place sets the tone (docs/world-2026/core/thai.md, part 6 rule 7).
import type { TaksaPlace } from 'suriyayatra'
import { isoOf, type YMD } from '../../core/time/index.ts'
import type { DayPlanet, ThaiChart } from './thai.ts'

/** Easy for ศรี เดช มนตรี, hard for กาลกิณี, ordinary for the other four. The Year ahead months use the same rule. */
export type ChapterTone = 'good' | 'mixed' | 'hard'
const HELPS = ['ศรี', 'เดช', 'มนตรี']
export const periodTone = (place: TaksaPlace): ChapterTone => (place === 'กาลกิณี' ? 'hard' : HELPS.includes(place) ? 'good' : 'mixed')
/** Where a planet stands in the ทักษา of the person's birth. */
export const placeOf = (c: Pick<ThaiChart, 'taksa'>, planet: DayPlanet) => (Object.keys(c.taksa) as TaksaPlace[]).find((k) => c.taksa[k] === planet)!

/** กำลังดาว: how many years each planet rules, and how many times people say its chant. */
export const STRENGTH: Record<DayPlanet, number> = { 1: 6, 2: 15, 3: 8, 4: 17, 5: 19, 6: 21, 7: 10, 8: 12 }

export interface Stretch {
  planet: DayPlanet
  place: TaksaPlace
  tone: ChapterTone
  start: YMD
  end: YMD
}
export function stretches(c: ThaiChart): { main: Stretch; sub: Stretch } {
  const of = (x: { planet: DayPlanet; start: YMD; end: YMD }): Stretch => {
    const place = placeOf(c, x.planet)
    return { planet: x.planet, place, tone: periodTone(place), start: x.start, end: x.end }
  }
  return { main: of(c.maha.lord), sub: of(c.maha.sub) }
}

/** Whole years and months from one date to a later one. */
export function timeLeft(from: YMD, to: YMD): { years: number; months: number } {
  const n = Math.max(0, (to.year - from.year) * 12 + to.month - from.month - (to.day < from.day ? 1 : 0))
  return { years: Math.floor(n / 12), months: n % 12 }
}

/** The change of chapter is counted down from this many months before it. */
const SOON = 18
/** The next chapter and how long until it starts, once it is near. */
export function changeSoon(c: ThaiChart): { planet: DayPlanet; years: number; months: number } | null {
  const i = c.mahaRound.findIndex((r) => r.lord === c.maha.lord.planet)
  const next = i >= 0 ? c.mahaRound[i + 1] : undefined
  if (!next || isoOf(next.start) <= isoOf(c.today)) return null
  const left = timeLeft(c.today, next.start)
  return left.years * 12 + left.months < SOON ? { planet: next.lord, ...left } : null
}
