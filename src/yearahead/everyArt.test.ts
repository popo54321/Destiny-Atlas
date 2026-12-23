// Year ahead for every art (ROADMAP J36): months and dates from each art's own method, checked by
// hand or against an opened source (named beside each check).
import { beforeAll, describe, expect, it } from 'vitest'
import * as S from 'suriyayatra'
import { loadArts } from '../arts/load.ts'
import { ORDER } from '../arts/registry.ts'
import { monthFacts } from '../arts/flyingstars/yearAhead.ts'
import { monthOverlay } from '../arts/flyingstars/flyingstars.ts'
import { sajuChart } from '../arts/saju/chart.ts'
import { pillarMeets, seun } from '../arts/saju/daeun.ts'
import { thaiChart } from '../arts/thai/thai.ts'
import { periodTone } from '../arts/thai/chapter.ts'
import { thaiPeriods } from '../arts/thai/yearAhead.ts'
import { exactTransits, transits } from '../arts/western/western.ts'
import { pointLon } from '../astro/ephemeris.ts'
import { gdPerson } from '../calendar/gooddays/person.ts'
import { computeChart } from '../chart/engine/chart.ts'
import { msOf, ymdOf } from './dates.ts'
import { yearAhead } from './yearAhead.ts'

const base = { timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, useTrueSolarTime: false, ziHourRule: 'next-day' as const }
const person = (year: number, month: number, day: number, time: { hour: number; minute: number } | undefined = { hour: 9, minute: 31 }, gender: 'male' | 'female' = 'male') => gdPerson(computeChart({ ...base, date: { year, month, day }, time, gender }), 'x')
const p = person(1994, 4, 15)
const START = { year: 2026, month: 12 }
const ya = yearAhead(p, START)
const month = (art: string, y: number, m: number) => ya.months.find((x) => x.year === y && x.month === m)!.arts.find((a) => a.art === art)!
const events = (art: string) => ya.events.filter((e) => e.art === art)

/** Mahabote and the Tibetan art read the whole year and leave the months (their pages.test.ts hold the years). */
const MONTHLY = ORDER.yearAhead.filter((art) => art !== 'mahabote' && art !== 'tibetan')

describe('every art that reads the year has twelve months', () => {
  it('with a birth time', () => {
    for (const art of MONTHLY) for (const m of ya.months) expect(m.arts.some((a) => a.art === art && a.title && a.term), `${art} ${m.label}`).toBe(true)
  })
  it('without one, only Thai and Zi Wei stay out', () => {
    const none = yearAhead(gdPerson(computeChart({ ...base, date: { year: 1994, month: 4, day: 15 }, time: null, gender: 'male' }), 'x'), START)
    for (const m of none.months) expect(MONTHLY.filter((art) => !m.arts.some((a) => a.art === art)).sort()).toEqual(['thai', 'ziwei'])
  })
})

describe('Korean Saju months (월운)', () => {
  it('read the month pillar by the year’s own rule', () => {
    const c = sajuChart(p.chart)
    const [y] = seun(c, 2027, 1)
    expect(pillarMeets(c, y.stem, y.branch)).toEqual({ stem: y.stem, branch: y.branch, stemGod: y.stemGod, branchGod: y.branchGod, verdict: y.verdict, relations: y.relations, links: y.links })
  })
  it('壬寅 (from 4 February 2027) is this person’s good month: 희신 water over 용신 wood (docs/audit-2026-12/korean.md)', () => {
    const m = month('saju', 2027, 2)
    expect(m.term).toBe('월운 (月運) 壬寅, from about 4 Feb')
    expect(m.tone).toBe('good')
    expect(m.text).toContain('water energy')
  })
  it('December 2026 begins on the 7th, as kr.fateup.com gives it', () => {
    expect(month('saju', 2026, 12).term).toContain('庚子, from about 7 Dec')
  })
  it('are not all good or all hard', () => {
    const tally = { good: 0, mixed: 0, hard: 0, neutral: 0 }
    for (let i = 0; i < 12; i++) for (const m of yearAhead(person(1960 + i * 4, 1 + i, 3 + i * 2), { year: 2027, month: 1 }).months) tally[m.arts.find((a) => a.art === 'saju')!.tone]++
    for (const t of ['good', 'mixed', 'hard'] as const) expect(tally[t], t).toBeGreaterThan(14)
  })
})

describe('Feng shui months', () => {
  it('use the published boards: 5 in the middle from May 2026 (masterseanchan.com), 1 with 5 in the south for September 2026', () => {
    expect(monthOverlay(2026, 4).center).toBe(5)
    expect(monthFacts(p, msOf({ year: 2026, month: 5, day: 15 })).centre).toBe(5)
    const sep = monthFacts(p, msOf({ year: 2026, month: 9, day: 15 }))
    expect(sep).toMatchObject({ centre: 1, five: 'S', two: 'NW', yearFive: 'S', from: { year: 2026, month: 9, day: 7 } })
  })
  it('never send anyone to a part that is to be left quiet', () => {
    for (let k = 0; k < 60; k++) {
      const f = monthFacts(p, msOf({ year: 2026 + Math.floor(k / 12), month: (k % 12) + 1, day: 15 }))
      expect([f.five, f.two, f.yearFive, 'C']).not.toContain(f.best?.palace)
    }
  })
  it('rate nothing, so they do not count in the combined mark', () => {
    for (const m of ya.months) expect(m.arts.find((a) => a.art === 'flyingstars')).toMatchObject({ tone: 'neutral' })
    expect(month('flyingstars', 2027, 3).topics).toBeUndefined()
  })
  it('mark the turn of the year', () => {
    expect(events('flyingstars')).toHaveLength(1)
    expect(events('flyingstars')[0]).toMatchObject({ date: { year: 2027, month: 2, day: 4 }, title: 'A new feng shui year begins: keep the north side quiet' })
  })
})

describe('Thai months (อนุทักษา) and the yearly wheel (ทักษาจร)', () => {
  const c = thaiChart(p.chart, new Date(msOf({ year: 2026, month: 12, day: 22 })))
  it('eight periods run in the ทักษา order from one birthday to the next, with no gap', () => {
    const all = thaiPeriods(p, c, msOf({ year: 2026, month: 6, day: 1 }), msOf({ year: 2028, month: 6, day: 1 }))
    all.forEach((x, i) => {
      if (!i) return
      expect(x.start).toBe(all[i - 1].end)
      const ring = S.TAKSA_ORDER
      // A new year may start anywhere; inside a year the order holds.
      if (ymdOf(x.start).month !== 4) expect(x.planet).toBe(ring[(ring.indexOf(all[i - 1].planet) + 1) % 8])
    })
  })
  it('the mark is the planet’s place in the birth ทักษา', () => {
    expect(['ศรี', 'เดช', 'มนตรี', 'กาลกิณี', 'บริวาร'].map((x) => periodTone(x as S.TaksaPlace))).toEqual(['good', 'good', 'good', 'hard', 'mixed'])
    // Born on a Friday: Rahu is กาลกิณี, and Rahu's period fills July 2027.
    expect(c.taksa['กาลกิณี']).toBe(8)
    expect(month('thai', 2027, 7)).toMatchObject({ tone: 'hard' })
  })
  it('running age 33: Mercury leads, Rahu is ศรี and Mars กาลกิณี (docs/audit-2026-12/thai.md)', () => {
    expect(c.taksaYear).toMatchObject({ age: 33, planet: 4, places: { ศรี: 8, กาลกิณี: 3 } })
  })
  it('a count that ends in the middle gives Jupiter, never Rahu (sana-anong5.blogspot.com 2015/11, ตำราพื้นฐาน p. 28-29)', () => {
    // Friday-born, running age 39: the count of 3 from Venus passes the Sun and ends in the middle.
    const e = yearAhead(p, { year: 2032, month: 1 }).events.find((x) => x.art === 'thai' && x.term.includes('ทักษาจร'))!
    expect(S.taksaTransitYear(6, 39)).toMatchObject({ landed: 9, planet: 5 })
    expect(e.term).toContain('running age 39: Jupiter')
    expect(e.title).toContain('growth, learning')
  })
  it('the planet of the years changes on its own date', () => {
    // 42 years old on 15 April 2036 by the 360-day count: Mars follows the Moon (docs/audit-2026-12/thai.md).
    const r = c.mahaRound.find((x) => x.start.year > 2027)!
    const e = yearAhead(p, { year: r.start.year, month: 1 }).events.find((x) => x.art === 'thai' && x.term.includes('ดาวเสวยอายุ'))
    expect(e?.date).toEqual(r.start)
  })
})

describe('Hindu months with Jupiter and Saturn from the Moon', () => {
  it('Sade Sati begins on 3 June 2027 and Jupiter moves on 25 January and 26 June (docs/audit-2026-12/vedic.md)', () => {
    const on = events('vedic').map((e) => `${e.date.year}-${e.date.month}-${e.date.day} ${e.term.split(':')[0]}`)
    expect(on).toContain('2027-6-3 Sade Sati')
    expect(on.filter((x) => x.includes('Jupiter enters')).slice(0, 2).map((x) => x.split(' ')[0])).toEqual(['2027-1-25', '2027-6-26'])
  })
  it('the months say so from then on', () => {
    expect(month('vedic', 2027, 5).text).not.toContain('slower years')
    expect(month('vedic', 2027, 6).text).toContain('seven slower years')
  })
})

describe('Western dates', () => {
  it('an exact transit is exact: the planet is within an arc minute of the angle', () => {
    const at = new Date(msOf({ year: 2027, month: 1, day: 15 }))
    const hit = transits(p.western!, at).find((a) => a.a === 'Jupiter' && a.b === 'Sun')!
    const [d] = exactTransits(p.western!, hit, msOf({ year: 2027, month: 1, day: 1 }), msOf({ year: 2027, month: 2, day: 1 }))
    const sun = p.western!.planets.find((x) => x.key === 'Sun')!.lon
    const gap = Math.abs(((pointLon('Jupiter', d) - sun + 540) % 360) - 180)
    expect(Math.abs(gap - 120)).toBeLessThan(1 / 60)
  })
})

describe('every art reads the year for anyone, from any month', () => {
  // Any error an art hides fails the test (testSetup.ts).
  beforeAll(async () => await loadArts(ORDER.yearAhead))
  const births: [string, ReturnType<typeof person>][] = [
    ['an ordinary birth', p],
    ['29 February', person(2000, 2, 29, { hour: 9, minute: 0 })],
    ['29 February with no time known', gdPerson(computeChart({ ...base, date: { year: 1996, month: 2, day: 29 }, time: null, gender: 'female' }), 'x')],
    ['just before the Thai year turns', person(1994, 4, 15, { hour: 23, minute: 59 }, 'female')],
    ['the turn of the Chinese year', person(1985, 2, 4, { hour: 0, minute: 5 }, 'female')],
    ['New Year’s Eve', person(1975, 12, 31, { hour: 23, minute: 30 })],
    ['a birth in New York on the day the clocks change', gdPerson(computeChart({ ...base, timeZone: 'America/New_York', longitude: -74, latitude: 40.7, date: { year: 1990, month: 4, day: 1 }, time: { hour: 2, minute: 30 }, gender: 'male' }), 'x')],
    ['an old birth', person(1901, 1, 1, { hour: 5, minute: 0 })],
    ['a baby born this month', person(2026, 12, 15, { hour: 10, minute: 0 })],
  ]
  it.each(births)('%s', (_, who) => {
    // Start months from January 2026 to October 2030, three apart. Thai reads them all, the other arts each January.
    for (let k = 0; k < 60; k += 3) {
      const start = { year: 2026 + Math.floor(k / 12), month: (k % 12) + 1 }
      const own = k % 12 ? (['thai'] as const) : ORDER.yearAhead
      const year = yearAhead(who, start, 12, 'en', null, own)
      if (who.timeKnown && start.year > who.birth.year) for (const m of year.months) expect(m.arts.some((a) => a.art === 'thai'), `thai ${m.label}`).toBe(true)
    }
  })
  it.each([[2027, 3], [2028, 3]])('Thai has its twelve months from March %i', (year, month) => {
    const { months } = yearAhead(p, { year, month }, 12, 'en', null, ['thai'])
    expect(months.map((m) => m.arts.length)).toEqual(Array(12).fill(1))
  })
  it('tells a Mercury retrograde over New Year once', () => {
    const retro = yearAhead(p, { year: 2029, month: 11 }, 12, 'en', null, ['western']).events.filter((e) => e.date.year === 2029 && e.date.month === 12 && /Mercury/.test(e.title + e.term))
    expect(retro).toHaveLength(1)
  })
})
