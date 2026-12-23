import { S, type DayPlanet, type YMD } from './thai.ts'
import { daysInMonth, hhmm, isoOf } from '../../core/time/index.ts'

/** Minutes between the Thai astrological clock (UTC+06:42) and Thai time (UTC+07:00). */
export const THAI_CLOCK_SHIFT = 18
export const thaiTime = (minute: number) => {
  const m = Math.round(minute + THAI_CLOCK_SHIFT)
  const mm = ((m % 1440) + 1440) % 1440
  return hhmm(mm)
}

/** Day planet of a calendar date: 1 Sunday to 7 Saturday. */
export const dayPlanetOf = (d: YMD): DayPlanet => (S.weekday(d) + 1) as DayPlanet

/** วันเถลิงศก, the day in April on which a จ.ศ. year begins and its กาลโยค weekdays change. */
export const eraStart = (cs: number): YMD => S.fromJdn(S.eraYear(cs).thaloengSokJdn)

export interface ThaiDay {
  date: YMD
  iso: string
  weekday: number
  planet: DayPlanet
  lunar: ReturnType<typeof S.toThaiLunar>
  rules: S.ThaiDayRules
}

export function thaiMonth(year: number, month: number): ThaiDay[] {
  const out: ThaiDay[] = []
  const n = daysInMonth(year, month)
  for (let day = 1; day <= n; day++) {
    const date = { year, month, day }
    out.push({
      date,
      iso: isoOf(date),
      weekday: S.weekday(date),
      planet: dayPlanetOf(date),
      lunar: S.toThaiLunar(date),
      rules: S.thaiDayRules(date),
    })
  }
  return out
}

const DAY_CYCLE: DayPlanet[] = [1, 6, 4, 2, 7, 5, 3]
const NIGHT_CYCLE: DayPlanet[] = [1, 5, 2, 6, 3, 7, 4]

export interface Yam {
  index: number
  night: boolean
  from: string
  to: string
  planet: DayPlanet
}

/** ยามอัฐกาล: eight watches of 1½ hours by day (06:00–18:00) and by night (18:00–06:00). */
export function yamAttakan(date: YMD): Yam[] {
  const p = dayPlanetOf(date)
  const out: Yam[] = []
  for (const night of [false, true]) {
    const cycle = night ? NIGHT_CYCLE : DAY_CYCLE
    const start = cycle.indexOf(p === 8 ? 4 : p)
    for (let i = 0; i < 8; i++) {
      const fromMin = (night ? 18 * 60 : 6 * 60) + i * 90
      out.push({ index: i + 1, night, from: hhmm(fromMin % 1440), to: hhmm((fromMin + 90) % 1440), planet: cycle[(start + (i % 7)) % 7] })
    }
  }
  return out
}

export type DayFeel = 'good' | 'bad' | 'neutral'
/** ศรี, เดช and มนตรี help, กาลกิณี harms, the other four do neither. */
export const placeFeel = (place: S.TaksaPlace): DayFeel => (place === 'ศรี' || place === 'เดช' || place === 'มนตรี' ? 'good' : place === 'กาลกิณี' ? 'bad' : 'neutral')
/** How a weekday planet sits in a person's ทักษา. */
export function taksaFeel(birthPlanet: DayPlanet, planet: DayPlanet): { place: S.TaksaPlace; feel: DayFeel } {
  const place = S.taksaPlace(birthPlanet, planet)
  return { place, feel: placeFeel(place) }
}

/** กาลโยค on one weekday from both sides: the good is not counted, for the bad side is taken first. */
export function kalaClash(kala: S.KalaKey[]): boolean {
  return kala.some((k) => k === 'thongchai' || k === 'athibodi') && kala.some((k) => k === 'ubat' || k === 'lokawinat')
}

/** Rahu's time: Wednesday 18:00 to Thursday 06:00, a "day" of its own in ทักษา. */
export const isRahuNight = (startWeekday: number, night: boolean) => night && startWeekday === 3
/** What that night is for the person: กาลกิณี for Friday births, ศรี for Wednesday daytime ones. */
export const rahuNight = (birthPlanet: DayPlanet) => taksaFeel(birthPlanet, 8)

/**
 * What each lucky lunar day (ดิถี) counts for, as hora.in.th publishes it (hora.in.th/reuk): อำมฤตโชค is
 * the best of the five. Counting them all as one point left January and February 2027 without a day
 * for a new car (ROADMAP J69). Good days and the Thai calendar both use it.
 */
export const DITHI_POINTS: Record<S.GoodDithi, number> = { amrit: 3, mahasitthi: 2, sitthi: 2, chai: 1, racha: 1 }

export function dayScore(d: ThaiDay): number {
  let s = 0
  if (!kalaClash(d.rules.kala)) {
    if (d.rules.kala.includes('thongchai')) s += 2
    if (d.rules.kala.includes('athibodi')) s += 1
  }
  if (d.rules.kala.includes('ubat')) s -= 2
  if (d.rules.kala.includes('lokawinat')) s -= 3
  s += d.rules.good.reduce((n, g) => n + DITHI_POINTS[g], 0)
  s -= d.rules.bans.length * 2
  s -= Math.min(d.rules.bad.length, 2) * 0.5
  // The year's bad weekdays come first, so other good marks don't lift such a day out of "bad": Good
  // days rules them out for any happy event.
  return d.rules.kala.some((k) => k === 'ubat' || k === 'lokawinat') ? Math.min(s, -2) : s
}
