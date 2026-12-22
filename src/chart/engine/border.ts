// Births close to a border, where a few minutes or a teacher's own rule give another chart (J85,
// docs/world-2026/core/ziwei-fengshui.md, rule 9). Facts only, for any art that counts by two-hour
// slots: Zi Wei reads them in arts/ziwei/borders.ts, and Bazi can read the same ones (J82).
import type { ChartInput, ChartResult } from './chart.ts'
import { summerMinutes } from './summerTime.ts'
import { utcToFixedOffset, zoneOffsetMinutes, type LocalDateTime } from './time.ts'
import { BRANCHES, type Branch } from '../../core/ganzhi/index.ts'

export type { BorderPick } from './borderPick.ts'

/** How near an odd hour (01:00, 03:00 …) counts as near. The app's own setting. */
export const NEAR_MINUTES = 15

/** The two-hour slot of a time. */
export const slotOf = (t: { hour: number }): Branch => BRANCHES[Math.floor((t.hour + 1) / 2) % 12]

/** The clock hours of a slot: 23 to 1, 1 to 3 … */
export const slotHours = (b: Branch): [number, number] => {
  const from = (BRANCHES.indexOf(b) * 2 + 23) % 24
  return [from, (from + 2) % 24]
}

export interface HourBorder {
  /** 'sun': the clock (without summer time) and the sun give two slots. 'near': the counted time is close to an odd hour. */
  why: 'sun' | 'near'
  /** The time the chart counts by, and a time in the other slot. */
  counted: LocalDateTime
  other: LocalDateTime
  /** 'near' only: how many minutes the birth is from the change, and whether the other slot is the earlier one. */
  minutes: number
  earlier: boolean
}

/** The other two-hour slot this birth could belong to, or null when it is well inside its own. */
export function hourBorder(chart: ChartResult): HourBorder | null {
  if (!chart.input.time) return null
  const u = chart.usedLocalTime
  const { timeZone } = chart.input
  const plain = utcToFixedOffset(chart.utcMillis, zoneOffsetMinutes(timeZone, chart.utcMillis) - summerMinutes(timeZone, chart.utcMillis))
  const ms = (t: LocalDateTime) => Date.UTC(t.year, t.month - 1, t.day, t.hour, t.minute)
  if (slotOf(plain) !== slotOf(u)) return { why: 'sun', counted: u, other: plain, minutes: Math.round(Math.abs(ms(plain) - ms(u)) / 60000), earlier: ms(plain) < ms(u) }
  const into = (u.hour * 60 + u.minute + 60) % 120
  const moved = (by: number): LocalDateTime => utcToFixedOffset(ms(u), by)
  if (into <= NEAR_MINUTES) return { why: 'near', counted: u, other: moved(-into - 1), minutes: into, earlier: true }
  if (120 - into <= NEAR_MINUTES) return { why: 'near', counted: u, other: moved(120 - into), minutes: 120 - into, earlier: false }
  return null
}

/** From 23:00 to midnight teachers disagree on which day the birth belongs to. */
export const isLateNight = (t: { hour: number }): boolean => t.hour === 23

/** The birth a choice was made for: when the date, the time or the place changes, the choice no longer holds. */
export const bornAt = (i: Pick<ChartInput, 'date' | 'time' | 'timeZone' | 'longitude'>): string =>
  [i.date.year, i.date.month, i.date.day, i.time ? `${i.time.hour}:${i.time.minute}` : '', i.timeZone, i.longitude ?? ''].join('/')
