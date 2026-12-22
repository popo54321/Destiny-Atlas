// The "good or bad" vocabularies and the words shown for them, in English and Thai. One set of
// names for the whole app (ROADMAP J47): Very good, Good, Mixed, Needs care, with Split when the
// traditions disagree and Not rated when an art gives no view. The keys in code keep their old names.
import type { Lang, Tr } from '../../i18n/lang.ts'

/** A day's grade on Good days and Today. */
export type Grade = 'Excellent' | 'Good' | 'Fair' | 'Avoid'
/** A stretch of the day on Good days and Today. */
export type SlotRating = 'good' | 'fair' | 'poor'
/** A month on Year ahead; neutral when no art gives a view. */
export type Tone = 'good' | 'mixed' | 'hard' | 'neutral'
/** One art's verdict, and the overall one, on Compatibility. */
export type MatchTone = 'good' | 'mixed' | 'hard'
/** The colour of a reading section and of a year's pillar. */
export type ReadingTone = 'favourable' | 'mixed' | 'challenging'
/** What the Flying Stars almanac says about an activity on a day. */
export type AlmanacVerdict = 'good' | 'neutral' | 'bad'

/** An hour's words on Today and Good days. */
export const SLOT_WORD: Record<SlotRating, Tr> = {
  good: { en: 'Good', th: 'ดี' },
  fair: { en: 'Mixed', th: 'กลางๆ' },
  poor: { en: 'Needs care', th: 'ต้องระวัง' },
}

/** Grade words, the same on Today and Good days. */
export const GRADE_WORD: Record<Grade, Tr> = {
  Excellent: { en: 'Very good', th: 'ดีมาก' },
  Good: { en: 'Good', th: 'ดี' },
  Fair: { en: 'Mixed', th: 'กลางๆ' },
  Avoid: { en: 'Needs care', th: 'ต้องระวัง' },
}

/** Year ahead's month words. */
export const YEAR_TONE_WORD: Record<Tone, Tr> = {
  good: { en: 'Good', th: 'ดี' },
  mixed: { en: 'Mixed', th: 'กลางๆ' },
  hard: { en: 'Needs care', th: 'ต้องระวัง' },
  neutral: { en: 'Not rated', th: 'ไม่ได้บอกว่าดีหรือร้าย' },
}

/** Compatibility's words; the copied text uses the English in lower case. */
export const MATCH_TONE_WORD: Record<MatchTone, Tr> = {
  good: { en: 'Good', th: 'ดี' },
  mixed: { en: 'Mixed', th: 'กลางๆ' },
  hard: { en: 'Needs care', th: 'ต้องระวัง' },
}

/**
 * How the Chinese row is named where the arts are grouped. Good days and Today
 * word the Thai differently, so the two stay apart.
 */
export const GOOD_DAYS_IN_GROUP = { bazi: { en: 'Almanac and Bazi', th: 'ปฏิทินจีนและดวงจีน' } } as const satisfies Record<string, Tr>
export const TODAY_IN_GROUP = { bazi: { en: 'Almanac and Bazi', th: 'ปฏิทินจีนและดวงจีน' } } as const satisfies Record<string, Tr>

/** One language of a word table, for the word sets that hold plain strings. Thai falls back to English, as `tr` does. */
export function wordsIn<K extends string>(table: Record<K, Tr>, lang: Lang): Record<K, string> {
  return Object.fromEntries(Object.entries<Tr>(table).map(([k, t]) => [k, lang === 'th' && t.th ? t.th : t.en])) as Record<K, string>
}
