// The Mongolian seat of the year (ROADMAP J60, docs/world-2026/arts/tibetan/culture.md part 8): which of the
// eight seats a person sits in for the year, by Mongolia's own New Year whatever the Tibetan art says. The rule is
// Berzin's and Erlewine's; GoGo.mn's published age (born 1912, counted age 115, Iron) agrees. Turning it at Tsagaan
// Sar is the app's own choice. The source gives the walking direction for one seat only, so the card gives none, and
// its Buddhist prayers stay with Mongolian temples.
import type { ChartResult } from '../../chart/engine/chart.ts'
import { inTibetanRange, newYear, tibetanDate, yearOn } from '../../core/tibetan/calendar.ts'
import { countedAge, seatOf, type Count, type Seat } from '../../core/tibetan/seat.ts'
import { addDays, type YMD } from '../../core/time/date.ts'
import { todayYmd } from '../../core/time/today.ts'
import type { Both, Source } from '../content.types.ts'

/** The seats' Mongolian names, and what GoGo's advice comes to in the app's own gentle words. Six share one line. */
const LAND: Both = { en: 'Be considerate to land and water.', th: 'ใส่ใจผืนดินและสายน้ำ' }
export const MONGOLIAN_SEATS: Record<Seat, { local: string; advice: Both; shared: boolean }> = {
  fire: { local: 'гал', advice: { en: 'Keep the kitchen clean and warm.', th: 'ดูแลครัวให้สะอาดและอบอุ่น' }, shared: false },
  earth: { local: 'шороо', advice: LAND, shared: true },
  iron: { local: 'төмөр', advice: { en: 'Handle knives and tools with care, and put them away.', th: 'ใช้มีดและเครื่องมืออย่างใส่ใจ ใช้เสร็จแล้วเก็บเข้าที่' }, shared: false },
  sky: { local: 'огторгуй', advice: LAND, shared: true },
  water: { local: 'ус', advice: LAND, shared: true },
  mountain: { local: 'уул', advice: LAND, shared: true },
  wood: { local: 'мод', advice: LAND, shared: true },
  wind: { local: 'хий', advice: LAND, shared: true },
}

export interface MongolianYear {
  age: number
  from: YMD
  to: YMD
  seat: Record<Count, Seat>
  /** The Tibetan art gives another seat today, because the two New Years or the births fall apart. */
  tibetanDiffers: boolean
}

/** Null for a birth outside the calendar's checked years, or one after today. */
export function mongolianYear(chart: ChartResult, today: Date = new Date()): MongolianYear | null {
  const { date, time } = chart.input
  if (!inTibetanRange(date.year)) return null
  const born = yearOn(tibetanDate(date, time), 'mongolian')
  const day = tibetanDate(todayYmd(today), { hour: today.getHours() })
  const now = yearOn(day, 'mongolian')
  if (now < born) return null
  const age = countedAge(born, now)
  return { age, from: newYear(now, 'mongolian'), to: addDays(newYear(now + 1, 'mongolian'), -1), seat: { man: seatOf(age, 'man'), woman: seatOf(age, 'woman') }, tibetanDiffers: countedAge(yearOn(tibetanDate(date, time)), yearOn(day)) !== age }
}

export const MONGOLIAN_SOURCES: readonly Source[] = [
  { title: 'Мөр гаргах (the eight seats of the year, in Mongolian)', by: 'GoGo.mn, Ulaanbaatar', url: 'https://gogo.mn/horoscope/eastern/footprint/2025' },
  { title: 'Details of Tibetan Astrology 4: Magic-Squares and Trigrams', by: 'Alexander Berzin, Study Buddhism', url: 'https://studybuddhism.com/en/advanced-studies/history-culture/tibetan-astrology/details-of-tibetan-astrology-4-magic-squares-and-trigrams' },
  { title: 'Tibetan calendar mathematics (the Mongolian New Year)', by: 'Svante Janson', year: 2014, url: 'https://arxiv.org/abs/1401.6285' },
]
