// Time slots for the Chinese, Korean, Zi Wei and Feng shui arts: the whole day in each art's
// own double hours, rated, with the best time always good and the classical cases checked.
import { describe, expect, it } from 'vitest'
import { Solar } from 'lunar-typescript'
import { computeChart } from '../../chart/engine/chart.ts'
import { PURPOSES } from '../purposes.ts'
import { BANGKOK } from '../../arts/vedic/panchang.ts'
import type { Branch } from '../../core/ganzhi/index.ts'
import { run } from './agree.ts'
import { findDays } from './finder.ts'
import { gdPerson, type GdPerson } from './person.ts'
import { hourGod, lmtShift } from '../../arts/saju/goodDays.ts'
import { hourStar } from '../../arts/flyingstars/goodDays.ts'
import { pad2 } from '../../core/time/index.ts'
import { type ArtDay, type Place } from './types.ts'
import type { ArtId } from '../../arts/types.ts'
import { quickestOf3 } from './testTiming.ts'

const chart = (time: { hour: number; minute: number } | null) =>
  computeChart({ date: { year: 1994, month: 4, day: 15 }, time, timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' })
// Test: 15 April 1994, 09:31 Bangkok, male.
const testPerson = gdPerson(chart({ hour: 9, minute: 31 }), 'Test')
const SEOUL: Place = { name: 'Seoul', latitude: 37.57, longitude: 126.98, timeZone: 'Asia/Seoul' }

function day(art: ArtId, iso: string, purpose: string, person: GdPerson | null = testPerson, place: Place = BANGKOK, daytimeOnly = true): ArtDay | null {
  const [y, m, d] = iso.split('-').map(Number)
  return run(art, {
    date: { year: y, month: m, day: d },
    iso: `${y}-${pad2(m)}-${pad2(d)}`,
    weekday: new Date(Date.UTC(y, m - 1, d)).getUTCDay(),
    purpose: PURPOSES.find((p) => p.id === purpose)!,
    person,
    place,
    daytimeOnly,
  })
}
const at = (r: ArtDay, hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return r.slots!.find((s) => s.from <= h * 60 + m && h * 60 + m < s.to)!
}

/** Slots cover 00:00–24:00 in order with no gap or overlap, each labelled and rated. */
function checkSlots(r: ArtDay) {
  const s = r.slots!
  expect(s.length).toBeGreaterThanOrEqual(12)
  expect(s[0].from).toBe(0)
  expect(s[s.length - 1].to).toBe(1440)
  for (let i = 0; i < s.length; i++) {
    expect(s[i].to).toBeGreaterThan(s[i].from)
    if (i) expect(s[i].from).toBe(s[i - 1].to)
    expect(s[i].label.trim()).not.toBe('')
    expect(['good', 'fair', 'poor']).toContain(s[i].rating)
  }
  expect(r.slotsNote).toBeTruthy()
}

/** Every slot inside a time range the best string names is rated good. */
function bestIsGood(r: ArtDay) {
  if (!r.best) return 0
  const ranges = [...r.best.matchAll(/(\d\d):(\d\d)–(\d\d):(\d\d)/g)]
  for (const m of ranges) {
    let from = +m[1] * 60 + +m[2]
    const to = +m[3] * 60 + +m[4] || 1440
    // "23:00–01:00" names this day's own 子 hour, the early piece 00:00–01:00; the 23:00–24:00
    // piece is the next day's 子 hour.
    if (to <= from) from = 0
    const inside = r.slots!.filter((s) => s.from < to && s.to > from)
    expect(inside.length).toBeGreaterThan(0)
    for (const s of inside) expect(s.rating, `${r.art} ${s.label} in best ${r.best}`).toBe('good')
  }
  return ranges.length
}

const DATES = ['2026-12-20', '2026-12-27', '2027-01-06', '2027-03-15', '2027-06-25', '2027-08-01']
const PURPOSE_IDS = ['contract', 'move', 'wedding', 'any', 'medical', 'study']

describe('slots for every date, purpose and person', () => {
  for (const art of ['bazi', 'saju', 'flyingstars', 'ziwei'] as ArtId[])
    it(`${art}: whole day covered, best time good`, () => {
      let named = 0
      for (const iso of DATES)
        for (const pid of PURPOSE_IDS)
          for (const person of art === 'ziwei' ? [testPerson] : [testPerson, null])
            for (const daytime of [true, false]) {
              const r = day(art, iso, pid, person, BANGKOK, daytime)!
              checkSlots(r)
              named += bestIsGood(r)
              // Seoul too: another zone and another solar shift.
              checkSlots(day(art, iso, pid, person, SEOUL, daytime)!)
            }
      if (art === 'bazi' || art === 'ziwei') expect(named).toBeGreaterThan(10)
    })
})

describe('Chinese double hours', () => {
  // qmrl888.com/2026-12-20.html (戊辰 day): 子 天牢 凶, 丑 玄武 凶, 寅 司命 吉, 卯 勾陈 凶, 辰 青龙 吉, 巳 明堂 吉,
  // 午 天刑 凶, 未 朱雀 凶, 申 金匮 吉, 酉 天德 吉, 戌 白虎 凶, 亥 玉堂 吉, and 23:00 甲子 白虎 凶.
  const gods: [string, string, boolean][] = [
    ['00:30', '天牢', false], ['02:00', '玄武', false], ['04:00', '司命', true], ['06:00', '勾陈', false],
    ['08:00', '青龙', true], ['10:00', '明堂', true], ['12:00', '天刑', false], ['14:00', '朱雀', false],
    ['16:00', '金匮', true], ['18:00', '天德', true], ['20:00', '白虎', false], ['22:00', '玉堂', true], ['23:30', '白虎', false],
  ]
  it('names the hour gods of 20 Dec 2026 as the almanac does, and never rates a Black Path hour good', () => {
    for (const person of [testPerson, null]) {
      const r = day('bazi', '2026-12-20', 'contract', person)!
      expect(r.slots).toHaveLength(13)
      for (const [t, god, yellow] of gods) {
        const s = at(r, t)
        expect(s.note).toContain(god)
        expect(s.note).toContain(yellow ? 'Yellow Path' : 'Black Path')
        if (!yellow) expect(s.rating).not.toBe('good')
      }
      // 戌 hour: 白虎 Black Path, clashes the 辰 day (日破) and the almanac says nothing is suitable.
      expect(at(r, '20:00').rating).toBe('poor')
      expect(at(r, '23:30').label).toMatch(/^甲子 Rat hour \(late 子/)
      expect(at(r, '00:30').label).toMatch(/^壬子 Rat hour \(early 子/)
    }
  })
  it('rates an hour that clashes Test’s day branch 未 poor', () => {
    const r = day('bazi', '2026-12-20', 'contract')!
    expect(at(r, '02:00').rating).toBe('poor')
    expect(at(r, '02:00').note).toContain('clashes your day branch 未')
  })
})

describe('Korean 시', () => {
  it('uses the same 황도시 as the Chinese almanac (60 days)', () => {
    let s = Solar.fromYmd(2026, 12, 1)
    for (let i = 0; i < 60; i++, s = s.next(1)) {
      const l = s.getLunar()
      for (const t of l.getTimes().slice(0, 12)) expect(hourGod(l.getDayZhi() as Branch, t.getZhi() as Branch).yellow).toBe(t.getTianShenLuck() === '吉')
    }
  })
  it('shifts the 시 30 minutes in Seoul, as Korean almanacs do, and 20 in Bangkok', () => {
    expect(lmtShift({ year: 2026, month: 12, day: 20 }, SEOUL)).toBe(30)
    expect(lmtShift({ year: 2026, month: 12, day: 20 }, BANGKOK)).toBe(20)
    const r = day('saju', '2026-12-20', 'contract', null, SEOUL)!
    expect(r.slots![0]).toMatchObject({ from: 0, to: 90 })
    expect(r.slots![0].label).toContain('조자시')
    expect(r.slots!.at(-1)).toMatchObject({ from: 23 * 60 + 30, to: 1440 })
    expect(r.slots!.at(-1)!.label).toContain('야자시')
    expect(at(r, '12:00').label).toContain('오시') // 오시 11:30–13:30
    expect(at(r, '11:20').label).toContain('사시')
  })
  it('keeps the hour names where the 시 start more than an hour after the clock’s (Paris in summer, 乙酉 day)', () => {
    const PARIS: Place = { name: 'Paris', latitude: 48.86, longitude: 2.35, timeZone: 'Europe/Paris' }
    const r = day('saju', '2026-07-10', 'contract', null, PARIS)!
    checkSlots(r)
    // Midnight falls inside 해시: the first 50 minutes are still the 甲申 day's, with its hour god.
    expect(at(r, '00:20').label).toContain('乙亥時')
    expect(at(r, '00:20').note).toContain(hourGod('申', '亥').hanja)
    expect(at(r, '01:30').label).toContain('丙子時')
    expect(at(r, '23:30').label).toContain('丁亥時')
    expect(at(r, '23:30').note).toContain(hourGod('酉', '亥').hanja)
  })
  it('gives the whole day where the clock and the sun are on two sides of the date line (Tonga)', () => {
    const TONGA: Place = { name: 'Nukuʻalofa', latitude: -21.14, longitude: -175.2, timeZone: 'Pacific/Tongatapu' }
    expect(lmtShift({ year: 2026, month: 7, day: 10 }, TONGA)).toBe(40)
    checkSlots(day('saju', '2026-07-10', 'contract', null, TONGA)!)
  })
  it('rates the 흑도시 and the hour that clashes the day poor on 20 Dec 2026 (戊辰)', () => {
    const r = day('saju', '2026-12-20', 'contract', null)!
    expect(at(r, '20:00').rating).toBe('poor') // 술시 백호, clashes 辰
    expect(at(r, '12:00').rating).toBe('poor') // 오시 천형
    expect(at(r, '16:00').rating).toBe('good') // 신시 금궤
    expect(at(r, '14:00').note).toContain('귀인시') // 戊 day: 丑 and 未
  })
})

describe('Feng shui hour stars', () => {
  it('matches lunar-typescript’s 時家九星 for every hour of two years', () => {
    // From the December solstice to 31 December the library still compares against the previous
    // winter solstice and keeps the stars falling; the rule (they rise from the winter solstice)
    // is checked on its own below, and those days are left out here.
    let s = Solar.fromYmd(2026, 1, 1)
    let checked = 0
    for (let i = 0; i < 730; i++, s = s.next(1)) {
      if (s.getMonth() === 12 && s.getDay() >= 21) continue
      checked++
      const l = s.getLunar()
      const d = { year: s.getYear(), month: s.getMonth(), day: s.getDay() }
      l.getTimes()
        .slice(0, 12)
        .forEach((t, h) => expect(hourStar(d, l.getDayZhi() as Branch, h)).toBe(t.getNineStar().getIndex() + 1))
    }
    expect(checked).toBeGreaterThan(700)
  })
  it('rates the Five Yellow hour and the hour breaker poor (20 Dec 2026, 戊辰, falling from 6)', () => {
    const r = day('flyingstars', '2026-12-20', 'contract', null)!
    expect(at(r, '02:00').label).toContain('star 5')
    expect(at(r, '02:00').rating).toBe('poor')
    expect(at(r, '20:00').note).toContain('hour breaker')
    expect(at(r, '20:00').rating).toBe('poor')
    expect(at(r, '12:00').label).toContain('star 9')
    expect(at(r, '12:00').rating).toBe('good')
    // After the winter solstice (22 Dec 2026 in China) the stars rise: 子午卯酉 days start the 子 hour at 1.
    expect(hourStar({ year: 2026, month: 12, day: 28 }, '子', 0)).toBe(1) // 丙子 day
    expect(hourStar({ year: 2026, month: 12, day: 28 }, '子', 1)).toBe(2)
  })
})

describe('Zi Wei 流時', () => {
  it('rates hours whose stem puts 化忌 on Test’s 夫妻 palace poor for a wedding', () => {
    // 壬 → 武曲 化忌, 己 → 文曲 化忌; Test's 夫妻 palace holds both.
    for (const iso of ['2026-12-21', '2026-12-23', '2026-12-25']) {
      const r = day('ziwei', iso, 'wedding')!
      const hits = r.slots!.filter((s) => /^[壬己]/.test(s.label))
      expect(hits.length).toBeGreaterThan(0)
      for (const s of hits) expect(s.rating).toBe('poor')
    }
  })
  it('gives no verdict without a birth time', () => {
    const noTime = gdPerson(chart(null))
    expect(day('ziwei', '2026-12-20', 'contract', noTime)).toBeNull()
  })
})

describe('speed', () => {
  for (const art of ['bazi', 'saju', 'flyingstars', 'ziwei'] as ArtId[])
    it(`${art}: 120 days well under a second`, () => {
      const purpose = PURPOSES.find((p) => p.id === 'contract')!
      findDays([art], { purpose, from: { year: 2027, month: 2, day: 1 }, days: 5, person: testPerson, place: BANGKOK }) // warm up
      const ms = quickestOf3((year) => {
        const days = findDays([art], { purpose, from: { year, month: 3, day: 1 }, days: 120, person: testPerson, place: BANGKOK })
        expect(days).toHaveLength(120)
        expect(days.every((d) => d.arts[0].slots?.length)).toBe(true)
      })
      expect(ms).toBeLessThan(600)
    })
})

describe('Feng shui: building and moving warnings (J24)', () => {
  const warn = (iso: string, purpose: string) => day('flyingstars', iso, purpose)!.warnings.join(' ')
  it('name the Grand Duke for building and moving, not for a trip', () => {
    expect(warn('2027-05-10', 'renovation')).toContain('太歲')
    expect(warn('2027-05-10', 'move')).toContain('太歲')
    expect(warn('2027-05-10', 'travel')).not.toContain('太歲')
  })
  it('count the ruling star by the 20 years the day falls in', () => {
    const text = (y: number) => Array.from({ length: 9 }, (_, i) => JSON.stringify(day('flyingstars', `${y}-06-0${i + 1}`, 'any'))).join(' ')
    expect(text(2023)).toContain('Period 8 (2004–2023)')
    expect(text(2026)).toContain('Period 9 (2024–2043)')
  })
})
