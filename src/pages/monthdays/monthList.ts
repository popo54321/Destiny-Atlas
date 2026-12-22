// The ready list of a month's good days by Thai rules (ROADMAP J80), for everyone and with no birth date
// in it. It is the Good days search itself (findDays, rankDays) with the Thai art alone, so the two can't
// tell a day differently. No React.
import { thaiMonth } from '../../arts/thaiRules.ts'
import { findDays, rankDays, type DayResult } from '../../calendar/gooddays/finder.ts'
import type { YearMonth } from '../../calendar/monthShift.ts'
import { purposeById } from '../../calendar/purposes.ts'
import { BANGKOK, daysInMonth, isoOf } from '../../core/time/index.ts'
import type { Lang } from '../../i18n/lang.ts'
import type { GoodDaysAsk } from '../gooddays/handoff.ts'

/** What people ask for by the month, in the order of the buttons (docs/world-2026/core/thai-users.md). */
export const MONTH_PURPOSES = ['car', 'wedding', 'housewarming', 'business', 'haircut'] as const
export type MonthPurpose = (typeof MONTH_PURPOSES)[number]

/** How many days the list shows, and how few good ones it takes before fair days are offered too. */
const SHOWN = 5
const FEW = 3

export interface MonthList {
  /** The best days, by date. */
  good: DayResult[]
  /** Usable days that aren't good ones, by date: only when the month has fewer than three good ones. */
  fair: DayResult[]
}

/** The search behind the list: the month, or what is left of it when it is the month of `today`. */
export function monthSearch(purpose: MonthPurpose, ym: YearMonth, today: string): GoodDaysAsk {
  const first = isoOf({ ...ym, day: 1 })
  const n = daysInMonth(ym.year, ym.month)
  const here = today.slice(0, 7) === first.slice(0, 7)
  return { purpose, from: here ? today : first, days: here ? n - Number(today.slice(8)) + 1 : n, art: 'thai' }
}

export function monthList(purpose: MonthPurpose, ym: YearMonth, today: string, lang: Lang): MonthList {
  const ask = monthSearch(purpose, ym, today)
  const [year, month, day] = ask.from.split('-').map(Number)
  const ranked = rankDays(findDays(['thai'], { purpose: purposeById(purpose)!, from: { year, month, day }, days: ask.days, person: null, place: BANGKOK, lang, plain: true }))
  const byDate = (list: DayResult[]) => list.sort((a, b) => a.iso.localeCompare(b.iso))
  const good = ranked.filter((d) => d.grade !== 'Fair').slice(0, SHOWN)
  const fair = good.length < FEW ? ranked.filter((d) => d.grade === 'Fair').slice(0, FEW - good.length) : []
  return { good: byDate(good), fair: byDate(fair) }
}

export type Kala = 'thongchai' | 'athibodi' | 'ubat' | 'lokawinat'
export const KALA: readonly Kala[] = ['thongchai', 'athibodi', 'ubat', 'lokawinat']

/** The dates of the month on which each of the year's four weekdays falls, and whether a lucky and an unlucky one meet. */
export function kalaDates(ym: YearMonth): { dates: Record<Kala, number[]>; clash: boolean } {
  const days = thaiMonth(ym.year, ym.month)
  const on = (k: Kala) => days.filter((d) => d.rules.kala.includes(k)).map((d) => d.date.day)
  const dates = { thongchai: on('thongchai'), athibodi: on('athibodi'), ubat: on('ubat'), lokawinat: on('lokawinat') }
  const bad = new Set([...dates.ubat, ...dates.lokawinat])
  return { dates, clash: [...dates.thongchai, ...dates.athibodi].some((d) => bad.has(d)) }
}
