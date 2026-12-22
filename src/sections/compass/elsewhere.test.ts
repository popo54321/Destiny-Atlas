// What other peoples say of a direction (ROADMAP J106): the side a bearing falls in, the two customs that move
// with the year and the Moon, and the wording rules.
import { describe, expect, it } from 'vitest'
import { OTHER_DIRECTIONS, SIDES, ehoSide, sideOf, sonSide } from './elsewhere.ts'
import type { DirectionCustom } from './elsewhereTypes.ts'
import WORLD from './world.ts'

const ALL: DirectionCustom[] = [...OTHER_DIRECTIONS, ...WORLD.directions]
const d = (year: number, month: number, day: number) => ({ year, month, day })

describe('the sides', () => {
  it('are 45° each, with the north on both ends of the circle', () => {
    expect([0, 22.4, 22.5, 90, 157.5, 180, 337.4, 337.5, 359.5, 360, -10].map(sideOf)).toEqual(['N', 'N', 'NE', 'E', 'S', 'S', 'NW', 'N', 'N', 'N', 'N'])
  })
  it('gives Japan’s direction of the year: south-south-east in 2026, north-north-west in 2027', () => {
    expect(ehoSide(d(2026, 12, 22))).toHaveProperty('S.en', expect.stringContaining('south-south-east'))
    expect(ehoSide(d(2027, 1, 1))).toHaveProperty('N.en', expect.stringContaining('north-north-west'))
    expect(ehoSide(d(2029, 5, 5))).toHaveProperty('E')
  })
  it('gives Korea’s side by the lunar day', () => {
    // 17 February 2026 was the first day of the lunar year.
    const at = (n: number) => Object.keys(sonSide({ ...d(2026, 2, 16 + n) }))
    expect([1, 2, 3, 4, 5, 6, 7, 8].map((n) => at(n)[0])).toEqual(['E', 'E', 'S', 'S', 'W', 'W', 'N', 'N'])
    expect(at(9)).toEqual([])
    expect(at(10)).toEqual([])
    expect(at(11)).toEqual(['E'])
  })
})

describe('the customs', () => {
  it('have an id, a people, sources and both languages', () => {
    expect(new Set(ALL.map((x) => x.id)).size).toBe(ALL.length)
    for (const x of ALL) {
      expect(x.origins.length, x.id).toBeGreaterThan(0)
      for (const s of x.sources) expect(s.url, x.id).toMatch(/^https:\/\//)
      const at = typeof x.at === 'function' ? x.at(d(2026, 2, 17)) : x.at
      for (const p of [x.names, x.says, ...(x.note ? [x.note] : []), ...Object.values(at)]) {
        expect(p.en.trim(), x.id).toBeTruthy()
        expect(p.th, x.id).toMatch(/[฀-๿]/)
        expect(p.th, x.id).not.toMatch(/[A-Za-z]|—|ๆ[ก-๙]/)
        expect(`${p.en} ${p.th}`, x.id).not.toMatch(/death|die\b|decay|pray|ความตาย|ละหมาด|โชคร้าย/i)
      }
    }
  })
  it('of nine Balinese and eight Indian guardians and eight Burmese days leave no side out', () => {
    for (const id of ['bali-nine-guardians', 'india-guardians', 'burma-day-corners']) expect(Object.keys(ALL.find((x) => x.id === id)!.at).sort(), id).toEqual([...SIDES].sort())
  })
})
