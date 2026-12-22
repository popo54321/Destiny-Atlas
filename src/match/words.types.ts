// The shapes of the words in words.ts, as types only. The Thai words import them
// from here, so the English and Thai files no longer import each other.
import type { Aspect } from '../arts/western/western.ts'
import type { NumerologyMatchWords } from '../arts/numerology/matchWords.ts'
import type { ThaiMatchWords } from '../arts/thai/matchWords.ts'
import type { VedicMatchWords } from '../arts/vedic/matchWords.ts'
import type { ZiweiMatchWords } from '../arts/ziwei/matchWords.ts'
import type { NineStarMatchWords } from '../arts/ninestar/matchWords.ts'
import type { FlyingStarsMatchWords } from '../arts/flyingstars/matchWords.ts'
import type { SajuMatchWords } from '../arts/saju/matchWords.ts'
import type { BaziMatchWords } from '../arts/bazi/matchWords.ts'
import type { MatchTone } from '../core/tone/index.ts'
import type { Purpose } from './kinds.ts'

export interface MatchWords extends BaziMatchWords, NumerologyMatchWords, ThaiMatchWords, VedicMatchWords, NineStarMatchWords, ZiweiMatchWords, FlyingStarsMatchWords, SajuMatchWords {
  list: (xs: string[]) => string
  headline: Record<MatchTone, Record<Purpose, string>>
  /** Why an art is left out; `never` for an art that has no way to compare people. */
  skip: { unread: string; needsTime: string; never: string }

  // Western
  point: (k: Aspect['a']) => string
  aspectVerb: Record<Aspect['name'], string>
  aspectName: (n: Aspect['name']) => string
  contact: (a: string, pa: string, verb: string, b: string, pb: string, name: string, orb: string) => string
  lighter: (n: number, easy: boolean) => string
  sameElement: (body: 'Sun' | 'Moon', el: string) => string
  complement: (body: 'Sun' | 'Moon', x: string, y: string) => string
  fewContacts: string
  sunHouse: (me: string, other: string, house: number) => string
  noTimes: string
}
