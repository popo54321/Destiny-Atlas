// When love, money, work and study come up (ROADMAP J88), held to the example the research worked out
// (docs/world-2026/core/korean.md, rule 3): a woman born on 5 May 1990.
import { describe, expect, it } from 'vitest'
import { computeChart } from '../../chart/engine/chart.ts'
import { sajuChart } from './chart.ts'
import { sajuReading } from './reading.ts'
import { loveYears, sajuMonths, windowsOf, type Subject } from './when.ts'

const chart = (year: number, month: number, day: number, hour: number | null, gender: 'male' | 'female') =>
  sajuChart(computeChart({ date: { year, month, day }, time: hour === null ? null : { hour, minute: 10 }, timeZone: 'Asia/Seoul', longitude: 127, latitude: 37.5, gender, useTrueSolarTime: false, ziHourRule: 'next-day' }))
const mina = chart(1990, 5, 5, 12, 'female')
const at = new Date(2026, 5, 1)
const best = (s: Subject, today = at) => windowsOf(mina, 2026, today).subjects.find((x) => x.subject === s)!
const PEOPLE = Array.from({ length: 80 }, (_, i) => chart(1948 + ((i * 7) % 58), 1 + ((i * 5) % 12), 1 + ((i * 11) % 28), i % 9 ? (i * 5) % 24 : null, i % 2 ? 'female' : 'male'))

describe('years by subject', () => {
  it('give the research’s love points', () => {
    const p = Object.fromEntries(loveYears(mina, 2026).map((y) => [y.year, y.points]))
    expect([p[2026], p[2027], p[2030]]).toEqual([5, 5, 3])
    expect(p[2032]).toBeUndefined() // under two points: nothing is said
  })
  it('give the research’s money years, both good', () => {
    expect(best('money').best).toMatchObject([{ year: 2034, verdict: 'favourable' }, { year: 2035, verdict: 'favourable' }])
  })
  it('are three at most, best first, and come from the whole list', () => {
    for (const c of PEOPLE)
      for (const s of windowsOf(c, 2027, at).subjects) {
        expect(s.best.length).toBeLessThanOrEqual(3)
        for (let i = 1; i < s.best.length; i++) expect(s.best[i].points).toBeLessThanOrEqual(s.best[i - 1].points)
        expect(Math.max(...s.all.map((y) => y.points))).toBe(s.best[0].points)
        for (const y of s.all) expect(y.points).toBeGreaterThanOrEqual(2)
      }
  })
  it('read love by the partner’s star, or by both for someone who wants it so', () => {
    expect(best('love').stars).toEqual(['正官', '七杀'])
    const w = windowsOf(mina, 2026, at)
    const either = w.eitherWay.map((y) => y.year)
    for (const y of best('love').all) expect(either).toContain(y.year)
    expect(w.eitherWay.find((y) => y.year === 2035)!.points).toBeGreaterThan(best('love').all.find((y) => y.year === 2035)!.points)
  })
  it('say nothing of love, money or work before 18', () => {
    const child = chart(2009, 6, 2, 9, 'female')
    expect(windowsOf(child, 2027, new Date(2027, 5, 1)).subjects.map((s) => s.subject)).toEqual(['study'])
    expect(windowsOf(child, 2027, new Date(2027, 5, 2)).subjects.map((s) => s.subject)).toContain('love')
  })
})

describe('months', () => {
  it('begin at 입춘 and have the published pillars', () => {
    const m = sajuMonths(2027)
    expect(m.map((x) => x.stem + x.branch)).toEqual(['壬寅', '癸卯', '甲辰', '乙巳', '丙午', '丁未', '戊申', '己酉', '庚戌', '辛亥', '壬子', '癸丑'])
    for (let i = 1; i < 12; i++) expect(m[i].from).toBe(m[i - 1].to + 1)
  })
  it('are in the nearest of the years shown, never one that is over', () => {
    for (const today of [new Date(2026, 5, 1), new Date(2026, 8, 20)])
      for (const c of PEOPLE)
        for (const s of windowsOf(c, 2026, today).subjects) {
          expect(s.nearest).toBe(Math.min(...s.best.map((y) => y.year)))
          expect(s.months.length).toBeLessThanOrEqual(2)
          for (const m of s.months) {
            expect(Date.UTC(m.to.year, m.to.month - 1, m.to.day)).toBeGreaterThanOrEqual(Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()))
            expect([s.nearest, s.nearest + 1]).toContain(m.from.year)
          }
        }
  })
})

describe('the balance over many people', () => {
  it('nobody is left without a year for each subject, and strong years stay the smaller part', () => {
    const all = PEOPLE.flatMap((c) => windowsOf(c, 2027, at).subjects)
    expect(all).toHaveLength(PEOPLE.length * 5)
    const years = all.flatMap((s) => s.all)
    const strong = years.filter((y) => y.points >= 4).length / years.length
    expect(strong).toBeGreaterThan(0.1)
    expect(strong).toBeLessThan(0.4)
  })
})

describe('its words', () => {
  it('never promise, and never speak of marriage, divorce, babies or illness', () => {
    for (const lang of ['en', 'th'] as const)
      for (const c of PEOPLE) {
        const s = sajuReading(c, new Date(2026, 11, 22), lang).sections.find((x) => x.id === 'when')!
        const text = [...s.plain!, ...s.rows!.map((r) => r.text), ...s.paragraphs, ...s.bullets!, s.note].join(' ')
        expect(text).not.toMatch(/undefined|NaN|\bwill\b|marr|divorce|husband|wife|pregnan|baby|babies|ill\b|แต่งงาน|หย่า|สามี|ภรรยา|ท้อง|ตั้งครรภ์|มีลูก|ป่วย|แน่นอน/)
        // A year that asks for care never sends anyone to the big thing.
        for (const r of s.rows!) if (/All three need|Both need|It needs/.test(r.text)) expect(r.text).not.toMatch(/bigger role|sell something|sit an exam|job of your own/)
      }
  })
  it('start with next year once this one is nearly over', () => {
    const years = (d: Date) => sajuReading(mina, d).sections.find((x) => x.id === 'when')!.rows!.map((r) => r.text).join(' ')
    expect(years(new Date(2026, 5, 1))).toContain('2026')
    expect(years(new Date(2026, 11, 22))).not.toContain('2026')
  })
})
