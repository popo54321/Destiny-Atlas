// ROADMAP J78: one conclusion for each planet, ดาวเสวยอายุ and ดาวแทรก for the person, and the same
// birth by ลาหิรี. The three births and what they must give are in docs/world-2026/core/thai.md,
// parts 5 and 6.
import { describe, expect, it } from 'vitest'
import { renderToString } from 'react-dom/server'
import { computeChart } from '../../chart/engine/chart.ts'
import type { Lang } from '../../i18n/lang.ts'
import { siderealAscendant } from '../vedic/vedic.ts'
import { STRENGTH, changeSoon, periodTone, placeOf, stretches, timeLeft } from './chapter.ts'
import { DEEPER_WORDS } from './deeperWords.ts'
import { otherSites } from './otherSites.ts'
import { thaiReading } from './reading.ts'
import ThaiView from './ThaiView.tsx'
import { S, thaiChart } from './thai.ts'
import { thaiSubjects } from './subjects.ts'
import { groundOf, partsOfLife, verdictOf, weigh } from './weigh.ts'

const today = new Date('2026-12-22T05:00:00Z')
const born = (year: number, month: number, day: number, time: [number, number] | null, latitude?: number, longitude?: number) =>
  computeChart({ date: { year, month, day }, time: time && { hour: time[0], minute: time[1] }, timeZone: 'Asia/Bangkok', latitude, longitude, gender: 'female', useTrueSolarTime: false, ziHourRule: 'next-day' })
const a = born(1979, 10, 24, [21, 15], 18.79, 98.98) // Chiang Mai
const b = born(2001, 2, 10, [3, 20], 7.01, 100.47) // Hat Yai
const [A, B] = [thaiChart(a, today), thaiChart(b, today)]
const plain = (c: typeof A, id: string, lang: Lang) => thaiReading(c, lang).sections.find((s) => s.id === id)!.plain!.join(' ')

describe('a planet weighed with its house', () => {
  it('gives the table of the research, one conclusion a planet', () => {
    const at = (d: S.DignityKey[], house: number) => verdictOf({ dignities: d }, house)
    expect([at(['kaset'], 1), at(['kaset'], 6), at([], 7), at([], 8), at(['nich'], 9), at(['pra'], 12)]).toEqual(['point', 'earned', 'usual', 'slow', 'chance', 'unhurried'])
    expect([at(['uch'], 2), at([], 3), at(['pra'], 3)]).toEqual(['point', 'usual', 'practice'])
    // ดาวศุกร์ in เมษ is both ประ and อุจจาภิมุข.
    expect(S.dignities('venus', 0)).toEqual(expect.arrayContaining(['pra', 'uchaphimuk']))
    expect([at(['pra', 'uchaphimuk'], 1), at(['pra', 'uchaphimuk'], 8)]).toEqual(['climbs', 'climbs'])
    expect([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter((h) => groundOf(h) === 'effort')).toEqual([6, 8, 12])
  })

  it('says of birth A that a steady life comes by hard work', () => {
    expect(A.houses![0]).toMatchObject({ lord: 6, lordHouse: 6 })
    expect(plain(A, 'lord', 'th')).toContain('ชีวิตคุณมั่นคงได้ด้วยงานของตัวเอง แต่ต้องลงแรงมากกว่าคนอื่น โดยเฉพาะเรื่องคู่แข่งและหนี้สิน')
    expect(thaiReading(A, 'th').sections.find((s) => s.id === 'lord')!.tone).toBe('mixed')
    // In the detail each planet the books weigh ends with one conclusion; Ketu and Uranus have none.
    const bullets = thaiReading(A, 'th').sections.find((s) => s.id === 'planets')!.bullets!
    expect(bullets.filter((x) => x.split('สรุปว่า').length === 2)).toHaveLength(8)
  })

  it('never says the chart helps with rivals, trouble or spending', () => {
    for (let month = 1; month <= 12; month++)
      for (const hour of [1, 7, 13, 19]) {
        const c = thaiChart(born(1990, month, 9, [hour, 20], 13.75, 100.5), today)
        const p = partsOfLife(c, (h) => c.planets.find((x) => x.num === c.houses![h - 1].lord)!)
        for (const h of [...p.easy, ...p.earned, ...p.hard]) expect([6, 8, 12]).not.toContain(h)
        for (const h of [...p.handles, ...p.ready]) expect([6, 8, 12]).toContain(h)
      }
  })

  it('gives the readings by subject the same conclusion', () => {
    // A strong owner in house 6, 8 or 12: "good sides and hard sides", not "comes easily".
    let seen = 0
    for (let month = 1; month <= 12; month++) {
      const c = thaiChart(born(1990, month, 9, [10, 20], 13.75, 100.5), today)
      const owner = c.planets.find((x) => x.num === c.houses![9].lord)!
      if (weigh(owner) !== 'earned') continue
      seen++
      const said = thaiSubjects.read({ thai: () => c, lang: 'en' } as never, 'work', new Proxy({ why: { taksa: () => '' }, todo: { health: {} } }, { get: (t, k) => (t as never)[k] ?? (() => '') }) as never)
      expect(said!.ease).toBe('mixed')
    }
    expect(seen).toBeGreaterThan(0)
  })

  it('weighs nothing without a birth time', () => {
    const c = thaiChart(born(1979, 10, 24, null, 18.79, 98.98), today)
    expect(c.planets.every((p) => weigh(p) === null)).toBe(true)
  })
})

describe('ดาวเสวยอายุ and ดาวแทรก for the person', () => {
  it('reads both planets by their place in the birth ทักษา', () => {
    expect(stretches(A)).toMatchObject({ main: { planet: 2, place: 'ศรี', tone: 'good' }, sub: { planet: 5, place: 'กาลกิณี', tone: 'hard', end: { year: 2028, month: 5, day: 24 } } })
    expect(plain(A, 'periods', 'th')).toContain('ต้องลงแรงเองมากกว่าปกติ อย่ารอให้คนช่วย')
    expect(placeOf(A, 8)).toBe('บริวาร')
    expect(periodTone('อายุ')).toBe('mixed')
  })

  it('counts down to a change that is near, and stays quiet when it is far', () => {
    expect(changeSoon(B)).toEqual({ planet: 2, years: 1, months: 1 })
    expect(plain(B, 'periods', 'th')).toContain('อีก 1 ปี 1 เดือน ช่วงชีวิตจะเปลี่ยนเป็นเรื่องความรู้สึก บ้าน ครอบครัว')
    expect(plain(B, 'periods', 'en')).toContain('In 1 year and 1 month your life chapter changes to feelings')
    expect(changeSoon(A)).toBeNull()
    // The last weeks, and the day itself.
    expect(changeSoon(thaiChart(b, new Date('2028-01-20T05:00:00Z')))).toEqual({ planet: 2, years: 0, months: 0 })
    expect(DEEPER_WORDS.en.chapter.soon({ years: 0, months: 0 }, 'x')).toBe('In less than a month your life chapter changes to x.')
    expect(changeSoon(thaiChart(b, new Date('2028-02-10T05:00:00Z')))).toBeNull()
    expect(timeLeft({ year: 2026, month: 1, day: 31 }, { year: 2026, month: 3, day: 1 })).toEqual({ years: 0, months: 1 })
  })

  it('has the strength numbers that the lengths of the chapters give', () => {
    for (const [i, r] of A.mahaRound.entries()) expect((A.mahaRound[i + 1]?.startAge ?? 108) - r.startAge).toBe(STRENGTH[r.lord])
  })
})

describe('the same birth on another site', () => {
  const sites = (c: ReturnType<typeof born>) => otherSites(c, thaiChart(c, today))

  it('finds the rising sign the research gives by each way', () => {
    // 2 April 2504, 16:30: กันย์ here, สิงห์ 20°28′ by ลาหิรี and กันย์ too from 06:00.
    const c = born(1961, 4, 2, [16, 30], 13.75, 100.5)
    expect(siderealAscendant(c.utcMillis, 13.75, 100.5)).toBeCloseTo(140.47, 1)
    const x = sites(c)
    expect(x.rows[0]).toEqual({ key: 'ascendant', ours: 5, theirs: 4, ourHouse: 1, theirHouse: 1 })
    expect(x.differ[0].key).toBe('ascendant')
    // 15 April 2537, 09:31: พฤษภ by all three.
    const testPerson = sites(born(1994, 4, 15, [9, 31], 13.75, 100.5))
    expect(testPerson.rows[0]).toMatchObject({ ours: 1, theirs: 1 })
    expect(testPerson.sixRising).toBeUndefined()
  })

  it('compares eight planets, and leaves the rising sign out when there is none', () => {
    expect(sites(a).rows).toHaveLength(9)
    const noTime = sites(born(1979, 10, 24, null, 18.79, 98.98))
    expect(noTime.rows).toHaveLength(8)
    expect(noTime.rows.every((r) => r.theirHouse === undefined && r.ourHouse === undefined)).toBe(true)
    // No birth place, but a Thai time: Bangkok stands in, as in the chart itself.
    expect(sites(born(1979, 10, 24, [21, 15])).rows).toHaveLength(9)
  })

  it('differs about as often as the research counted', () => {
    let rising = 0, six = 0, any = 0
    const n = 240
    for (let i = 0; i < n; i++) {
      const x = sites(born(1940 + ((i * 7) % 80), (i % 12) + 1, ((i * 5) % 28) + 1, [(i * 11) % 24, (i * 17) % 60], 13.75, 100.5))
      if (x.rows[0].ours !== x.rows[0].theirs) rising++
      if (x.sixRising !== undefined) six++
      if (x.differ.length) any++
    }
    // 34.6%, 14% and 67% of 3,000 births in the research.
    expect(rising / n).toBeGreaterThan(0.25)
    expect(rising / n).toBeLessThan(0.45)
    expect(six / n).toBeLessThan(0.25)
    expect(any / n).toBeGreaterThan(0.55)
    expect(any / n).toBeLessThan(0.8)
  })

  it('stays folded under the app’s own chart, which it leaves alone', () => {
    const before = JSON.stringify(thaiChart(a, today))
    const html = renderToString(<ThaiView chart={a} />)
    expect(html).toContain('Why another site may show a different chart')
    expect(html).not.toContain('Indian way</th>')
    expect(html.indexOf('planet-table')).toBeLessThan(html.indexOf('thai-sites'))
    expect(JSON.stringify(thaiChart(a, today))).toBe(before)
  })
})
