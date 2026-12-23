import { describe, expect, it } from 'vitest'
import {
  NAME_IN_GROUP,
  GRADE_WORD,
  SLOT_WORD,
  MATCH_TONE_WORD,
  YEAR_TONE_WORD,
  wordsIn,
} from '.'
import { AGREE_WORDS } from '../agree/index.ts'

describe('tone words', () => {
  it('has English and Thai for every tone', () => {
    for (const table of [GRADE_WORD, YEAR_TONE_WORD, MATCH_TONE_WORD]) {
      for (const w of Object.values(table)) {
        expect(w.en).toBeTruthy()
        expect(w.th).toBeTruthy()
      }
    }
  })

  // One set of names for the whole app (ROADMAP J47).
  it('calls the same mark the same thing on every page', () => {
    const care = { en: 'Needs care', th: 'ต้องระวัง' }
    const mixed = { en: 'Mixed', th: 'กลางๆ' }
    const agree = (v: 'veryGood' | 'good' | 'mixed' | 'avoid') => ({ en: AGREE_WORDS.en.verdict[v], th: AGREE_WORDS.th.verdict[v] })
    for (const w of [GRADE_WORD.Avoid, YEAR_TONE_WORD.hard, MATCH_TONE_WORD.hard, SLOT_WORD.poor, agree('avoid')]) expect(w).toEqual(care)
    for (const w of [GRADE_WORD.Fair, YEAR_TONE_WORD.mixed, MATCH_TONE_WORD.mixed, SLOT_WORD.fair, agree('mixed')]) expect(w).toEqual(mixed)
    expect(agree('veryGood')).toEqual(GRADE_WORD.Excellent)
    expect(agree('good')).toEqual(GRADE_WORD.Good)
  })

  it('names the Chinese row for a group of arts', () => {
    expect(NAME_IN_GROUP.bazi).toEqual({ en: 'Almanac and Bazi', th: 'ปฏิทินจีนและดวงจีน' })
  })

  it('gives one language of a table', () => {
    expect(wordsIn(MATCH_TONE_WORD, 'en')).toEqual({ good: 'Good', mixed: 'Mixed', hard: 'Needs care' })
    expect(wordsIn(YEAR_TONE_WORD, 'th')).toEqual({ good: 'ดี', mixed: 'กลางๆ', hard: 'ต้องระวัง', neutral: 'ไม่ได้บอกว่าดีหรือร้าย' })
    expect(wordsIn({ a: { en: 'A' } }, 'th')).toEqual({ a: 'A' })
  })
})
