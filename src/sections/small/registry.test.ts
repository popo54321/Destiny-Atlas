// The one list of small arts (ROADMAP J98): what each entry must have, and which of them stand on
// Readings and Year ahead.
import { describe, expect, it } from 'vitest'
import { ORDER } from '../../arts/base.ts'
import { ORIGINS } from '../../systems/regions.ts'
import { SMALL_ARTS, SMALL_QUESTIONS, smallArtsBeside, smallArtsOn, type SmallArt } from './registry.ts'

const ids = (xs: SmallArt[]) => xs.map((a) => a.id)

describe('the list of small arts', () => {
  it('has the three the app began with, first', () => {
    expect(ids([...SMALL_ARTS]).slice(0, 3)).toEqual(['seven', 'maya', 'korean'])
  })
  it('gives each an id once, a people, a question, and a name and a note in both languages', () => {
    expect(new Set(SMALL_ARTS.map((a) => a.id)).size).toBe(SMALL_ARTS.length)
    for (const a of SMALL_ARTS) {
      expect(a.id).toMatch(/^[a-z][a-z-]*$/)
      expect(ORIGINS[a.origin]).toBeTruthy()
      expect(SMALL_QUESTIONS).toContain(a.answers)
      expect(a.name.en && a.note.en).toBeTruthy()
      for (const th of [a.name.th, a.note.th]) {
        expect(th).toMatch(/[ก-๙]/)
        expect(th).not.toMatch(/[A-Za-z,—]/)
      }
    }
  })
  it('puts every small art under one question', () => {
    expect(ids(SMALL_QUESTIONS.flatMap((q) => smallArtsOn(q))).sort()).toEqual(ids([...SMALL_ARTS]).sort())
  })
  it('fetches a card for each', async () => {
    for (const a of SMALL_ARTS) expect(typeof (await a.load())).toBe('function')
  })
  it('holds no art that "What to see" and the combined answer count', () => {
    for (const a of SMALL_ARTS) expect(ORDER.culture as readonly string[]).not.toContain(a.id)
  })
})

describe('beside Readings and Year ahead', () => {
  it('stands with its own culture, or with everything', () => {
    expect(ids(smallArtsBeside('birth', ['thai'], false))).toEqual(['seven', 'life-graph'])
    expect(ids(smallArtsBeside('birth', ['chinese'], false))).toEqual([])
    expect(ids(smallArtsBeside('birth', ['thai', 'chinese'], true))).toEqual(['seven', 'maya'])
    expect(ids(smallArtsBeside('year', ['korean'], false))).toEqual(['korean', 'careful-years'])
    expect(ids(smallArtsBeside('year', ['thai'], false))).toEqual(['year-weekdays'])
  })
  it('follows a people shown with a culture, and stops after two', () => {
    const [seven, maya] = SMALL_ARTS
    const more = [seven, maya, { ...seven, id: 'moon', origin: 'medieval-europe' }, { ...seven, id: 'baltic', origin: 'lithuanian' }, { ...seven, id: 'farm', origin: 'ancient-greek' }] as SmallArt[]
    expect(ids(smallArtsBeside('birth', ['western'], false, more))).toEqual(['moon', 'baltic'])
    expect(ids(smallArtsBeside('birth', ['thai', 'western'], true, more))).toEqual(['seven', 'maya'])
  })
})
