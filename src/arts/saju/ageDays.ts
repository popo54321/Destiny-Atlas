// 생기복덕: the Korean lucky and quiet days by a person's age (ROADMAP J89, rule 5 of
// docs/world-2026/core/korean.md). The age and the sex give one of the eight trigrams, and changing its
// lines gives the eight kinds of day by the day's bottom sign. Checked against the published table in
// the research (gunghap.com, saenggi_p; the same rows are in ageDays.test.ts).
import { lunarDate } from './almanac.ts'
import type { Branch } from '../../core/ganzhi/index.ts'
import type { YMD } from '../../core/time/index.ts'

/** 생기, 천의 and 복덕 are lucky; 화해 and 절명 are quiet; the other three are ordinary. */
export type AgeDay = '생기' | '천의' | '복덕' | '절체' | '유혼' | '귀혼' | '화해' | '절명'

/** The trigrams as three lines, the top one first (4), then the middle (2) and the bottom (1): the signs each one holds. */
const TRIGRAM: Record<number, string> = { 0b101: '午', 0b000: '未申', 0b011: '酉', 0b111: '戌亥', 0b010: '子', 0b100: '丑寅', 0b001: '卯', 0b110: '辰巳' }
/** 離 坤 兌 乾 坎 艮 震 巽: a man's age divided by 8 leaves this place in the list. */
const ROWS = [0b101, 0b000, 0b011, 0b111, 0b010, 0b100, 0b001, 0b110]
/** Which lines change for each kind of day. */
const CHANGE: Record<AgeDay, number> = { 생기: 0b100, 천의: 0b110, 복덕: 0b011, 절체: 0b111, 유혼: 0b101, 귀혼: 0b000, 화해: 0b001, 절명: 0b010 }
const KINDS = Object.keys(CHANGE) as AgeDay[]

/** Points on Good days: our own scale. A plain day has none and nothing is said of it. */
export const AGE_DAY_POINTS: Record<AgeDay, number> = { 생기: 2, 천의: 2, 복덕: 2, 절체: 0, 유혼: 0, 귀혼: 0, 화해: -2, 절명: -3 }

export function ageDayAt(age: number, sex: 'male' | 'female', branch: Branch): AgeDay {
  // A man starts at 離 at the age of 1 and skips 坤 that first time; a woman's count runs backwards from 坎, with a table of its own up to 7.
  const row = sex === 'male' ? (age === 1 ? 0 : age % 8) : (((age < 8 ? 5 : 4) - age) % 8 + 8) % 8
  return KINDS.find((k) => TRIGRAM[ROWS[row] ^ CHANGE[k]].includes(branch))!
}

/** 세는나이 by the lunar calendar: 1 in the year of birth, one more each lunar New Year. */
const birthYears = new Map<string, number>()
function lunarBirthYear(b: YMD): number {
  const k = `${b.year}-${b.month}-${b.day}`
  let y = birthYears.get(k)
  if (y === undefined) birthYears.set(k, (y = lunarDate(b.year, b.month, b.day).year))
  return y
}

/** The kind of day it is for a person, or null before their birth or without a sex to count by. `lunarYear` and `branch` are the day's. */
export function ageDay(birth: YMD, sex: string | undefined, lunarYear: number, branch: Branch): AgeDay | null {
  if (sex !== 'male' && sex !== 'female') return null
  const age = lunarYear - lunarBirthYear(birth) + 1
  return age < 1 ? null : ageDayAt(age, sex, branch)
}
