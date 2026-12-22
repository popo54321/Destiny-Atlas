// J24: homes are read by the period running on the date, the building keeps its own chart, and the
// year's trouble spots (the Grand Duke included) are kept out of building and moving advice.
import { describe, expect, it } from 'vitest'
import { FLIGHT, isPastFormation, kuaProfile, natalChart, periodAt, yearOverlay, type Palace } from './flyingstars.ts'
import { homeAdvice, layoutMood, mainFormations, readSectors, touchyMoney, visitKinds, yearNoBuilding, type Home } from './home.ts'
import { flyingStarsReading } from './reading.ts'
import { PLAIN_FS_VIEW, cellKind } from './plainView.ts'
import { FLYINGSTARS_GD_EN, FLYINGSTARS_GD_PLAIN_EN } from './goodDaysWords.ts'
import { FLYINGSTARS_GD_TH } from './goodDaysWords.th.ts'

const at = (iso: string) => new Date(`${iso}T03:00:00Z`)
const k = kuaProfile(1994, 'male')
const read = (home: Home, today: Date, lang: 'en' | 'th' = 'en') => flyingStarsReading({ kua: k, homes: [home], today }, lang)
const plain = (home: Home, today: Date, id: string, lang: 'en' | 'th' = 'en') => read(home, today, lang).sections.find((s) => s.id === `home-h${id}`)!.plain!.join(' ')

describe('the period running on a date', () => {
  it('changes on about 4 February of 2024 and 2044', () => {
    expect(['2023-06-01', '2024-01-20', '2024-02-06', '2026-12-22', '2044-01-20', '2044-02-06'].map((d) => periodAt(at(d)))).toEqual([8, 8, 9, 9, 9, 1])
  })
  it('judges the stars of a 2010 home by the date, with the chart unchanged', () => {
    const c = natalChart(8, 40)
    const top = (now: 8 | 9 | 1) => readSectors(c, now).filter((s) => s.facingState === 'prosperous').map((s) => s.facing)
    expect(top(8)).toEqual([8])
    expect(top(9)).toEqual([9])
    expect(top(1)).toEqual([1])
  })
  it('gives money and desk advice that differs before and after the change', () => {
    const home: Home = { id: 'h', name: 'Home', facing: 40, period: 8, year: 2010 }
    expect(plain(home, at('2023-06-01'), '-layout')).not.toBe(plain(home, at('2026-12-22'), '-layout'))
  })
})

describe('patterns of a past period', () => {
  const all = Array.from({ length: 24 }, (_, i) => natalChart(8, i * 15))
  it('ends the four period-star patterns with their period and leaves the others', () => {
    expect(isPastFormation('wangShanWangXiang', 8, 8)).toBe(false)
    expect(isPastFormation('wangShanWangXiang', 8, 9)).toBe(true)
    expect(isPastFormation('parentString', 8, 9)).toBe(false)
  })
  it('says a 2010 home’s best layout belonged to 2004 to 2023, and not in 2010', () => {
    const c = all.find((x) => x.formations.includes('wangShanWangXiang'))!
    const home: Home = { id: 'h', name: 'Home', facing: c.facingDeg, period: 8, year: 2010 }
    expect(plain(home, at('2026-12-22'), '')).toContain('From 2004 to 2023')
    expect(plain(home, at('2010-06-01'), '')).not.toContain('From 2004')
    expect(plain(home, at('2026-12-22'), '', 'th')).toContain('2547 ถึง 2566') // พ.ศ. in Thai
  })
  it('never opens the best layout with "weak spots"', () => {
    for (let p = 1; p <= 9; p++)
      for (let i = 0; i < 24; i++) {
        const c = natalChart(p as 1, i * 15)
        if (!c.formations.includes('wangShanWangXiang')) continue
        expect(layoutMood(c, p as 1)).not.toBe('challenging')
        // A thing to watch is always named when the intro speaks of one.
        if (layoutMood(c, p as 1) === 'split') expect(mainFormations(c, p as 1)).toHaveLength(2)
      }
  })
})

describe('a room good for money with a 5 beside it', () => {
  it('gets one sentence, and is in neither the busy nor the quiet list', () => {
    let seen = 0
    for (let n = 0; n < 24 * 9; n++) {
      const [period, facing] = [(Math.floor(n / 24) + 1) as 1, (n % 24) * 15]
      const c = natalChart(period, facing)
      for (const s of readSectors(c, 9).filter((x) => touchyMoney(x) && x.facingState === 'prosperous')) {
        seen++
        const home: Home = { id: 'h', name: 'Home', facing, period }
        const sec = read(home, at('2026-12-22')).sections.find((x) => x.id === 'home-h-layout')!
        const text = sec.plain!.join(' ')
        expect(text).toContain('touchy')
        expect(text).not.toMatch(/keep .* busy/)
        expect(cellKind(s, s.palace)).toBe('touchy')
      }
    }
    expect(seen).toBeGreaterThan(0)
  })
})

describe('the three answers', () => {
  it('are given for every facing and period, with a bed and a desk in different parts when it can', () => {
    for (let p = 1; p <= 9; p++)
      for (let i = 0; i < 24; i++) {
        const s = readSectors(natalChart(p as 1, i * 15), 9)
        const a = homeAdvice(s, k, yearOverlay(2026).afflictions, 9)
        const of = (x: Palace) => s.find((y) => y.palace === x)!
        expect(of(a.sleep).mountain).not.toBe(5)
        expect(of(a.work).facing).not.toBe(5)
        expect(a.sleepAlt).not.toBe(a.work)
        if (a.sleep === a.work) expect(a.sleepAlt).not.toBeNull()
      }
  })
  it('never offer a square with a 2 and a 5 as a bedroom, a door or a desk in Period 9', () => {
    for (let p = 1; p <= 9; p++)
      for (let i = 0; i < 24; i++)
        for (const s of readSectors(natalChart(p as 1, i * 15), 9))
          if (s.mountain + s.facing === 7 && (s.mountain === 5 || s.facing === 5) && s.palace !== 'C') expect(s.suits).toEqual(['store room, bathroom or a room you use little'])
  })
  it('names the Grand Duke, the Year Breaker and the Three Killings as places not to build', () => {
    // 2026 (午): the Grand Duke shares the south with the Five Yellow; 2027 (未): it is alone in the south-west.
    expect(yearOverlay(2026).afflictions).toMatchObject({ five: 'S', taiSui: { palace: 'S' } })
    expect(yearNoBuilding(yearOverlay(2027).afflictions)).toContain('SW')
    const home: Home = { id: 'h', name: 'Home', facing: 180, period: 8, year: 2010 }
    expect(plain(home, at('2026-12-22'), '-now')).toMatch(/Until 4 February 2027, leave the south alone.* Start no building work in the north/)
    expect(plain(home, at('2026-12-22'), '-next')).toContain('south-west') // 太歲 of 2027 (未)
  })
})

describe('what the visiting stars bring', () => {
  it('has something to say for every star in every part, with or without a home', () => {
    for (const c of [null, natalChart(8, 180)])
      for (let y = 2020; y < 2029; y++)
        for (const p of FLIGHT) {
          const kinds = visitKinds(c, p, yearOverlay(y).board[p], 9)
          expect(kinds.length).toBeGreaterThan(0)
          for (const lang of ['en', 'th'] as const) for (const v of kinds) expect(PLAIN_FS_VIEW[lang].visit[v]('year')).not.toMatch(/undefined|star/)
        }
  })
  it('gives the good luck to the star of the period running, not the building’s', () => {
    expect(visitKinds(natalChart(8, 180), 'N', 9, 9)[0]).toBe('period')
    expect(visitKinds(null, 'N', 8, 9)).toEqual(['eight'])
    expect(visitKinds(null, 'N', 8, 8)).toEqual(['period'])
  })
})

describe('good days', () => {
  it('writes the star names in Chinese characters, not Japanese', () => {
    for (const w of [FLYINGSTARS_GD_EN, FLYINGSTARS_GD_TH]) {
      const names = ([1, 2, 3, 4, 5, 6, 7, 8, 9] as const).map((s) => w.star(s)).join(' ') + Object.values(w.affliction).join(' ')
      expect(names).not.toMatch(/[黄緑]/)
      expect(names).toContain('五黃')
      expect(names).toContain('太歲')
    }
  })
  it('names the period the day falls in', () => {
    expect(FLYINGSTARS_GD_EN.ruling('8', { period: 8, from: 2004, to: 2023 })).toContain('Period 8 (2004–2023)')
    expect(FLYINGSTARS_GD_PLAIN_EN.ruling('8', { period: 8, from: 2004, to: 2023 })).not.toContain('2024')
  })
})
