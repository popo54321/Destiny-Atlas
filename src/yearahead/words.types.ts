// The shapes of the words in words.ts, as types only. The Thai words import them
// from here, so the English and Thai files no longer import each other.
import type { YMD } from '../calendar/gooddays/types.ts'
import type { Aspect } from '../arts/western/western.ts'
import type { YearLordWords } from '../arts/western/yearLordWords.types.ts'
import type { NineStarYaWords } from '../arts/ninestar/yearAheadWords.ts'
import type { NumerologyYaWords } from '../arts/numerology/yearAheadWords.ts'
import type { ThaiYaWords } from '../arts/thai/yearAheadWords.ts'
import type { VedicYaWords } from '../arts/vedic/yearAheadWords.ts'
import type { ZiweiYaWords } from '../arts/ziwei/yearAheadWords.ts'
import type { FlyingStarsYaWords } from '../arts/flyingstars/yearAheadWords.ts'
import type { SajuYaWords } from '../arts/saju/yearAheadWords.ts'
import type { ArtId } from '../arts/ids.ts'
import type { Lang } from '../i18n/langChoice.ts'
import type { BaziYaWords } from '../arts/bazi/yearAheadWords.ts'

/**
 * Every month row and date on the page has a title and text in everyday words,
 * and a term: the art's own words for it, shown after them in small grey type.
 */
type SunBack = { on: YMD; time: string; sameDay: boolean } | null

export interface YaWords {
  lang: Lang
  /** Month names, January first. */
  months: readonly string[]
  /** "15 Mar 2026". */
  date: (d: YMD) => string
  /** "March 2026". */
  monthLabel: (year: number, month: number) => string
  /** Each art's name and what it reads, for this page. */
  art: Partial<Record<ArtId, { name: string; how: string }>>

  bazi: BaziYaWords
  vedic: VedicYaWords
  western: {
    title: (hits: Aspect[]) => string
    /** `exact` holds the days in the month when one of the contacts named is exact. */
    text: (hits: Aspect[], more: number, exact: YMD[]) => string
    /** What to do about the contact that sets the month's tone: `easy` when it helps. */
    advice: (body: string, easy: boolean) => string
    term: (hits: Aspect[], more: number) => string
    noneTitle: string
    noneText: string
    noneTerm: string
    returnTitle: (body: 'Saturn' | 'Jupiter') => string
    returnText: (body: 'Saturn' | 'Jupiter') => string
    returnTerm: (body: 'Saturn' | 'Jupiter') => string
    /** The year lord's words (arts/western/yearLordWords.ts). */
    lord: YearLordWords
    birthdayTitle: string
    /** `sun` is when the Sun comes back to its birth place; null when the birth time is unknown. */
    birthdayText: (sun: SunBack) => string
    birthdayTerm: (sun: SunBack) => string
    retroTitle: string
    retroText: (until: YMD) => string
    retroTerm: string
  }
  ninestar: NineStarYaWords
  ziwei: ZiweiYaWords
  numerology: NumerologyYaWords
  saju: SajuYaWords
  flyingstars: FlyingStarsYaWords
  thai: ThaiYaWords
}
