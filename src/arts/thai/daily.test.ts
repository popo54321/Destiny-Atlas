// The Thai daily reading (ROADMAP J75), held to the table the research worked out for three births
// (docs/world-2026/core/thai.md, part 6, rule 2), read at 08:00 in Bangkok.
import { describe, expect, it } from 'vitest'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import type { DayCtx } from '../../calendar/gooddays/types.ts'
import { PURPOSES } from '../../calendar/purposes.ts'
import { computeChart } from '../../chart/engine/chart.ts'
import { BANGKOK, isoOf, type YMD } from '../../core/time/index.ts'
import { DAILY_AREAS } from '../daily.types.ts'
import { starDay, thaiDaily } from './daily.ts'
import { MOON_HOUSE, STAR_DAY } from './dailyTexts.ts'

const born = (year: number, month: number, day: number, time: { hour: number; minute: number } | null = { hour: 9, minute: 0 }) =>
  gdPerson(computeChart({ date: { year, month, day }, time, timeZone: 'Asia/Bangkok', latitude: 13.75, longitude: 100.5, gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' }))
const ctx = (date: YMD, person: DayCtx['person'], place = BANGKOK): DayCtx => ({ date, iso: isoOf(date), weekday: new Date(Date.UTC(date.year, date.month - 1, date.day)).getUTCDay(), purpose: PURPOSES[0], person, place, daytimeOnly: false, lang: 'en' })
const dec = (day: number): YMD => ({ year: 2026, month: 12, day })
/** The house and the star, as Details names them. */
const read = (day: number, p: DayCtx['person']) => {
  const term = thaiDaily(ctx(dec(day), p))!.term.en
  return [Number(/house (\d+)/.exec(term)?.[1]), Number(/star day (\d)/.exec(term)![1])]
}

describe('the Moon’s house and the star day', () => {
  it.each([
    ['14 February 1997', born(1997, 2, 14), [[3, 2], [4, 5], [5, 7], [6, 9], [7, 2]]],
    ['5 August 1975', born(1975, 8, 5), [[10, 7], [11, 1], [12, 3], [1, 5], [2, 7]]],
    ['30 November 1962', born(1962, 11, 30), [[6, 2], [7, 5], [8, 7], [9, 9], [10, 2]]],
  ])('are the research’s for %s', (_, p, table) => {
    expect([22, 24, 26, 28, 30].map((d) => read(d, p))).toEqual(table)
  })
  it('counts the birth star as 1 and goes round three times', () => {
    expect([0, 1, 8, 9, 18, 26].map((k) => starDay((k + 20) % 27, 20))).toEqual([1, 2, 9, 1, 1, 9])
  })
  it('gives the time the Moon changes house, only when people are up', () => {
    const p = born(1997, 2, 14)
    const at = (d: number, place = BANGKOK) => thaiDaily(ctx(dec(d), p, place))!.later?.from
    expect(at(23)).toBe(18 * 60 + 38)
    expect(at(25)).toBe(21 * 60 + 10)
    expect(at(27)).toBeUndefined() // 23:42
    expect(at(22)).toBeUndefined()
    // The same moment on another town's clock: Tokyo is two hours ahead.
    expect(at(23, { ...BANGKOK, name: 'Tokyo', timeZone: 'Asia/Tokyo' })).toBe(20 * 60 + 38)
  })
})

describe('what it can tell', () => {
  it('two people born on a Friday, 34 years apart, differ on every one of 21 days', () => {
    const [a, b] = [born(1997, 2, 14), born(1962, 11, 30)]
    for (let i = 0; i < 21; i++) {
      const d = new Date(Date.UTC(2026, 11, 22 + i))
      const c = (p: DayCtx['person']) => thaiDaily(ctx({ year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() }, p))!
      expect(c(a).lead!.why.en).not.toBe(c(b).lead!.why.en)
    }
  })
  it('without a birth time: the star day only, and says what the time would add', () => {
    const r = thaiDaily(ctx(dec(22), born(1997, 2, 14, null)))!
    expect(r.lead).toBeUndefined()
    expect(r.needsTime).toBe(true)
    expect(r.best).toBeDefined()
    for (const a of DAILY_AREAS) expect(r.areas[a]?.slow ?? 0).toBe(0)
    expect(r.how.map((h) => h.en).join(' ')).toContain('no birth time')
  })
  it('for nobody: nothing', () => expect(thaiDaily(ctx(dec(22), null))).toBeNull())
})

describe('its words', () => {
  const all = [...MOON_HOUSE.flatMap((m) => m.lines), ...STAR_DAY.flatMap((s) => [...s.lines, ...(s.small ? [s.small] : []), s.suits])]
  it('hold for any day, and speak of no illness or death', () => {
    for (const { en, th } of all) {
      expect(en).not.toMatch(/\b(today|tomorrow|ill|sick|death|die|accident)\b/i)
      expect(th).not.toMatch(/วันนี้|พรุ่งนี้|ป่วย|ตาย|โรค|อุบัติเหตุ|[A-Za-z]/)
    }
  })
  it('keep the verse’s good and careful houses', () => {
    expect(MOON_HOUSE.flatMap((m, i) => (m.lean > 0 ? [i + 1] : []))).toEqual([1, 3, 7, 11])
    expect(STAR_DAY.flatMap((s, i) => (s.lean === 1 ? [i + 1] : []))).toEqual([2, 4, 6, 8])
  })
})
