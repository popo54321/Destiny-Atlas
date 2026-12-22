// The Korean year around a person (ROADMAP J89, rules 8 and 10 of docs/world-2026/core/korean.md): the
// three careful years (삼재) with their dates, what a year is to each birth animal, and the two sides of
// a home left alone in a year (대장군방, 삼살방). Years turn at 입춘.
import { BRANCHES, type Branch } from '../../core/ganzhi/index.ts'
import { fromDayNumber } from '../../core/lunisolar/index.ts'
import type { YMD } from '../../core/time/index.ts'
import type { BranchKind } from '../../match/kinds.ts'
import { branchRelation } from '../../match/branches.ts'
import { ipchun } from './almanac.ts'
import { samjaeBranches } from './sinsal.ts'

/** The sign of the Saju year that starts in a calendar year. */
export const yearSign = (year: number): Branch => BRANCHES[(((year - 4) % 12) + 12) % 12]

export interface CarefulYears {
  from: number
  to: number
  /** 입춘 of the first year, and the day before 입춘 after the last, in Korean time. */
  start: YMD
  end: YMD
  /** Which of the three the given year is; null when they are still to come. */
  now: 0 | 1 | 2 | null
}

/** The three careful years a Saju year falls in, or else the next ones. */
export function carefulYears(birth: Branch, year: number): CarefulYears {
  const first = samjaeBranches(birth)[0]
  let from = year - 2
  while (yearSign(from) !== first) from++
  const i = year - from
  return { from, to: from + 2, start: fromDayNumber(ipchun(from)!.day), end: fromDayNumber(ipchun(from + 3)!.day - 1), now: i >= 0 ? (i as 0 | 1 | 2) : null }
}

/** What a year is to a birth animal: its own year first, then the strongest link between the two signs. */
export type AnimalYear = 'own' | 'friends' | 'team' | 'moves' | 'mixups' | 'hurts' | 'papers' | 'steady'
const LINK: Record<BranchKind, AnimalYear> = { same: 'own', combine: 'friends', trine: 'team', clash: 'moves', wonjin: 'mixups', harm: 'hurts', punish: 'papers', destroy: 'papers', none: 'steady' }
export const animalYear = (birth: Branch, year: number): AnimalYear => (birth === yearSign(year) ? 'own' : LINK[branchRelation(birth, yearSign(year), true)])

export type Side = 'north' | 'east' | 'south' | 'west'
/** 대장군방 stays three years, 삼살방 one. From gunghap.com (isa_taekil_ilban); one side when both fall together. */
export function sidesToLeave(year: number): Side[] {
  const b = yearSign(year)
  const general = (['north', 'east', 'south', 'west'] as const)[Math.floor(((BRANCHES.indexOf(b) + 10) % 12) / 3)]
  const three = (['south', 'east', 'north', 'west'] as const)[BRANCHES.indexOf(b) % 4]
  return [...new Set<Side>([general, three])]
}
