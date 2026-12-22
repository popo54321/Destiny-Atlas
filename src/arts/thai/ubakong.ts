// ยามอุบากอง, the Ubakong watches (ROADMAP J66): is this a good time to set out? Five watches by day
// from 06:00 and five by night from 18:00, 2 hours 24 minutes each. It needs the weekday and the
// clock, nothing about a person. The table and its sources are in docs/world-2026/arts/thaimore/
// rules.md and sources.md. It never counts in a score: every day has one of each mark, so a score
// could not tell two days apart.
import { addDays, type YMD } from '../../core/time/index.ts'
import type { TimeSlot } from '../../calendar/gooddays/types.ts'

/** ●●●●, ●●, an empty box, ● and ✕ in the old table. */
export type Mark = 'best' | 'good' | 'ordinary' | 'wait' | 'skip'
export const MARK_SIGN: Record<Mark, string> = { best: '●●●●', good: '●●', ordinary: '', wait: '●', skip: '✕' }

/** Sunday's row. Each weekday's row is the one before it moved one place to the right; the night repeats the day. */
const SUNDAY: readonly Mark[] = ['best', 'skip', 'ordinary', 'good', 'wait']
const LENGTH = 144
const DAY_START = 360
const DAY = 1440

export interface Watch {
  /** Minutes after midnight of the calendar day asked about; past 1440 is the next day, below 0 the day before. */
  from: number
  to: number
  night: boolean
  mark: Mark
}

const weekdayOf = (d: YMD) => new Date(Date.UTC(d.year, d.month - 1, d.day)).getUTCDay()

/** One box of the table: weekday 0 (Sunday) to 6, watch 0 to 4. */
export const boxOf = (weekday: number, watch: number): Mark => SUNDAY[(((watch - weekday) % 5) + 5) % 5]

/** The ten watches of one Thai day, from 06:00 to 06:00 the next morning. */
export function watchesOf(date: YMD): Watch[] {
  const w = weekdayOf(date)
  return Array.from({ length: 10 }, (_, k) => ({ from: DAY_START + k * LENGTH, to: DAY_START + (k + 1) * LENGTH, night: k >= 5, mark: boxOf(w, k % 5) }))
}

/** The Thai day a clock time falls in: before 06:00 it is still the day before. */
export const thaiDayOf = (date: YMD, minute: number): YMD => (minute < DAY_START ? addDays(date, -1) : date)

/** The watches from the one running at a clock time to the end of the next Thai day, in minutes of `date`. */
function ahead(date: YMD, minute: number): Watch[] {
  const day = thaiDayOf(date, minute)
  const shift = minute < DAY_START ? -DAY : 0
  const at = (d: YMD, by: number) => watchesOf(d).map((x) => ({ ...x, from: x.from + by, to: x.to + by }))
  return [...at(day, shift), ...at(addDays(day, 1), shift + DAY)].filter((x) => x.to > minute)
}

/** The watch running at a clock time. */
export const watchAt = (date: YMD, minute: number): Watch => ahead(date, minute)[0]

/** Late at night (from 22:48 to 06:00) the app never tells anyone to set out: people should be asleep, not driving. */
export const lateNight = (x: Watch) => {
  const m = ((x.from % DAY) + DAY) % DAY
  return m >= 22 * 60 + 48 || m < DAY_START
}
const isGood = (x: Watch) => x.mark === 'best' || x.mark === 'good'

/** The good watch running now, or else the next one, leaving out the late night. */
export function goodWatch(date: YMD, minute: number): { watch: Watch; now: boolean } {
  const watch = ahead(date, minute).find((x) => isGood(x) && !lateNight(x))!
  return { watch, now: watch.from <= minute }
}

/** The next watch after the one running now that is ordinary or better, leaving out the late night. */
export const nextFine = (date: YMD, minute: number): Watch => ahead(date, minute).slice(1).find((x) => x.mark !== 'wait' && x.mark !== 'skip' && !lateNight(x))!

/** The day's two good watches between 06:00 and 18:00, the best one first. */
export function goodByDay(date: YMD): { best: Watch; good: Watch } {
  const day = watchesOf(date).slice(0, 5)
  return { best: day.find((x) => x.mark === 'best')!, good: day.find((x) => x.mark === 'good')! }
}

/**
 * Daytime stretches of half an hour or more that both ยามอุบากอง and ยามอัฐกาล (the Thai art's own
 * hours, `slots`) call good, joined where they touch. No source joins the two tables: this is the app's
 * own reading, which Po approved on 22 December 2026, and every place that shows it says so.
 */
export function bothGood(date: YMD, slots: readonly TimeSlot[], waking: boolean): { from: number; to: number }[] {
  const out: { from: number; to: number }[] = []
  const { best, good } = goodByDay(date)
  for (const w of [best, good].sort((a, b) => a.from - b.from)) {
    const mine: { from: number; to: number }[] = []
    for (const s of slots.filter((x) => x.rating === 'good')) {
      const from = Math.max(w.from, s.from, waking ? 420 : 0)
      const to = Math.min(w.to, s.to)
      const last = mine[mine.length - 1]
      if (to <= from) continue
      if (last && last.to === from) last.to = to
      else mine.push({ from, to })
    }
    for (const x of mine) {
      const last = out[out.length - 1]
      if (last && last.to === x.from) last.to = x.to
      else out.push(x)
    }
  }
  return out.filter((x) => x.to - x.from >= 30)
}
