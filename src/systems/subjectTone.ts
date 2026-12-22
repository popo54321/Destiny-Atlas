// How an art's mark on a subject ("Goes well", "Needs care") is kept in step with the sentences beside
// it (J37). A mark comes from the art's score, a sentence often from another part of the same art: a
// Zi Wei star says what love is like, the stars around it how well it goes. Each sentence carries its
// own tone here, by the rule that chose it, and `settle` never lets the two point opposite ways.
import type { TenGod } from '../core/ganzhi/index.ts'
import type { PalaceName } from '../arts/ziwei/chart.ts'
import type { MainStar } from '../arts/ziwei/stars.ts'
import type { Ease } from './subjects.types.ts'

/** 'both' when one sentence says both. */
export type Tone = 'easy' | 'care' | 'both'
/** A plain sentence, with its tone when it says the subject goes well or asks for care. */
export interface Line {
  t: string
  tone?: Tone
}

/** The first lines kept, repeats and empty ones dropped. */
const kept = (lines: readonly Line[], max: number) => lines.filter((l, i) => l.t && lines.findIndex((m) => m.t === l.t) === i).slice(0, max)

/**
 * The mark and the sentences together. A score that one of the sentences speaks against becomes "easy
 * and hard sides", since the art says both. When no sentence speaks for the mark, `lead` says it first.
 */
export function settle(score: Ease, lines: readonly Line[], lead: (e: Ease) => string, max = 3): { ease: Ease; say: string[] } {
  const shown = kept(lines, max)
  const tones = new Set(shown.map((l) => l.tone))
  const has = (t: 'easy' | 'care') => tones.has(t) || tones.has('both')
  const ease: Ease = (score === 'easy' && has('care')) || (score === 'care' && has('easy')) ? 'mixed' : score
  const spoken = has('easy') || has('care')
  return { ease, say: spoken ? shown.map((l) => l.t) : [lead(ease), ...kept(lines, max - 1).map((l) => l.t)] }
}

const easy = 'easy' as const
const care = 'care' as const

/** What each Zi Wei main star's sentence says of an area (its `plainIn` text). Missing: it takes no side. 官祿 (work) only names fields. */
export const ZIWEI_TONE: Record<MainStar, Partial<Record<PalaceName, Tone>>> = {
  紫微: { 夫妻: care, 兄弟: care },
  天機: { 夫妻: care, 財帛: care, 疾厄: care, 父母: care, 兄弟: care, 子女: care },
  太陽: { 疾厄: care },
  武曲: { 夫妻: care, 財帛: easy, 父母: care, 兄弟: care },
  天同: { 夫妻: 'both', 疾厄: care, 父母: easy, 兄弟: easy, 子女: easy },
  廉貞: { 夫妻: care, 財帛: care, 疾厄: care, 父母: care, 兄弟: care, 子女: care },
  天府: { 夫妻: easy, 財帛: easy, 疾厄: care, 父母: easy, 兄弟: easy, 子女: easy },
  太陰: {},
  貪狼: { 夫妻: care, 財帛: care, 父母: care, 兄弟: care },
  巨門: { 夫妻: care, 疾厄: care, 父母: care, 兄弟: care, 子女: care },
  天相: { 父母: easy, 兄弟: easy, 子女: easy },
  天梁: { 疾厄: 'both' },
  七殺: { 夫妻: care, 財帛: care, 疾厄: care, 父母: care, 兄弟: care },
  破軍: { 夫妻: care, 財帛: care, 疾厄: care, 父母: care, 兄弟: care },
}

/** The partner Saju's day branch describes (`partnerPlain`): an easy match, or one that asks for care. */
export const SAJU_PARTNER_TONE: Record<TenGod, Tone | undefined> = {
  比肩: care, 劫财: care, 食神: easy, 伤官: care, 偏财: undefined, 正财: easy, 七杀: care, 正官: easy, 偏印: care, 正印: easy,
}

/** Several parts of one subject (parents, children): the same way is that way, opposite ways is both. */
export function together(marks: readonly Ease[]): Ease {
  const e = marks.includes('easy')
  const c = marks.includes('care')
  return e === c ? 'mixed' : e ? 'easy' : 'care'
}
