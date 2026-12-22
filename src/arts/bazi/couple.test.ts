// A couple's years and wedding months (ROADMAP J83).
import { describe, expect, it } from 'vitest'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import { computeChart } from '../../chart/engine/chart.ts'
import { MATCH_PAGE_WORDS } from '../../pages/match/words.ts'
import { charmed, coupleFacts } from './couple.ts'
import { meetYear } from './flow.ts'
import { baziMatch } from './match.ts'

const today = new Date('2026-12-22T05:00:00Z')
const born = (year: number, month: number, day: number, hour: number, gender: 'male' | 'female', name: string) =>
  gdPerson(computeChart({ date: { year, month, day }, time: { hour, minute: 10 }, timeZone: 'Asia/Bangkok', latitude: 13.75, longitude: 100.5, gender, useTrueSolarTime: false, ziHourRule: 'next-day' }), name)
const pair = (i: number) => [born(1960 + (i % 40), (i % 12) + 1, ((i * 7) % 28) + 1, (i * 5) % 24, i % 5 ? 'male' : 'female', 'Ann'), born(1965 + ((i * 3) % 40), ((i * 5) % 12) + 1, ((i * 11) % 28) + 1, (i * 7) % 24, 'female', 'Bee')] as const

describe('one line of years for two', () => {
  it('gives each person the year’s own mark, and puts a year under one heading only', () => {
    const kinds = new Set<string>()
    for (let i = 0; i < 80; i++) {
      const [a, b] = pair(i)
      const f = coupleFacts(a, b, today)!
      kinds.add(f.bestIs)
      expect(f.years.map((y) => y.year)).toEqual(Array.from({ length: 12 }, (_, k) => 2027 + k))
      for (const y of f.years) expect([y.a, y.b]).toEqual([a, b].map((p) => meetYear(y.year, p.pillars, p.strength, p.chart.luck.pillars).verdict))
      const at = (n: number) => f.years.find((y) => y.year === n)!
      for (const n of f.best) expect([at(n).a, at(n).b]).toContain('favourable')
      for (const n of [...f.best, ...f.love, ...(f.lighter ? [f.lighter] : [])]) expect([at(n).a, at(n).b]).not.toContain('challenging')
      for (const n of f.careful) expect([at(n).a, at(n).b]).toEqual(['challenging', 'challenging'])
      if (f.lighter) expect(f.lighter).toBeGreaterThan(f.careful[0])
    }
    expect([...kinds].sort()).toEqual(['both', 'none', 'one'])
  })
  it('gives the bride’s two months of the custom, in the first year hard for neither', () => {
    const i = Array.from({ length: 80 }, (_, k) => k).find((k) => coupleFacts(...pair(k), today)!.sooner && coupleFacts(...pair(k), today)!.brides.length)!
    const f = coupleFacts(...pair(i), today)!
    for (const b of f.brides) for (const m of b.months) expect(m.to >= `${f.sooner}-02-04`).toBe(true)
  })
  it('is for couples of 18 and over', () => {
    const [a, b] = [born(1990, 5, 5, 8, 'male', 'Ann'), born(2010, 5, 5, 8, 'female', 'Bee')]
    expect(coupleFacts(a, b, today)).toBeNull()
    expect(baziMatch(...pair(3), 'business', 'en', today).now).toBeUndefined()
    expect(baziMatch(...pair(3), 'love', 'en', today).now).toBeDefined()
  })
  it('moves no score: 桃花 is a note of no weight', () => {
    const i = Array.from({ length: 80 }, (_, k) => k).find((k) => charmed(...pair(k)))!
    const p = baziMatch(...pair(i), 'love', 'en', today).points.find((x) => x.term?.includes('桃花'))!
    expect([p.tone, p.weight]).toEqual(['note', 0])
  })
})

describe('what a couple reads', () => {
  it('never tells two people to part or stay, promises nothing, and names the button as the page does', () => {
    for (let i = 0; i < 80; i++)
      for (const lang of ['en', 'th'] as const) {
        const n = baziMatch(...pair(i), 'love', lang, today).now!
        const t = [n.title, n.first, ...n.parts.flatMap((p) => [p.head, ...p.lines]), n.basis].join(' ')
        expect(t).not.toMatch(/undefined|NaN|\b(divorce|split up|break up|widow|don’t marry|death|children)\b|หย่า|เลิกกัน|ตาย|อย่าแต่ง|แน่ๆ/i)
        if (lang === 'th') expect(t.replaceAll(/Ann|Bee/g, '')).not.toMatch(/[A-Za-z]/)
        expect(t).toContain(MATCH_PAGE_WORDS[lang].findWedding)
      }
  })
})
