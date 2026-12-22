// The shared search: whole words, Thai cut into words with and without Intl.Segmenter,
// filler, longest match first, unfinished words and close spellings.
import { describe, expect, it } from 'vitest'
import { normalise, plain, search, searchIndex, slips, type SearchEntry } from './search.ts'

const LIST: SearchEntry[] = [
  { id: 'elephant', words: ['An elephant', 'ช้าง'] },
  { id: 'ants', words: ['ants', 'ant', 'มด'] },
  { id: 'house', words: ['house', 'บ้าน'] },
  { id: 'fire', words: ['fire', 'house on fire', 'ไฟไหม้'] },
  { id: 'ghost', words: ['ghost', 'ผี'] },
  { id: 'butterfly', words: ['butterfly', 'ผีเสื้อ'] },
  { id: 'dog', words: ['dog', 'หมา'] },
  { id: 'rat', words: ['rat', 'mouse', 'หนู'] },
  { id: 'hair', words: ['hair', 'ผม'] },
  { id: 'teeth', words: ['teeth', 'ฟันหัก'] },
  { id: 'break-up', words: ['breaking up', 'เลิกกัน'] },
  { id: 'thief', words: ['break in', 'ขโมย'] },
]
const withCutter = searchIndex(LIST)
const without = searchIndex(LIST, { segment: null })
const ids = (q: string, index = withCutter) => search(index, q).ids

describe('plain forms', () => {
  it('brings the forms of a word together', () => {
    for (const w of ['chase', 'chases', 'chased', 'chasing']) expect(plain(w)).toBe(plain('chase'))
    expect(plain('teeth')).toBe(plain('tooth'))
    expect(plain('babies')).toBe('baby')
    expect(plain('constructor')).toBe('constructor')
  })
  it('evens out apostrophes, repeated letters and the two ways to type ำ and แ', () => {
    expect(normalise('CAN’T')).toBe('cant')
    expect(normalise('น\u0e4d\u0e32')).toBe('นำ')
    expect(normalise('เเมว')).toBe('แมว')
    expect(normalise('งูๆๆ').trim()).toBe('งู')
  })
  it('counts slips, a swap as one', () => {
    expect(slips('snake', 'snkae')).toBe(1)
    expect(slips('snake', 'snake')).toBe(0)
    expect(slips('snake', 'snakes')).toBe(1)
  })
})

describe('whole words', () => {
  it('never finds a word inside another', () => {
    expect(ids('ants')).toEqual(['ants'])
    expect(ids('elephants')).toEqual(['elephant'])
  })
  it('lets the longest phrase win and use up its words', () => {
    expect(ids('my house was on fire')).toEqual(['fire'])
  })
  it('tells "broke up" from "broke in"', () => {
    expect(ids('we broke up')).toEqual(['break-up'])
    expect(ids('someone broke into my home')).toEqual(['thief'])
  })
})

for (const [name, index] of [['with the browser’s word cutter', withCutter], ['without it', without]] as const)
  describe(`Thai, ${name}`, () => {
    it('reads the longest word, not a shorter one inside it', () => {
      expect(ids('ฝันเห็นผีเสื้อ', index)).toEqual(['butterfly'])
      expect(ids('ฝันเห็นผี', index)).toEqual(['ghost'])
      expect(ids('ผีเสื้อหมายถึงอะไร', index)).toEqual(['butterfly'])
    })
    it('knows ผม and หนู for "I"', () => {
      expect(ids('ผมฝันว่าโดนหมากัด', index)).toEqual(['dog'])
      expect(ids('หนูฝันเห็นช้าง', index)).toEqual(['elephant'])
      expect(ids('ฝันเห็นหนู', index)).toEqual(['rat'])
    })
  })

describe('when nothing matches as typed', () => {
  it('goes by the start of a word while someone types', () => {
    expect(search(withCutter, 'butterf')).toEqual({ ids: ['butterfly'], guess: true })
    expect(ids('ฝันเห็นไฟไห')).toEqual(['fire'])
  })
  it('tries a close spelling and says which', () => {
    expect(search(withCutter, 'elefant')).toEqual({ ids: [] })
    expect(search(withCutter, 'elephnat')).toEqual({ ids: ['elephant'], meant: ['elephant'], guess: true })
  })
  it('gives nothing rather than a wild guess', () => {
    expect(ids('goat')).toEqual([])
    expect(ids('xyzzy')).toEqual([])
  })
  it('knows a query that is only filler so far', () => {
    expect(search(withCutter, 'I dreamt that')).toEqual({ ids: [], empty: true })
    expect(search(withCutter, 'ฝันว่า')).toEqual({ ids: [], empty: true })
  })
})
