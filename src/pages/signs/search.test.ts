// The Signs page's search box (ROADMAP J31), on the shared search.
import { describe, expect, it } from 'vitest'
import { SIGNS } from '../../sections/signs/data.ts'
import { SIGN_WORDS } from '../../sections/signs/searchWords.ts'
import { searchSigns } from './filters.ts'

const first = (q: string) => searchSigns(SIGNS, q).found[0]?.id

describe('sign search', () => {
  it('has words in both languages for every sign, and for no other', () => {
    expect(Object.keys(SIGN_WORDS).sort()).toEqual(SIGNS.map((s) => s.id).sort())
    for (const [id, words] of Object.entries(SIGN_WORDS)) {
      expect(words.some((w) => /[a-z0-9]/.test(w)), id).toBe(true)
      expect(words.some((w) => /[\u0e00-\u0e7f]/.test(w)), id).toBe(true)
    }
  })
  it('finds every sign by each of its own words', () => {
    for (const [id, words] of Object.entries(SIGN_WORDS)) for (const w of words) expect(searchSigns(SIGNS, w).found.map((s) => s.id), w).toContain(id)
  })
  it.each([
    ['my right eye keeps twitching', 'eye-twitch'], ['ตาขวากระตุก', 'eye-twitch'], ['itchy hand', 'itchy-palm'], ['a black cat crossed my path', 'black-cat'],
    ['จิ้งจกตกใส่หัว', 'lizard-fall'], ['จิ้งจกทักก่อนออกจากบ้าน', 'lizard-call'], ['ตัดผมวันพุธได้ไหม', 'haircut-wednesday'], ['I spilt salt', 'spilled-salt'],
    ['ทำแก้วแตก', 'broken-dish'], ['งูเข้าบ้าน', 'snake'], ['giving a clock to a friend', 'gift-clock'], ['นกแสกเกาะหลังคา', 'owl'], ['number 13', 'number-thirteen'],
  ])('%s: %s', (query, id) => expect(first(query)).toBe(id))
  it('offers a close spelling, and says when there is nothing', () => {
    expect(searchSigns(SIGNS, 'umbrela')).toMatchObject({ meant: ['umbrella'] })
    expect(searchSigns(SIGNS, 'qqqzzz').found).toEqual([])
    expect(searchSigns(SIGNS, '').found).toHaveLength(SIGNS.length)
  })
})

describe('sign readings', () => {
  // Two tags beside the same tradition, "a warning" and "good or bad", read as a mistake (J54).
  it('say what each is about when one tradition has several that differ', () => {
    for (const s of SIGNS)
      for (const r of s.readings) {
        const same = s.readings.filter((x) => x.tradition === r.tradition)
        if (new Set(same.map((x) => x.tone)).size > 1) expect(r.where, `${s.id} ${r.tradition}`).toBeTruthy()
      }
  })
})
