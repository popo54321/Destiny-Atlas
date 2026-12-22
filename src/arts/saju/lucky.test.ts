import { describe, expect, it } from 'vitest'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import { computeChart, type ChartInput } from '../../chart/engine/chart.ts'
import { BRANCH_INFO, STEM_INFO, type Element } from '../../core/ganzhi/index.ts'
import { ELEMENT_COLOURS } from '../bazi/lucky.ts'
import { dayPillar } from './almanac.ts'
import { sajuChart } from './chart.ts'
import { sajuLucky } from './lucky.ts'

const person = (year: number, month: number, day: number, hour = 9) =>
  gdPerson(computeChart({ date: { year, month, day }, time: { hour, minute: 31 }, timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' } as ChartInput))
const elementOf = (hex: string) => (Object.keys(ELEMENT_COLOURS) as Element[]).find((e) => ELEMENT_COLOURS[e].some((c) => c.hex === hex))

describe('Korean lucky colours', () => {
  it('takes them from the helping element, then its helper, and goes easy on the one against', () => {
    const p = person(1994, 4, 15)
    const y = sajuChart(p.chart).yongsin
    const l = sajuLucky.person(p)
    expect(l.rows.map((r) => elementOf(r.colours[0].hex))).toEqual([y.yongsin, y.huisin, y.gisin])
    expect(l.rows.map((r) => !!r.avoid)).toEqual([false, false, true])
    // Wood, then Water: the numbers and directions the reading names too.
    expect(l.rows[0].numbers).toEqual([3, 8])
    expect(l.basis.en).toContain('east, then north')
  })

  it('says why, only when Bazi puts another element first', () => {
    let said = 0
    for (let m = 1; m <= 12; m++)
      for (const y of [1971, 1984, 1996]) {
        const p = person(y, m, 9, (m * 5) % 24)
        const l = sajuLucky.person(p)
        expect(!!l.note).toBe(p.strength.favourable[0] !== sajuChart(p.chart).yongsin.yongsin)
        if (l.note) said++
      }
    expect(said).toBeGreaterThan(0)
  })

  it('names for a day the one of the two that the day does not bring', () => {
    const p = person(1994, 4, 15)
    const { yongsin, huisin } = sajuChart(p.chart).yongsin
    for (let d = 1; d <= 30; d++) {
      const { stem, branch } = dayPillar(2026, 12, d)
      const brings = [STEM_INFO[stem].element, BRANCH_INFO[branch].element]
      const wear = elementOf(sajuLucky.day({ year: 2026, month: 12, day: d }, 1, p)!.rows[0].colours[0].hex)
      expect(wear, String(d)).toBe(brings.includes(yongsin) && !brings.includes(huisin) ? huisin : yongsin)
    }
    expect(sajuLucky.day({ year: 2026, month: 12, day: 1 }, 1, null)).toBeNull()
  })
})
