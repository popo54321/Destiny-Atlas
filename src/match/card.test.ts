// The art cards of Compatibility and the match rules added in ROADMAP J38.
import { describe, expect, it } from 'vitest'
import { computeChart } from '../chart/engine/chart.ts'
import { gdPerson } from '../calendar/gooddays/person.ts'
import { ashtakoota, vedicMatch } from '../arts/vedic/match.ts'
import { thaiMatch } from '../arts/thai/match.ts'
import { westernMatch } from '../arts/western/match.ts'
import { kujaDosha } from '../arts/vedic/yogas.ts'
import { vedicFromChart } from '../arts/vedic/reading.ts'
import { ADVICE_WORDS } from './advice.words.ts'
import { artCard, tipsTold } from './card.ts'
import { compare } from './match.ts'
import { good, hard, note, on, PURPOSES, type ArtMatch } from './types.ts'

const at = (y: number, m: number, d: number, hour: number | null = 9, gender: 'male' | 'female' = 'male') =>
  gdPerson(computeChart({ timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, useTrueSolarTime: false, ziHourRule: 'next-day', date: { year: y, month: m, day: d }, time: hour === null ? null : { hour, minute: 0 }, gender }), `P${y}`)
const moon = (sign: number, nak: number) => ({ lon: nak * (360 / 27) + 1, sign, nak })
/** The same people on every run. */
let seed = 7
const rnd = (n: number) => {
  seed = (seed * 1103515245 + 12345) % 2147483648
  return Math.floor((seed / 2147483648) * n)
}
const crowd = Array.from({ length: 40 }, (_, i) => at(1960 + rnd(45), 1 + rnd(12), 1 + rnd(28), rnd(24), i % 2 ? 'male' : 'female'))

describe('an art card', () => {
  const m = { points: [good('a', 2), hard('b', 4, 'talk'), on(good('c', 9), 'money'), note('d'), hard('e', 9, 'money'), hard('f', 6, 'talk')] } as unknown as ArtMatch
  it('sorts the points into what goes well, where they rub and what is good to know', () => {
    const c = artCard(m)
    expect(c.goes.map((p) => p.text)).toEqual(['c', 'a'])
    expect(c.rubs.map((r) => [r.topic, r.points.map((p) => p.text)])).toEqual([
      ['talk', ['f', 'b']],
      ['money', ['e']],
    ])
    expect(c.notes.map((p) => p.text)).toEqual(['d'])
    expect(c.use).toBe('money')
    expect(artCard({ points: [note('x')] } as unknown as ArtMatch).use).toBeNull()
  })

  it('gives each topic’s advice once', () => {
    const told = tipsTold([m, m], ['money'])
    expect([...told[0]]).toEqual(['money'])
    expect([...told[1]].sort()).toEqual(['money', 'talk'])
  })

  it('loses no point, and has advice for every kind of strength, in both languages', () => {
    for (const w of [ADVICE_WORDS.en, ADVICE_WORDS.th])
      for (const purpose of PURPOSES)
        for (const art of compare(crowd[0], crowd[1], purpose, new Date(2026, 11, 22)).arts) {
          const c = artCard(art)
          expect(c.goes.length + c.notes.length + c.rubs.reduce((s, r) => s + r.points.length, 0)).toBe(art.points.length)
          if (c.goes.length) expect(w.use[c.use!][purpose === 'love' ? 'love' : 'kin']).toBeTruthy()
        }
  })
})

describe('Hindu matching: what sets a dosha aside', () => {
  it('Nadi: one star in two signs, or one sign with two stars, and the points stay', () => {
    // Krittika (index 2) lies in Aries and Taurus.
    const star = ashtakoota(moon(0, 2), moon(1, 2))
    expect([star.nadiDosha, star.nadiAside]).toEqual([true, 'same-star'])
    expect(star.kootas.find((k) => k.name === 'Nadi')!.got).toBe(0)
    // Ardra (5) and Punarvasu (6), both in Gemini, are both Adi.
    expect(ashtakoota(moon(2, 5), moon(2, 6)).nadiAside).toBe('same-sign')
    expect(ashtakoota(moon(0, 0), moon(0, 0)).nadiAside).toBeNull()
    expect(ashtakoota(moon(0, 0), moon(2, 5)).nadiAside).toBeNull()
    // Muhurta Ganapati: Leo and Sagittarius, Sun and Jupiter, friends; both Moons in the last nadi or the first.
    expect(ashtakoota(moon(4, 11), moon(8, 18)).nadiAside).toBe('friends')
    // Both in Rohini and Taurus: a star on both lists of exceptions (J95). The points stay.
    const rohini = ashtakoota(moon(1, 3), moon(1, 3))
    expect([rohini.nadiAside, rohini.total]).toEqual(['star', 28])
  })

  it('Bhakoot: one lord for both signs, or lords who are friends, and the points stay', () => {
    expect(ashtakoota(moon(0, 0), moon(7, 16)).bhakootAside).toBe('same-lord') // Aries, Scorpio: Mars
    expect(ashtakoota(moon(1, 3), moon(6, 14)).bhakootAside).toBe('same-lord') // Taurus, Libra: Venus
    expect(ashtakoota(moon(0, 0), moon(4, 9)).bhakootAside).toBe('friends') // Aries, Leo: Mars and Sun
    const hardPair = ashtakoota(moon(0, 0), moon(5, 12)) // Aries, Virgo: Mars and Mercury
    expect([hardPair.bhakootDosha, hardPair.bhakootAside]).toEqual([true, null])
    expect(ashtakoota(moon(0, 0), moon(7, 16)).kootas.find((k) => k.name === 'Bhakoot')!.got).toBe(0)
  })

  it('always says how the Mars check came out, and warns only when one has the mark and the other has none', () => {
    const seen = new Set<string>()
    for (let i = 0; i < crowd.length; i++)
      for (let j = i + 1; j < crowd.length; j += 3) {
        const s = [crowd[i], crowd[j]].map((p) => kujaDosha(vedicFromChart(p.chart)).status).sort()
        const line = vedicMatch(crowd[i], crowd[j], 'love')!.points.filter((p) => p.term === 'Mangal dosha')
        expect(line).toHaveLength(1)
        expect(line[0].tone).toBe(s.join() === 'absent,present' ? 'hard' : 'note')
        seen.add(s.join())
      }
    expect(seen.size).toBeGreaterThan(3)
  })
})

describe('Thai and Western matching', () => {
  it('says once that Monday and Thursday both help and rub', () => {
    const p = thaiMatch(at(2001, 1, 1), at(2001, 1, 4), 'love')!.points.filter((x) => /คู่ศัตรู|คู่ธาตุ/.test(x.text))
    expect(p).toHaveLength(1)
    expect(p[0].text).toMatch(/คู่ศัตรู/)
    expect(p[0].text).toMatch(/คู่ธาตุ/)
    expect(p[0].weight).toBe(-7)
    expect(p[0].plain).toContain('share an element')
  })

  it('puts strangers near the middle in Western matching', () => {
    for (const purpose of PURPOSES) {
      const xs: number[] = []
      for (let i = 0; i < crowd.length; i++) for (let j = i + 1; j < crowd.length; j += 2) xs.push(westernMatch(crowd[i], crowd[j], purpose)!.score)
      xs.sort((x, y) => x - y)
      expect(xs[xs.length >> 1], purpose).toBeGreaterThanOrEqual(45)
      expect(xs[xs.length >> 1], purpose).toBeLessThanOrEqual(56)
      expect(xs.filter((x) => x >= 60).length / xs.length, purpose).toBeLessThan(0.4)
    }
  })

  it('tells a couple where each Sun falls in the other’s chart, only when that birth time is known', () => {
    const houses = (a: ReturnType<typeof at>, b: ReturnType<typeof at>, p: 'love' | 'friend' = 'love') => westernMatch(a, b, p)!.points.filter((x) => /falls in P\d+'s house/.test(x.text)).length
    expect(houses(at(1990, 5, 1), at(1992, 8, 9))).toBe(2)
    expect(houses(at(1990, 5, 1), at(1992, 8, 9, null))).toBe(1)
    expect(houses(at(1990, 5, 1), at(1992, 8, 9), 'friend')).toBe(0)
  })
})

it('never tells anyone to part or that a match is doomed', () => {
  const BAD = /break up|doomed|don't marry|do not marry|divorce|separate for good|เลิกกัน|ห้ามแต่ง|หย่า|ไปไม่รอด|แย่ที่สุด/i
  for (let i = 0; i < 12; i++)
    for (const lang of ['en', 'th'] as const)
      for (const purpose of PURPOSES)
        for (const art of compare(crowd[i], crowd[i + 13], purpose, new Date(2026, 11, 22), lang).arts) {
          expect(art.headline).not.toMatch(BAD)
          for (const p of art.points) expect(`${p.plain} ${p.text}`).not.toMatch(BAD)
        }
})
