// The Babylonian lucky days (ROADMAP J109, docs/world-2026/arts/babylon/rules.md): the good days of the twelve
// months, and the good months for work on house and garden, from clay tablets. The tablets list good days and
// say nothing of the rest, so a day that isn't listed is never called bad. Left out: weddings (the tablets
// clash), births, graves, lawsuits, illness and demons.
import { A } from '../../astro/ephemeris.ts'
import { addDays, type YMD } from '../../core/time/date.ts'
import type { Both, Source } from '../content.types.ts'

const DAY = 86_400_000
const num = (d: YMD) => Date.UTC(d.year, d.month - 1, d.day) / DAY
const BABYLON = new A.Observer(32.54, 44.42, 0)

/** Whether the thin new moon can be seen from Babylon at the sunset of a day: high enough over the sun for the distance between them along the horizon. A usual curve for the young moon, and the app's choice. */
function seen(day: number): boolean {
  const set = A.SearchRiseSet(A.Body.Sun, BABYLON, -1, new Date((day + 0.45) * DAY), 1)!.date
  const at = (body: A.Body) => {
    const e = A.Equator(body, set, BABYLON, true, true)
    return A.Horizon(set, BABYLON, e.ra, e.dec, '')
  }
  const sun = at(A.Body.Sun)
  const moon = at(A.Body.Moon)
  const z = Math.abs(((sun.azimuth - moon.azimuth + 540) % 360) - 180)
  return moon.altitude - sun.altitude >= 10.4 - 0.00926 * z * z
}

const starts = new Map<number, number>()
/** The daytime of day 1 of the month that a new moon opens, in days from 1970. The month itself opens at the sunset before. */
function monthStart(newMoon: number): number {
  const key = Math.round(newMoon / DAY)
  let start = starts.get(key)
  if (start === undefined) {
    let evening = Math.floor(newMoon / DAY)
    while (!seen(evening)) evening++
    start = evening + 1
    starts.set(key, start)
  }
  return start
}
const newMoonAfter = (t: number) => A.SearchMoonPhase(0, new Date(t), 40)!.date.getTime()

/** The start of the year: the first month to begin on or after the day of the March equinox. */
function yearStart(year: number): { start: number; newMoon: number } {
  const equinox = Math.floor(A.Seasons(year).mar_equinox.date.getTime() / DAY)
  let newMoon = newMoonAfter((equinox - 35) * DAY)
  while (monthStart(newMoon) < equinox) newMoon = newMoonAfter(newMoon + 20 * DAY)
  return { start: monthStart(newMoon), newMoon }
}

export interface BabylonianDay {
  /** 1 to 12, or 13 for the extra month some years have. */
  month: number
  /** 1 to 30, for the daytime of the date. */
  day: number
  /** Beside the change of month, where the count may be a day out. */
  edge: boolean
  /** The date of the last day of the month. */
  end: YMD
}
export function babylonianDay(date: YMD): BabylonianDay {
  const n = num(date)
  let { start, newMoon } = yearStart(date.year)
  if (n < start) ({ start, newMoon } = yearStart(date.year - 1))
  for (let month = 1; ; month++) {
    newMoon = newMoonAfter(newMoon + 20 * DAY)
    const next = monthStart(newMoon)
    if (n < next) return { month, day: n - start + 1, edge: n === start || n === next - 1, end: addDays(date, next - 1 - n) }
    start = next
  }
}

/** The good days of tablet K.98+ in each month. A half is a day that is good around midday. */
export const BABYLON_DAYS: readonly (readonly number[])[] = [
  [1, 4.5, 6.5, 8, 10, 11, 14, 16, 23.5],
  [2, 6, 8, 10, 12, 15, 16, 18, 20, 22, 24, 26, 28, 29, 30],
  [3, 5, 9, 11, 12, 13, 15, 16, 22, 24, 27, 30],
  [3, 7, 11, 13, 17, 19, 21, 22, 26, 27, 28, 29],
  [1, 2, 6.5, 10, 12, 15, 16],
  [1, 2, 3, 5, 7, 9, 11, 14, 15, 17, 19, 22, 27, 29],
  [1, 4, 6, 7, 8.5, 9, 11, 13.5, 14, 17, 19, 21, 22, 23, 26, 28, 29],
  [2, 6, 7, 9, 11, 13, 15, 17, 19, 20, 22, 24, 26, 28, 30],
  [1, 5, 9, 11, 13, 16, 18, 21, 23, 25, 29, 30],
  [7, 11.5, 13, 14, 17.5, 21, 22, 23, 24.5, 25, 26, 27.5, 28, 29],
  [1, 7, 10.5, 11, 14, 17, 19, 21, 22, 23, 25, 26, 28, 29.5],
  // The tablet is damaged where it has the 14th or the 15th, so neither is given.
  [1, 2, 4, 5, 6, 8, 9, 12, 13, 16, 20, 22, 24, 25, 27, 30],
]

/** Good all day, good around midday, not on the list, a damaged sign, or the extra month, whose lists clash. */
export type BabylonLuck = 'good' | 'midday' | 'unlisted' | 'damaged' | 'extra'
export function babylonLuck({ month, day }: Pick<BabylonianDay, 'month' | 'day'>): BabylonLuck {
  if (month > 12) return 'extra'
  const list = BABYLON_DAYS[month - 1]
  if (list.includes(day)) return 'good'
  if (list.includes(day + 0.5)) return 'midday'
  return month === 12 && (day === 14 || day === 15) ? 'damaged' : 'unlisted'
}

/** The next days after a date that are good all day. */
export function nextBabylonian(date: YMD, count: number): YMD[] {
  const found: YMD[] = []
  for (let d = addDays(date, 1); found.length < count; d = addDays(d, 1)) if (babylonLuck(babylonianDay(d)) === 'good') found.push(d)
  return found
}

const m = (en: string, th: string): Both => ({ en, th })
export const BABYLON_MONTHS: readonly Both[] = [
  m('Nisannu', 'นิซันนู'), m('Ayyaru', 'อัยยารู'), m('Simanu', 'ซิมานู'), m('Duʾuzu', 'ดูอูซู'), m('Abu', 'อาบู'), m('Elulu', 'เอลูลู'), m('Tashritu', 'ทัชรีตู'),
  m('Arahsamna', 'อารัคซัมนา'), m('Kislimu', 'คิสลีมู'), m('Tebetu', 'เทเบทู'), m('Shabatu', 'ชาบาทู'), m('Addaru', 'อัดดารู'), m('second Addaru', 'อัดดารูที่สอง'),
]

export interface BabylonTask {
  task: Both
  months: readonly number[]
}
/** The good months for work on house, garden and post. Only a month that is good is ever shown. */
export const BABYLON_TASKS: readonly BabylonTask[] = [
  { task: m('Laying the foundations of a house', 'ลงฐานรากบ้าน'), months: [4, 5, 7, 8, 12] },
  { task: m('Building a house and setting its door', 'สร้างบ้านและติดประตู'), months: [3, 4, 5, 7, 8, 11, 12] },
  { task: m('Taking down an old house and building a new one', 'รื้อบ้านเก่าแล้วสร้างใหม่'), months: [2, 4, 10, 11, 12] },
  { task: m('Redoing the wall plaster', 'ลอกปูนผนังแล้วฉาบใหม่'), months: [2, 6, 7, 11, 12] },
  { task: m('Moving to another house', 'ย้ายบ้าน'), months: [2, 3, 8, 11, 12] },
  { task: m('Coming back home after a time away', 'กลับบ้านหลังไปอยู่ที่อื่น'), months: [1, 2, 3, 4, 11, 12] },
  { task: m('Digging a well', 'ขุดบ่อน้ำ'), months: [3, 5, 7, 8, 11, 12] },
  { task: m('Laying a hearth', 'ทำเตาไฟ'), months: [1, 2, 6, 7, 8, 11, 12] },
  { task: m('Planting a grove of trees', 'ปลูกต้นไม้เป็นสวน'), months: [1, 2, 3, 5, 6, 7, 8, 9, 10, 11, 12] },
  { task: m('Digging over a garden', 'พรวนดินในสวน'), months: [2, 3, 6, 8, 11, 12] },
  { task: m('Starting in a new post', 'เริ่มตำแหน่งใหม่'), months: [1, 2, 3, 7, 11, 12] },
]

export const BABYLON_SOURCES: readonly Source[] = [
  { title: 'CCP 3.8.1.A, tablet K.98+: the good days of the twelve months', by: 'Cuneiform Commentaries Project, Yale University', url: 'https://ccp.yale.edu/P370904' },
  { title: 'CCP 3.8.1.E, tablet BM 50634: a second list', by: 'Cuneiform Commentaries Project, Yale University', url: 'https://ccp.yale.edu/P500448' },
  { title: 'CCP 3.8.1.B, tablet MLC 2627: the good months for work on a house', by: 'Cuneiform Commentaries Project, Yale University', url: 'https://ccp.yale.edu/P297024' },
  { title: 'The Babylonian calendar', by: 'R. H. van Gent, Utrecht University', url: 'https://webspace.science.uu.nl/~gent0113/babylon/babycal_introduction.htm' },
]

/** For the tests: the daytime of day 1 of the month that the first new moon after a moment opens, in days from 1970. */
export const _monthStartAfter = (t: number) => monthStart(newMoonAfter(t))
