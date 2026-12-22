import { describe, expect, it } from 'vitest'
import { computeChart, type ChartInput } from '../../chart/engine/chart.ts'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import { PURPOSES, type ArtMatch, type MatchPerson } from '../../match/types.ts'
import { sajuChart } from './chart.ts'
import { sajuMatch, soundOf } from './match.ts'
import { loveYears } from './when.ts'

const person = (name: string, year: number, month: number, day: number, hour: number, gender: 'male' | 'female'): MatchPerson =>
  gdPerson(computeChart({ date: { year, month, day }, time: { hour, minute: 10 }, timeZone: 'Asia/Seoul', longitude: 127, latitude: 37.5, gender, useTrueSolarTime: false, ziHourRule: 'next-day' } as ChartInput), name)

/** Couples spread over the years, for the balance and for the words. */
const COUPLES = Array.from({ length: 150 }, (_, i): [MatchPerson, MatchPerson] => [
  person('Jun', 1960 + (i % 45), 1 + ((i * 5) % 12), 1 + ((i * 7) % 28), (i * 3) % 24, 'male'),
  person('Mina', 1962 + ((i * 11) % 45), 1 + ((i * 7) % 12), 1 + ((i * 13) % 28), (i * 5) % 24, 'female'),
])
const point = (m: ArtMatch, term: string) => m.points.filter((p) => p.term?.includes(term))

describe('Korean couples in full (궁합)', () => {
  it('hears the sound of a pillar as the published example does', () => {
    // Man 甲戌, Fire, and woman 壬午, Wood: wood feeds fire, a good match.
    expect(soundOf({ stem: '甲', branch: '戌' })).toBe('Fire')
    expect(soundOf({ stem: '壬', branch: '午' })).toBe('Wood')
    const m = sajuMatch(person('Jun', 1994, 6, 1, 10, 'male'), person('Mina', 2002, 6, 1, 10, 'female'), 'love')
    const [outer] = point(m, 'outer match), 납음')
    expect(outer).toMatchObject({ tone: 'good', weight: 4 })
    expect(outer.plain).toContain('Wood feeds Fire')
  })

  it('gives sounds that clash two points off, and the same sound none', () => {
    const seen = new Set<string>()
    for (const [a, b] of COUPLES)
      for (const p of point(sajuMatch(a, b, 'love'), '납음')) seen.add(`${p.tone} ${p.weight} ${p.plain!.match(/feeds|holds|carry/)![0]}`)
    expect([...seen].sort()).toEqual(['good 4 feeds', 'hard -2 holds', 'note 0 carry'])
  })

  it('says what each is to the other, and counts it for nothing', () => {
    for (const purpose of PURPOSES)
      for (const [a, b] of COUPLES.slice(0, 20)) {
        const m = sajuMatch(a, b, purpose)
        const to = m.points.filter((p) => p.plain?.startsWith('To '))
        for (const p of to) expect([p.tone, p.weight]).toEqual(['note', 0])
        if (to.length === 1) expect(to[0].plain).toMatch(/^To each other, you are each an? /)
        else expect(to.map((p) => p.plain!.replace(/ is .*/, ''))).toEqual(['To Jun: Mina', 'To Mina: Jun'])
        if (purpose !== 'love') expect(to.map((p) => p.plain).join()).not.toMatch(/home|cook/)
      }
  })

  it('names an element one lacks and the other has, never one that works against them, and never twice', () => {
    let found = 0
    for (const [a, b] of COUPLES) {
      const m = sajuMatch(a, b, 'love')
      const fills = point(m, '오행')
      expect(fills.length).toBeLessThanOrEqual(2)
      for (const p of fills) {
        found++
        const me = p.plain!.includes('which Jun is') ? a : b
        const el = p.plain!.match(/plenty of (\w+)/)![1]
        const y = sajuChart(me.chart).yongsin
        expect([y.gisin, y.gusin].map((e) => e.toLowerCase())).not.toContain(el)
        expect(p.weight).toBe(y.yongsin.toLowerCase() === el ? 4 : 2)
      }
    }
    expect(found).toBeGreaterThan(10)
  })

  it('reads the same day sign as two people alike, at one point', () => {
    let found = 0
    for (const [a, b] of COUPLES)
      if (a.sajuDayBranch === b.sajuDayBranch && '辰午酉亥'.includes(a.sajuDayBranch)) {
        found++
        const p = sajuMatch(a, b, 'love').points.find((x) => x.plain?.startsWith('You are very alike'))
        expect(p).toMatchObject({ tone: 'hard', weight: -1, topic: 'space' })
      }
    expect(found).toBeGreaterThan(0)
  })

  it('keeps good and hard couples in balance', () => {
    const tones = COUPLES.map(([a, b]) => sajuMatch(a, b, 'love').tone)
    const share = (t: string) => tones.filter((x) => x === t).length / tones.length
    for (const t of ['good', 'mixed', 'hard']) expect(share(t), t).toBeGreaterThan(0.15)
  })

  it('names the years when love comes up for both, for a couple only and without moving the score', () => {
    const today = new Date(2026, 11, 22)
    const years = (m: ArtMatch) => m.points.find((p) => p.term?.startsWith('연애운'))
    let found = 0
    for (const [a, b] of COUPLES.slice(0, 40)) {
      const p = years(sajuMatch(a, b, 'love', 'en', today))
      expect(years(sajuMatch(a, b, 'friend', 'en', today))).toBeUndefined()
      const [ya, yb] = [a, b].map((x) => loveYears(sajuChart(x.chart), 2027).map((y) => y.year))
      const both = ya.filter((y) => yb.includes(y))
      const said = [...new Set([...(p?.text.matchAll(/\b20\d\d\b/g) ?? [])].map((x) => Number(x[0])))]
      expect(said.length).toBe(Math.min(3, both.length))
      for (const y of said) expect(both).toContain(y)
      if (p) {
        found++
        expect([p.tone, p.weight]).toEqual(['note', 0])
      }
    }
    expect(found).toBeGreaterThan(20)
    // Not for a couple with someone under 18.
    expect(years(sajuMatch(person('Jun', 1990, 5, 1, 10, 'male'), person('Mina', 2010, 5, 1, 10, 'female'), 'love', 'en', today))).toBeUndefined()
  })

  it('never tells two people to part, to stay or to put up with things', () => {
    for (const lang of ['en', 'th'] as const)
      for (const [a, b] of COUPLES)
        for (const p of sajuMatch(a, b, 'love', lang).points) {
          expect(`${p.text} ${p.plain}`).not.toMatch(/undefined|NaN|marry|divorce|break up|split up|leave (him|her|them)|stay together|soulmate|meant to be|เลิก|หย่า|อย่าแต่ง|ทนกัน|อดทน|เนื้อคู่/)
          if (lang === 'th') expect(p.plain!.replace(/Jun|Mina/g, '')).not.toMatch(/[A-Za-z,.]/)
        }
  })
})
