// The reading must not say two opposite things (J70, docs/world-2026/core/bazi.md, job 7).
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { computeChart, type ChartInput } from '../../chart/engine/chart.ts'
import { CONTROLS, GENERATES, type Element } from '../../core/ganzhi/index.ts'
import { almanacFor } from '../../core/almanac/almanac.ts'
import { getCalendar } from '../../core/almanac/index.ts'
import { DayDetail } from './BaziCalendar.tsx'
import { MISSING_ROLE_PLAIN, PATTERN_PLAIN, WORK_PLAIN } from './plain.ts'
import { baziReading } from './reading.ts'
import { STRUCTURE_OF, type Structure } from './strength.ts'
import { EN } from './words.ts'
import { TH } from './words.th.ts'

const today = new Date('2026-12-22T05:00:00Z')
const born = (year: number, month: number, day: number, hour: number, minute: number, gender: 'male' | 'female', timeZone = 'Asia/Bangkok') =>
  computeChart({ date: { year, month, day }, time: { hour, minute }, timeZone, longitude: 100.5, latitude: 13.75, gender, useTrueSolarTime: false, ziHourRule: 'next-day' } as ChartInput)
type Chart = ReturnType<typeof born>
const section = (c: Chart, id: string, lang: 'en' | 'th' = 'en') => baziReading(c, today, lang).sections.find((s) => s.id === id)!
const plain = (c: Chart, id: string) => section(c, id).plain!.join(' ')
const partner = (c: Chart) => {
  const gods = c.input.gender === 'female' ? ['正官', '七杀'] : ['正财', '偏财']
  return c.analysis.tenGods.filter((g) => gods.includes(g.key)).reduce((t, g) => t + g.percent, 0)
}
const by = (o: Record<Element, Element>, e: Element) => (Object.keys(o) as Element[]).find((k) => o[k] === e)!
const elementOf = (dm: Element, k: Structure): Element =>
  ({ Companion: dm, Output: GENERATES[dm], Wealth: CONTROLS[dm], Influence: by(CONTROLS, dm), Resource: by(GENERATES, dm) })[k]

/** 15 April 1994, 09:31, male: money helps and rank does not. */
const A = born(1994, 4, 15, 9, 31, 'male')
/** 21 June 1988, 12:15, female: money and rank both help, and money is not in the chart; her partner star is 1%. */
const B = born(1988, 6, 21, 12, 15, 'female')
/** 24 December 1975, 23:30, female: her day stem and year stem are the same. */
const C = born(1975, 12, 24, 23, 30, 'female')

describe('one answer on money and work', () => {
  it('keeps money and rank apart', () => {
    expect(plain(A, 'career')).toContain('Money comes best from your own work')
    expect(plain(A, 'career')).not.toContain('bigger role')
    expect(plain(B, 'career')).toContain('Money and position both suit you')
  })

  it('does not call money hard to come by and then easy', () => {
    expect(plain(B, 'tengods')).not.toContain(MISSING_ROLE_PLAIN.Wealth)
    expect(plain(B, 'tengods')).toContain('the years that bring it')
  })

  it('never sends anyone towards an element on their list to go easy on, over 2,000 charts', () => {
    const wrong: string[] = []
    let costs = 0
    for (let i = 0; i < 2000; i++) {
      const t = new Date(Date.UTC(1950, 0, 1) + i * 10.957 * 86400000)
      const c = born(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate(), (i * 7) % 24, (i * 13) % 60, i % 2 ? 'male' : 'female')
      const bad = c.analysis.strength.unfavourable
      const avoid = (k: Structure) => bad.includes(elementOf(c.dayMaster.element, k))
      const career = plain(c, 'career')
      const pattern = plain(c, 'pattern')
      const love = plain(c, 'love')
      const say = (what: string) => wrong.push(`${t.toISOString().slice(0, 10)} ${what}`)
      for (const k of Object.keys(WORK_PLAIN) as Structure[]) if (avoid(k) && career.includes(WORK_PLAIN[k])) say(`work ${k}`)
      const god = c.analysis.pattern.tenGod
      if (god && avoid(STRUCTURE_OF[god])) {
        costs++
        for (const [, advice] of Object.values(PATTERN_PLAIN)) if (pattern.includes(advice)) say(`pattern ${god}`)
      }
      if (avoid('Wealth') && /Money comes best from your own work|Money and position both/.test(career)) say('money')
      if (avoid('Influence') && /clear position|Money and position both/.test(career)) say('rank')
      if (/settled/.test(love) && (avoid(c.input.gender === 'female' ? 'Influence' : 'Wealth') || partner(c) < 5)) say('partner')
    }
    expect(wrong.slice(0, 10)).toEqual([])
    expect(costs).toBeGreaterThan(100)
  }, 60_000)

  it('has all four answers on money and rank in both languages', () => {
    for (const w of [EN, TH]) {
      const said = [[true, true], [true, false], [false, true], [false, false]].flatMap(([money, rank]) => [w.career.plainMoney({ money, rank }), w.career.money('Wood', 'Earth', { money, rank })])
      expect(new Set(said).size).toBe(8)
    }
  })
})

describe('the partner star in four steps', () => {
  it('calls a trace faint, not a settled partnership', () => {
    expect(partner(B)).toBeLessThan(5)
    expect(plain(B, 'love')).toContain('Love runs quietly')
    expect(section(B, 'love').paragraphs[0]).toContain('faint')
    expect(section(B, 'love', 'th').plain![0]).toBe(TH.love.plainSpouse('faint'))
  })
})

describe('signs counted once', () => {
  it('lists a star once in a pillar and keeps both places it was counted from', () => {
    for (const c of [A, B, C]) {
      const keys = c.analysis.stars.map((s) => `${s.zh}:${s.pillar}:${s.branch}`)
      expect(new Set(keys).size).toBe(keys.length)
    }
    expect(C.analysis.stars.find((s) => s.zh === '天乙貴人' && s.pillar === 'month')!.from).toEqual(['day', 'year'])
  })
  it('names two good signs and one to watch, without a count', () => {
    const [good, watch] = section(C, 'stars').plain!
    expect(good).not.toMatch(/\d/)
    expect(watch).toMatch(/^One thing to watch: /)
  })
  it('gives nobody 天羅地網', () => {
    // 甲戌 day beside 乙亥: the pair that used to bring it.
    for (let d = 1; d <= 60; d++) expect(born(1995, 11, 1 + (d % 28), d % 24, 10, 'male').analysis.stars.map((s) => s.zh)).not.toContain('天羅地網')
  })
})

describe('the calendar at 23:00', () => {
  it('shows the luck of the day that starts then, as the almanac and Good days do, on every day of 2027', () => {
    const wrong: string[] = []
    for (const d of getCalendar(2027, { utcOffset: 7 })) {
      const text = renderToString(createElement(DayDetail, { d, lang: 'en' })).replace(/<[^>]*>/g, '')
      const [year, month, day] = d.date.split('-').map(Number)
      const { lateHour } = almanacFor(year, month, day)
      const at = text.indexOf('23:00–24:00')
      const row = text.slice(at, at + 60)
      if (at < 0 || !row.includes(`${lateHour.stem}子 ${lateHour.lucky ? '黃道' : '黑道'}`)) wrong.push(`${d.date} ${row}`)
    }
    expect(wrong).toEqual([])
  })
})
