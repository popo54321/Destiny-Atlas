// กราฟชีวิต (ROADMAP J79) against a published worked example.
import { describe, expect, it } from 'vitest'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { chartFor } from '../../people/personChart.ts'
import { boxOfAge, levelOf, lifeGraph, lifeNumbers, pointsTo } from './lifeGraph.ts'
import { LIFE_PARTS, LIFE_WORDS } from './lifeGraphText.ts'

const d = (year: number, month: number, day: number) => ({ year, month, day })
const at = (date: string, time: string, today = d(2026, 12, 22)) => lifeGraph(chartFor({ ...DEFAULT_FORM, date, time, timeUnknown: false }).chart!, today)

describe('กราฟชีวิต', () => {
  it('gives the published example', () => {
    // LoveHoro: 23 October 2522, Tuesday, month 12, มะแม.
    expect(lifeNumbers(3, 12, 8)).toEqual([11, 2, 5, 8, 11, 7, 10, 10, 12, 2, 4, 6])
    expect(at('1979-10-23', '16:55').numbers).toEqual([11, 2, 5, 8, 11, 7, 10, 10, 12, 2, 4, 6])
  })
  it('counts a birth before 06:00 as the day before', () => {
    expect(at('1979-10-24', '05:30')).toMatchObject({ dayBefore: true, numbers: at('1979-10-23', '16:55').numbers })
    expect(at('1979-10-24', '06:00').numbers).not.toEqual(at('1979-10-23', '16:55').numbers)
  })
  it('puts the running age in its part, changing on the birthday', () => {
    expect([1, 2, 12, 13, 47].map(boxOfAge)).toEqual([0, 1, 11, 0, 10])
    // LoveHoro's own example is this birthday: 46 full years the day before, 47 on it.
    expect(at('1979-10-23', '16:55', d(2026, 10, 22))).toMatchObject({ age: 47, now: 10 })
    expect(at('1979-10-23', '16:55', d(2026, 10, 23))).toMatchObject({ age: 48, now: 11 })
  })
  it('points a number to box 13 − n', () => {
    // hora.in.th: วาสนา with 11 points to ทรัพย์.
    expect(LIFE_PARTS[pointsTo(11)].term).toBe('ทรัพย์')
    expect([pointsTo(1), pointsTo(12)]).toEqual([11, 0])
  })
  it('has a strong part and a weak part for every birth, never the same one', () => {
    for (let w = 1; w <= 7; w++)
      for (let m = 1; m <= 12; m++)
        for (let a = 1; a <= 12; a++) {
          const levels = lifeNumbers(w, m, a).map(levelOf)
          expect(levels, `${w} ${m} ${a}`).toContain('high')
          expect(levels, `${w} ${m} ${a}`).toContain('low')
        }
  })
  it('reads kindly, in both languages', () => {
    expect(LIFE_PARTS).toHaveLength(12)
    for (const p of LIFE_PARTS)
      for (const x of [p.name, p.high, p.middle, p.low]) {
        expect(x.en).toBeTruthy()
        expect(x.th).not.toMatch(/[A-Za-z,—]|ตาย|เจ็บ|ป่วย|นรก|อุบัติเหตุ/)
        expect(x.en).not.toMatch(/death|illness|hell|accident/i)
      }
    expect(JSON.stringify(LIFE_WORDS)).not.toMatch(/นรก|hell/)
  })
})
