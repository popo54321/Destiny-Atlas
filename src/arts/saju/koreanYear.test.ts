import { describe, expect, it } from 'vitest'
import { BRANCHES, type Branch } from '../../core/ganzhi/index.ts'
import { animalYear, carefulYears, sidesToLeave, yearSign } from './koreanYear.ts'

describe('the three careful years (삼재)', () => {
  it('follows the table by birth animal', () => {
    const next: [string, number][] = [['巳酉丑', 2031], ['申子辰', 2034], ['亥卯未', 2025], ['寅午戌', 2028]]
    for (const [signs, from] of next) for (const b of signs) expect(carefulYears(b as Branch, 2026), b).toMatchObject({ from, to: from + 2, now: from === 2025 ? 1 : null })
  })
  it('gives the dates in Korean time, and moves on when they are over', () => {
    expect(carefulYears('卯', 2026)).toMatchObject({ start: { year: 2025, month: 2, day: 3 }, end: { year: 2028, month: 2, day: 3 } })
    expect(carefulYears('卯', 2027).now).toBe(2)
    expect(carefulYears('卯', 2028)).toMatchObject({ from: 2037, now: null })
  })
})

describe('the year by birth animal', () => {
  it('reads 2027, a Goat year, as the research table does', () => {
    const got = Object.fromEntries(BRANCHES.map((b) => [b, animalYear(b, 2027)]))
    expect(yearSign(2027)).toBe('未')
    expect(got).toEqual({ 午: 'friends', 亥: 'team', 卯: 'team', 未: 'own', 丑: 'moves', 子: 'mixups', 戌: 'papers', 寅: 'steady', 辰: 'steady', 巳: 'steady', 申: 'steady', 酉: 'steady' })
  })
  it('calls a year of your own sign your own, even a sign that rubs against itself', () => {
    expect(animalYear('午', 2026)).toBe('own')
  })
})

describe('sides of the home to leave alone', () => {
  it('follows both tables', () => {
    expect(sidesToLeave(2026)).toEqual(['east', 'north'])
    expect(sidesToLeave(2027)).toEqual(['east', 'west'])
    const general: Record<string, string> = { 寅卯辰: 'north', 巳午未: 'east', 申酉戌: 'south', 亥子丑: 'west' }
    const three: Record<string, string> = { 申子辰: 'south', 亥卯未: 'west', 寅午戌: 'north', 巳酉丑: 'east' }
    const of = (t: Record<string, string>, b: string) => t[Object.keys(t).find((k) => k.includes(b))!]
    for (let y = 2024; y < 2036; y++) expect(sidesToLeave(y), String(y)).toEqual([...new Set([of(general, yearSign(y)), of(three, yearSign(y))])])
  })
})
