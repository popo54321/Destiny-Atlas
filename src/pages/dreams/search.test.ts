// The Dreams search on what people type (ROADMAP J31): the audit's 180 queries with a floor
// under the hit rate, forty more written after the search was built, and the wrong matches
// the old search made.
import { describe, expect, it } from 'vitest'
import { DREAMS } from '../../sections/dreams/data.ts'
import { dreamIndex, searchDreams } from './filters.ts'
import { ENGLISH, FRESH, THAI, type Asked } from './queries.fixture.ts'

const cutters = { 'with Intl.Segmenter': dreamIndex(DREAMS), 'without it': dreamIndex(DREAMS, { segment: null }) }
const results = (query: string, index = cutters['with Intl.Segmenter']) => {
  const r = searchDreams(DREAMS, query, index)
  return r.care ? ['care'] : r.found.length ? r.found.map((d) => d.id) : r.near.length ? ['near'] : ['none']
}
const ids = (query: string) => results(query)

/** How many queries list a wanted dream, and how many list it first. Close dreams and the care line are not a hit. */
function rate(asked: Asked[], index: ReturnType<typeof dreamIndex>) {
  const got = asked.map(({ query, want }) => ({ want: want.filter((w) => w !== 'near' && w !== 'care'), list: results(query, index) }))
  return { found: got.filter((g) => g.list.some((x) => g.want.includes(x))).length / asked.length, first: got.filter((g) => g.want.includes(g.list[0])).length / asked.length }
}

for (const [name, index] of Object.entries(cutters))
  describe(`hit rate, ${name}`, () => {
    it('finds the right dream for 95% of the audit’s 180 queries (it was 37%)', () => {
      const asked = [...ENGLISH, ...THAI]
      expect(asked).toHaveLength(180)
      const r = rate(asked, index)
      expect(r.found).toBeGreaterThanOrEqual(0.95)
      expect(r.first).toBeGreaterThanOrEqual(0.93)
    })
    it('does nearly as well on forty it was not built for', () => {
      expect(FRESH).toHaveLength(40)
      const r = rate(FRESH, index)
      expect(r.found).toBeGreaterThanOrEqual(0.9)
      expect(r.first).toBeGreaterThanOrEqual(0.85)
    })
  })

describe('matches the old search got wrong', () => {
  it.each([
    ['ants', 'elephant'], ['cheating husband', 'rice'], ['train', 'rain'], ['key', 'monkey'], ['tsunami', 'sun-moon'], ['butterfly', 'flying'],
    ['ฝันเห็นผีเสื้อ', 'ghost'], ['ฝันเห็นกระต่าย', 'bird'], ['ฝันเห็นกบ', 'bird'], ['ฝันว่ากระจกแตก', 'bird'], ['ฝันว่าทะเลาะกับแฟน', 'water'],
    ['ฝันเห็นตัวเงินตัวทอง', 'gold'], ['ฝันว่าแม่ตาย', 'own-death'], ['ฝันเห็นงูหมายถึงอะไร', 'dog'], ['หนูฝันเห็นพระ', 'rat'], ['ผมฝันว่าโดนหมากัด', 'hair'], ['ผีอำ', 'ghost'],
    ['broke up with my girlfriend', 'thief'], ["paralysed can't move", 'moving-house'], ['flying', 'flies-mosquitoes'], ['house on fire', 'house'],
  ])('%s is not %s', (query, wrong) => {
    const list = ids(query)
    expect(list).not.toContain(wrong)
    expect(list).not.toEqual(['none'])
  })
})

describe('when no dream matches', () => {
  it('offers a close spelling', () => {
    for (const [typed, id, word] of [['snkae', 'snake', 'snake'], ['butterlfy', 'butterfly', 'butterfly'], ['earthqauke', 'earthquake', 'earthquake'], ['แมงปอง', 'scorpion', 'แมงป่อง']]) {
      const r = searchDreams(DREAMS, typed)
      expect(r.found[0]?.id, typed).toBe(id)
      expect(r.meant, typed).toEqual([word])
    }
  })
  it('says so and offers close dreams for a subject the books do not have', () => {
    for (const q of ['cockroach', 'my goat', 'ฝันเห็นแมลงสาบ', 'ฝันเห็นหมาป่า']) {
      const r = searchDreams(DREAMS, q)
      expect(r.found, q).toEqual([])
      expect(r.near.length, q).toBeGreaterThan(1)
    }
  })
  it('says so with nothing to offer for a word it does not know', () => {
    expect(searchDreams(DREAMS, 'qqqzzz')).toMatchObject({ found: [], near: [], care: false })
  })
  it('keeps the whole list while only "I dreamt that" is typed', () => {
    expect(searchDreams(DREAMS, 'I dreamt that').found).toHaveLength(DREAMS.length)
    expect(searchDreams(DREAMS, 'ฝันว่า').found).toHaveLength(DREAMS.length)
  })
})

describe('dreams of being hurt or wanting to die', () => {
  it('gives the care line and no reading', () => {
    for (const q of ['I was raped', 'killing myself', 'suicide', 'I had a miscarriage', 'ฝันว่าโดนข่มขืน', 'ฝันว่าฆ่าตัวตาย', 'ฝันว่าแท้งลูก']) expect(searchDreams(DREAMS, q), q).toMatchObject({ care: true, found: [], near: [] })
  })
  it('does not take other words for it', () => {
    for (const q of ['grape', 'killing someone', 'ฝันว่าฆ่าคน']) expect(searchDreams(DREAMS, q).care, q).toBe(false)
  })
})
