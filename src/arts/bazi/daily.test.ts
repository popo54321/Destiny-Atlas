// Bazi's daily reading (ROADMAP J83): the day's two characters against the person's own chart.
import { describe, expect, it } from 'vitest'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import type { DayCtx } from '../../calendar/gooddays/types.ts'
import { PURPOSES } from '../../calendar/purposes.ts'
import { computeChart } from '../../chart/engine/chart.ts'
import { BANGKOK, addDays, isoOf, type YMD } from '../../core/time/index.ts'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { lensView } from '../../shared/lens/lens.ts'
import { dayAnswer } from '../../pages/today/dayAnswer.ts'
import { dailyOf } from '../../pages/today/daily.ts'
import { baziDaily } from './daily.ts'
import { BEST_SIDE, BEST_STAR, SIDE_DAY } from './dailyTexts.ts'

const born = (year: number, month: number, day: number, time: { hour: number; minute: number } | null, gender: 'male' | 'female' = 'male') =>
  gdPerson(computeChart({ date: { year, month, day }, time, timeZone: 'Asia/Bangkok', latitude: 13.75, longitude: 100.5, gender, useTrueSolarTime: false, ziHourRule: 'next-day' }))
const ctx = (date: YMD, person: DayCtx['person']): DayCtx => ({ date, iso: isoOf(date), weekday: new Date(Date.UTC(date.year, date.month - 1, date.day)).getUTCDay(), purpose: PURPOSES[0], person, place: BANGKOK, daytimeOnly: false, lang: 'en' })
const from = { year: 2026, month: 12, day: 22 }
/** 15 April 1994, 09:31: 甲戌 戊辰 辛未 癸巳. Wood and Water help, Earth, Metal and Fire don't. */
const A = born(1994, 4, 15, { hour: 9, minute: 31 })
const on = (i: number, p: DayCtx['person'] = A) => baziDaily(ctx(addDays(from, i), p))!
/** The first day from 22 December 2026 with a pillar. */
const dayOf = (gz: string, p = A) => Array.from({ length: 60 }, (_, i) => on(i, p)).find((d) => d.term.en.includes(`pillar ${gz}`))!

describe('the day against the chart', () => {
  it('reads the stem as a side of life that helps or costs', () => {
    const wood = dayOf('甲午')
    expect(wood.lead!.why.en).toBe('Because it is a day of Wood, which in your chart stands for money and helps you.')
    expect(wood.areas.money!.day).toEqual([1])
    const earth = dayOf('戊子')
    expect(earth.lead!.why.en).toContain('support and learning and asks more of you')
  })
  it('counts a clash with the birth day against love, and a link with it for love', () => {
    // 未 clashes with 丑 and joins 午.
    expect(dayOf('癸丑').areas.love!.day).toContain(-1)
    expect(dayOf('癸丑').term.en).toContain('沖未')
    expect(dayOf('庚午').areas.love!.day).toContain(1)
  })
  it('uses the person’s own stars: 申 is the travelling horse of a Dog year, 子 the study star of a 辛 day', () => {
    expect(BEST_STAR.驛馬.lines).toContain(dayOf('戊申').best!.text)
    expect(BEST_STAR.文昌.lines).toContain(dayOf('甲子').best!.text)
  })
  it('is another day for another person, and nothing for nobody', () => {
    const other = born(1988, 6, 21, { hour: 12, minute: 15 }, 'female')
    const same = Array.from({ length: 30 }, (_, i) => i).filter((i) => on(i).lead!.text === on(i, other).lead!.text)
    expect(same.length).toBeLessThan(6)
    expect(baziDaily(ctx(from, null))).toBeNull()
  })
  it('asks for a birth time when there is none, and still reads the day', () => {
    const d = on(0, born(1994, 4, 15, null))
    expect(d.needsTime).toBe(true)
    expect(d.lead).toBeDefined()
    expect(on(0).needsTime).toBeUndefined()
  })
  it('speaks of a partner to grown-ups only', () => {
    // The day and the month of December 2026 both bring her partner's star.
    const partner = (year: number) => {
      const p = born(year, 5, 5, { hour: 9, minute: 31 }, 'female')
      return Array.from({ length: 12 }, (_, i) => baziDaily(ctx({ year: 2026, month: 12, day: i + 1 }, p))!.areas.love?.why ?? []).flat().filter((w) => w.en.includes('the sign of a partner'))
    }
    expect(partner(2018)).toEqual([])
    expect(partner(1990).length).toBeGreaterThan(0)
  })
  it('doesn’t repeat a sentence within a week', () => {
    for (let i = 0; i < 60; i++) for (let k = 1; k < 7; k++) expect(on(i).lead!.text).not.toBe(on(i + k).lead!.text)
  })
})

describe('on Today and Home', () => {
  it('never says the opposite of Today’s topic, for 12 people over 20 days', () => {
    for (let n = 0; n < 12; n++) {
      const p = born(1950 + n * 5, ((n * 5) % 12) + 1, ((n * 7) % 28) + 1, { hour: (n * 5) % 24, minute: 20 }, n % 2 ? 'male' : 'female')
      const who = { person: { id: 'p', form: DEFAULT_FORM, updated: '' }, index: 0, name: 'x', chart: p.chart, views: p, birthPlace: null } as never
      for (let i = 0; i < 20; i++) {
        const a = dayAnswer({ iso: isoOf(addDays(from, i)), saved: { purpose: 'any', place: 'bangkok', waking: false, hidden: [] }, who, lens: lensView({ lens: 'art:bazi', combine: false, chosen: true }), own: null, lang: 'en' })
        const d = dailyOf(a)!
        expect(d.art).toBe('bazi')
        for (const r of d.rows) {
          const v = a.ag!.topics[r.area]!.verdict
          if (v === 'avoid') expect(r.level).not.toBe('good')
          if (v === 'good' || v === 'veryGood') expect(r.level).not.toBe('care')
        }
      }
    }
  }, 30_000)
})

describe('its words', () => {
  const all = [
    ...Object.values(SIDE_DAY).flatMap((s) => [...s.helps, ...s.costs]),
    ...[...Object.values(BEST_STAR), ...Object.values(BEST_SIDE).flatMap((s) => [s.helps, s.costs])].flatMap((b) => [...b.lines, b.small]),
    ...Array.from({ length: 60 }, (_, i) => on(i)).flatMap((d) => [d.lead!.why, d.best!.why, ...Object.values(d.areas).flatMap((a) => a.why)]),
  ]
  it('hold for any day, speak of no illness or death, and leave no English in the Thai', () => {
    for (const { en, th } of all) {
      expect(en).not.toMatch(/\b(today|tomorrow|ill|sick|death|die|accident)\b/i)
      expect(th).not.toMatch(/วันนี้|พรุ่งนี้|ป่วย|ตาย|โรค|อุบัติเหตุ|[A-Za-z]/)
    }
  })
})
