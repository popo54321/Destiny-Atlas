// The helping element and the years (J81, docs/world-2026/core/bazi.md, section 10, jobs 2 and 3).
import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import { computeChart, type ChartInput } from '../../chart/engine/chart.ts'
import { splitGanZhi, type Branch, type Element, type Stem } from '../../core/ganzhi/index.ts'
import { plainProblems } from '../../reading/plainCheck.ts'
import { meetMonth, meetPillar, meetYear, nextGoodYear, stretchOfYear } from './flow.ts'
import { helpingElement } from './helping.ts'
import { chineseLuck } from './lucky.ts'
import { PLAIN_LUCK, plainFacts } from './plainLuck.ts'
import type { SimplePillar } from './pillars.ts'
import { baziReading } from './reading.ts'

const today = new Date('2026-12-22T05:00:00Z')
const four = (s: string): SimplePillar[] => s.split(' ').map((gz, i) => ({ key: (['year', 'month', 'day', 'hour'] as const)[i], ...splitGanZhi(gz) }))
const help = (s: string) => helpingElement(four(s))
const born = (year: number, month: number, day: number, hour: number | null, minute: number, gender: 'male' | 'female') =>
  computeChart({ date: { year, month, day }, time: hour === null ? null : { hour, minute }, timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, gender, useTrueSolarTime: false, ziHourRule: 'next-day' } as ChartInput)
const simple = (c: ReturnType<typeof born>): SimplePillar[] => c.pillars.map((p) => ({ key: p.key, stem: p.stem, branch: p.branch }))
const said = (c: ReturnType<typeof born>, id: string, lang: 'en' | 'th' = 'en') => baziReading(c, today, lang).sections.find((s) => s.id === id)!.plain!.join(' ')

describe('charts that follow, from 滴天髓闡微 (從象)', () => {
  const pair = (es: Element[] | undefined) => [...(es ?? []).slice(0, 2)].sort()
  it.each([
    ['戊戌 丙辰 乙未 丙戌', ['Earth', 'Fire']],
    ['壬寅 壬寅 庚寅 戊寅', ['Wood', 'Water']],
    ['丙寅 庚寅 壬午 乙巳', ['Fire', 'Wood']],
    ['辛巳 辛丑 乙酉 乙酉', ['Metal', 'Earth']],
    ['丙戌 壬辰 癸巳 甲寅', ['Earth', 'Fire']],
  ] as [string, Element[]][])('%s is shown both ways, the book’s among them', (chart, book) => {
    const h = help(chart)
    expect(h.chart).toBe('ordinary')
    expect(h.other?.kind).toBe('follow')
    expect(h.other?.element).toBe(book[0])
    expect(pair(h.other?.favourable)).toEqual([...book].sort())
  })

  it.each([
    ['癸卯 乙卯 甲寅 乙亥', ['Wood', 'Water']],
    ['丙午 甲午 丙午 甲午', ['Fire', 'Wood']],
  ] as [string, Element[]][])('%s goes with its own strength', (chart, book) => {
    const h = help(chart)
    expect(h.chart).toBe('self')
    expect(h.favourable.slice(0, 2)).toEqual(book)
  })

  it('leads with the strongest side when nothing holds the Day Master, and still names the other way', () => {
    const h = help('丁卯 丙午 癸卯 甲寅')
    expect(h.chart).toBe('follow')
    expect(h.favourable).not.toContain('Metal')
    expect(h.unfavourable).toContain('Metal')
    expect(h.other).toMatchObject({ kind: 'support' })
  })

  it('is never sure without a birth hour', () => {
    expect(help('丁卯 丙午 癸卯').chart).toBe('ordinary')
    expect(help('丁卯 丙午 癸卯').other?.kind).toBe('follow')
  })
})

describe('cold and heat', () => {
  it.each(['丙子 己亥 乙酉 壬午', '辛酉 庚子 甲子 丙寅', '庚寅 戊子 甲寅 丙寅'])('%s, winter Wood, takes Fire first', (chart) => {
    expect(help(chart).favourable[0]).toBe('Fire')
  })
  it('keeps Fire helpful, but not first, when a winter chart has plenty', () => {
    const h = help('甲申 丙子 乙酉 丙戌')
    expect(h.climate).toMatchObject({ element: 'Fire', state: 'enough' })
    expect(h.favourable).toEqual(['Earth', 'Fire'])
  })
  it('gives a winter Wood person Fire, and says why', () => {
    const c = born(1975, 12, 24, 23, 30, 'female')
    expect(c.analysis.help.before).toBe('Metal')
    expect(c.analysis.help.favourable[0]).toBe('Fire')
    expect(said(c, 'balance')).toContain('Wood needs sun to grow, so Fire')
    expect(said(c, 'balance', 'th')).toContain('ต้นไม้ต้องได้แดดถึงจะโต')
    expect(chineseLuck('Wood', c.analysis.help, 'female').rows[0].colours[0].name.en).toBe('red')
  })
  it('never leaves the season’s element on the list to go easy on', () => {
    for (let i = 0; i < 400; i++) {
      const h = born(1950 + (i % 60), 1 + ((i * 5) % 12), 1 + ((i * 11) % 28), (i * 7) % 24, 10, 'male').analysis.help
      if (h.climate) expect(h.unfavourable).not.toContain(h.climate.element)
      expect(h.favourable.filter((e) => h.unfavourable.includes(e))).toEqual([])
      expect(new Set(h.favourable).size).toBe(h.favourable.length)
    }
  })
})

describe('roots', () => {
  it('lets roots settle a close score', () => {
    // 15 April 1994, 09:31: 56.7% support, with roots in 戌 and 巳.
    const h = help('甲戌 戊辰 辛未 癸巳')
    expect(h.roots).toEqual({ points: 3, strong: ['hour'], light: ['year'], friends: 0 })
    expect([h.settledBy, h.label, h.favourable]).toEqual(['roots', 'Strong', ['Wood', 'Water']])
  })
})

describe('years inside their ten years', () => {
  const a = born(1994, 4, 15, 9, 31, 'male')
  const n = simple(a)
  const h = a.analysis.help
  const luck = a.luck.pillars

  it('weighs the year seven parts to three', () => {
    const ten = stretchOfYear(luck, 2032)!
    const own = meetPillar('壬', '子', n, h, ten).score
    const y = meetYear(2032, n, h, luck)
    expect(y.turns).toBeFalsy()
    expect(y.score).toBeCloseTo(0.7 * own + 0.3 * meetPillar(ten.stem, ten.branch, n, h).score, 1)
    expect(y.verdict).toBe('favourable')
  })

  it('says when a year repeats its ten years, or turns them round', () => {
    const stretch = (gz: string) => [{ ...(splitGanZhi(gz) as { stem: Stem; branch: Branch }), startYear: 2020, endYear: 2029 }]
    expect(meetYear(2027, n, h, stretch('丁未')).repeats).toBe(true)
    // 2027 is 丁未: a 丑 stretch is hit, and neither side helps this chart.
    expect(meetYear(2027, n, h, stretch('癸丑')).turns).toBe(true)
    expect(meetYear(2027, n, h, stretch('乙亥')).turns).toBe(false)
  })

  it('weighs a clash by what it hits, and halves one that a combination holds', () => {
    // 寅 hits 申. Metal harms the first chart; the second also has 巳, which holds 申 (六合).
    const s = { ...h, favourable: ['Wood' as const], unfavourable: ['Metal' as const] }
    const hit = (chart: string) => meetPillar('己', '寅', four(chart), s)
    const none = hit('己酉 己酉 己酉 己酉')
    const free = hit('己酉 己酉 己酉 己申')
    expect(none.eased).toEqual([])
    // +0.5 for shaking out the harmful branch, −0.25 for the 寅申 punishment.
    expect(free.score - none.score).toBeCloseTo(0.25)
    expect(hit('己酉 己巳 己酉 己申').eased).toEqual(['hour'])
  })

  it('gives a month its year as background', () => {
    const own = meetPillar('壬', '子', n, h).score
    expect(meetMonth('壬', '子', 2027, n, h, luck).score).toBeCloseTo(0.7 * own + 0.3 * meetYear(2027, n, h, luck).score, 1)
  })

  it('says so when the ten years or the year move the answer', () => {
    // The words must not promise more, or less, than the verdict: 2034 clashes with its ten years, so that is what is said.
    const y = meetYear(2034, n, h, luck)
    expect([y.verdict, y.turns, y.behind]).toEqual(['mixed', true, { what: 'ten', good: false }])
    expect(PLAIN_LUCK.en.year(plainFacts(y, h))).toContain('Plans may change direction')
    const calm = { ...y, turns: false }
    expect(PLAIN_LUCK.en.year(plainFacts(calm, h))).toContain('The ten years around it are harder')
    expect(PLAIN_LUCK.th.year(plainFacts(calm, h))).toContain('ช่วงสิบปีนี้ไม่ค่อยเอื้อ')
    expect(meetYear(2032, n, h, luck).behind).toBeUndefined()
  })

  it('ends with the next good year, however far off, in both languages', () => {
    expect(nextGoodYear(2029, n, h, luck)).toBe(2032)
    expect(said(a, 'years')).toMatch(/your next good year is 2032\.$/)
    expect(said(a, 'years', 'th')).toContain('ปีที่ดีปีต่อไปคือปี 2575')
  })

  it('no longer calls more than half of all years hard', () => {
    const seen = { favourable: 0, mixed: 0, challenging: 0 }
    let without = 0
    const people = 400
    for (let i = 0; i < people; i++) {
      const t = new Date(Date.UTC(1950, 0, 1) + i * 54.7 * 86400000)
      const c = born(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate(), (i * 7) % 24, (i * 13) % 60, i % 2 ? 'male' : 'female')
      const p = simple(c)
      for (let y = 2020; y < 2032; y++) seen[meetYear(y, p, c.analysis.help, c.luck.pillars).verdict]++
      if (!c.luck.pillars.some((l) => meetPillar(l.stem, l.branch, p, c.analysis.help).verdict === 'favourable')) without++
    }
    const all = people * 12
    expect(seen.challenging / all).toBeLessThan(0.4)
    expect(seen.favourable / all).toBeGreaterThan(0.2)
    // Before J81 a third of these people had no good ten-year stretch in their life.
    expect(without / people).toBeLessThan(0.15)
  })
})

describe('what people read', () => {
  it('stays plain for every kind of chart, in both languages', () => {
    const kinds = new Set<string>()
    const bad: string[] = []
    for (let i = 0; i < 700; i++) {
      const t = new Date(Date.UTC(1950, 0, 1) + i * 31.3 * 86400000)
      const c = born(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate(), i % 7 ? (i * 7) % 24 : null, 10, i % 2 ? 'male' : 'female')
      const h = c.analysis.help
      const kind = `${h.chart} ${h.other?.kind ?? ''} ${h.climate?.state ?? ''}`
      if (kinds.has(kind) && i % 10) continue
      kinds.add(kind)
      for (const lang of ['en', 'th'] as const) {
        const r = baziReading(c, today, lang)
        bad.push(...plainProblems(r, [], lang))
        for (const s of r.sections) for (const p of [...(s.plain ?? []), ...s.paragraphs]) if (/undefined|NaN/.test(p)) bad.push(p)
        for (const s of r.sections) for (const p of s.plain ?? []) if (lang === 'en' && p.split(/(?<=[.!?])\s+/).length > 3) bad.push(p)
      }
    }
    expect(bad).toEqual([])
    for (const k of ['follow support ', 'self support ']) expect([...kinds].some((x) => x.startsWith(k)), k).toBe(true)
    for (const k of [' follow ', ' transform ', ' first', ' enough']) expect([...kinds].some((x) => x.includes(k)), k).toBe(true)
  })

  it('names the other way under the colours, not among them', () => {
    const l = chineseLuck('Water', help('丁卯 丙午 癸卯 甲寅'), 'male')
    expect(l.note!.en).toContain('two ways')
    expect(l.rows.filter((r) => r.avoid)).toHaveLength(1)
    for (const r of l.rows) expect(r.why!.en).not.toContain('undefined')
  })
})

describe('Bazi and Korean Saju keep apart', () => {
  it('uses the old sum and the points alone in Saju only', () => {
    const files = (dir: string): string[] => readdirSync(dir, { withFileTypes: true }).flatMap((f) => (f.isDirectory() ? files(join(dir, f.name)) : /\.tsx?$/.test(f.name) && !/\.test\./.test(f.name) ? [join(dir, f.name)] : []))
    const src = join(import.meta.dirname, '../..')
    const wrong = files(src).filter((f) => {
      const path = f.slice(src.length + 1).replaceAll('\\', '/')
      if (path.startsWith('arts/saju/') || path === 'arts/bazi/flow.ts') return false
      return /\bassessPillar\b|\banalysis\.strength\b/.test(readFileSync(f, 'utf8'))
    })
    expect(wrong).toEqual([])
  })
})
