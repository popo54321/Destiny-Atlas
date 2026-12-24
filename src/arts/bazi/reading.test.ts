import { describe, expect, it } from 'vitest'
import { computeChart } from '../../chart/engine/chart.ts'
import { baziReading } from './reading.ts'

const testPerson = computeChart({
  date: { year: 1994, month: 4, day: 15 },
  time: { hour: 9, minute: 31 },
  timeZone: 'Asia/Bangkok',
  longitude: 100.5,
  gender: 'male',
  useTrueSolarTime: false,
  ziHourRule: 'next-day',
})

describe('baziReading', () => {
  const r = baziReading(testPerson, new Date(2026, 11, 15))
  it('builds every main section', () => {
    const ids = r.sections.map((s) => s.id)
    for (const id of ['self', 'balance', 'pattern', 'tengods', 'career', 'love', 'health', 'family', 'stars', 'luck', 'years', 'advice']) expect(ids).toContain(id)
  })
  it('describes the 辛 Day Master and useful elements', () => {
    expect(r.headline).toContain('辛 Metal Day Master')
    expect(r.headline).toMatch(/Wood/)
    expect(r.headline).toMatch(/Water/)
    expect(r.sections[0].paragraphs[0]).toContain('jewellery')
  })
  it('covers the current luck pillar and three years', () => {
    const luck = r.sections.find((s) => s.id === 'luck')!
    expect(luck.paragraphs.join(' ')).toMatch(/Now, \d{4} to \d{4}/)
    const years = r.sections.find((s) => s.id === 'years')!
    expect(years.paragraphs).toHaveLength(3)
    expect(years.paragraphs[0]).toContain('2026')
  })
  it('has no empty text', () => {
    for (const s of r.sections) for (const p of [...s.paragraphs, ...(s.bullets ?? [])]) expect(p.trim().length).toBeGreaterThan(0)
  })
})

describe('the audit of December 2026 (J37)', () => {
  const chart = computeChart({ useTrueSolarTime: false, ziHourRule: 'next-day', date: { year: 1994, month: 4, day: 15 }, time: { hour: 9, minute: 31 }, timeZone: 'Asia/Bangkok', longitude: 100.5, gender: 'male' })
  const years = (iso: string, lang: 'en' | 'th' = 'en') => baziReading(chart, new Date(iso), lang).sections.find((s) => s.id === 'years')!

  it('lists the year still running in January, with the day it ends', () => {
    const jan = years('2027-01-10T05:00:00Z')
    expect(jan.plain!.map((t) => t.split(' looks')[0])).toEqual(['2026 (until 4 February)', '2027 (from 4 February)', '2028'])
    expect(jan.paragraphs[0]).toContain('丙午')
    expect(years('2027-01-10T05:00:00Z', 'th').plain![0]).toContain('(ถึง 4 ก.พ. นี้)')
    expect(years('2027-02-10T05:00:00Z').plain!.map((t) => t.split(' looks')[0])).toEqual(['2027', '2028', '2029'])
  })

  it('names what the climate table 窮通寶鑑 puts first, and keeps strength in charge', () => {
    // 三月辛金: "先壬後甲".
    const text = baziReading(chart, new Date('2026-12-15T05:00:00Z')).sections.find((s) => s.id === 'balance')!.paragraphs.join(' ')
    expect(text).toContain('壬 (Water) and 甲 (Wood), in that order,')
    expect(chart.analysis.strength.favourable).toEqual(['Wood', 'Water'])
  })
})
