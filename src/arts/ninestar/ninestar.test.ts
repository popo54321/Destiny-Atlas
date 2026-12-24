import { describe, expect, it } from 'vitest'
import { computeChart } from '../../chart/engine/chart.ts'
import { STARS, board, dayInfo, japaneseDayStar, monthPeriod, monthStar, nineStarChart, nineStarMonth, palaceOf, solarYearMonth, yearPeriod, yearStar, type Mark } from './ninestar.ts'
import { dayStar } from '../../core/luoshu/index.ts'
import { nineStarReading, nineStarText } from './reading.ts'

const testPerson = computeChart({
  date: { year: 1994, month: 4, day: 15 },
  time: { hour: 9, minute: 31 },
  timeZone: 'Asia/Bangkok',
  longitude: 100.5,
  latitude: 13.75,
  gender: 'male',
  useTrueSolarTime: false,
  ziHourRule: 'next-day',
})
const today = new Date('2026-12-15T05:00:00Z')

describe('Nine Star Ki stars', () => {
  it('gives the year star by the solar year', () => {
    expect([1994, 2024, 2025, 2026, 2027].map(yearStar)).toEqual([6, 3, 2, 1, 9])
    expect(solarYearMonth(Date.UTC(2026, 0, 20)).year).toBe(2025)
    expect(solarYearMonth(Date.UTC(2026, 1, 10))).toMatchObject({ year: 2026, month: 1, monthBranch: '寅' })
  })
  it('gives the month star', () => {
    expect(monthStar(6, 3)).toBe(3) // 辰 month of a 六白 year
    expect(monthStar(1, 1)).toBe(8)
    expect(monthStar(2, 1)).toBe(2)
    expect(monthStar(3, 1)).toBe(5)
  })
  it('flies the stars in Lo Shu order', () => {
    expect(board(5)).toEqual({ C: 5, NW: 6, W: 7, NE: 8, S: 9, N: 1, SW: 2, E: 3, SE: 4 })
  })
  it('gives the day star, switching at the 甲子 day nearest the solstice', () => {
    expect(japaneseDayStar({ year: 2026, month: 12, day: 16 })).toBe(1)
    expect(japaneseDayStar({ year: 2026, month: 12, day: 17 })).toBe(2)
    expect(japaneseDayStar({ year: 2026, month: 12, day: 14 })).toBe(2)
  })
})

describe('the leap of the Japanese day star (九星の閏)', () => {
  const at = (iso: string, f = japaneseDayStar) => {
    const [year, month, day] = iso.split('-').map(Number)
    return f({ year, month, day })
  }
  const days = (from: string, to: string) => {
    const out: string[] = []
    for (let t = Date.parse(from); t <= Date.parse(to); t += 864e5) out.push(new Date(t).toISOString().slice(0, 10))
    return out
  }
  it('gives the published stars', () => {
    expect(at('2008-12-31')).toBe(9) // nobml.hatenablog.jp/entry/20121231/1356881216
    expect(at('2008-12-20')).toBe(7)
    expect(at('2019-12-17')).toBe(7) // koyomi8.com/doc/mlwa/201912170.html
    expect(at('2020-06-20')).toBe(3) // nobml
    expect(at('2031-12-20')).toBe(7)
    expect(at('1990-06-15')).toBe(6) // nanba-no-okan.com/kiji/nichimeisei
  })
  it('turns on the leap days of the published list, where 7 or 3 falls twice running', () => {
    // curanzsounds.com/kyusei/rules, 1950 to 2045
    const all = days('1950-01-01', '2045-12-31')
    const twice = all.filter((d, i) => i > 0 && at(d) === at(all[i - 1]) && [3, 7].includes(at(d))).map((d) => `${d} ${at(d)}`)
    expect(twice).toEqual(['1951-12-20 7', '1962-12-22 7', '1974-06-22 3', '1985-12-21 7', '1997-06-21 3', '2008-12-20 7', '2020-06-20 3', '2031-12-20 7', '2042-12-22 7'])
  }, 60_000)
  it('moves one star a day, and stands still only where the count turns', () => {
    const all = days('1995-01-01', '2010-12-31')
    all.slice(1).forEach((d, i) => {
      const step = (at(d) - at(all[i]) + 9) % 9
      if (step === 0) expect([1, 3, 7, 9]).toContain(at(d))
      else expect([1, 8]).toContain(step)
    })
  }, 60_000)
  it('leaves the Chinese day star of Flying Stars without the leap', () => {
    expect(at('2008-12-31', dayStar)).toBe(4)
    expect(at('2020-06-20', dayStar)).toBe(4)
    expect(days('2020-07-20', '2031-12-19').every((d) => at(d) === at(d, dayStar))).toBe(true)
  }, 60_000)
})

describe('Japanese calendar days, December 2026', () => {
  const days = nineStarMonth(2026, 12)
  const with_ = (m: Mark) => days.filter((d) => d.marks.includes(m)).map((d) => d.date.day)
  it('matches the published 六曜', () => {
    const r = Object.fromEntries(days.map((d) => [d.date.day, d.rokuyo]))
    expect([r[1], r[2], r[3], r[4], r[5], r[6], r[15], r[16], r[21], r[26], r[31]]).toEqual(['友引', '先負', '仏滅', '大安', '赤口', '先勝', '大安', '赤口', '大安', '仏滅', '先負'])
  })
  it('matches the published lucky and unlucky days', () => {
    expect(with_('天赦日')).toEqual([16])
    expect(with_('一粒万倍日')).toEqual([1, 2, 15, 16, 27, 28])
    expect(with_('不成就日')).toEqual([6, 13, 21, 29])
    expect(with_('寅の日')).toEqual([6, 18, 30])
    expect(with_('巳の日')).toEqual([9])
    expect(with_('己巳の日')).toEqual([21])
    expect(with_('三隣亡')).toEqual([3, 18, 30])
    expect(dayInfo({ year: 2026, month: 12, day: 16 }).ganzhi).toBe('甲子')
  })
})

describe('Nine Star Ki profile', () => {
  const c = nineStarChart(testPerson)
  it('works out Test\'s stars', () => {
    expect(c).toMatchObject({ honmei: 6, getsumei: 3, keisha: 'NE', solarYear: 1994 })
  })
  it('gives the usual tilt when the year and month stars are the same', () => {
    // yakumoin.info/about/keisha, table 1 (中宮傾斜). Double Five stays out: schools disagree.
    const tilt: Record<number, string | null> = {}
    for (let y = 1980; y < 1989; y++)
      for (let m = 1; m <= 12; m++) {
        const p = nineStarChart(computeChart({ ...testPerson.input, date: { year: y, month: m, day: 20 } }))
        if (p.honmei === p.getsumei) tilt[p.honmei] = p.keisha
      }
    expect(tilt).toEqual({ 1: 'S', 2: 'NW', 3: 'SE', 4: 'E', 5: null, 6: 'SW', 7: 'NE', 8: 'W', 9: 'N' })
  })
  it('finds lucky and unlucky directions', () => {
    const y = yearPeriod(c, 2026)
    expect(y.center).toBe(1)
    expect(y.mine).toBe('N') // 六白 sits in the north in a 一白 year
    const bad = y.dirs.find((d) => d.palace === 'S')!.reasons.join()
    expect(bad).toContain('五黄殺') // 2026: Five Yellow in the south
    expect(y.dirs.find((d) => d.palace === 'N')!.reasons.join()).toMatch(/暗剣殺.*本命殺.*歳破/)
    const m = monthPeriod(c, 2026, 11)
    expect(m.branch).toBe('子')
  })
  it('never calls the month star line, or a star opposite its home, good', () => {
    // 2026 for 六白 and 三碧: yakumoin.info/kyusei/direction_year/id/6/3
    const y = yearPeriod(c, 2026).dirs
    const by = (s: string) => y.filter((d) => d.status === s).map((d) => d.palace).sort()
    const why = (p: string) => y.find((d) => d.palace === p)!.reasons.map((r) => r.split(' ')[0])
    expect([by('best'), by('good')]).toEqual([[], ['NW', 'SW']])
    expect(why('E')).toEqual(['月命的殺'])
    expect(why('W')).toEqual(['月命殺', '定位対冲'])
    expect(by('mild')).toEqual(['E', 'W'])
    // 2027: a table for 六白 lists the south-east, west and north-west (shindan.kosazukari.com/kyusei/kippoui).
    const n = yearPeriod(c, 2027).dirs
    expect(n.filter((d) => ['best', 'good'].includes(d.status)).map((d) => d.palace).sort()).toEqual(['NW', 'SE', 'W'])
    expect(n.find((d) => d.palace === 'E')!.reasons.join()).toContain('定位対冲')
  })
  it('keeps every bad mark off the good directions, for every pair of stars', () => {
    const across: Record<string, string> = { N: 'S', S: 'N', E: 'W', W: 'E', NE: 'SW', SW: 'NE', NW: 'SE', SE: 'NW', C: '' }
    for (const honmei of [1, 2, 3, 4, 5, 6, 7, 8, 9] as const)
      for (const getsumei of [1, 2, 3, 4, 5, 6, 7, 8, 9] as const)
        for (let y = 2026; y < 2035; y++) {
          const p = yearPeriod({ ...c, honmei, getsumei }, y)
          for (const d of p.dirs.filter((x) => x.status === 'best' || x.status === 'good')) {
            for (const s of [5, honmei, getsumei] as const) expect([palaceOf(p.board, s), across[palaceOf(p.board, s)]]).not.toContain(d.palace)
            expect(d.palace).not.toBe(across[STARS[d.star].home])
          }
        }
  })
  it('names the lighter marks in the reading, apart from the good directions', () => {
    const plain = nineStarReading(c, today).sections.find((s) => s.id === 'year')!.plain!.join(' ')
    expect(plain).toMatch(/Good directions for trips or a move: .*north-west/)
    expect(plain).not.toMatch(/Good directions[^.]*\beast\b/)
    expect(plain).toContain('Some teachers also avoid the')
  })
  it('writes a full reading and copy text', () => {
    const r = nineStarReading(c, today)
    expect(r.sections.map((s) => s.id)).toEqual(['core', 'character', 'life', 'compat', 'year', 'nextyear', 'months', 'advice'])
    expect(r.sections.find((s) => s.id === 'months')!.bullets).toHaveLength(12)
    expect(nineStarText(c, 'Test', today)).toContain('六白金星')
  })
})
