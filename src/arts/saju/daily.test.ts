// The Korean daily reading (ROADMAP J88), held to the research's two people on 28 December 2026
// (docs/world-2026/core/korean.md, rule 2).
import { describe, expect, it } from 'vitest'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import type { DayCtx } from '../../calendar/gooddays/types.ts'
import { PURPOSES } from '../../calendar/purposes.ts'
import { computeChart } from '../../chart/engine/chart.ts'
import { addDays, BANGKOK, isoOf, type YMD } from '../../core/time/index.ts'
import { sajuDaily } from './daily.ts'
import { DAY_KIND, MEETING } from './dailyTexts.ts'

const born = (year: number, month: number, day: number, gender: 'male' | 'female', hour: number | null = 9) =>
  gdPerson(computeChart({ date: { year, month, day }, time: hour === null ? null : { hour, minute: 31 }, timeZone: 'Asia/Bangkok', latitude: 13.75, longitude: 100.5, gender, useTrueSolarTime: false, ziHourRule: 'next-day' }))
const ctx = (date: YMD, person: DayCtx['person']): DayCtx => ({ date, iso: isoOf(date), weekday: new Date(Date.UTC(date.year, date.month - 1, date.day)).getUTCDay(), purpose: PURPOSES[0], person, place: BANGKOK, daytimeOnly: false, lang: 'en' })
const testPerson = born(1994, 4, 15, 'male')
const mina = born(1990, 5, 5, 'female')
const DAY: YMD = { year: 2026, month: 12, day: 28 }
const on = (d: YMD, p: DayCtx['person']) => sajuDaily(ctx(d, p))!

describe('the kind of day', () => {
  it('is the research’s for its two people', () => {
    expect(on(DAY, testPerson).term.en).toBe('일진 병자(丙子) · 정관(正官).')
    expect(on(DAY, testPerson).lead!.text.en).toContain('duty and rules')
    const r = on(DAY, mina)
    expect(r.term.en).toContain('편관')
    expect(r.lead!.text.en).toContain(MEETING.clash.en)
    expect([...DAY_KIND['七杀'].good, DAY_KIND['七杀'].small].map((x) => x.en)).toContain(r.best!.text.en)
  })
  it('goes through all ten in ten days, and says it differently ten days later', () => {
    const ten = Array.from({ length: 10 }, (_, i) => on(addDays(DAY, i), testPerson).term.en.split(' · ')[1])
    expect(new Set(ten).size).toBe(10)
    for (const p of [testPerson, mina])
      for (let i = 0; i < 10; i++) {
        const [a, b] = [on(addDays(DAY, i), p), on(addDays(DAY, i + 10), p)]
        expect(b.term.en.split(' · ')[1]).toBe(a.term.en.split(' · ')[1])
        if (a.best!.why.en === b.best!.why.en && !a.best!.why.en.includes('don’t suit')) expect(b.best!.text.en).not.toBe(a.best!.text.en)
      }
  })
  it('has every meeting of the two animals, and its way for love', () => {
    const seen = new Set<string>()
    for (let i = 0; i < 12; i++) {
      const r = on(addDays(DAY, i), testPerson)
      const kind = (Object.keys(MEETING) as (keyof typeof MEETING)[]).find((k) => r.lead!.text.en.includes(MEETING[k].en))
      if (!kind) continue
      seen.add(kind)
      const love = r.areas.love?.day ?? []
      if (kind === 'combine' || kind === 'trine') expect(love).toContain(1)
      if (kind === 'clash' || kind === 'wonjin') expect(love).toContain(-1)
    }
    expect(seen.size).toBe(5)
  })
})

describe('who it is for', () => {
  it('reads the partner’s star for grown-ups only', () => {
    // A Wealth day for both; the boy is 12.
    const boy = born(2014, 4, 15, 'male')
    for (let i = 0; i < 10; i++) expect(on(addDays(DAY, i), boy).areas.love?.why.some((w) => w.en.startsWith('The day touches on love')) ?? false).toBe(false)
    expect(Array.from({ length: 10 }, (_, i) => on(addDays(DAY, i), testPerson).areas.love?.why.some((w) => w.en.startsWith('The day touches on love'))).filter(Boolean)).toHaveLength(2)
  })
  it('asks for the birth time when there is none, and gives nothing for nobody', () => {
    const r = on(DAY, born(1994, 4, 15, 'male', null))
    expect(r.needsTime).toBe(true)
    expect(r.how).toHaveLength(2)
    expect(sajuDaily(ctx(DAY, null))).toBeNull()
  })
})

describe('its words', () => {
  it('hold for any day, with no jargon, illness or English letters in Thai', () => {
    const all = [...Object.values(DAY_KIND).flatMap((k) => [k.about, ...k.good, k.small]), ...Object.values(MEETING)]
    for (let i = 0; i < 60; i++) for (const p of [testPerson, mina]) {
      const r = on(addDays(DAY, i), p)
      all.push(r.lead!.text, r.lead!.why, r.best!.why, ...Object.values(r.areas).flatMap((a) => a!.why))
    }
    for (const { en, th } of all) {
      expect(en).not.toMatch(/undefined|\b(today|tomorrow|ill|sick|death|accident|stem|branch|pillar)\b/i)
      expect(th).not.toMatch(/undefined|วันนี้|พรุ่งนี้|ป่วย|ตาย|โรค|อุบัติเหตุ|[A-Za-z]/)
    }
  })
})
