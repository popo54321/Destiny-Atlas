// What numbers and weekday colours mean elsewhere (ROADMAP J106): a note meets a typed number only when it is
// exactly that number, and every note is written in both languages with a source.
import { describe, expect, it } from 'vitest'
import { OTHER_NUMBERS, meets, noteFor } from './elsewhere.ts'
import type { NumberElsewhere } from './elsewhereTypes.ts'
import WORLD from './world.ts'

const ALL: NumberElsewhere[] = [...OTHER_NUMBERS, ...WORLD.numbers]
const of = (id: string) => ALL.find((x) => x.id === id)!
const note = (kind: Parameters<typeof noteFor>[0], typed: string, near: string[] = []) => noteFor(kind, typed, near.map(of), ALL.filter((x) => !near.includes(x.id)))?.id ?? null

describe('a typed number and the notes', () => {
  it('meets 13 as a whole house number, never inside another', () => {
    for (const yes of ['13', '13/5', '88/13', ' 13 ', '๑๓']) expect(note('house', yes), yes).toBe('thirteen')
    for (const no of ['113', '130', '4/9', '1/3', '']) expect(note('house', no), no).toBeNull()
  })
  it('reads the digits after a plate’s letters, and the last two of them', () => {
    expect(note('plate', '1กก 13')).toBe('thirteen')
    expect(note('plate', '1กข 1313')).toBeNull()
    expect(note('plate', '13กข 5555')).toBeNull()
    expect(note('plate', 'กข 1742')).toBe('japan-42-49')
    expect(note('plate', '1กข 520')).toBe('china-520-1314')
    expect(note('plate', '1กข 9939')).toBe('vietnam-39-79')
  })
  it('looks only at the end of a phone number, and never at a bank account', () => {
    expect(note('phone', '081 465 6579')).toBe('vietnam-39-79')
    expect(note('phone', '081 465 1314')).toBe('china-520-1314')
    expect(note('phone', '081 379 6545')).toBeNull()
    expect(note('phone', '081 465 6513')).toBeNull()
    expect(note('phone', '79')).toBeNull()
    for (const n of ['987-6-54321-79', '13', '17']) expect(meets('bank', n, { house: ['13'], phoneEnd: ['79'], plateEnd: ['79'] })).toBe(false)
  })
  it('tells of Kabul’s 39 only to someone who follows Afghanistan, and never matches the German note', () => {
    expect(note('plate', '1กข 9939', ['kabul-39'])).toBe('kabul-39')
    expect(of('germany-88-18').match).toBeUndefined()
  })
})

describe('the notes', () => {
  it('have an id, a people, a source and both languages, with no English letters in the Thai but the Roman numerals', () => {
    const all = [...ALL, ...WORLD.weekColours]
    expect(new Set(all.map((x) => x.id)).size).toBe(all.length)
    for (const x of all) {
      expect(x.origins.length, x.id).toBeGreaterThan(0)
      for (const s of x.sources) expect(s.url, x.id).toMatch(/^https:\/\//)
      const th = 'text' in x ? x.text.th : `${x.names.th} ${x.note.th} ${x.days.map((d) => d.name.th).join(' ')}`
      expect(th, x.id).toMatch(/[฀-๿]/)
      expect(th.replace(/XVII|VIXI/g, ''), x.id).not.toMatch(/[A-Za-z]|—|ๆ[ก-๙]/)
    }
  })
  it('never frighten: no death, and the insult behind 39 is not explained', () => {
    for (const x of ALL) expect(`${x.text.en} ${x.text.th}`, x.id).not.toMatch(/death|die\b|dead|pimp|brothel|nazi|ความตาย|เสียชีวิต|แมงดา/i)
  })
  it('give every week seven colours', () => {
    for (const w of WORLD.weekColours) {
      expect(w.days, w.id).toHaveLength(7)
      for (const d of w.days) expect(d.hex).toMatch(/^#[0-9a-f]{6}$/)
    }
  })
})
