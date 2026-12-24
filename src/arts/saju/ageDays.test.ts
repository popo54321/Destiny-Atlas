import { describe, expect, it } from 'vitest'
import type { Branch } from '../../core/ganzhi/index.ts'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import { computeChart, type ChartInput } from '../../chart/engine/chart.ts'
import { PURPOSES } from '../../calendar/purposes.ts'
import type { ArtDay, DayCtx, Grade } from '../../calendar/gooddays/types.ts'
import { isoOf } from '../../core/time/index.ts'
import { ageDay, ageDayAt, type AgeDay } from './ageDays.ts'
import { koreanDay } from './goodDays.ts'

/** The table in docs/world-2026/core/korean.md, rule 5: remainder for men, for women of 8 and over, age of a girl under 8, then the signs. */
const KINDS: AgeDay[] = ['생기', '천의', '복덕', '절체', '유혼', '귀혼', '화해', '절명']
const TABLE: [number, number, number | null, string][] = [
  [0, 4, 5, '卯 酉 辰巳 子 未申 午 丑寅 戌亥'],
  [1, 3, 4, '丑寅 辰巳 酉 戌亥 午 未申 卯 子'],
  [2, 2, 3, '戌亥 午 未申 丑寅 辰巳 酉 子 卯'],
  [3, 1, 2, '酉 卯 丑寅 未申 子 戌亥 辰巳 午'],
  [4, 0, 1, '辰巳 丑寅 卯 午 戌亥 子 酉 未申'],
  [5, 7, null, '未申 子 戌亥 酉 卯 丑寅 午 辰巳'],
  [6, 6, 7, '午 戌亥 子 辰巳 丑寅 卯 未申 酉'],
  [7, 5, 6, '子 未申 午 卯 酉 辰巳 戌亥 丑寅'],
]

const person = (year: number, month: number, day: number, gender: 'male' | 'female', timeZone = 'Asia/Seoul', longitude = 127) =>
  gdPerson(computeChart({ date: { year, month, day }, time: { hour: 9, minute: 31 }, timeZone, longitude, latitude: 37, gender, useTrueSolarTime: false, ziHourRule: 'next-day' } as ChartInput))
const place = { name: 'Seoul', latitude: 37.57, longitude: 126.98, timeZone: 'Asia/Seoul' }
const ctx = (year: number, month: number, day: number, purpose: string, p: DayCtx['person'], more: Partial<DayCtx> = {}): DayCtx => {
  const date = { year, month, day }
  return { date, iso: isoOf(date), weekday: new Date(Date.UTC(year, month - 1, day)).getUTCDay(), purpose: PURPOSES.find((x) => x.id === purpose)!, person: p, place, daytimeOnly: true, ...more } as DayCtx
}

describe('lucky days by age (생기복덕)', () => {
  it('matches the published table for every age from 1 to 90, men and women', () => {
    for (let age = 1; age <= 90; age++)
      for (const sex of ['male', 'female'] as const) {
        const row = TABLE.find(([m, w, girl]) => (sex === 'male' ? m === (age === 1 ? 0 : age % 8) : age < 8 ? girl === age : w === age % 8))!
        row[3].split(' ').forEach((signs, i) => {
          for (const b of signs) expect(ageDayAt(age, sex, b as Branch), `${sex} ${age} ${b}`).toBe(KINDS[i])
        })
      }
  })

  it('counts the age by the lunar year', () => {
    // 30 December 2026 is a 寅 day and 28 December a 子 day, both in lunar 2026.
    const testPerson = { year: 1994, month: 4, day: 15 }
    expect(ageDay(testPerson, 'male', 2026, '寅')).toBe('생기')
    expect(ageDay(testPerson, 'male', 2026, '子')).toBe('절명')
    const her = { year: 1990, month: 5, day: 5 }
    expect(ageDay(her, 'female', 2026, '子')).toBe('생기')
    expect(ageDay(her, 'female', 2026, '寅')).toBe('절명')
    // Born on 20 January 1990, before lunar New Year: a year older.
    expect(ageDay({ year: 1990, month: 1, day: 20 }, 'female', 2026, '子')).toBe(ageDayAt(38, 'female', '子'))
    expect(ageDay(testPerson, undefined, 2026, '寅')).toBeNull()
    expect(ageDay(testPerson, 'male', 1990, '寅')).toBeNull()
  })

  it('says so on Good days, in both languages, with the Korean word only as a note', () => {
    const testPerson = person(1994, 4, 15, 'male')
    const good = koreanDay(ctx(2026, 12, 30, 'wedding', testPerson, { plain: true }))
    expect(good.reasons.join()).toMatch(/lively day for your age/)
    const rest = koreanDay(ctx(2026, 12, 28, 'wedding', testPerson, { plain: true }))
    expect(rest.warnings.join()).toMatch(/rest day for your age/)
    for (const plain of [true, false]) {
      const th = koreanDay(ctx(2026, 12, 28, 'wedding', testPerson, { plain, lang: 'th' })).warnings.join()
      expect(th).toContain('วันพัก')
      expect(th).not.toMatch(/ตาย|絶/)
    }
    // Nobody chosen: nothing to count.
    expect(koreanDay(ctx(2026, 12, 30, 'wedding', null, { plain: true })).reasons.join()).not.toMatch(/for your age/)
  })

  it('moves a day by one step at most, and never makes it a day to avoid', () => {
    const rank: Record<Grade, number> = { Avoid: 0, Fair: 1, Good: 2, Excellent: 3 }
    // Two people alike in every way but the count: the sex changes nothing else in koreanDay.
    let moved = 0
    for (const purpose of ['any', 'wedding', 'move', 'contract', 'travel'])
      for (let y = 1960; y < 2010; y += 7) {
        const him = person(y, 6, 11, 'male')
        const without = { ...him, chart: { ...him.chart, input: { ...him.chart.input, gender: undefined } } } as unknown as typeof him
        for (let d = 1; d <= 31; d++) {
          const read = (p: typeof him): ArtDay => koreanDay(ctx(2027, 3, d, purpose, p))
          const [w, wo] = [read(him), read(without)]
          expect(Math.abs(rank[w.grade] - rank[wo.grade])).toBeLessThanOrEqual(1)
          if (wo.grade !== 'Avoid') expect(w.grade).not.toBe('Avoid')
          if (w.grade !== wo.grade) moved++
        }
      }
    expect(moved).toBeGreaterThan(50)
  })
})
