// A day against the year someone was born in (J82, docs/world-2026/core/bazi.md, section 10, job 5).
// 欽定協紀辨方書 卷33 (論相主, quoting 選擇宗鏡) judges a day by the birth year and grades the clash:
// worst when the day's stem also controls the birth stem (天剋地沖), then when both stems are the same
// (天比地沖); with any other stem only the animals clash. Facts only, no words.
import { SIX_CLASH, STEMS, BRANCHES, STEM_INFO, CONTROLS, pairKey, type Branch, type Stem } from '../../core/ganzhi/index.ts'

export type YearClash = 'controls' | 'same' | 'animal'

/** How a pillar (a day, an hour or a year) clashes with a birth year; null when it doesn't. */
export function yearClash(p: { stem: Stem; branch: Branch }, birth: { stem: Stem; branch: Branch }): YearClash | null {
  if (!SIX_CLASH.has(pairKey(p.branch, birth.branch))) return null
  if (p.stem === birth.stem) return 'same'
  return CONTROLS[STEM_INFO[p.stem].element] === STEM_INFO[birth.stem].element ? 'controls' : 'animal'
}

/** The pillar of a Chinese year: 2027 is 丁未. */
export const pillarOfYear = (year: number): { stem: Stem; branch: Branch } => ({ stem: STEMS[(((year - 4) % 10) + 10) % 10], branch: BRANCHES[(((year - 4) % 12) + 12) % 12] })

export interface ClashYears {
  animal: Branch
  /** Birth years of that animal, the oldest first. */
  years: number[]
  /** Those of them the clash is strongest for (天剋地沖 and 天比地沖). */
  strongest: number[]
}

/** The oldest age listed. The Chinese calendar's own round is sixty years; almanacs print a little more. */
const OLDEST = 90

/** Whose birth years a day's pillar clashes with, among people alive in `year`. */
export function clashYears(p: { stem: Stem; branch: Branch }, year: number): ClashYears {
  const animal = BRANCHES[(BRANCHES.indexOf(p.branch) + 6) % 12]
  const years: number[] = []
  for (let y = year - OLDEST; y <= year; y++) if (pillarOfYear(y).branch === animal) years.push(y)
  return { animal, years, strongest: years.filter((y) => yearClash(p, pillarOfYear(y)) !== 'animal') }
}
