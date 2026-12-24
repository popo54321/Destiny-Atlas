// Trips and moves (docs/world-2026/core/japanese.md, rules D and E), for the birth the research worked
// through by hand: Bangkok, 15 April 1994, stars six and three.
import { describe, expect, it, vi } from 'vitest'
import { renderToString } from 'react-dom/server'
import { computeChart } from '../../../chart/engine/chart.ts'
import { nineStarYaMonth } from '../yearAhead.ts'
import { YA_WORDS } from '../../../yearahead/words.ts'
import { nineStarReading } from '../reading.ts'
import { lowerTone, periodEnd, starHits, visitor } from '../hits.ts'
import { boardsOn, monthPeriod, nineStarChart, yearPeriod, type NineStarChart, type YMD } from '../ninestar.ts'
import { bearing, kmBetween, sideOf, sidesOf } from './bearing.ts'
import { bestWindows, daysAhead, goodSides, levelOf, moveMonths, planTrip, townsTowards } from './plan.ts'
import { TOWNS, homeTown } from './towns.ts'
import TripPlanner from './TripPlanner.tsx'

let lang: 'en' | 'th' = 'en'
vi.mock('../../../i18n/lang.ts', async (orig) => {
  const real = await orig<typeof import('../../../i18n/lang.ts')>()
  return { ...real, useLang: () => [lang, real.setLang] as const }
})

const born = (year: number, month: number, day: number): NineStarChart =>
  nineStarChart(computeChart({ date: { year, month, day }, time: { hour: 9, minute: 31 }, timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' }))
const testPerson = born(1994, 4, 15)
const TODAY: YMD = { year: 2026, month: 12, day: 22 }
const town = (id: string) => TOWNS.find((t) => t.id === id)!
const at = (d: YMD) => `${d.year}-${d.month}-${d.day}`
const bangkok = town('Bangkok')

describe('which way a trip runs', () => {
  it('uses the shortest line over the globe and true north', () => {
    // The research: Tokyo starts at about 51° from Bangkok, Naha at about 60°.
    expect(bearing(bangkok, town('Tokyo'))).toBeCloseTo(51, 0)
    expect(Math.round(bearing(bangkok, town('Okinawa')))).toBe(60)
    expect(kmBetween(bangkok, town('Tokyo'))).toBeGreaterThan(4500)
    expect(kmBetween(bangkok, town('Tokyo'))).toBeLessThan(4700)
  })
  it('gives 30° to the four sides and 60° to the corners', () => {
    expect([345, 0, 14.9, 15, 74.9, 75, 104.9, 105, 165, 195, 255, 285, 344.9].map(sideOf)).toEqual(['N', 'N', 'N', 'NE', 'NE', 'E', 'E', 'SE', 'S', 'SW', 'W', 'NW', 'NW'])
  })
  it('names both directions close to a line', () => {
    expect(sidesOf(bangkok, town('Chiang Mai'))).toEqual(['NW', 'N'])
    expect(sidesOf(bangkok, town('Khon Kaen'))).toEqual(['NE'])
    for (const id of ['Tokyo', 'Osaka', 'Sapporo', 'Okinawa', 'Fukuoka']) expect(sidesOf(bangkok, town(id))).toEqual(['NE'])
  })
})

describe('the towns', () => {
  it('has a town for each of the 77 provinces and the holiday spots, each once and in Thai', () => {
    const th = TOWNS.filter((t) => !t.abroad)
    expect(th.length).toBe(83)
    expect(new Set(TOWNS.map((t) => t.id)).size).toBe(TOWNS.length)
    expect(new Set(TOWNS.map((t) => t.th)).size).toBe(TOWNS.length)
    for (const t of TOWNS) expect(t.th).toMatch(/^[฀-๿ ()]+$/)
    // All of Thailand lies inside these lines.
    for (const t of th) expect(t.latitude > 5.6 && t.latitude < 20.5 && t.longitude > 97.3 && t.longitude < 105.7, t.id).toBe(true)
  })
  it('finds the birth place in the list, or keeps it under its own name', () => {
    expect(homeTown({ name: 'Bangkok', latitude: 13.75, longitude: 100.5 })?.id).toBe('Bangkok')
    expect(homeTown({ name: 'Reykjavik', latitude: 64.15, longitude: -21.94 })).toEqual({ id: 'Reykjavik', th: 'Reykjavik', latitude: 64.15, longitude: -21.94 })
    expect(homeTown({ name: 'Somewhere' })).toBeNull()
  })
})

describe('which board counts', () => {
  it('goes by nights and distance, the bigger of the two', () => {
    expect(levelOf('day', 100)).toBe('day')
    expect(levelOf('day', 199)).toBe('day')
    expect(levelOf('day', 200)).toBe('month')
    expect(levelOf('short', 100)).toBe('month')
    expect(levelOf('short', 500)).toBe('year')
    expect(levelOf('long', 50)).toBe('year')
    expect(levelOf('move', 5)).toBe('move')
  })
})

describe('when to go', () => {
  it('finds the days the research worked out by hand, when year, month and day all agree', () => {
    const ahead = daysAhead(testPerson, TODAY, 'year')
    const se = planTrip(ahead, 'year', ['SE'])
    const april = se.windows.find((w) => w.from.month === 4)!
    expect([april.state, at(april.from), at(april.to)]).toEqual(['good', '2027-4-5', '2027-5-5'])
    expect(april.days.map(at)).toEqual(['2027-4-5', '2027-4-10', '2027-4-11'])
    const nw = planTrip(ahead, 'year', ['NW'])
    expect(nw.windows.find((w) => w.from.month === 6)!.days.slice(0, 2).map(at)).toEqual(['2027-6-13', '2027-6-14'])
    // Nothing earlier is good both ways: the westward days of February face his month star.
    expect(planTrip(ahead, 'year', ['W']).windows.find((w) => w.from.month === 2)!.state).toBe('care')
  })
  it('says when 2027 turns against Japan from Bangkok, for everyone, and which months are clear', () => {
    for (const c of [testPerson, born(1988, 8, 20), born(1950, 8, 8), born(1985, 12, 25)]) {
      const p = planTrip(daysAhead(c, { year: 2027, month: 2, day: 4 }, 'year'), 'year', ['NE'])
      expect(p.windows[0].why).toContain('歳破')
      expect(p.windows.filter((w) => w.from.year === 2027).every((w) => w.state === 'care')).toBe(true)
    }
    const p = planTrip(daysAhead(testPerson, TODAY, 'year'), 'year', ['NE'])
    expect(at(p.turns!.from)).toBe('2027-2-4')
    expect(bestWindows(p, 4)).toMatchObject({ kind: 'fine', windows: [{ yearAgainst: false, monthClear: true }] })
    const later = planTrip(daysAhead(testPerson, { year: 2027, month: 2, day: 4 }, 'year'), 'year', ['NE'])
    const clear = bestWindows(later, 9)
    expect(clear.kind).toBe('care')
    expect(clear.windows.length).toBeGreaterThan(2)
    expect(clear.windows.every((w) => w.monthClear)).toBe(true)
  })
  it('takes the worse of two directions near a line', () => {
    const ahead = daysAhead(testPerson, TODAY, 'month')
    const both = planTrip(ahead, 'month', ['N', 'NW']).windows
    const n = planTrip(ahead, 'month', ['N']).windows
    const nw = planTrip(ahead, 'month', ['NW']).windows
    both.forEach((w, i) => expect(w.state === 'good').toBe(n[i].state === 'good' && nw[i].state === 'good'))
  })
  it('wants a good year and a good month for a move, and none in a centre year', () => {
    for (const m of moveMonths(testPerson, { year: 2026, month: 11 }, 12))
      for (const s of m.sides) for (const per of [yearPeriod(testPerson, m.year), monthPeriod(testPerson, m.year, m.month)]) expect(per.dirs.find((d) => d.palace === s)!.status).toMatch(/best|good/)
    // Star six sits in the centre in 2030.
    expect(yearPeriod(testPerson, 2030).mine).toBe('C')
    expect(moveMonths(testPerson, { year: 2030, month: 1 }, 12)).toEqual([])
    const p = planTrip(daysAhead(testPerson, { year: 2030, month: 6, day: 1 }, 'move'), 'move', ['SE'])
    expect(at(p.centreUntil!)).toBe('2031-2-4')
    expect(p.windows.filter((w) => w.from.year === 2030).some((w) => w.state === 'good')).toBe(false)
  })
  it('names good directions soonest first, with towns in reach', () => {
    const first = goodSides(testPerson, TODAY, 'long').map((p) => p.sides[0])
    expect(first).toEqual(['SE', 'NW', 'W'])
    const near = townsTowards(bangkok, TOWNS, 'SE', 'day', 9)
    expect(near.map((t) => t.id)).toContain('Pattaya')
    expect(near.every((t) => kmBetween(bangkok, t) < 200)).toBe(true)
  })
})

describe('what lands on your own star', () => {
  it('finds the hits and the visitor of the examples', () => {
    expect(starHits(yearPeriod(testPerson, 2026))).toEqual(['outside', 'clash'])
    expect(starHits(yearPeriod(testPerson, 2027))).toEqual([])
    // Published: star eight in a year of one has star four in its home, the north-east. The research's sum: star six in 2027 has star one.
    const eight = born(1992, 6, 1)
    expect(eight.honmei).toBe(8)
    expect(visitor(yearPeriod(eight, 2026), eight)).toBe(4)
    expect(visitor(yearPeriod(testPerson, 2027), testPerson)).toBe(1)
  })
  it('ends each spell on the day the next board starts', () => {
    expect(at(periodEnd(yearPeriod(testPerson, 2026)))).toBe('2027-2-4')
    for (let m = 1; m <= 12; m++) {
      const end = periodEnd(monthPeriod(testPerson, 2027, m))
      expect(boardsOn(end)).toMatchObject({ year: m === 12 ? 2028 : 2027, month: (m % 12) + 1 })
    }
  })
  it('drops the tone a step and says so in the reading and the year ahead, with no word of illness or accident', () => {
    expect([lowerTone('favourable', ['clash']), lowerTone('mixed', ['outside']), lowerTone('challenging', ['clash']), lowerTone('favourable', [])]).toEqual(['mixed', 'challenging', 'challenging', 'favourable'])
    for (const l of ['en', 'th'] as const) {
      const r = nineStarReading(testPerson, new Date('2026-12-22T00:00:00Z'), l)
      const year = r.sections.find((s) => s.id === 'year')!
      expect(year.plain!.join(' ')).toContain(l === 'en' ? 'get promises in writing' : 'ตกลงอะไรให้เขียนไว้')
      expect(year.plain!.join(' ')).toContain(l === 'en' ? '4 February 2027' : '4 กุมภาพันธ์ 2570')
      expect(year.plain!.join(' ')).not.toMatch(/[一-鿿]/)
      expect(year.paragraphs.join(' ')).toContain('暗剣殺')
      // June 2027: the month's board has both on star six.
      const m = nineStarYaMonth({ nineStar: testPerson } as never, { mid: Date.UTC(2027, 5, 15) } as never, YA_WORDS[l])!
      expect(m.text).toContain(l === 'en' ? 'lifts on 7 Jul 2027' : '7 ก.ค. 2570')
      expect(`${year.plain!.join(' ')} ${m.text}`).not.toMatch(/\b(ill|illness|accident|death|die|sick)\b|ป่วย|อุบัติเหตุ|ตาย|เสียชีวิต/i)
    }
  })
})

describe('the planner on the page', () => {
  it('opens on good directions from the birth place, in either language, without saving anything', () => {
    for (const l of ['en', 'th'] as const) {
      lang = l
      const html = renderToString(<TripPlanner chart={testPerson} birthPlace={{ name: 'Bangkok', latitude: 13.75, longitude: 100.5 }} />)
      expect(html).not.toMatch(/undefined|NaN/)
      expect(html).toContain(l === 'en' ? 'Where you live now' : 'ตอนนี้อยู่ที่ไหน')
      expect(html).toContain(l === 'en' ? 'Good directions for one to three nights' : 'ทิศที่ดีสำหรับค้าง 1 ถึง 3 คืน')
      // The Thai page has no English words but the source's name.
      if (l === 'th') expect(html.replace(/<[^>]*>/g, ' ').replace(/GeoNames|CC BY|\bAI\b|Claude|ChatGPT|Gemini/g, '')).not.toMatch(/[A-Za-z]{3,}/)
    }
    lang = 'en'
    expect(renderToString(<TripPlanner chart={testPerson} birthPlace={{}} />)).toContain('Choose the town you live in first.')
  })
})
