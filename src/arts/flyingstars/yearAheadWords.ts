// Feng shui's words on the Year ahead page (yearahead/words.ts puts them under `flyingstars`).
import type { YMD } from '../../core/time/index.ts'
import type { Palace } from './flyingstars.ts'
import { PALACE_EN as P } from './texts.ts'

/** The stars that bring good luck to a part of a home while they are in season or by nature. */
export type GoodStar = 1 | 4 | 6 | 8 | 9
export interface FsBest {
  palace: Palace
  star: GoodStar
  /** Also one of the person's own four good directions. */
  mine: boolean
}
export interface FsMonthFacts {
  /** The month's Five Yellow (五黃) and Two Black (二黑). */
  five: Palace
  two: Palace
  /** The year's Five Yellow, which stays all year. */
  yearFive: Palace
  best: FsBest | null
  /** The star in the middle of the month's board. */
  centre: number
  /** When the month's stars move in. */
  from: YMD
}
export interface FsYearFacts {
  year: number
  five: Palace
  two: Palace
  /** Other parts with no building work this year (太歲, 歲破, 三煞). */
  noBuilding: Palace[]
  best: FsBest | null
  centre: number
}
export interface FlyingStarsYaWords {
  monthTitle: (f: FsMonthFacts) => string
  monthText: (f: FsMonthFacts) => string
  monthTerm: (f: FsMonthFacts) => string
  yearTitle: (f: FsYearFacts) => string
  yearText: (f: FsYearFacts) => string
  yearTerm: (f: FsYearFacts) => string
}

const SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const part = (p: Palace) => (p === 'C' ? 'middle of your home' : `${P[p]} side`)
const at = (p: Palace) => (p === 'C' ? `in the ${part(p)}` : `on the ${part(p)}`)
const orList = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} or ${xs[xs.length - 1]}`)
const GOOD: Record<GoodStar, string> = {
  1: 'career moves, learning and meeting people',
  4: 'study, writing and exams',
  6: 'promotion and help from people above you',
  8: 'savings and anything to do with property',
  9: 'celebrations and good news',
}
const bestLine = (b: FsBest, when: string) => `The ${part(b.palace)} has good luck ${when}, best for ${GOOD[b.star]}, so spend more time there${b.mine ? '. It is also one of your own good directions' : ''}.`

export const FLYINGSTARS_YA_EN: FlyingStarsYaWords = {
  monthTitle: (f) => `Keep the ${part(f.five)} quiet${f.best ? ` and use the ${part(f.best.palace)} more` : ''}`,
  monthText: (f) =>
    [
      `No drilling or building work ${at(f.five)}${f.five === f.yearFive ? ', where the year’s hardest luck sits too' : f.yearFive === 'C' ? '' : `, nor ${at(f.yearFive)}, which stays quiet all year`}.`,
      `Keep the ${part(f.two)} bright, airy and tidy, for everyone’s health.`,
      f.best ? bestLine(f.best, 'this month') : '',
    ]
      .filter(Boolean)
      .join(' '),
  monthTerm: (f) =>
    `Month stars (流月) from about ${f.from.day} ${SHORT[f.from.month - 1]}: ${f.centre} in the middle, 五黃 (5) ${P[f.five]}, 二黑 (2) ${P[f.two]}${f.best ? `, ${f.best.star} ${P[f.best.palace]}` : ''}`,
  yearTitle: (f) => `A new feng shui year begins: keep the ${part(f.five)} quiet`,
  yearText: (f) =>
    [
      `Until early February ${f.year + 1}, no drilling or building work ${at(f.five)}${f.noBuilding.length ? `, nor on the ${orList(f.noBuilding.map((p) => P[p]))} ${f.noBuilding.length > 1 ? 'sides' : 'side'}` : ''}. If something there must be mended, mend it, and keep the work short.`,
      `Keep the ${part(f.two)} bright, airy and tidy, for everyone’s health.`,
      f.best ? bestLine(f.best, 'all year') : '',
    ]
      .filter(Boolean)
      .join(' '),
  yearTerm: (f) => `Year stars (流年) ${f.year}, from 立春: ${f.centre} in the middle, 五黃 (5) ${P[f.five]}, 二黑 (2) ${P[f.two]}${f.best ? `, ${f.best.star} ${P[f.best.palace]}` : ''}`,
}
