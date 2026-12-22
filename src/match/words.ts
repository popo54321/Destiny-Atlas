// The words of the Compatibility page, kept apart from the matching rules (ROADMAP step 10).
// EN is the English; words.th.ts holds the Thai in the same shape. Weights and tones stay in
// east.ts and each art's match.ts: only the text lives here.
import { NUMEROLOGY_MATCH_EN } from '../arts/numerology/matchWords.ts'
import { THAI_MATCH_EN } from '../arts/thai/matchWords.ts'
import { VEDIC_MATCH_EN } from '../arts/vedic/matchWords.ts'
import { ZIWEI_MATCH_EN } from '../arts/ziwei/matchWords.ts'
import { NINESTAR_MATCH_EN } from '../arts/ninestar/matchWords.ts'
import { FLYINGSTARS_MATCH_EN } from '../arts/flyingstars/matchWords.ts'
import type { Lang } from '../i18n/lang.ts'
import { SAJU_MATCH_EN } from '../arts/saju/matchWords.ts'
import { BAZI_MATCH_EN } from '../arts/bazi/matchWords.ts'
import { TH } from './words.th.ts'
import { andList as list } from '../core/text/index.ts'
import type { MatchWords } from './words.types.ts'

export type { MatchWords } from './words.types.ts'

export const EN: MatchWords = {
  list,
  headline: {
    good: { love: 'A good match', business: 'A good working match', coworker: 'Easy to work with', friend: 'Natural friends', parent: 'A warm parent and child bond', siblings: 'Close as siblings' },
    mixed: { love: 'Some ease, some effort', business: 'Workable with clear roles', coworker: 'Fine with clear roles', friend: 'Good friends with some give and take', parent: 'Loving, with some friction', siblings: 'Close, with the usual rivalry' },
    hard: { love: 'A match that needs care', business: 'A working match that needs care', coworker: 'Working side by side needs care', friend: 'A friendship that needs care', parent: 'A bond that needs care', siblings: 'Siblings whose bond needs care' },
  },
  skip: { unread: 'could not be read', needsTime: 'needs at least one birth time', never: 'doesn’t compare people' },

  ...BAZI_MATCH_EN,

  ...SAJU_MATCH_EN,

  ...ZIWEI_MATCH_EN,

  ...FLYINGSTARS_MATCH_EN,

  ...THAI_MATCH_EN,

  ...VEDIC_MATCH_EN,

  ...NINESTAR_MATCH_EN,

  point: (k) => (k === 'Ascendant' ? 'rising sign' : k === 'Midheaven' ? 'Midheaven (career point)' : k),
  aspectVerb: { Conjunction: 'meets', Opposition: 'faces', Trine: 'flows with', Square: 'squares', Sextile: 'helps', Quincunx: 'is awkward with' },
  aspectName: (n) => n.toLowerCase(),
  contact: (a, pa, verb, b, pb, name, orb) => `${a}'s ${pa} ${verb} ${b}'s ${pb} (${name}, ${orb}° from exact).`,
  lighter: (n, easy) => `${n} lighter contacts, ${easy ? 'mostly easy' : 'mostly tense'} on balance.`,
  sameElement: (body, el) => `Both ${body}s are in ${el} signs: the same ${body === 'Sun' ? 'drive' : 'emotional needs'}.`,
  complement: (body, x, y) => `${body}s in ${x} and ${y} signs, elements that feed each other.`,
  fewContacts: 'Few close contacts between the two charts: the bond depends more on shared aims than on chemistry.',
  sunHouse: (me, other, h) => `${me}'s Sun falls in ${other}'s house ${h}.`,
  noTimes: 'The Moon’s links and the rising sign are left out, and not scored, for anyone without a birth time.',

  ...NUMEROLOGY_MATCH_EN,
}

export const MATCH_WORDS: Record<Lang, MatchWords> = { en: EN, th: TH }
