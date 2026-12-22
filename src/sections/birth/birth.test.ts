// The clash-year lists against the ones published for 2024 to 2027, which animal a birth near the
// turn of the year has, and the birthday page's data (ROADMAP J28 and J29).
import { describe, expect, it } from 'vitest'
import { BRANCHES, BRANCH_INFO, type Branch } from '../../core/ganzhi/index.ts'
import { THAI_COLOUR } from '../../arts/thai/lucky.ts'
import { PLACES } from '../pray/data.ts'
import { BIRTH_DAYS, DAY_BUDDHAS, itipisoColumn } from './birthday.ts'
import { BIRTH_CHEDIS } from './chedis.ts'
import { animalOfYear, certificateYearOf, chineseList, chineseNewYear, chineseYearOf, friendsOf, nextThaiClashes, songkranYearOf, springYearOf, startOfSpring, startYear, thaiList, thaiYearOf } from './chong.ts'
import { S } from '../../arts/thai/thai.ts'
import * as text from './chongText.ts'
import { CHEDI_SOURCES, CHONG_SOURCES, DAY_SOURCES } from './sources.ts'

const d = (year: number, month: number, day: number) => ({ year, month, day })
const en = (b: Branch) => BRANCH_INFO[b].animal
const thai = (y: number) => thaiList(animalOfYear(y)).map((x) => `${en(x.animal)} ${x.kind}`)
const chinese = (y: number) => Object.fromEntries(chineseList(animalOfYear(y)).map((x) => [en(x.animal), x.kinds.join(' ')]))

describe('the clash year', () => {
  it('gives the Thai list as the Thai press prints it', () => {
    expect(thai(2024)).toEqual(['Dog direct', 'Dragon own', 'Ox part', 'Goat part'])
    expect(thai(2025)).toEqual(['Pig direct', 'Snake own', 'Tiger part', 'Monkey part'])
    expect(thai(2026)).toEqual(['Rat direct', 'Horse own', 'Rabbit part', 'Rooster part'])
    expect(thai(2027)).toEqual(['Ox direct', 'Goat own', 'Dragon part', 'Dog part'])
  })
  it('gives the Chinese list as TVBS and udn print it', () => {
    expect(chinese(2026)).toEqual({ Rat: 'clash', Horse: 'same punish', Ox: 'harm', Rabbit: 'break' })
    expect(chinese(2027)).toEqual({ Ox: 'clash punish', Goat: 'same', Dog: 'punish break', Rat: 'harm' })
  })
  it('always agrees on the animal across and the year’s own, and lists four on the Thai side', () => {
    for (const y of BRANCHES) {
      expect(thaiList(y)).toHaveLength(4)
      expect(chineseList(y)[0].animal).toBe(thaiList(y)[0].animal)
      expect(chineseList(y)[1].animal).toBe(thaiList(y)[1].animal)
    }
  })
  it('starts the year at Chinese New Year, 立春 or Songkran', () => {
    expect(chineseNewYear(2027)).toEqual(d(2027, 2, 6))
    expect(startOfSpring(2027)).toEqual(d(2027, 2, 4))
    expect(chineseYearOf(d(2027, 2, 5))).toBe(2026)
    expect(springYearOf(d(2027, 2, 5))).toBe(2027)
    expect(chineseYearOf(d(2027, 2, 6))).toBe(2027)
    expect(chineseYearOf(d(1990, 1, 15))).toBe(1989)
    expect(songkranYearOf(d(1994, 4, 12))).toBe(1993)
    expect(songkranYearOf(d(1994, 4, 13))).toBe(1994)
    // New Year after the start of spring, and before it.
    expect([chineseYearOf(d(1985, 2, 10)), springYearOf(d(1985, 2, 10))]).toEqual([1984, 1985])
    expect([chineseYearOf(d(1987, 1, 30)), springYearOf(d(1987, 1, 30))]).toEqual([1987, 1986])
  })
  it('changes the Thai animal on the first waxing day of month 5, as the Thai chart does (J69)', () => {
    expect(thaiYearOf(d(1994, 4, 10))).toBe(1993)
    expect(thaiYearOf(d(1994, 4, 11))).toBe(1994)
    // Every day of 60 years, against the library the chart uses.
    for (let t = Date.UTC(1950, 0, 1); t < Date.UTC(2010, 0, 1); t += 86_400_000) {
      const x = new Date(t)
      const day = d(x.getUTCFullYear(), x.getUTCMonth() + 1, x.getUTCDate())
      if (BRANCHES.indexOf(animalOfYear(thaiYearOf(day))) !== S.yearAnimal(day).index) expect.fail(x.toISOString())
    }
  })
  it('changes the animal on a birth certificate at the first month (เดือนอ้าย)', () => {
    // เดือนอ้าย began on 14 December 1993.
    expect(certificateYearOf(d(1993, 12, 13))).toBe(1993)
    expect(certificateYearOf(d(1993, 12, 14))).toBe(1994)
    expect(certificateYearOf(d(1994, 1, 1))).toBe(1994)
    expect(certificateYearOf(d(1994, 4, 11))).toBe(1994)
    expect(certificateYearOf(d(1994, 8, 1))).toBe(1994)
  })
  it('opens on the coming year once it is 60 days away or less', () => {
    expect(startYear(d(2026, 6, 1))).toBe(2026)
    expect(startYear(d(2026, 12, 7))).toBe(2026)
    expect(startYear(d(2026, 12, 8))).toBe(2027)
    expect(startYear(d(2027, 1, 3))).toBe(2027)
    expect(startYear(d(2027, 2, 6))).toBe(2027)
  })
  it('finds the next years on the Thai list', () => {
    expect(nextThaiClashes('戌', 2027)).toEqual([{ year: 2030, kind: 'own' }, { year: 2033, kind: 'part' }, { year: 2036, kind: 'direct' }, { year: 2039, kind: 'part' }])
  })
  it('names an animal’s friends', () => {
    expect(friendsOf('戌')).toEqual({ partner: '卯', friends: ['寅', '午'], across: '辰', friction: '酉' })
    expect(friendsOf('子')).toEqual({ partner: '丑', friends: ['申', '辰'], across: '午', friction: '未' })
    for (const b of BRANCHES) {
      const f = friendsOf(b)
      expect(new Set([b, f.partner, ...f.friends, f.across, f.friction]).size).toBe(6)
    }
  })
})

describe('the birthday', () => {
  it('has the eight days, with the rounds the sources give', () => {
    expect(BIRTH_DAYS.map((x) => DAY_BUDDHAS[x].rounds)).toEqual([6, 15, 8, 17, 12, 19, 21, 10])
    for (const x of BIRTH_DAYS) expect(DAY_BUDDHAS[x].day).toBe(x)
  })
  it('takes each short prayer from the praise of the Buddha, seven sounds a day', () => {
    for (const x of BIRTH_DAYS) {
      const { text: words, sound } = DAY_BUDDHAS[x].short
      expect(words).toBe(itipisoColumn(x))
      expect(words.split(' ')).toHaveLength(7)
      expect(sound.split(' · ')).toHaveLength(7)
    }
  })
  it('sounds out every word of the full prayers', () => {
    for (const x of BIRTH_DAYS) {
      const { text: words, sound } = DAY_BUDDHAS[x].full
      expect(sound.split(' ')).toHaveLength(words.split(' ').length)
      expect(sound).toMatch(/^[a-z -]+$/)
    }
  })
  it('uses the same day colours as the Thai art', () => {
    for (const x of BIRTH_DAYS) expect(DAY_BUDDHAS[x].colour, String(x)).toEqual({ hex: THAI_COLOUR[x].hex, ...THAI_COLOUR[x].name })
  })
  it('gives each animal its own chedi, and every place these pages open is in Places to pray', () => {
    const ids = BRANCHES.map((b) => BIRTH_CHEDIS[b].place)
    expect(new Set(ids).size).toBe(12)
    for (const id of [...ids, ...text.CHONG_TEMPLES]) expect(PLACES.some((p) => p.id === id), id).toBe(true)
    for (const b of BRANCHES) expect(PLACES.find((p) => p.id === BIRTH_CHEDIS[b].place)!.why.en, en(b)).toMatch(new RegExp(`Year of the ${en(b)}|born in the Year of the ${en(b)}`))
  })
})

describe('the texts', () => {
  const pairs = (v: unknown): { en: string; th: string }[] =>
    v && typeof v === 'object' ? [...('en' in v && 'th' in v ? [v as { en: string; th: string }] : []), ...Object.values(v).flatMap(pairs)] : []
  it('are all in English and Thai, with ๆ joined to its word and no dash in Thai', () => {
    const all = pairs([DAY_BUDDHAS, BIRTH_CHEDIS, text])
    expect(all.length).toBeGreaterThan(80)
    for (const p of all) {
      expect(p.en.trim()).toBeTruthy()
      expect(p.th, p.en).toMatch(/[฀-๿]/)
      expect(p.th, p.en).not.toMatch(/ ๆ|—/)
    }
  })
  it('name sources that open', () => {
    for (const s of [...CHONG_SOURCES, ...DAY_SOURCES, ...CHEDI_SOURCES]) expect(s.url).toMatch(/^https:\/\//)
  })
})
