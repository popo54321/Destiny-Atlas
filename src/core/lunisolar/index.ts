// The East Asian lunisolar calendar worked out for one country's clock (HANDOVER, "Japanese lucky
// days"): the 24 solar terms and the lunar months, each dated by the civil day it falls on there.
//
// The rules are the same everywhere (a month starts on the day of the new moon; the 11th month
// holds the winter solstice; with 13 months between two solstices, the first one with no principal
// term is the leap month), but a new moon between 00:00 and 01:00 in Seoul and Tokyo is still the
// day before in Beijing, and the whole month shifts by a day. lunar-typescript works in Beijing
// time, so the Korean almanac (arts/saju/almanac.ts) and the Japanese one (arts/ninestar) use this
// instead. Both count in UTC+9 and share one calendar and its cache, `UTC9`.
//
// 2033: Japan's old rule (Tenpō) also wants the autumn equinox in the 8th month, and in 2033–34 no
// calendar can keep both. The winter solstice rule used here gives a leap 11th month from
// 22 December 2033, which the Japanese calendar industry body recommends (eco.mtk.nao.ac.jp/koyomi,
// 旧暦2033年問題) and koyomi8.com prints.
import * as A from 'astronomy-engine'
import { BRANCHES, STEMS, type Branch, type Stem } from '../ganzhi/index.ts'
import type { YMD } from '../time/index.ts'

const DAY = 86_400_000

/** Day number of a civil date (days since 1970-01-01). */
export const dayNumber = (y: number, m: number, d: number): number => {
  const t = new Date(0)
  t.setUTCFullYear(y, m - 1, d)
  return Math.floor(t.getTime() / DAY)
}

export const fromDayNumber = (n: number): YMD => {
  const t = new Date(n * DAY)
  return { year: t.getUTCFullYear(), month: t.getUTCMonth() + 1, day: t.getUTCDate() }
}

/** Place of a civil date in the 60-day cycle, 甲子 = 0. 1 January 2000 was 戊午. */
export const sexagenaryDay = (dayNum: number): number => (((dayNum + 17) % 60) + 60) % 60

/** The stem and branch of a civil date. */
export function dayPillar(y: number, m: number, d: number): { stem: Stem; branch: Branch } {
  const i = sexagenaryDay(dayNumber(y, m, d))
  return { stem: STEMS[i % 10], branch: BRANCHES[i % 12] }
}

/** One solar term. */
export interface SunTerm {
  /** 0 is 小寒 (Sun at 285°, early January), then one step every 15°. Even ones (節) start a solar month. */
  index: number
  /** The civil day it falls on, as a day number. */
  day: number
  utcMs: number
}

export interface LunarMonth {
  /** The lunar year the month belongs to (it changes on the 1st of the 1st month). */
  year: number
  month: number
  leap: boolean
  /** Day number of its first day. */
  start: number
  /** First day of the next month. */
  end: number
}

export interface LunarDate {
  year: number
  month: number
  day: number
  leap: boolean
  /** A month of 30 days, not 29. */
  big: boolean
}

/** The solar year (from 立春), month (1 is the 寅 month from 立春) and month branch of a civil day. */
export interface SolarMonth {
  year: number
  month: number
  branch: Branch
}

export interface Lunisolar {
  /** Every solar term from late November of the year before to mid January of the year after. */
  terms: (year: number) => SunTerm[]
  /** The lunar months covering the whole Gregorian year, and a little either side. */
  months: (year: number) => LunarMonth[]
  lunarDate: (d: YMD) => LunarDate
  /** The solar month a civil day belongs to: the whole day a term falls on counts as the new month. */
  solarMonth: (d: YMD) => SolarMonth
  /** The day number on which the Sun reaches a longitude, searched up to 40 days from a day number. */
  sunDay: (longitude: number, from: number) => number
}

const at = (ms: number) => A.MakeTime(new Date(ms))

/** The calendar for a country whose clock is `offsetHours` ahead of UTC. */
export function lunisolar(offsetHours: number): Lunisolar {
  const shift = offsetHours * 3_600_000
  const civilDay = (t: A.AstroTime): number => Math.floor((t.date.getTime() + shift) / DAY)

  const termCache = new Map<number, SunTerm[]>()
  function terms(year: number): SunTerm[] {
    const hit = termCache.get(year)
    if (hit) return hit
    const out: SunTerm[] = []
    // Start at 小雪 (240°) of the year before, so 大雪 and 冬至 of that year are included.
    let t = at(Date.UTC(year - 1, 10, 15))
    for (let k = 0; k < 28; k++) {
      const index = (k + 21) % 24 // 21 is 小雪
      const found = A.SearchSunLongitude((285 + 15 * index) % 360, t, 40)
      if (!found) break
      out.push({ index, day: civilDay(found), utcMs: found.date.getTime() })
      t = found.AddDays(10)
    }
    termCache.set(year, out)
    return out
  }

  function newMoonDays(fromMs: number, toDay: number): number[] {
    const out: number[] = []
    let t = at(fromMs)
    for (;;) {
      const nm = A.SearchMoonPhase(0, t, 40)
      if (!nm) break
      const d = civilDay(nm)
      if (d > toDay) break
      out.push(d)
      t = nm.AddDays(20)
    }
    return out
  }

  /** The months from the one holding the winter solstice of `year - 1` to the one holding the next. */
  function sui(year: number): LunarMonth[] {
    const ws0 = A.SearchSunLongitude(270, at(Date.UTC(year - 1, 11, 1)), 40)!
    const ws1 = A.SearchSunLongitude(270, at(Date.UTC(year, 11, 1)), 40)!
    const d0 = civilDay(ws0)
    const d1 = civilDay(ws1)
    const moons = newMoonDays(ws0.date.getTime() - 35 * DAY, d1 + 1)
    const m11a = Math.max(...moons.filter((m) => m <= d0))
    const m11b = Math.max(...moons.filter((m) => m <= d1))
    const starts = [...moons.filter((m) => m >= m11a && m < m11b), m11b]
    // The principal terms (中気): the Sun at multiples of 30°.
    const principal: number[] = []
    let t = ws0.AddDays(-2)
    for (let k = 0; k <= 12; k++) {
      const z = A.SearchSunLongitude((270 + 30 * k) % 360, t, 40)!
      principal.push(civilDay(z))
      t = z.AddDays(20)
    }
    const n = starts.length - 1
    let leapFound = n !== 13
    let label = 10
    const out: LunarMonth[] = []
    for (let i = 0; i < n; i++) {
      const s = starts[i]
      const e = starts[i + 1]
      let leap = false
      if (!leapFound && i > 0 && !principal.some((z) => z >= s && z < e)) {
        leap = true
        leapFound = true
      } else label = (label % 12) + 1
      out.push({ year: 0, month: label, leap, start: s, end: e })
    }
    // Months before the first 1st month belong to the lunar year before.
    let seenFirst = false
    for (const m of out) {
      if (m.month === 1 && !m.leap) seenFirst = true
      m.year = seenFirst ? year : year - 1
    }
    return out
  }

  const monthCache = new Map<number, LunarMonth[]>()
  function months(year: number): LunarMonth[] {
    const hit = monthCache.get(year)
    if (hit) return hit
    const ms = [...sui(year), ...sui(year + 1)]
    monthCache.set(year, ms)
    return ms
  }

  return {
    terms,
    months,
    lunarDate(d) {
      const n = dayNumber(d.year, d.month, d.day)
      const lm = months(d.year).find((x) => x.start <= n && n < x.end)!
      return { year: lm.year, month: lm.month, day: n - lm.start + 1, leap: lm.leap, big: lm.end - lm.start === 30 }
    },
    solarMonth(d) {
      const n = dayNumber(d.year, d.month, d.day)
      let last: SunTerm | undefined
      for (const t of terms(d.year)) if (t.index % 2 === 0 && t.day <= n) last = t
      const { index, day } = last!
      const month = ((index / 2 + 11) % 12) + 1
      // The 丑 month (小寒, January) still belongs to the solar year before.
      return { year: fromDayNumber(day).year - (index === 0 ? 1 : 0), month, branch: BRANCHES[(month + 1) % 12] }
    },
    sunDay(longitude, from) {
      return civilDay(A.SearchSunLongitude(longitude, at(from * DAY - shift), 40)!)
    },
  }
}

/** The calendar in UTC+9, the clock of Japan and Korea. */
export const UTC9 = lunisolar(9)
