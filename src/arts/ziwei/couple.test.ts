// Two Zi Wei charts read together (J85, docs/world-2026/core/ziwei-fengshui.md, rule 8).
import { describe, expect, it } from 'vitest'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import { computeChart } from '../../chart/engine/chart.ts'
import { BIRTH_TIME } from '../../chart/engine/artTime.ts'
import { matchText, compare } from '../../match/match.ts'
import { PURPOSES, type MatchPerson } from '../../match/types.ts'
import { palaceOf } from './chart.ts'
import { bondBox, flights, sharedStars, stretchOf } from './couple.ts'
import { COUPLE_WORDS } from './coupleWords.ts'
import { ziweiMatch } from './match.ts'
import { SIHUA } from './stars.ts'

const TODAY = new Date(2026, 11, 22)
const person = (name: string, y: number, m: number, d: number, time: string | null, gender: 'male' | 'female'): MatchPerson => {
  const [hour, minute] = (time ?? '').split(':').map(Number)
  return gdPerson(computeChart({ date: { year: y, month: m, day: d }, time: time ? { hour, minute } : null, timeZone: 'Asia/Bangkok', longitude: 100.5, gender, ...BIRTH_TIME }), name)
}
const testPerson = person('Test', 1994, 4, 15, '09:31', 'male')
const may = person('May', 2001, 6, 10, '14:05', 'female')
const old = person('Dao', 1965, 8, 20, '23:40', 'female')
const baby = person('Nim', 2025, 6, 1, '08:00', 'female')

describe('shared main stars', () => {
  it('are the same whichever person comes first', () => {
    for (const [a, b] of [[testPerson, may], [may, old], [testPerson, old]]) expect(sharedStars(a.ziwei!, '夫妻', b.ziwei!, '夫妻')).toEqual(sharedStars(b.ziwei!, '夫妻', a.ziwei!, '夫妻'))
  })
  it('of a chart with itself are the stars that speak in its two boxes, borrowed ones among them', () => {
    // Test's Life box is empty and borrows 廉貞 貪狼 from the opposite one.
    expect(sharedStars(testPerson.ziwei!, '夫妻', testPerson.ziwei!, '夫妻')).toEqual(expect.arrayContaining(['廉貞', '貪狼']))
  })
  it('never weigh more than the birth-year changes do, and always help', () => {
    for (const p of PURPOSES)
      for (const [a, b] of [[testPerson, may], [may, old], [testPerson, old], [testPerson, testPerson]]) {
        const pt = ziweiMatch(a, b, p, 'en', TODAY)!.points.find((x) => x.term?.startsWith('shared'))
        if (pt) expect([3, 5, 7]).toContain(pt.weight)
      }
    expect(ziweiMatch(testPerson, { ...testPerson, name: 'Twin' }, 'love', 'en', TODAY)!.points.some((x) => x.term?.startsWith('shared'))).toBe(true)
  })
})

describe('the other school', () => {
  it('sends the four changes of a person’s own two boxes, and counts those that land in the other’s two', () => {
    const a = testPerson.ziwei!
    const b = may.ziwei!
    const got = flights(a, '夫妻', b, '夫妻')
    const want = (['命宮', '夫妻'] as const).flatMap((from) => SIHUA[palaceOf(a, from).stem].filter((s) => ['命宮', '夫妻'].some((n) => palaceOf(b, n as '命宮').stars.some((x) => x.name === s))))
    expect(got.map((f) => f.star)).toEqual(want)
  })
  it('never moves the score', () => {
    const m = ziweiMatch(testPerson, may, 'love', 'en', TODAY)!
    expect(m.score).toBe(Math.max(0, Math.min(100, 50 + m.points.reduce((s, p) => s + p.weight, 0))))
    expect(m.points.some((p) => p.text.includes('another school'))).toBe(false)
    expect(m.lives!.school.lines.length).toBeGreaterThan(0)
  })
})

describe('the ten years side by side', () => {
  it('gives each person their own years', () => {
    // Test: 26 to 35 by Chinese count, in the box for peace of mind.
    expect(stretchOf(testPerson.ziwei!, TODAY)).toMatchObject({ from: 2019, to: 2028, area: '福德' })
    const v = ziweiMatch(testPerson, may, 'love', 'en', TODAY)!.lives!
    expect(v.people.map((p) => p.name)).toEqual(['Test', 'May'])
    expect(v.people[0].text).toContain('2019 to 2028')
  })
  it('speaks of early childhood without a rating', () => {
    expect(stretchOf(baby.ziwei!, TODAY)).toMatchObject({ area: null, rating: null })
    const v = ziweiMatch(testPerson, baby, 'parent', 'en', TODAY)!.lives!
    expect(v.people[1].text).toMatch(/early childhood.*20(2|3)\d/)
  })
  it('needs both birth times', () => {
    expect(ziweiMatch(testPerson, person('X', 1990, 1, 1, null, 'female'), 'love', 'en', TODAY)!.lives).toBeUndefined()
  })
  it('stands in the copied text', () => {
    const m = compare(testPerson, may, 'love', TODAY, 'en', null, ['ziwei'])
    expect(matchText(m, testPerson, may)).toMatch(/The ten years each of you is in: Test: .*May: .*Not counted in the score/)
  })
})

it('reads a parent by the children’s box and a child by the parents’', () => {
  expect([bondBox('parent', true), bondBox('parent', false)]).toEqual(['子女', '父母'])
  expect(bondBox('love', true)).toBe('夫妻')
})

it('never tells two people to part, to stay or to put up with things', () => {
  const bad = /not suited|don.t marry|break up|\bleave\b|separate|stay together|forgive|put up with|endure|เลิกกัน|แยกทาง|ห้ามแต่ง|ไม่ควรแต่ง|ต้องอดทน|ให้อภัย|ไม่เหมาะกัน|เนื้อคู่/i
  const all = [testPerson, may, old, baby]
  for (const lang of ['en', 'th'] as const) {
    for (const p of PURPOSES)
      for (const a of all)
        for (const b of all) {
          const m = ziweiMatch(a, b, p, lang, TODAY)!
          expect(JSON.stringify([m.lives, m.points.map((x) => x.plain)])).not.toMatch(bad)
        }
    const w = COUPLE_WORDS[lang]
    for (const x of [w.bothGood, w.bothHard, w.oneEach('A', 'B'), w.withChild, w.more('A', 'B'), w.even, w.none, w.schoolNote]) expect(x).not.toMatch(bad)
  }
})
