// Other peoples' birthdays and ages (ROADMAP J105): the published examples in
// docs/world-2026/sections/birthday-ages.md, the days that are easy to get wrong, and the wording rules.
import { describe, expect, it } from 'vitest'
import type { YMD } from '../../core/time/date.ts'
import { PLACES } from '../pray/data.ts'
import { BIRTHDAY_CUSTOMS, CAREFUL_AGES, HAPPY_AGES, LONG_LIFE_AGES, lunarMonthOf, nextAge, ownAnimalYear } from './customs.ts'
import type { BirthCustom, Born } from './customTypes.ts'
import WORLD from './world.ts'
import { longAge, solonPart, tamTai } from './world/ages.ts'
import { burmeseDay } from './world/birthdays.ts'

const d = (year: number, month: number, day: number): YMD => ({ year, month, day })
const TODAY = d(2026, 12, 22)
const NID: Born = { birth: d(1990, 8, 15), time: { hour: 10, minute: 0 } } // a Wednesday, Horse
const LISTS = { birthday: [...BIRTHDAY_CUSTOMS, ...WORLD.birthday], ages: [...CAREFUL_AGES, ...WORLD.ages], happy: [...HAPPY_AGES, ...WORLD.happy] }
const ALL: BirthCustom[] = Object.values(LISTS).flat()

describe('birthdays elsewhere', () => {
  it('splits the Burmese Wednesday at noon, and gives both when the hour isn’t known', () => {
    const at = (hour: number) => burmeseDay({ ...NID, time: { hour, minute: 0 } })
    expect(at(11)).toEqual([3])
    expect(at(12)).toEqual([4])
    expect(at(23)).toEqual([4])
    expect(burmeseDay({ ...NID, time: null })).toEqual([3, 4])
    // Sunday 12 to Saturday 18 August 1990, without the Wednesday.
    expect([12, 13, 14, 16, 17, 18].map((day) => burmeseDay({ birth: d(1990, 8, day), time: null })[0])).toEqual([0, 1, 2, 5, 6, 7])
  })
  it('takes the Chinese flower by the lunar month, a leap month as the month it repeats', () => {
    expect(lunarMonthOf(NID.birth)).toBe(6)
    expect(lunarMonthOf(d(1990, 1, 15))).toBe(12)
    expect(lunarMonthOf(d(1990, 7, 1))).toBe(5) // leap month 5 of 1990
    expect(BIRTHDAY_CUSTOMS[0].rows![BIRTHDAY_CUSTOMS[0].find!(NID, TODAY)[0]].is.en).toBe('lotus')
  })
  it('has a row for every birth date', () => {
    for (const x of LISTS.birthday) for (let m = 1; m <= 12; m++) for (let day = 1; day <= 28; day++) for (const i of x.find!({ birth: d(1991, m, day), time: null }, TODAY)) expect(x.rows![i], x.id).toBeTruthy()
    for (const id of ['birthstone', 'birth-flower']) expect(LISTS.birthday.find((x) => x.id === id)!.rows).toHaveLength(12)
  })
})

describe('careful ages elsewhere', () => {
  it('gives the own-animal year by Chinese New Year', () => {
    expect(ownAnimalYear(NID.birth, TODAY)).toEqual({ now: true, year: 2026, from: d(2026, 2, 17), to: d(2027, 2, 5) })
    expect(ownAnimalYear(NID.birth, d(2027, 2, 6))).toMatchObject({ now: false, year: 2038 })
    // Born before the New Year: the Snake of 1989.
    expect(ownAnimalYear(d(1990, 1, 15), TODAY)).toMatchObject({ now: false, year: 2037 })
    // The year of birth itself is not a return.
    expect(ownAnimalYear(d(2026, 5, 1), TODAY)).toMatchObject({ now: false, year: 2038 })
    // An edict of 1660 named 1661 as the own-animal year of the empress dowager Xiaozhuang, born in 1613.
    expect(ownAnimalYear(d(1613, 6, 1), d(1660, 12, 1)).year).toBe(1661)
  })
  it('gives the three years by the birth animal', () => {
    expect(tamTai(NID.birth, TODAY)).toEqual({ now: 0, from: 2028 })
    // HoaTieu for 2023: Monkey, Rat and Dragon. The research's table: Rabbit, Goat and Pig have 2025 to 2027.
    const on = d(2023, 6, 1)
    const year = (y: number, today: YMD) => tamTai(d(y, 6, 1), today).now
    expect(Array.from({ length: 12 }, (_, i) => 1984 + i).filter((y) => year(y, on))).toEqual([1984, 1988, 1992])
    expect(Array.from({ length: 12 }, (_, i) => 1984 + i).filter((y) => year(y, TODAY))).toEqual([1987, 1991, 1995])
    expect(tamTai(d(1987, 6, 1), TODAY)).toEqual({ now: 2, from: 2025 })
    // The Korean royal records: Lady Jang, born in the Pig year 1659, began hers in 1701.
    expect(tamTai(d(1659, 6, 1), d(1701, 6, 1))).toEqual({ now: 1, from: 1701 })
    // Tết came on 21 January in 1985, a month before Chinese New Year: Ox, not Rat.
    expect(tamTai(d(1985, 1, 25), TODAY).from).toBe(2031)
    expect(tamTai(d(1985, 1, 20), TODAY).from).toBe(2034)
  })
  it('puts a person in one of Solon’s sevens', () => {
    expect(solonPart(NID.birth, TODAY)).toBe(5)
    expect(solonPart(NID.birth, d(2032, 8, 14))).toBe(5)
    expect(solonPart(NID.birth, d(2032, 8, 15))).toBe(6)
    expect(solonPart(d(1950, 1, 1), TODAY)).toBe(10)
    expect(solonPart(d(2026, 12, 1), TODAY)).toBe(0)
  })
  it('gives no personal answer where the sources don’t agree on the start (AG-01 and AG-02)', () => {
    for (const id of ['mushel', 'roman-sevens', 'tibetan-own-animal', 'korean-nines']) {
      const x = LISTS.ages.find((a) => a.id === id)!
      expect(x.own ?? x.find, id).toBeUndefined()
    }
  })
})

describe('ages to celebrate', () => {
  it('finds the next one, and the one a person is in', () => {
    expect(nextAge(NID.birth, TODAY, LONG_LIFE_AGES)).toEqual({ age: 60, now: false, on: d(2050, 8, 15) })
    expect(nextAge(d(1949, 3, 1), TODAY, LONG_LIFE_AGES)).toMatchObject({ age: 77, now: true })
    expect(nextAge(d(1920, 3, 1), TODAY, LONG_LIFE_AGES)).toBeNull()
  })
  it('counts 77 years, 7 months and 7 days', () => {
    expect(longAge(d(1950, 3, 10), 77)).toEqual(d(2027, 10, 17))
    expect(longAge(d(1950, 3, 10), 88)).toEqual(d(2038, 11, 18))
    expect(longAge(d(1950, 11, 30), 77)).toEqual(d(2028, 7, 7)) // June has no 37th day
    expect(longAge(d(1950, 12, 31), 99)).toEqual(d(2050, 10, 9)) // nor September a 31st
  })
})

describe('the words', () => {
  const lines = (x: BirthCustom, th: boolean) =>
    [x.name, x.says, x.do, x.about, ...(x.rows ?? []).flatMap((r) => [r.on, r.is]), ...[1935, 1950, 1966, 1990, 2002, 2020].map((y) => x.own?.({ birth: d(y, 8, 15), time: null }, TODAY))].flatMap((v) => (v ? [th ? v.th : v.en] : []))
  it('never threatens, never tells anyone not to marry, and leaves the Abrahamic religions out', () => {
    for (const x of ALL) {
      expect(lines(x, false).join(' '), x.id).not.toMatch(/danger|death|\bdie|illness|accident|don’t marry|unlucky|saint|church|christ|jesus|mary\b|abraham|sarah|mosque|quran|\bgod’s/i)
      expect(lines(x, true).join(' '), x.id).not.toMatch(/อันตราย|เคราะห์ร้าย|ดวงตก|ถึงฆาต|ห้ามแต่งงาน|ความตาย|อุบัติเหตุ|นักบุญ|โบสถ์|อับราฮัม|มัสยิด/)
    }
  })
  it('is in both languages, with a source, one id each, and a place that is there', () => {
    expect(new Set(ALL.map((x) => x.id)).size).toBe(ALL.length)
    for (const x of ALL) {
      for (const t of lines(x, false)) expect(t.trim(), x.id).not.toMatch(/undefined|NaN|[฀-๿]/)
      for (const t of lines(x, true)) expect(t.trim(), x.id).not.toMatch(/undefined|NaN|^$/)
      expect(x.sources.some((s) => s.url?.startsWith('https://')), x.id).toBe(true)
      if (x.place) expect(PLACES.map((p) => p.id)).toContain(x.place)
    }
  })
})
