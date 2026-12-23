// The Balinese moon day (ROADMAP J61, docs/world-2026/arts/javabali/calculation.md 6). The printed calendar is
// a fixed count and not the real moon: it falls a day from the true full moon more than one time in three, so the
// app's own moon phase must not stand in for it.
//
// The count was checked against every Nyepi from 2010 to 2027 and is moved now and then by Bali's Hindu
// council, so it gives nothing outside those years. MOON_TO may move on once a new Nyepi date is checked;
// cycle.test.ts fails from January 2029 to say so.
import { dayNumber } from '../lunisolar/index.ts'
import type { YMD } from '../time/date.ts'

const num = (d: YMD) => dayNumber(d.year, d.month, d.day)
export const MOON_FROM: YMD = { year: 2010, month: 3, day: 16 }
export const MOON_TO: YMD = { year: 2030, month: 3, day: 4 }
const START = num({ year: 2000, month: 1, day: 18 })

export interface BaliMoon {
  /** The half of the month and its day, 1 to 15: penanggal while the moon grows, panglong while it shrinks. */
  waxing: boolean
  day: number
  /** One day in 63 carries two numbers: this is the second. */
  also?: { waxing: boolean; day: number }
  /** Purnama and Tilem. */
  moon: 'full' | 'new' | null
}

const half = (r: number) => (r === 0 ? { waxing: false, day: 15 } : r <= 15 ? { waxing: true, day: r } : { waxing: false, day: r - 15 })

export function baliMoon(d: YMD): BaliMoon | null {
  const n = num(d)
  if (n < num(MOON_FROM) || n > num(MOON_TO)) return null
  const k = n - START
  const r = (12 + k + Math.ceil(k / 63)) % 30
  const first = half(r)
  const also = k % 63 === 0 ? half((r + 1) % 30) : undefined
  const last = [first, also].find((h) => h?.day === 15)
  return { ...first, ...(also ? { also } : {}), moon: last ? (last.waxing ? 'full' : 'new') : null }
}
