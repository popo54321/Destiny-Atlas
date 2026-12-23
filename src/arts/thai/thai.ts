import * as S from 'suriyayatra'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { ANIMAL_YEAR_EN } from './animals.ts'
import { SIGNS, angles, norm, pointLon } from '../../astro/ephemeris.ts'
import { SIGN_TH, ordinal } from '../../core/text/index.ts'
import { addDays, dateAtOffset, isoOf, pad2, todayIso, todayYmd, type YMD } from '../../core/time/index.ts'

export type Body = S.Body
export type DayPlanet = S.DayPlanet
export type { YMD } from '../../core/time/index.ts'

export const BODY_EN: Record<Body, string> = {
  sun: 'Sun',
  moon: 'Moon',
  mars: 'Mars',
  mercury: 'Mercury',
  jupiter: 'Jupiter',
  venus: 'Venus',
  saturn: 'Saturn',
  rahu: 'Rahu',
  ketu: 'Ketu',
  uranus: 'Uranus',
}
/** The zodiac signs, Aries first. */
export { SIGNS as SIGN_EN } from '../../astro/ephemeris.ts'
/** Thai numerals used on a Thai chart, 0 for Uranus. */
export const THAI_DIGIT = ['๐', '๑', '๒', '๓', '๔', '๕', '๖', '๗', '๘', '๙']
export const DAY_PLANET_BODY: Record<DayPlanet, Body> = { 1: 'sun', 2: 'moon', 3: 'mars', 4: 'mercury', 5: 'jupiter', 6: 'venus', 7: 'saturn', 8: 'rahu' }
export const DAY_PLANET_TH: Record<DayPlanet, string> = { 1: 'อาทิตย์', 2: 'จันทร์', 3: 'อังคาร', 4: 'พุธ', 5: 'พฤหัสบดี', 6: 'ศุกร์', 7: 'เสาร์', 8: 'ราหู' }
export const DAY_PLANET_EN: Record<DayPlanet, string> = { 1: 'Sun', 2: 'Moon', 3: 'Mars', 4: 'Mercury', 5: 'Jupiter', 6: 'Venus', 7: 'Saturn', 8: 'Rahu' }

export interface ThaiPlanet {
  key: Body
  num: number
  th: string
  en: string
  sign: number
  degree: number
  minute: number
  longitude: number
  house?: number
  nakshatra: S.Nakshatra
  dignities: S.DignityKey[]
  retrograde: boolean
}

interface HouseInfo {
  house: number
  sign: number
  lord: DayPlanet
  lordHouse: number
  direction: S.Direction
  bodies: Body[]
}

export interface ThaiChart {
  timeKnown: boolean
  /** 'place' when worked out from the birth place, 'bangkok' when Bangkok sunrise was assumed */
  lagnaFrom?: 'place' | 'bangkok'
  /**
   * Which rising times were used: the book's own table (อันโตนาทีสามัญ, made for Thailand's
   * latitudes) or one worked out for the latitude of the birth place.
   */
  lagnaTimes?: 'book' | 'latitude'
  /** The sign next door when a birth time ten minutes earlier or later gives a different rising sign. */
  lagnaNear?: { sign: number; when: 'earlier' | 'later'; minutes: number }
  /** True when the place is too near a pole for the signs to rise in turn. */
  lagnaPolar?: boolean
  lagna?: { sign: number; degree: number; minute: number; longitude: number; nakshatra: S.Nakshatra }
  planets: ThaiPlanet[]
  natal?: S.NatalChart
  houses?: HouseInfo[]
  aspects?: S.ChartAspect[]
  tanusesh?: DayPlanet
  weekday: S.BirthWeekday
  taksa: Record<S.TaksaPlace, DayPlanet>
  /** The lunar day, animal and จ.ศ. of the Thai birth day, which is the day before for a birth before 06:00. */
  lunar: ReturnType<typeof S.toThaiLunar>
  animal: string
  animalEn: string
  be: number
  cs: number
  birth: YMD
  at: S.Moment
  age: number
  maha: S.MahaTaksaNow
  mahaRound: { lord: DayPlanet; start: YMD; end: YMD; startAge: number }[]
  taksaYear: S.TaksaTransitYear
  today: YMD
}

export const fmtThaiDeg = (p: { sign: number; degree: number; minute: number }) => `${p.degree}°${pad2(p.minute)}′ ${SIGNS[p.sign]} (${SIGN_TH[p.sign]})`

/** A library moment (Bangkok mean time, UTC+06:42) as a time. */
export const momentMs = (m: S.Moment): number => (m.jdn - 2_440_588) * 86_400_000 + (m.minute - 402) * 60_000
/** Thai calendar date (UTC+7) of a moment in time. */
export function thaiDateOf(ms: number): YMD & { hour: number; minute: number } {
  const d = dateAtOffset(ms, 7)
  return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: d.getUTCHours(), minute: d.getUTCMinutes() }
}

/** Thai lunar date in plain English, e.g. "5th day of the waxing moon, 5th month". */
export function lunarEn(l: { day: number; phase: string; month: number; secondEighth?: boolean }): string {
  return `${ordinal(l.day)} day of the ${l.phase} moon, ${l.secondEighth ? 'second 8th' : ordinal(l.month)} month`
}

/** When the Thai birth day starts, in minutes on the birth clock: 06:00, by the textbook (ตำราพื้นฐาน). */
export const THAI_DAY_START = 360

/** Thailand runs from 5°37′ to 20°28′ north. The book's rising times hold at these latitudes. */
const inBookLatitudes = (lat: number) => lat >= 5.5 && lat <= 20.5
/** A birth time is seldom noted more closely than this, so a sign change inside it earns a warning. */
const NEAR_MINUTES = 10
const rad = Math.PI / 180

/**
 * อันโตนาที for any latitude: how many minutes each star-fixed sign takes to pass the eastern
 * horizon there, from the spherical astronomy of rising (oblique ascension). `at` sets where the
 * Thai zodiac starts: the Sun's real place less its สุริยยาตร์ place. Null beyond the polar
 * circles, where some signs never rise.
 */
function risingTable(latitude: number, utcMs: number, at: S.Moment): number[] | null {
  const d = new Date(utcMs)
  const eps = angles(d, 0, 0).obliquity * rad
  const zero = norm(pointLon('Sun', d) - S.longitude('sun', at) / 60)
  const rises: number[] = []
  for (let i = 0; i < 12; i++) {
    const lon = (zero + i * 30) * rad
    const x = Math.tan(latitude * rad) * Math.tan(Math.asin(Math.sin(eps) * Math.sin(lon)))
    if (Math.abs(x) >= 1) return null
    rises.push(Math.atan2(Math.sin(lon) * Math.cos(eps), Math.cos(lon)) / rad - Math.asin(x) / rad)
  }
  const table = rises.map((r, i) => norm(rises[(i + 1) % 12] - r) * 4)
  return Math.abs(table.reduce((a, b) => a + b, 0) - 1440) < 1e-6 ? table : null
}

/**
 * Sunrise as seen is the Sun's upper edge, lifted 0.833° by the air. The rising count starts from
 * the Sun itself on the horizon, a few minutes later: a small step in Thailand, which the book's
 * method ignores, but enough to change a sign where the signs rise fast.
 */
function trueSunrise(seen: number, latitude: number, utcMs: number): number {
  const d = new Date(utcMs)
  const dec = Math.asin(Math.sin(angles(d, 0, 0).obliquity * rad) * Math.sin(pointLon('Sun', d) * rad))
  const cosH = Math.max(-0.99, Math.min(0.99, -Math.tan(latitude * rad) * Math.tan(dec)))
  return seen + (0.833 * 4) / (Math.cos(latitude * rad) * Math.cos(dec) * Math.sqrt(1 - cosH * cosH))
}

/** The neighbouring rising sign, if the birth time is within ten minutes of it. */
function nearSign(input: S.AscendantInput, sunriseOn: (d: YMD) => number | null): ThaiChart['lagnaNear'] {
  const signAt = (shift: number): number => {
    const total = input.at.minute + shift
    const at = { jdn: input.at.jdn + Math.floor(total / 1440), minute: ((total % 1440) + 1440) % 1440 }
    const { year, month, day } = S.fromJdn(at.jdn)
    return Math.floor(S.ascendant({ ...input, at, sunrise: sunriseOn({ year, month, day }) ?? input.sunrise }) / 1800)
  }
  const now = signAt(0)
  for (let m = 1; m <= NEAR_MINUTES; m++)
    for (const [when, k] of [['earlier', -1], ['later', 1]] as const) {
      const sign = signAt(k * m)
      if (sign !== now) return { sign, when, minutes: m }
    }
  return undefined
}

/** The first birth year the art reads: the library's Thai lunar calendar starts in the spring of 1888. */
export const THAI_FROM = 1889

/** The chart as it stands on a day. For a birth in the years it covers: pages ask `thaiOf`. */
export function thaiChart(base: ChartResult, today: Date = new Date()): ThaiChart {
  const { input } = base
  const timeKnown = !!input.time
  const local: YMD = input.date
  // Planets follow the real moment of birth, read on the Thai clock. With no time, use noon local.
  const t = thaiDateOf(base.utcMillis)
  const at = S.fromThaiTime({ year: t.year, month: t.month, day: t.day }, t.hour, t.minute)
  const weekday = timeKnown ? S.birthWeekday(local, input.time!.hour, input.time!.minute, THAI_DAY_START) : S.birthWeekday(local, 12, 0)

  let natal: S.NatalChart | undefined
  let lagnaFrom: ThaiChart['lagnaFrom']
  let lagnaTimes: ThaiChart['lagnaTimes']
  let lagnaNear: ThaiChart['lagnaNear']
  let lagnaPolar = false
  if (timeKnown) {
    const day = S.momentDate(at)
    const ymd = { year: day.year, month: day.month, day: day.day }
    const { latitude, longitude } = input
    let sunriseOn: ((d: YMD) => number | null) | undefined
    if (latitude != null && longitude != null) {
      sunriseOn = (d) => {
        const seen = S.sunriseMinute(d, latitude, longitude)
        return seen == null || inBookLatitudes(latitude) ? seen : Math.min(1439, trueSunrise(seen, latitude, base.utcMillis))
      }
      lagnaFrom = 'place'
    } else if (input.timeZone === 'Asia/Bangkok') {
      sunriseOn = (d) => S.provinceSunrise(10, d)
      lagnaFrom = 'bangkok'
    }
    const sunrise = sunriseOn?.(ymd) ?? null
    const book = latitude == null || inBookLatitudes(latitude)
    const table = book ? undefined : risingTable(latitude, base.utcMillis, at)
    if (sunriseOn && sunrise != null && sunrise >= 0 && sunrise < 1440 && table !== null) {
      // Away from Thailand the Sun is followed to the birth itself, so a whole day's drift never builds up.
      const how: S.AscendantInput = book ? { at, sunrise } : { at, sunrise, table, sun: 'birth' }
      natal = S.natalChart(how)
      lagnaTimes = book ? 'book' : 'latitude'
      lagnaNear = nearSign(how, sunriseOn)
    } else {
      lagnaPolar = lagnaFrom === 'place'
      lagnaFrom = undefined
    }
  }

  const pos = natal ? null : S.positions(at)
  const retro = new Set(S.RETROGRADE_BODIES.filter((b) => S.isRetrograde(b, t)))
  const planets: ThaiPlanet[] = S.BODIES.map((key) => {
    const p = natal ? natal.bodies[key] : pos![key]
    return {
      key,
      num: S.BODY_NUMBER[key],
      th: S.BODY_TH[key],
      en: BODY_EN[key],
      sign: p.sign,
      degree: p.degree,
      minute: p.minute,
      longitude: p.longitude,
      house: natal ? natal.bodies[key].house : undefined,
      nakshatra: natal ? natal.bodies[key].nakshatra : S.nakshatra(p.longitude),
      dignities: S.dignities(key, p.sign),
      retrograde: key === 'rahu' || key === 'ketu' ? false : retro.has(key as never),
    }
  })

  let houses: HouseInfo[] | undefined
  if (natal) {
    const dirs = S.houseDirections(natal)
    houses = dirs.map((d) => ({
      house: d.house,
      sign: (natal!.ascendant.sign + d.house - 1) % 12,
      lord: d.lord,
      lordHouse: natal!.bodies[DAY_PLANET_BODY[d.lord]].house,
      direction: d.direction,
      bodies: planets.filter((p) => p.house === d.house).map((p) => p.key),
    }))
  }

  // Before the birth (a baby born this month, or one still on the way) the chart stands as on the birthday.
  const now = todayYmd(today)
  const todayD = isoOf(now) < isoOf(local) ? local : now
  // Before 06:00 the lunar day, the year animal and จ.ศ. belong to the day before too, like the weekday.
  const thaiDay = weekday.previousDay ? addDays(local, -1) : local
  const lunar = S.toThaiLunar(thaiDay)
  const yearAnimal = S.yearAnimal(thaiDay)
  const age = S.runningAge(local, todayD)
  const birthPlanet = weekday.planet
  const round = S.mahaTaksaRound(birthPlanet)
  const jdn0 = S.toJdn(local)
  const mahaRound = round
    .filter((r, i, a) => i === 0 || r.lord !== a[i - 1].lord)
    .map((r) => {
      const last = round.filter((x) => x.lord === r.lord).at(-1)!
      const mid = S.fromJdn(jdn0 + Math.round((((r.start + last.end) / 2) / 360) * 365.2422))
      const span = S.mahaTaksa(birthPlanet, local, mid).lord
      return { lord: r.lord, start: span.start, end: span.end, startAge: span.startAge.years }
    })

  return {
    timeKnown,
    lagnaFrom,
    lagnaTimes,
    lagnaNear,
    ...(lagnaPolar ? { lagnaPolar } : {}),
    lagna: natal
      ? {
          sign: natal.ascendant.sign,
          degree: natal.ascendant.degree,
          minute: natal.ascendant.minute,
          longitude: natal.ascendant.longitude,
          nakshatra: natal.ascendant.nakshatra,
        }
      : undefined,
    planets,
    natal,
    houses,
    aspects: natal ? S.chartAspects(natal) : undefined,
    tanusesh: natal ? S.tanusesh(natal) : undefined,
    weekday,
    taksa: S.taksa(birthPlanet),
    lunar,
    animal: yearAnimal.th,
    animalEn: ANIMAL_YEAR_EN[yearAnimal.index],
    be: local.year + 543,
    cs: lunar.cs,
    birth: local,
    at,
    age,
    maha: S.mahaTaksa(birthPlanet, local, todayD),
    mahaRound,
    taksaYear: S.taksaTransitYear(birthPlanet, age),
    today: todayD,
  }
}

const kept = new WeakMap<ChartResult, { on: string; chart: ThaiChart }>()
/** The person's Thai chart on a day, worked out once, or null for a birth before the years the art covers. */
export function thaiOf(base: ChartResult, today: Date = new Date()): ThaiChart | null {
  if (base.input.date.year < THAI_FROM) return null
  const on = todayIso(today)
  const had = kept.get(base)
  if (had?.on === on) return had.chart
  const chart = thaiChart(base, today)
  kept.set(base, { on, chart })
  return chart
}

/**
 * The ดาวเสวยอายุ chapter in force today, the one after it (none after the last of the 108
 * years) and each chapter's age at its end, from the round in `mahaRound`.
 */
export function mahaNowNext(c: ThaiChart) {
  const ends = c.mahaRound.map((_, i) => c.mahaRound[i + 1]?.startAge ?? 108)
  const index = c.mahaRound.findIndex((r) => r.lord === c.maha.lord.planet)
  return { index, now: c.mahaRound[index], next: index >= 0 ? c.mahaRound[index + 1] : undefined, ends }
}

/** The transits that set off birth points in the days from the chart's own today, 400 at most. */
export function upcomingTransits(c: ThaiChart, days: number): S.TransitHighlight[] {
  if (!c.natal) return []
  return S.transitHighlights(c.natal, c.today, addDays(c.today, days))
}

export function rasiSvg(c: ThaiChart, transitOn?: YMD): string | null {
  if (!c.natal) return null
  return S.rasiChartSvg(c.natal, {
    size: 420,
    rulers: true,
    houses: true,
    tanusesh: true,
    retrograde: c.planets.filter((p) => p.retrograde).map((p) => p.key),
    transit: transitOn ? S.positions(transitOn) : null,
    colors: { canvas: 'none', background: '#fffdf7', lagna: '#a8281e', transit: '#1f4f8a' },
    watermark: false,
  })
}

export { S }
