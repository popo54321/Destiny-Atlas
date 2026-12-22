// The Japanese almanac against published ones: every day of 2025, 2026 and 2027 (almanac.published.ts),
// and the days that went wrong while the app used China's calendar (docs/audit-2026-12/japanese.md).
import { describe, expect, it } from 'vitest'
import { UTC9, fromDayNumber } from '../../core/lunisolar/index.ts'
import { festivalDate } from '../../sections/festivals/dates.ts'
import { ROKUYO, dayInfo, nineStarMonth, type DayInfo, type Mark, type Spell } from './almanac.ts'
import { PUBLISHED } from './almanac.published.ts'
import { boardsAt, boardsOn } from './ninestar.ts'
import { CHOKU_TEXT, MARK_TEXT, SPELL_TEXT } from './texts.ts'
import { CHOKU_TH, MARK_SHORT, MARK_TH, SPELL_SHORT, SPELL_TH } from './plainCalendar.ts'

const yearOf = (y: number): DayInfo[] => Array.from({ length: 12 }, (_, m) => nineStarMonth(y, m + 1)).flat()
const md = (d: DayInfo) => `${d.date.month}/${d.date.day}`
const on = (year: number, month: number, day: number) => dayInfo({ year, month, day })

describe.each([2025, 2026, 2027])('the published almanac of %i', (y) => {
  const days = yearOf(y)
  const pub = PUBLISHED[y]
  it('has every 六曜', () => {
    expect(days.map((d) => ROKUYO.indexOf(d.rokuyo)).join('')).toBe(pub.rokuyo)
  })
  it('starts every lunar month on its day', () => {
    expect(days.filter((d) => d.lunar.day === 1).map((d) => `${md(d)} ${d.lunar.leap ? '閏' : ''}${d.lunar.month}`).join(', ')).toBe(pub.newMoons)
  })
  it('has every lucky and unlucky day', () => {
    for (const [m, list] of Object.entries(pub.marks)) expect(days.filter((d) => d.marks.includes(m as Mark)).map(md).join(', '), m).toBe(list)
  })
  it('has every day officer', () => {
    expect(days.map((d) => d.choku).join('')).toBe(pub.choku)
  })
  it('has the spells of several days', () => {
    for (const [s, list] of Object.entries(pub.spells)) {
      for (const range of list.split(', ')) {
        const [a, b] = range.split('-').map((x) => days.findIndex((d) => md(d) === x))
        const has = (i: number) => !days[i] || days[i].spells.includes(s as Spell)
        expect([has(a), has(b), days[a - 1]?.spells.includes(s as Spell) ?? false, days[b + 1]?.spells.includes(s as Spell) ?? false], `${s} ${range}`).toEqual([true, true, false, false])
      }
    }
  })
  it('begins 土用 on its day, with its days off left out', () => {
    for (const first of pub.doyo.split(', ')) {
      const i = days.findIndex((d) => md(d) === first)
      expect(days.slice(i - 7, i).some((d) => d.spells.includes('土用')), first).toBe(false)
      // The first day itself can be a day off (17 April 2026 is); within three days the spell shows.
      expect(days.slice(i, i + 4).some((d) => d.spells.includes('土用')), first).toBe(true)
    }
  })
})

describe('days that were wrong on China’s calendar', () => {
  it('counts the month from the new moon in Japan', () => {
    // bestcalendar.jp/2026/10 and /2027/02: the new moons of 11 October 2026 and 7 February 2027.
    expect([10, 11, 13].map((d) => on(2026, 10, d).rokuyo)).toEqual(['先勝', '先負', '大安'])
    expect([7, 11, 28].map((d) => on(2027, 2, d).rokuyo)).toEqual(['先勝', '大安', '仏滅'])
    expect(on(2027, 2, 28).marks).toContain('天赦日')
    expect(nineStarMonth(2026, 10).filter((d) => d.marks.includes('不成就日')).map((d) => d.date.day)).toEqual([6, 11, 19, 27])
  })
  it('counts the whole day of a solar term as the new month', () => {
    expect(on(2026, 3, 5).marks).toEqual(['天赦日', '一粒万倍日', '三隣亡', '寅の日'])
    expect(on(2026, 3, 5).rokuyo).toBe('大安')
    expect(on(2026, 10, 8).marks).not.toContain('一粒万倍日')
    expect(on(2025, 8, 7).marks).toContain('天赦日')
    expect(boardsOn({ year: 2027, month: 2, day: 3 })).toEqual({ year: 2026, month: 12, branch: '丑' })
    expect(boardsOn({ year: 2027, month: 2, day: 4 })).toEqual({ year: 2027, month: 1, branch: '寅' })
    // 20:00 UTC on 3 February is already the 4th in Japan.
    expect(boardsAt(Date.UTC(2027, 1, 3, 20)).year).toBe(2027)
  })
})

describe('the rest of the calendar', () => {
  it('puts a leap 11th month into 2033, as the Japanese calendar industry recommends', () => {
    // 旧暦2033年問題, eco.mtk.nao.ac.jp/koyomi/wiki; the same months as koyomi8.com prints.
    expect(on(2033, 12, 21).lunar).toEqual({ month: 11, day: 30, leap: false })
    expect(on(2033, 12, 22).lunar).toEqual({ month: 11, day: 1, leap: true })
    expect(on(2034, 1, 20).lunar).toEqual({ month: 12, day: 1, leap: false })
    expect(on(2034, 2, 19).lunar).toEqual({ month: 1, day: 1, leap: false })
  })
  it('finds a lunar date for every new year from 1901 to 2099', () => {
    for (let y = 1901; y <= 2099; y++) {
      const start = UTC9.months(y).find((m) => m.month === 1 && !m.leap && m.year === y)!
      expect(['1', '2'], `${y}`).toContain(String(fromDayNumber(start.start).month))
      expect(on(y, 12, 31).lunar.day).toBeGreaterThan(0)
    }
  })
  it('dates Setsubun and the equinox weeks from the same solar terms', () => {
    expect(festivalDate('setsubun', 2027)?.start).toEqual({ year: 2027, month: 2, day: 3 })
    expect(festivalDate('spring-higan', 2027)?.start).toEqual({ year: 2027, month: 3, day: 18 })
    expect(festivalDate('autumn-higan', 2027)?.start).toEqual({ year: 2027, month: 9, day: 20 })
  })
  it('says every day, spell and officer in plain words, in English and Thai', () => {
    expect(Object.keys(MARK_TH).sort()).toEqual(Object.keys(MARK_TEXT).sort())
    expect(Object.keys(MARK_SHORT).sort()).toEqual(Object.keys(MARK_TEXT).sort())
    expect(Object.keys(SPELL_TH).sort()).toEqual(Object.keys(SPELL_TEXT).sort())
    expect(Object.keys(SPELL_SHORT).sort()).toEqual(Object.keys(SPELL_TEXT).sort())
    expect(Object.keys(CHOKU_TH)).toEqual(Object.keys(CHOKU_TEXT))
    for (const t of [MARK_TH, SPELL_TH, CHOKU_TH]) for (const v of Object.values(t)) expect(v.text).toMatch(/[ก-๙]/)
  })
})
