// Two people's year in Nine Star Ki (ROADMAP J91).
import { describe, expect, it } from 'vitest'
import { board, yearPeriod, type NineStarChart, type Star } from './ninestar.ts'
import { coupleYears, softened } from './couple.ts'
import { coupleNow } from './coupleWords.ts'

const who = (honmei: Star, getsumei: Star): NineStarChart => ({ honmei, getsumei, nichimei: 1, keisha: null, solarYear: 1994, birthBoard: board(honmei), monthBoard: board(getsumei) })
const DEC = { year: 2026, month: 12, day: 22 }

describe('the year for a couple', () => {
  const testPerson = who(6, 3)
  it('gives only directions good for both, by the rule for one person', () => {
    // docs/world-2026/core/japanese.md, rule B: stars 六 and 三 have NW and SW in 2026, and NW, W and SE in 2027.
    const [y26, y27] = coupleYears(testPerson, testPerson, DEC)
    expect([...y26.directions].sort()).toEqual(['NW', 'SW'])
    expect([...y27.directions].sort()).toEqual(['NW', 'SE', 'W'])
    for (const h of [1, 2, 3, 4, 5, 6, 7, 8, 9] as Star[]) {
      const other = who(h, 2)
      const status = (d: string) => yearPeriod(other, 2026).dirs.find((x) => x.palace === d)!.status
      for (const d of coupleYears(testPerson, other, DEC)[0].directions) expect(['best', 'good']).toContain(status(d))
    }
  })
  it('tells the next year only when it is near', () => {
    expect(coupleYears(testPerson, testPerson, { year: 2026, month: 7, day: 1 })).toHaveLength(1)
    const [now, next] = coupleYears(testPerson, testPerson, DEC)
    expect([now.until, next.from]).toEqual([{ year: 2027, month: 2, day: 3 }, { year: 2027, month: 2, day: 4 }])
    // January still belongs to the old year.
    expect(coupleYears(testPerson, testPerson, { year: 2027, month: 1, day: 10 })[0].until).toEqual({ year: 2027, month: 2, day: 3 })
  })
  it('takes the push out of a good year when the star is hit', () => {
    for (const h of [1, 2, 3, 4, 6, 7, 8, 9] as Star[])
      for (let y = 2026; y < 2038; y++) {
        const { a } = coupleYears(who(h, 1), testPerson, { year: y, month: 6, day: 1 })[0]
        if (a.hits.length) expect(a.kind).not.toBe('good')
      }
  })
  it('sees main stars that press and month stars that agree', () => {
    expect(softened(who(6, 3), who(3, 1))).toBe(true) // metal on wood; wood and water
    expect(softened(who(6, 3), who(3, 6))).toBe(false)
    expect(softened(who(6, 3), who(8, 1))).toBe(false) // main stars agree already
  })
  it('advises a couple to put off a move while either star is in the centre', () => {
    // Star six sits in the centre in 2030.
    const said = coupleNow({ name: 'Ann', chart: testPerson }, { name: 'Ben', chart: who(3, 6) }, 'love', { year: 2030, month: 6, day: 1 }, 'en').parts[0].lines
    expect(said).toContain('Leave moving home for another year if you can.')
    expect(said.join(' ')).not.toContain('pick a month')
  })
  it('reads the same whoever is named first, and never names a person without a name', () => {
    const other = who(3, 6)
    for (const lang of ['en', 'th'] as const) {
      const ab = coupleNow({ name: 'Ann', chart: testPerson }, { name: 'Ben', chart: other }, 'love', DEC, lang)
      const ba = coupleNow({ name: 'Ben', chart: other }, { name: 'Ann', chart: testPerson }, 'love', DEC, lang)
      expect(ab.parts.map((p) => p.lines[1])).toEqual(ba.parts.map((p) => p.lines[1]))
      expect(JSON.stringify([ab, ba])).not.toMatch(/undefined|null/)
    }
  })
})
