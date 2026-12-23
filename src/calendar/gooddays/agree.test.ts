// The arts read together by tradition for a real day (core/agree through the Good days runs):
// every purpose has topics, the traditions group the arts as planned, and a day's rows and the
// nearest agreed day come out whole. Also the saved tradition (bazi.tradition.v1).
import { describe, expect, it } from 'vitest'
import '../../arts/everyArt.ts'
import { computeChart } from '../../chart/engine/chart.ts'
import { ART_BASE } from '../../arts/base.ts'
import { ARTS } from '../../arts/registry.ts'
import { BANGKOK } from '../../arts/vedic/panchang.ts'
import { DAY_TOPICS, NO_PURPOSE, purposeBoost, purposeTopics, TRADITIONS } from '../../core/agree/index.ts'
import { setYears } from '../../i18n/years.ts'
import { setThaiRegion } from '../../shared/thaiRegion/thaiRegion.ts'
import { KEYS, read, remove } from '../../core/store/index.ts'
import { getTradition, setTradition } from '../../shared/tradition.ts'
import { PURPOSES } from '../purposes.ts'
import { dayAgree, nearestAgreedDay, run, withTopics } from './agree.ts'
import { gdPerson } from './person.ts'
import { ART_ORDER, type ArtDay, type DayCtx } from './types.ts'

const po = gdPerson(
  computeChart({ date: { year: 1994, month: 4, day: 15 }, time: { hour: 9, minute: 31 }, timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' }),
  'Po',
)
const ctxOf = (purpose: string): DayCtx => ({ date: { year: 2027, month: 1, day: 6 }, iso: '2027-01-06', weekday: 3, purpose: PURPOSES.find((p) => p.id === purpose)!, person: po, place: BANGKOK, daytimeOnly: true })
const read9 = (ctx: DayCtx) => ART_ORDER.map((a) => run(a, ctx)).filter((x): x is ArtDay => !!x)

describe('the arts together, by tradition', () => {
  it('gives every purpose but "any" at least one topic, and only known traditions a double weight', () => {
    for (const p of PURPOSES) {
      if (p.id === NO_PURPOSE) expect(purposeTopics(p), p.id).toEqual([])
      else expect(purposeTopics(p).length, p.id).toBeGreaterThan(0)
      for (const t of purposeBoost(p)) expect(TRADITIONS, p.id).toContain(t)
    }
  })

  it('groups the arts into five traditions', () => {
    const by = (t: string) => Object.values(ART_BASE).filter((b) => b.tradition === t).map((b) => b.id).sort()
    expect(by('chinese')).toEqual(['bazi', 'flyingstars', 'ziwei'])
    expect(by('japanese')).toEqual(['ninestar', 'sukuyo'])
    expect(by('korean')).toEqual(['saju'])
    expect(by('thaiIndian')).toEqual(['thai', 'vedic'])
    expect(by('western')).toEqual(['numerology', 'western'])
    // Every topic an art reads with is a real purpose.
    for (const a of Object.values(ARTS)) if (a.topics && a.topics.day !== 'mood') for (const id of Object.values(a.topics.day)) expect(PURPOSES.some((p) => p.id === id), `${a.id} ${id}`).toBe(true)
  })

  it('reads a day with no purpose topic by topic, and one with a purpose by its own row first', () => {
    const any = ctxOf('any')
    const all = dayAgree(any, read9(any))
    expect(all.purpose).toBeNull()
    expect(Object.keys(all.topics).sort()).toEqual([...DAY_TOPICS].sort())
    expect(all.head).toBe(all.overall!.result)
    const wed = ctxOf('wedding')
    const ag = dayAgree(wed, read9(wed))
    expect(ag.purposeTopics).toEqual(['love', 'home'])
    expect(Object.keys(ag.topics)).toEqual([])
    expect(Object.keys(withTopics(ag, wed, read9(wed)).topics).sort()).toEqual(['health', 'money', 'study', 'travel', 'work'])
    // Chinese, Japanese and Thai and Indian count double for a wedding.
    expect(ag.head.traditions.filter((t) => t.weight === 2).map((t) => t.tradition).sort()).toEqual(['chinese', 'japanese', 'thaiIndian'])
  })

  it('finds the nearest day all traditions agree on, within the days asked', () => {
    const ctx = ctxOf('travel')
    const iso = nearestAgreedDay('purpose', ctx, ART_ORDER, {}, 30)
    if (iso) expect(iso > ctx.iso && iso <= '2027-02-05').toBe(true)
    expect(nearestAgreedDay('purpose', ctx, ART_ORDER, {}, 0)).toBeNull()
  })
})

describe('the saved tradition', () => {
  it('keeps the choice under bazi.tradition.v1 and clears it for none', () => {
    const g = globalThis as { localStorage?: Storage }
    const original = g.localStorage
    const mem = new Map<string, string>()
    g.localStorage = { getItem: (k: string) => mem.get(k) ?? null, setItem: (k: string, v: string) => void mem.set(k, v), removeItem: (k: string) => void mem.delete(k) } as Storage
    setTradition('thaiIndian')
    expect(getTradition()).toBe('thaiIndian')
    expect(read(KEYS.tradition)).toBe('thaiIndian')
    setTradition(null)
    expect(getTradition()).toBeNull()
    expect(read(KEYS.tradition)).toBeNull()
    g.localStorage = original
  })
})

describe('kept readings', () => {
  // Everything a reading can rest on, changed one thing at a time and asked in turns: a kept reading
  // must equal one worked out afresh, so none can come from another person, region, language or place.
  const mai = gdPerson(computeChart({ date: { year: 1988, month: 9, day: 11 }, time: { hour: 22, minute: 5 }, timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, gender: 'female', useTrueSolarTime: false, ziHourRule: 'next-day' }), 'Mai')
  const west = { ...BANGKOK, longitude: 97.5 }
  const asks: [string, Partial<DayCtx>, (() => void)?][] = [
    ['Po', {}],
    ['another person', { person: mai }],
    ['nobody', { person: null }],
    ['Thai', { lang: 'th' }],
    ['plain Thai', { lang: 'th', plain: true }],
    ['a town further west', { place: west }],
    ['another zone', { place: { ...BANGKOK, timeZone: 'Asia/Kolkata' } }],
    ['the whole day', { daytimeOnly: false }],
    ['the north', { lang: 'th' }, () => setThaiRegion('chiangmai')],
    ['Isan', { lang: 'th' }, () => setThaiRegion('isan')],
    ['Thai in ค.ศ.', { lang: 'th' }, () => setYears('ad')],
    ['English in พ.ศ.', {}, () => setYears('be')],
  ]
  const usual = () => {
    setThaiRegion(null)
    remove(KEYS.years)
  }

  it('are the same as fresh ones, whatever was asked before', () => {
    const days = [6, 14].map((day): Partial<DayCtx> => ({ date: { year: 2027, month: 1, day }, iso: `2027-01-${String(day).padStart(2, '0')}`, weekday: new Date(Date.UTC(2027, 0, day)).getUTCDay() }))
    for (const purpose of ['any', 'wedding'])
      for (const day of days)
        for (const round of [1, 2])
          for (const [name, change, set] of asks) {
            set?.()
            const ctx = { ...ctxOf(purpose), ...day, ...change }
            for (const art of ART_ORDER) expect(run(art, ctx, ctx.purpose), `${art}, ${name}, ${purpose}, round ${round}`).toEqual(ARTS[art].goodDays!(ctx) ?? null)
            usual()
          }
  })
})
