// Pillar sums that several arts ask for.
import { SIX_CLASH, pairKey } from './relations.ts'
import { BRANCHES, STEMS, type Pillar } from './tables.ts'
import { mod } from '../time/date.ts'

/** The pillar of a Chinese year: 2027 is 丁未. The year itself starts on another day in each art. */
export const yearPillar = (year: number): Pillar => ({ stem: STEMS[mod(year - 4, 10)], branch: BRANCHES[mod(year - 4, 12)] })

/** Whether two branches stand opposite each other (六沖). */
export const clashes = (a: string, b: string): boolean => SIX_CLASH.has(pairKey(a, b))
