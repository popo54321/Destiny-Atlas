// J94: readings that belong to this person (docs/world-2026/core/vedic.md, 5.4 to 5.7).
import { describe, expect, it } from 'vitest'
import { computeChart, type ChartInput } from '../../chart/engine/chart.ts'
import type { Lang } from '../../i18n/lang.ts'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import { ymdOf } from '../../yearahead/dates.ts'
import { YA_WORDS } from '../../yearahead/words.ts'
import { pointsByHouse, pointsOf, weightOf } from './ashtakavarga.ts'
import { borders, clockTwice } from './border.ts'
import { KAAL_SARP_SHARE, SHARE, chapterFor, familyOf, hasTime, headlineYogas, oneIn, ranked } from './rarity.ts'
import { vedicExtras, vedicFromChart, vedicReading, vedicText } from './reading.ts'
import { easiestPart, saturnFacts } from './saturn.ts'
import { SEVEN, vedicChart, type VedicChart } from './vedic.ts'
import { gochar, yearEvents } from './yearAhead.ts'
import { findYogas, kaalSarp, saturnPhases, yogakaraka } from './yogas.ts'

const today = new Date('2026-12-22T05:00:00Z')
const at = today.getTime()
const thai = (y: number, m: number, d: number, time: [number, number] | null, gender: 'male' | 'female', latitude: number, longitude: number): ChartInput => ({
  date: { year: y, month: m, day: d }, time: time && { hour: time[0], minute: time[1] }, timeZone: 'Asia/Bangkok', latitude, longitude, gender, useTrueSolarTime: false, ziHourRule: 'next-day',
})
/** The research's three people. */
const A = thai(1994, 4, 15, [9, 31], 'male', 13.75, 100.5)
const B = thai(1988, 9, 2, [22, 40], 'female', 18.79, 98.98)
const C = thai(1967, 1, 20, [3, 15], 'male', 16.44, 102.83)
const chart = (i: ChartInput) => vedicFromChart(computeChart(i))
const reading = (i: ChartInput, lang: Lang = 'en', when = today) => vedicReading(chart(i), { gender: i.gender === 'female' ? 'female' : 'male', today: when }, lang)
const plain = (i: ChartInput, id: string, lang: Lang = 'en') => reading(i, lang).sections.find((s) => s.id === id)!.plain!.join(' ')
const birth = (ms: number, latitude = 13.75, longitude = 100.5) => vedicChart({ utcMillis: ms, timeKnown: true, latitude, longitude, timeZone: 'Asia/Bangkok', offsetMinutes: 420 })
/** Random births in Thailand between 1940 and 2025, the same every time. */
function births(n: number, seed = 94): VedicChart[] {
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const [from, to] = [Date.UTC(1940, 0, 1), Date.UTC(2026, 0, 1)]
  return Array.from({ length: n }, () => birth(from + rnd() * (to - from), 5.6 + rnd() * 14.8, 97.5 + rnd() * 8))
}

describe('Saturn’s and Jupiter’s points (Ashtakavarga)', () => {
  it('gives the three charts worked out in the research', () => {
    const rows = [birth(Date.UTC(1994, 3, 15, 2, 31)), birth(Date.UTC(1919, 5, 9, 22, 58)), birth(Date.UTC(1940, 11, 31, 17, 10), 18.79, 98.98)].map((c) => [pointsByHouse(c)!.join(' '), pointsOf(c, 'Saturn')!.join(' ')])
    expect(rows).toEqual([
      ['29 25 31 32 23 29 25 29 30 33 32 19', '2 3 1 5 4 2 4 2 3 3 6 4'],
      ['30 26 24 29 20 30 25 28 24 32 45 24', '3 4 3 2 3 1 5 2 5 2 4 5'],
      ['38 30 31 26 22 38 21 24 23 28 29 27', '2 1 4 3 4 7 4 3 2 2 3 4'],
    ])
  })
  it('always adds up to 48, 49, 39, 54, 56, 52 and 39', () => {
    for (const c of births(20)) expect(SEVEN.map((p) => pointsOf(c, p)!.reduce((a, b) => a + b))).toEqual([48, 49, 39, 54, 56, 52, 39])
  })
  it('is left out without a birth time', () => {
    const c = chart({ ...A, time: null })
    expect([pointsOf(c, 'Saturn'), pointsByHouse(c), easiestPart(c)]).toEqual([null, null, null])
    expect(reading({ ...A, time: null }).sections.find((s) => s.id === 'sadesati')!.paragraphs.join(' ')).not.toContain('8 points')
  })
  it('cuts at 3 and 5', () => expect([0, 3, 4, 5, 8].map(weightOf)).toEqual(['heavy', 'heavy', 'even', 'light', 'light']))
})

describe('Saturn weighed by the chart', () => {
  it('says when Saturn steps back: A rests from about 20 October 2027 to 24 February 2028', () => {
    const next = saturnFacts(chart(A), vedicExtras(chart(A), today), at)
    expect([next.next!.start, next.nextRest!.start, next.nextRest!.end].map((t) => new Date(t).toISOString().slice(0, 7))).toEqual(['2027-06', '2027-10', '2028-02'])
    expect(plain(A, 'sadesati')).toContain('the middle part looks the easiest. There’s a rest from October 2027 to February 2028.')
    expect(plain(A, 'sadesati')).toContain('Around then, in April 2027')
    expect(plain(A, 'sadesati', 'th')).toContain('มีช่วงให้พักตั้งแต่ตุลาคม 2570 ถึงกุมภาพันธ์ 2571')
  })
  it('names the part by where Saturn stands, also while it steps back and forth between parts', () => {
    // Saturn enters the middle part, steps back into the first and returns: the part follows it.
    const c = chart(A)
    for (const ph of saturnPhases(1, Date.UTC(2027, 0, 1), Date.UTC(2035, 0, 1)).filter((p) => p.kind === 'sade-sati'))
      for (let t = ph.start; t < ph.end; t += 20 * 86_400_000) {
        const ex = vedicExtrasAt(c, t, [ph])
        const f = saturnFacts(c, ex, t)
        expect(f.part === null, new Date(t).toISOString()).toBe(ph.breaks.some((b) => t >= b.start && t < b.end))
        if (f.part !== null) expect(f.part).toBe(ex.saturn.house)
      }
  })
  it('agrees with the calm line on the three patterns when Sade Sati is running', () => {
    expect(plain(C, 'doshas')).toContain('told in the part on Saturn')
    expect(plain(C, 'sadesati')).toContain('By your own chart this part is on the heavy side')
    expect(plain(A, 'doshas')).not.toContain('Saturn')
  })
  it('moves a planet’s say by one step at most, and leaves the houses as they were without a birth time', () => {
    const c = chart(A)
    const noTime = chart({ ...A, time: null })
    const [good, hard] = [{ jupiter: [2, 5, 7, 9, 11], saturn: [3, 6, 11] }, { jupiter: [3, 6, 8, 12], saturn: [12, 1, 2, 4, 5, 8] }]
    let moved = 0
    for (let m = 0; m < 120; m++) {
      const g = gochar(noTime, at + m * 30 * 86_400_000)
      const byHouse = good.jupiter.includes(g.jupiter) && good.saturn.includes(g.saturn) ? 1 : hard.jupiter.includes(g.jupiter) && hard.saturn.includes(g.saturn) ? -1 : 0
      expect(g.shift).toBe(byHouse)
      const own = gochar(c, at + m * 30 * 86_400_000).shift
      expect(Math.abs(own - byHouse)).toBeLessThanOrEqual(1)
      if (own !== byHouse) moved++
    }
    expect(moved).toBeGreaterThan(0)
  })
  it('puts the rest and the move of Rahu and Ketu on the Year ahead, the second with no good or bad mark', () => {
    const p = gdPerson(computeChart(A))
    const events = (lang: Lang) => yearEvents(p, Date.UTC(2027, 5, 1), Date.UTC(2028, 7, 1), YA_WORDS[lang])
    const on = (e: { date: ReturnType<typeof ymdOf> }) => `${e.date.year}-${e.date.month}-${e.date.day}`
    const en = events('en')
    expect(en.filter((e) => /rest from Saturn|picks up again/.test(e.title)).map(on)).toEqual(['2027-10-20', '2028-2-23'])
    expect(en.filter((e) => e.term.startsWith('Rahu')).map((e) => [on(e), e.tone])).toEqual([['2028-6-24', 'neutral']])
    expect(en.find((e) => e.term.startsWith('Sade Sati'))!.text).toContain('on the heavy side')
    expect(events('th').filter((e) => e.title.startsWith('ราหู'))).toHaveLength(1)
  })
})
function vedicExtrasAt(c: VedicChart, t: number, phases: ReturnType<typeof saturnPhases>) {
  return { ...vedicExtras(c, today), phases, saturn: saturnHouse(c, t) }
}
const saturnHouse = (c: VedicChart, t: number) => ({ sign: 0, house: gochar(c, t).saturn })

describe('special patterns by rarity', () => {
  it('still has the shares written down in rarity.ts', { timeout: 60_000 }, () => {
    const all = births(3000)
    const has: Record<string, number> = {}
    const clear: Record<string, number> = {}
    let sarp = 0
    for (const c of all) {
      const ys = findYogas(c)
      for (const f of new Set(ys.map((y) => familyOf(y.id)))) has[f] = (has[f] ?? 0) + 1
      for (const f of new Set(ys.filter((y) => y.strong).map((y) => familyOf(y.id)))) clear[f] = (clear[f] ?? 0) + 1
      if (kaalSarp(c).status === 'present') sarp++
    }
    expect(Object.keys(has).sort()).toEqual(Object.keys(SHARE).sort())
    for (const [f, s] of Object.entries(SHARE)) {
      expect(Math.abs((has[f] / all.length) * 100 - s.has), f).toBeLessThan(3)
      expect(Math.abs((clear[f] / all.length) * 100 - s.clear), f).toBeLessThan(3)
    }
    expect(Math.abs((sarp / all.length) * 100 - KAAL_SARP_SHARE)).toBeLessThan(2)
  })
  it('leads with at most two clear ones, the rarest first, one of each kind and with years to work in', () => {
    for (const c of births(150, 7)) {
      const ys = findYogas(c)
      const top = headlineYogas(c, ys)
      expect(top.length).toBeLessThanOrEqual(2)
      expect(top.every((y) => y.strong && hasTime(c, y))).toBe(true)
      if (top.length === 2) {
        expect(familyOf(top[0].id)).not.toBe(familyOf(top[1].id))
        expect(SHARE[familyOf(top[0].id)].clear).toBeLessThanOrEqual(SHARE[familyOf(top[1].id)].clear)
      }
      const order = ranked(ys, true)
      expect(order.findIndex((y) => !y.strong) === -1 || order.slice(order.findIndex((y) => !y.strong)).every((y) => !y.strong)).toBe(true)
    }
  })
  it('names the years: A’s Saturn pattern shows from 2041 to 2060', () => {
    const c = chart(A)
    const [top] = headlineYogas(c, findYogas(c))
    expect(top.id).toBe('mahapurusha-Saturn')
    const ch = chapterFor(c, top.planets, at)!
    expect([new Date(ch.start).getUTCFullYear(), new Date(ch.end).getUTCFullYear(), ch.when]).toEqual([2041, 2060, 'ahead'])
    expect(plain(A, 'yogas')).toContain('Only about 1 person in 12 has it')
    expect(plain(A, 'yogas')).toContain('from 2041 to 2060')
    expect(plain(A, 'yogas', 'th')).toContain('ปี 2584 ถึง 2603')
  })
  it('counts the yogakaraka with the rising sign: six of the twelve have one', () => {
    const signs = new Set<number>()
    for (const c of births(200)) {
      expect(findYogas(c).some((y) => y.id.startsWith('yogakaraka'))).toBe(false)
      if (yogakaraka(c)) signs.add(c.lagna.sign)
    }
    expect([...signs].sort((a, b) => a - b)).toEqual([1, 3, 4, 6, 9, 10])
    expect(plain(A, 'lagna')).toContain('Saturn is your most helpful planet')
  })
  it('rounds “1 person in …”', () => expect([34, 22.5, 19.5, 8.4, 3.2].map(oneIn)).toEqual([3, 4, 5, 12, 30]))
})

describe('Kaal Sarp, told honestly', () => {
  it('is present or absent, never partial, and needs no ceremony', () => {
    const all = births(120, 3)
    expect(new Set(all.map((c) => kaalSarp(c).status))).toEqual(new Set(['present', 'absent']))
    const c = all.find((x) => kaalSarp(x).status === 'present')!
    const en = vedicReading(c, { today }).sections.find((s) => s.id === 'doshas')!
    expect(en.plain!.join(' ')).toContain('nobody has shown how old the idea is. You don’t need a ceremony for it.')
    expect([...en.bullets!, ...en.plain!].join(' ')).not.toMatch(/modern/)
    const th = vedicReading(c, { today }, 'th').sections.find((s) => s.id === 'doshas')!
    expect(th.plain!.join(' ')).toContain('ไม่ต้องทำพิธีแก้')
    expect([...th.bullets!, ...th.plain!].join(' ')).not.toMatch(/สมัยใหม่|เพิ่งมี/)
  })
})

describe('a birth time close to a border', () => {
  it('names what five minutes either way would change', () => {
    let rising = 0
    for (const [i, c] of births(300).entries()) {
      const list = borders(c)
      for (const b of list) expect(b.earlier !== null || b.later !== null).toBe(true)
      const r = list.find((b) => b.part === 'rising')
      if (i < 10 || (r && rising < 3)) {
        const text = vedicReading(c, { today }).sections[0].plain!.join(' ')
        expect(text.includes('close to a border')).toBe(list.some((b) => b.part === 'rising' || b.part === 'star'))
      }
      if (!r) continue
      rising++
      // The sign named is the one the chart really has five minutes away.
      const m = r.later !== null ? 5 : -5
      const moved = birth(c.utcMillis + m * 60_000, c.place!.latitude, c.place!.longitude)
      expect(moved.lagna.sign).toBe(r.later ?? r.earlier)
    }
    expect(rising).toBeGreaterThan(10) // about 8 in 100
    expect(rising).toBeLessThan(45)
  })
  it('says nothing without a birth time', () => expect(borders(chart({ ...A, time: null }))).toEqual([]))
  it('knows when the clock showed the time twice', () => {
    const la = (h: number, day: number) => chart({ ...A, date: { year: 2020, month: 11, day }, time: { hour: h, minute: 30 }, timeZone: 'America/Los_Angeles', latitude: 34.05, longitude: -118.24 })
    const c = la(1, 1)
    expect(clockTwice(c)).not.toBeNull()
    expect(clockTwice({ ...c, utcMillis: c.utcMillis + (clockTwice(c) === 'first' ? 1 : -1) * 3_600_000 })).toBe(clockTwice(c) === 'first' ? 'second' : 'first')
    expect([la(0, 1), la(2, 1), la(1, 2), chart(A)].map(clockTwice)).toEqual([null, null, null, null])
    expect(vedicReading(c, { today }).sections[0].plain!.join(' ')).toContain('came round twice')
  })
})

describe('the reading belongs to one person', () => {
  it('opens A and B, who share rising sign, Moon star and long chapter, on different lines', () => {
    const [a, b] = [reading(A).plainHeadline!, reading(B).plainHeadline!]
    expect(a).not.toBe(b)
    expect(b).toMatch(/^Until December 2027 your focus is hard work that lasts/)
    expect(reading(B, 'th').plainHeadline).toMatch(/^ช่วงนี้ถึงธันวาคม 2570 เรื่องสำคัญคืองานหนัก/)
  })
  it('gives the next three stretches with their months', () => {
    const next = reading(A).sections.find((s) => s.id === 'dasha')!.plain![2]
    expect(next.match(/From \w+ \d{4}/g)).toEqual(['From April 2027', 'From October 2029', 'From February 2032'])
  })
  it('says what everyone gets once, at the end', () => {
    for (const i of [A, B, C]) {
      const all = reading(i).sections.flatMap((s) => s.plain!)
      expect(all.filter((p) => /see a doctor/.test(p))).toHaveLength(1)
      expect(all.at(-1)).toContain('nothing here needs paying for')
      expect(all.join(' ')).not.toMatch(/care and honest talk|ups and downs like anyone/)
    }
  })
  it('has no frightening words about Saturn or the patterns', () => {
    for (const c of births(12, 5))
      for (const lang of ['en', 'th'] as const) {
        const r = vedicReading(c, { today }, lang)
        const text = r.sections.filter((s) => ['sadesati', 'doshas', 'yogas'].includes(s.id)).flatMap((s) => [s.plainTitle!, ...s.plain!, ...(s.id === 'sadesati' ? s.paragraphs : [])]).join(' ')
        expect(text).not.toMatch(/testing|\bpeak|afflict|curse|danger|death|illness|bad luck|เคราะห์ร้าย|อันตราย|ความตาย|ซวย/i)
      }
  })
  it('gives the AI text the points, the rarity and the border', () => {
    const c = chart(A)
    const text = vedicText(c, undefined, today)
    expect(text).toContain('Ashtakavarga of Saturn, Aries to Pisces: 2 3 1 5 4 2 4 2 3 3 6 4')
    expect(text).toContain('% of births have it')
    expect(text).toContain('Yogakaraka: Saturn')
  })
})
