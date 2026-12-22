// Korean Saju's words on the Compatibility page (궁합). match/words.ts and match/plainView.ts take
// these fields into their word sets (MatchWords, MatchPlainWords).
import type { Element, TenGod } from '../../core/ganzhi/index.ts'
import { andList } from '../../core/text/index.ts'
import { yearIn } from '../../i18n/years.ts'
import { elKo, godKo } from './korean.ts'
import { ELEMENT_PLAIN } from './plainTexts.ts'

/** Which of the four elements a chart's strongest element is to the other person. */
export type SajuNeed = '용신' | '희신' | '기신' | '구신'

/** Two pillars by their sound (납음): the year pillars are the outer match, the day pillars the inner one. */
export type SoundLayer = 'outer' | 'inner'
/** Of two elements: the first feeds the second, the first holds the second back, or they are the same. */
export type SoundLink = 'feeds' | 'controls' | 'same'

export interface SajuMatchWords {
  yong: (other: string, e: Element, me: string) => string
  hui: (other: string, e: Element, me: string) => string
  gi: (other: string, e: Element, me: string) => string
  gu: (other: string, e: Element, me: string) => string
  outer: (x: string, y: string, group: string | null) => string
  innerStem: (x: string, y: string) => string
  innerBranch: (love: boolean, x: string, y: string, group: string) => string
  /** What the other person is to me: the ten god of their day stem. */
  isToMe: (other: string, me: string, god: TenGod) => string
  sound: (layer: SoundLayer, link: SoundLink, x: Element, y: Element) => string
  /** An element I have little of and the other has plenty of. */
  fills: (other: string, me: string, e: Element, mine: number, theirs: number) => string
  goodYears: (a: string, b: string, years: CoupleYear[]) => string
}

/** A year when love comes up for both, each one's points for it, and who should go carefully in it. */
export interface CoupleYear {
  year: number
  points: [number, number]
  care: string[]
}

export interface SajuMatchPlainWords {
  saju: Record<SajuNeed, (other: string, me: string) => string>
  sajuTerm: (other: string, me: string, e: Element, need: SajuNeed) => string
  outerTerm: (x: string, y: string, group: string | null) => string
  innerStem: string
  innerStemTerm: (x: string, y: string) => string
  innerBranchTerm: (x: string, y: string, love: boolean, group: string) => string
  isToMe: (other: string, me: string, god: TenGod, love: boolean) => string
  /** The two are the same to each other (비견 or 겁재). */
  isToEach: (god: TenGod, love: boolean) => string
  isToMeTerm: (god: TenGod) => string
  sound: (layer: SoundLayer, link: SoundLink, x: Element, y: Element) => string
  soundTerm: (layer: SoundLayer) => string
  fills: (other: string, me: string, e: Element) => string
  fillsTerm: (e: Element, mine: number, theirs: number) => string
  /** Both were born on a day with the same sign, one that is said to rub against itself. */
  alike: string
  goodYears: (years: CoupleYear[]) => string
  goodYearsTerm: string
}

/** What each of the ten can be like to have beside you. Every one of them can be a good couple, so none is marked good or hard. */
const TO_ME: Record<TenGod, [love: string, other: string]> = {
  比肩: ['an equal: easy to understand, and easy to compete with', 'an equal: easy to understand, and easy to compete with'],
  劫财: ['a spark and a rival. Life is exciting together, so keep money clear between you', 'a rival who brings out your best. Keep money clear between you'],
  食神: ['someone to relax with, and to cook for', 'someone to relax with, and to look out for'],
  伤官: ['someone who gets you talking, and now and then arguing', 'someone who gets you talking, and now and then arguing'],
  偏财: ['someone to go out and do things with', 'someone to go out and do things with'],
  正财: ['someone steady, to share a home and plans with', 'someone steady, to share plans with'],
  七杀: ['someone who pushes you. The pull is strong and can be tiring, so say when it is too much', 'someone who pushes you. That gets you moving and can be tiring, so say when it is too much'],
  正官: ['someone to respect, and to do right by', 'someone to respect, and to do right by'],
  偏印: ['someone who thinks differently and can teach you things', 'someone who thinks differently and can teach you things'],
  正印: ['someone who looks after you', 'someone who looks after you'],
}
const LAYER: Record<SoundLayer, string> = { outer: 'With other people around you, your birth years', inner: 'When it is just the two of you, your birth days' }

export const SAJU_MATCH_EN: SajuMatchWords = {
  yong: (o, e, me) => `${o}'s chart is strongest in ${elKo(e)}, ${me}'s 용신 (the element that helps most): a strong support.`,
  hui: (o, e, me) => `${o}'s chart is strongest in ${elKo(e)}, ${me}'s 희신 (the helping element).`,
  gi: (o, e, me) => `${o}'s chart is strongest in ${elKo(e)}, ${me}'s 기신 (the element that works against): ${me} can feel worn down.`,
  gu: (o, e, me) => `${o}'s chart is strongest in ${elKo(e)}, ${me}'s 구신 (feeds what works against).`,
  outer: (x, y, g) => `겉궁합 (the outer match, by birth-year animal): ${x} and ${y} ${g === null ? 'have no special link' : `are ${g}`}.`,
  innerStem: (x, y) => `속궁합 (the inner match, by day pillar): the day stems ${x} and ${y} form 천간합 (天干合), a close natural bond.`,
  innerBranch: (love, x, y, g) => `속궁합: the day branches (${love ? 'the spouse seat 배우자궁' : 'the private self'}) ${x} and ${y} are ${g}.`,
  isToMe: (o, me, god) => `${o}'s day stem is ${me}'s ${godKo(god)}.`,
  sound: (l, k, x, y) => `납음 (the sound element of each pillar), ${l === 'outer' ? '겉궁합 by the year pillars' : '속궁합 by the day pillars'}: ${elKo(x)} and ${elKo(y)}, ${k === 'feeds' ? '상생 (the first feeds the second)' : k === 'controls' ? '상극 (the first controls the second)' : 'the same element'}.`,
  fills: (o, me, e, mine, theirs) => `${me}'s chart has ${mine}% ${elKo(e)} and ${o}'s has ${theirs}%: ${o} fills the gap.`,
  goodYears: (a, b, ys) => `연애운 by year (세운), ${a} and ${b}: ${ys.map((y) => `${y.year} ${y.points[0]} and ${y.points[1]} points`).join('; ')}. A year is listed when both have 2 or more.`,
}

export const SAJU_MATCH_PLAIN_EN: SajuMatchPlainWords = {
  saju: {
    용신: (o, me) => `${o} brings the very thing ${me} needs most: strong support.`,
    희신: (o, me) => `${o} brings something that helps ${me}.`,
    기신: (o, me) => `${o} brings more of what wears ${me} down.`,
    구신: (o, me) => `${o} feeds what wears ${me} down.`,
  },
  sajuTerm: (o, me, e, need) => `${o}'s strongest element ${elKo(e)} is ${me}'s ${need}`,
  outerTerm: (x, y, g) => `겉궁합 (outer match): ${x} + ${y}${g ? `, ${g}` : ''}`,
  innerStem: 'Deep down you are naturally close: your core elements fit together.',
  innerStemTerm: (x, y) => `속궁합 (inner match): day stems ${x} + ${y}, 천간합 (天干合)`,
  innerBranchTerm: (x, y, love, g) => `속궁합 (inner match): day branches ${x} + ${y}, ${g}${love ? ', 배우자궁' : ''}`,
  isToMe: (o, me, god, love) => `To ${me}: ${o} is ${TO_ME[god][love ? 0 : 1]}.`,
  isToEach: (god, love) => `To each other, you are each ${TO_ME[god][love ? 0 : 1]}.`,
  isToMeTerm: (god) => godKo(god),
  sound: (l, k, x, y) =>
    k === 'same'
      ? `${LAYER[l]} carry the same element, ${x}: you are alike here.`
      : k === 'feeds'
        ? `${LAYER[l]} give each other a lift: ${x} feeds ${y}.`
        : `${LAYER[l]} pull against each other: ${x} holds ${y} back.`,
  soundTerm: (l) => (l === 'outer' ? '겉궁합 (outer match), 납음 of the year pillars' : '속궁합 (inner match), 납음 of the day pillars'),
  fills: (o, me, e) => `${o} has plenty of ${ELEMENT_PLAIN[e].word} (${ELEMENT_PLAIN[e].gist}), which ${me} is short of.`,
  fillsTerm: (e, mine, theirs) => `오행 ${elKo(e)}, ${mine}% and ${theirs}%`,
  alike: 'You are very alike, so you tire each other in the same way. Take turns.',
  goodYears: (ys) => {
    const slow = ys.filter((y) => y.care.length)
    return `Good years for the two of you to plan something together, such as a trip or a home: ${andList(ys.map((y) => String(yearIn(y.year, 'en'))))}.${slow.map((y) => ` ${yearIn(y.year, 'en')} is a heavier year for ${andList(y.care)}, so keep the plan small.`).join('')}`
  },
  goodYearsTerm: '연애운 (love luck) by year, for both charts',
}
