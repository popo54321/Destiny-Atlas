// The dreams the diary offers to link, and the words that bring the helplines instead.
import { describe, expect, it } from 'vitest'
import { diaryDate } from './diaryDate.ts'
import { careInDiary, careWords } from './near.ts'
import { suggestDreams } from './suggest.ts'

const ids = (t: string) => suggestDreams(t).map((d) => d.id)

describe('dreams to link to a diary entry', () => {
  it('finds them in a few sentences, in both languages', () => {
    expect(ids('I was walking by a river and a big snake chased me. Then my teeth fell out and I woke up.')).toEqual(expect.arrayContaining(['water', 'snake', 'teeth']))
    expect(ids('ฝันเห็นแฟนเก่ามาหา พาไปทะเล น้ำใสมาก')).toEqual(expect.arrayContaining(['ex-partner', 'water']))
  })
  it('offers nothing when no dream is named', () => {
    expect(ids('')).toEqual([])
    expect(ids('then I woke up')).toEqual([])
    expect(ids('ตื่นมาแล้วนอนต่อ')).toEqual([])
  })
  it('does not turn a parent in a dream into a parent dying', () => {
    expect(ids('แม่ก็อยู่ด้วย')).toEqual(['parents'])
    expect(ids('ฝันว่าแม่ตาย')).toContain('parent-dying')
  })
})

describe('words about harm', () => {
  it('bring the helplines in the diary, a few more than in the search box', () => {
    for (const t of ['He hits me every day', 'I don’t want to live', 'I want to die', 'โดนแฟนทุบตี', 'ไม่อยากอยู่แล้ว', 'อยากตาย']) expect(careInDiary(t), t).toBe(true)
    expect(ids('A snake. I want to die')).toEqual([])
    for (const t of ['A dog bit me', 'ฝันเห็นงู', 'ไม่อยากอยู่บ้าน']) expect(careInDiary(t), t).toBe(false)
    expect(careWords('I want to die')).toBe(true)
    expect(careWords('ฝันว่าถูกทำร้าย')).toBe(false)
  })
})

it('writes the date as people do', () => {
  expect(diaryDate('2026-12-22', 'en')).toBe('22 Dec 2026')
  expect(diaryDate('2026-12-22', 'th')).toBe('22 ธ.ค. 2569')
})
