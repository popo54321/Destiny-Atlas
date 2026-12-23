// The good stretches of a day, for the calendar file and the best time of a day.
import type { ArtDay, TimeSlot } from '../../calendar/gooddays/types.ts'
import { WAKING, pad2 } from '../../core/time/index.ts'
import { combinedSlots } from '../today/today.ts'

/** Good stretches cut to waking hours when asked, dropping any left shorter than 15 minutes. */
export function goodStretches(slots: TimeSlot[], waking: boolean): TimeSlot[] {
  return slots
    .filter((s) => s.rating === 'good')
    .map((s) => (waking ? { ...s, from: Math.max(s.from, WAKING.from), to: Math.min(s.to, WAKING.to) } : s))
    .filter((s) => s.to - s.from >= 15)
}

/** The longest good stretch of a day: across the arts when there are several, or the one art's own. */
export function bestStretch(arts: ArtDay[], waking: boolean): TimeSlot | undefined {
  const slots = arts.length === 1 ? (arts[0].slots ?? []) : combinedSlots(arts)
  return goodStretches(slots, waking).sort((a, b) => b.to - b.from - (a.to - a.from) || a.from - b.from)[0]
}

/** "HH:MM" from minutes after midnight, with the hour wrapped at 24. */
export const hhmmWrap = (m: number) => `${pad2(Math.floor(m / 60) % 24)}:${pad2(m % 60)}`
