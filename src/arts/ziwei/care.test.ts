// The area that needs most care is the birth-year snag (化忌), everywhere in the reading (J70,
// docs/world-2026/core/ziwei-fengshui.md, W2 and rule 2).
import { describe, expect, it } from 'vitest'
import { computeChart } from '../../chart/engine/chart.ts'
import { PALACE_NAMES, ziweiChart, type PalaceName, type ZiweiChart } from './chart.ts'
import { areaScore, careArea, ziweiReading } from './reading.ts'
import { mod } from './stars.ts'
import { EN } from './words.ts'
import { TH } from './words.th.ts'

const today = new Date('2026-12-22T05:00:00Z')
const born = (year: number, month: number, day: number, hour: number, minute: number, gender: 'male' | 'female'): ZiweiChart =>
  ziweiChart(computeChart({ date: { year, month, day }, time: { hour, minute }, timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, gender, useTrueSolarTime: false, ziHourRule: 'next-day' }))!
const plain = (c: ZiweiChart, id: string, lang: 'en' | 'th' = 'en') => ziweiReading(c, today, lang).sections.find((s) => s.id === id)!.plain!
const care = (c: ZiweiChart) => plain(c, 'palaces')[1]

describe('the area that asks for most care', () => {
  it('is money for the woman of 1965, work for the woman of 2001, and close peers for the chart of 1994', () => {
    expect(care(born(1965, 8, 20, 23, 40, 'female'))).toMatch(/^The area that asks for most care is money\./)
    expect(care(born(2001, 6, 10, 14, 5, 'female'))).toMatch(/^The area that asks for most care is work and career\./)
    expect(care(born(1994, 4, 15, 9, 31, 'male'))).toMatch(/^The area that asks for most care is brothers, sisters and close peers\./)
  })

  it('is always the main life lesson, and never also a strong area, over 600 births', () => {
    const seen = { self: 0, helped: 0, second: 0, both: 0 }
    for (let i = 0; i < 600; i++) {
      const t = new Date(Date.UTC(1950, 0, 1) + i * 36.51 * 86400000)
      const c = born(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate(), (i * 7) % 24, (i * 13) % 60, i % 2 ? 'male' : 'female')
      const p = careArea(c)
      const area = EN.plainArea[p.name].area
      const [strong, need] = plain(c, 'palaces')
      const named = p.name === '命宮' ? EN.palaces.self : area
      expect(need).toContain(`asks for most care is ${named}`)
      expect(need.toLowerCase()).toContain(EN.plainCare(p.name).toLowerCase())
      expect(strong.split('. ')[0]).not.toContain(area)
      const lesson = plain(c, 'sihua')[2]
      const sameAsLuck = p.stars.some((s) => s.hua === '祿')
      expect(lesson).toContain(sameAsLuck ? 'The same area is also your main life lesson' : `main life lesson lies in ${area}`)
      expect(plain(c, 'advice')[1]).toContain(sameAsLuck ? `both in ${area}` : `With ${area}, go slowly`)
      const other = need.match(/Look after (.+) too: (.+)\.$/)
      if (other) {
        seen.second++
        const at = PALACE_NAMES.find((n) => EN.plainArea[n].area === other[1]) as PalaceName
        expect(at).not.toBe(p.name)
        // A reason of its own, from what is there; never the snag's sentence.
        expect(need).not.toContain(EN.plainCare(at))
        const there = c.palaces.find((x) => x.name === at)!
        const star = Object.keys(EN.palaces.strain).find((k) => EN.palaces.strain[k] === other[2])
        if (star) expect(there.stars.some((s) => s.name === star)).toBe(true)
        else expect([EN.palaces.weakMain, EN.palaces.strainHealth]).toContain(other[2])
      }
      if (p.name === '命宮') seen.self++
      if (need.includes('good help there')) seen.helped++
      if (sameAsLuck) seen.both++
      expect(plain(c, 'palaces', 'th')[1]).toContain(p.name === '命宮' ? TH.palaces.self : TH.plainArea[p.name].area)
    }
    for (const [k, n] of Object.entries(seen)) expect(n, k).toBeGreaterThan(0)
  })

  it('scores an empty palace by the stars opposite, at half their weight', () => {
    let borrowed = 0
    for (let y = 1960; y < 2000; y++) {
      const c = born(y, 5, 9, 10, 0, 'female')
      for (const p of c.palaces) {
        if (p.stars.some((s) => s.kind === 'main')) continue
        const alone = areaScore({ ...c, palaces: c.palaces.map((q) => (q.pos === mod(p.pos + 6) ? { ...q, stars: [] } : q)) }, p)
        const diff = areaScore(c, p) - alone
        expect(Math.abs(diff)).toBeLessThanOrEqual(2.5)
        if (diff) borrowed++
      }
    }
    expect(borrowed).toBeGreaterThan(0)
  })
})
