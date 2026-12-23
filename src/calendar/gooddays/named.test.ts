// Reasons for one of two people name the person (ROADMAP J38).
import { beforeAll, describe, expect, it } from 'vitest'
import { LATE_IDS, loadArts } from '../../arts/load.ts'
import { computeChart } from '../../chart/engine/chart.ts'
import { BANGKOK } from '../../core/time/index.ts'
import { PURPOSES } from '../purposes.ts'
import { findDays } from './finder.ts'
import { nameDay, nameIn } from './named.ts'
import { gdPerson } from './person.ts'
import { textOf } from './term.ts'
import { ART_ORDER, type ArtDay } from './types.ts'

const born = (year: number, month: number, day: number, gender: 'male' | 'female') =>
  gdPerson(computeChart({ timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, useTrueSolarTime: false, ziHourRule: 'next-day', date: { year, month, day }, time: { hour: 9, minute: 0 }, gender }), 'x')

const lines = (a: ArtDay, lang: 'en' | 'th') => [...a.reasons, ...a.warnings, a.best ?? '', a.slotsNote ?? '', ...(a.slots ?? []).flatMap((s) => [s.label, s.note ?? '', s.use?.[lang] ?? ''])]

beforeAll(async () => await loadArts(LATE_IDS))

describe('naming the person', () => {
  it('says the name once, then "their" and "them"', () => {
    expect(nameIn('Today clashes with your birth year (your Chinese zodiac animal).', 'Ann', 'en')).toBe("Today clashes with Ann's birth year (their Chinese zodiac animal).")
    expect(nameIn("The day's wood element works against you, the day's fire element helps you.", 'Ann', 'en')).toBe("The day's wood element works against Ann, the day's fire element helps them.")
    expect(nameIn('You are in your three hard years: keep big starts modest.', 'Ann', 'en')).toBe('Ann is in the three hard years: keep big starts modest.')
    expect(nameIn('the weekday you were born on', 'Ann', 'en')).toBe('the weekday Ann was born on')
  })

  it('sets a Thai name off with spaces and leaves words that hold คุณ alone', () => {
    expect(nameIn('วันนี้ขัดกับปีเกิดของคุณ (ปีนักษัตรของคุณ)', 'Ann', 'th')).toBe('วันนี้ขัดกับปีเกิดของ Ann (ปีนักษัตรของ Ann)')
    expect(nameIn('ธาตุไฟของวันช่วยคุณ', 'แอน', 'th')).toBe('ธาตุไฟของวันช่วย แอน')
    expect(nameIn('เหมาะกับไหว้ขอบคุณเทพ คุณธรรมสวรรค์', 'Ann', 'th')).toBe('เหมาะกับไหว้ขอบคุณเทพ คุณธรรมสวรรค์')
  })

  it('leaves the name itself as it was written', () => {
    expect(nameIn('good for you', 'Your $& Highness', 'en')).toBe('good for Your $& Highness')
    expect(nameIn('ดีกับคุณ', 'คุณแม่', 'th')).toBe('ดีกับ คุณแม่')
  })

  it.each(['en', 'th'] as const)('leaves no "you" in any art, for any purpose (%s)', (lang) => {
    const people = [born(1991, 3, 4, 'female'), born(1986, 9, 24, 'male')]
    const left = new Set<string>()
    let named = 0
    PURPOSES.forEach((purpose, i) => {
      const from = { year: 2027, month: 1 + (i % 12), day: 1 + ((i * 7) % 25) }
      for (const d of findDays(ART_ORDER, { purpose, from, days: 2, person: people[i % 2], place: BANGKOK, lang, plain: true }))
        for (const a of d.arts)
          for (const s of lines(nameDay(a, 'Zed', lang), lang)) {
            if (s.includes('Zed')) named++
            if (lang === 'en' ? /\byou(r|rs|rself)?\b/i.test(s) : /(?<!ขอบ|พระ|บุญ)คุณ(?!ธรรม|ภาพ|สมบัติ|ค่า)/.test(s)) left.add(textOf(s))
            if (lang === 'th' && /\S(?<![(“"\u2063])Zed|Zed[^\s),:;.”"\u2063]/.test(s)) left.add(s)
          }
    })
    expect([...left]).toEqual([])
    expect(named).toBeGreaterThan(100)
  })
})
