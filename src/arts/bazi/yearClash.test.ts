// Dates that respect the person's birth year, and weddings by the day's mansion (J82).
import { describe, expect, it } from 'vitest'
import { Solar } from 'lunar-typescript'
import { computeChart } from '../../chart/engine/chart.ts'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import { purposeById } from '../../calendar/purposes.ts'
import { almanacFor } from '../../core/almanac/almanac.ts'
import { BANGKOK } from '../../core/time/index.ts'
import { splitGanZhi, type Branch, type Stem } from '../../core/ganzhi/index.ts'
import { clashByBirthYear } from '../../sections/birth/chong.ts'
import { homeDay, marriageMansion } from './dayTaboos.ts'
import { chineseDay } from './goodDays.ts'
import { brideMonths } from './brideMonths.ts'
import { clashYears, pillarOfYear, yearClash } from './yearClash.ts'

const p = (gz: string) => splitGanZhi(gz) as { stem: Stem; branch: Branch }
const born = (y: number, m: number, d: number) => gdPerson(computeChart({ date: { year: y, month: m, day: d }, time: { hour: 9, minute: 0 }, timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, gender: 'female', useTrueSolarTime: true, ziHourRule: 'next-day' }), 'x')
const days2027 = Array.from({ length: 365 }, (_, i) => Solar.fromYmd(2027, 1, 1).next(i)).map((s) => ({ date: { year: s.getYear(), month: s.getMonth(), day: s.getDay() }, iso: s.toYmd(), weekday: s.getWeek(), l: s.getLunar() }))
const read = (d: (typeof days2027)[number], purpose: string, person: ReturnType<typeof born> | null, plain = true) =>
  chineseDay({ date: d.date, iso: d.iso, weekday: d.weekday, purpose: purposeById(purpose)!, person, place: BANGKOK, daytimeOnly: true, plain })

describe('a day against the birth year', () => {
  it('grades the clash as 協紀辨方書 does, with its own two examples', () => {
    expect(yearClash(p('庚午'), p('甲子'))).toBe('controls')
    expect(yearClash(p('甲午'), p('甲子'))).toBe('same')
    expect(yearClash(p('丙午'), p('甲子'))).toBe('animal')
    expect(yearClash(p('甲子'), p('甲子'))).toBeNull()
  })
  it('names the birth years the calendar prints', () => {
    expect(pillarOfYear(2027)).toEqual({ stem: '丁', branch: '未' })
    const c = clashYears(p('庚午'), 2027)
    expect(c.animal).toBe('子')
    expect(c.years).toEqual([1948, 1960, 1972, 1984, 1996, 2008, 2020])
    // 甲子 1984 is controlled by 庚; 庚子 1960 and 2020 have the same stem.
    expect(c.strongest).toEqual([1960, 1984, 2020])
  })
  it('grades 2027 for people born in Ox years', () => {
    expect(clashByBirthYear(2027)).toEqual({ animal: '丑', strongest: [1961, 2021], next: [1937, 1997], rest: [1949, 1973, 1985, 2009] })
  })

  const rat = born(1984, 8, 1) // 甲子
  it('never calls a day good that clashes with the birth animal, and rules out the strongest', () => {
    let held = 0
    let out = 0
    for (const purpose of ['any', 'wedding', 'move', 'business', 'contract'])
      for (const d of days2027) {
        if (d.l.getDayZhi() !== '午') continue
        const r = read(d, purpose, rat)
        const strong = ['庚', '甲'].includes(d.l.getDayGan())
        if (strong) {
          expect(r.grade, d.iso).toBe('Avoid')
          expect(r.bans?.join(' '), d.iso).toContain('strongest clashes')
          out++
        } else {
          expect(['Fair', 'Avoid'], d.iso).toContain(r.grade)
          expect(r.bans?.join(' ') ?? '', d.iso).not.toContain('birth year')
          held++
        }
        expect(r.warnings[0], d.iso).toContain(strong ? 'the year you were born in' : 'your birth year')
      }
    expect(held).toBeGreaterThan(50)
    expect(out).toBeGreaterThan(20)
  })
  it('keeps an hour against the birth year from being a good one', () => {
    for (const d of days2027.filter((_, i) => i % 9 === 0))
      for (const s of read(d, 'any', rat).slots!) if (s.from === 660) expect(s.rating, d.iso).not.toBe('good')
  })
})

describe('weddings', () => {
  it('agrees with the almanac library on 往亡 and 歸忌, every day of 2027', () => {
    for (const d of days2027) {
      const a = almanacFor(d.date.year, d.date.month, d.date.day)
      const h = homeDay(d.l.getMonthZhi(), d.l.getDayZhi())
      expect(h === '往亡', d.iso).toBe(a.badSpirits.includes('往亡'))
      expect(h === '歸忌', d.iso).toBe(a.badSpirits.includes('归忌'))
    }
  })
  it('never calls a wedding day excellent under a mansion that speaks against marrying', () => {
    let seen = 0
    for (const d of days2027) {
      if (marriageMansion(d.l.getXiu()) !== 'against') continue
      const r = read(d, 'wedding', null)
      expect(r.grade, d.iso).not.toBe('Excellent')
      expect(r.warnings.join(' ')).toContain('isn’t one for weddings')
      seen++
      expect(read(d, 'contract', null).warnings.join(' ')).not.toContain('weddings')
    }
    expect(seen).toBeGreaterThan(100)
    // The two the research named: 昴 and 鬼.
    for (const iso of ['2027-02-21', '2027-02-26']) expect(read(days2027.find((d) => d.iso === iso)!, 'wedding', null).grade).not.toBe('Excellent')
  })
  it('says nothing of 楊公忌, and gives the bride two months with dates', () => {
    expect(days2027.flatMap((d) => read(d, 'wedding', null, false).warnings).join(' ')).not.toMatch(/楊公|杨公/)
    const ms = brideMonths('子', '2027-01-01')
    expect(ms.map((m) => m.month)).toEqual([12, 6])
    for (const m of ms) {
      const [y, mo, d] = m.from.split('-').map(Number)
      expect(Solar.fromYmd(y, mo, d).getLunar().getDay()).toBe(1)
      expect(m.to > '2027-01-01').toBe(true)
    }
  })
})
