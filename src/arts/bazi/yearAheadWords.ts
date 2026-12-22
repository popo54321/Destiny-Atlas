// Bazi's words on the Year ahead page (yearahead/words.ts puts them under `bazi`): each month's
// pillar, the 立春 that turns the Chinese year, and a new ten-year luck pillar. The plain words come
// from PLAIN_LUCK (plainLuck.ts), so the page says what Readings says.
import type { Branch, Stem } from '../../core/ganzhi/index.ts'
import { andList as list } from '../../core/text/index.ts'
import { areasOf } from './areas.ts'
import type { Verdict } from './flow.ts'
import { BEHIND, PLAIN_LUCK, type PlainFacts } from './plainLuck.ts'
import { BAZI_WORDS } from './words.ts'

export interface BaziYaWords {
  monthTitle: (f: PlainFacts) => string
  monthText: (f: PlainFacts) => string
  monthTerm: (gz: string) => string
  yearTitle: (verdict: Verdict) => string
  yearTerm: (gz: string) => string
  luckTitle: string
  luckTerm: (stem: Stem, branch: Branch) => string
  /** A turning year in plain words (PLAIN_LUCK's year text). */
  yearText: (f: PlainFacts) => string
  /** A new ten-year stretch in plain words (PLAIN_LUCK's period text). */
  periodText: (f: PlainFacts, o: { from: number; to: number; mid: number }) => string
}

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const VERDICT_WORD: Record<Verdict, string> = { favourable: 'a good year', mixed: 'a mixed year', challenging: 'a year that needs care' }

/** Areas to take care of, areas that help, and the ones that are both. */
export const splitAreas = <T>({ care, help }: { care: T[]; help: T[] }) => ({ care: care.filter((k) => !help.includes(k)), help: help.filter((k) => !care.includes(k)), both: care.filter((k) => help.includes(k)) })

/** A Bazi month in plain words: what each half brings, whether it helps, and where to take care. */
function baziMonth(f: PlainFacts): string {
  const theme = BAZI_WORDS.en.rolePlain
  const tone = (t: PlainFacts['stemTone']) => (t === 'good' ? ', and it goes your way' : t === 'bad' ? ', and it needs care' : '')
  const a = theme[f.stemGod].theme
  const b = theme[f.branchGod].theme
  const both = f.stemTone && f.stemTone === f.branchTone
  const head =
    a === b
      ? `${cap(a)}${tone(f.stemTone ?? f.branchTone)}.`
      : both
        ? `Early in the month: ${a}. Later: ${b}. ${f.stemTone === 'good' ? 'Both go your way.' : 'Both need care.'}`
        : `Early in the month: ${a}${tone(f.stemTone)}. Later: ${b}${tone(f.branchTone)}.`
  // An area that gets both friction and help is said once, not as a warning and a promise side by side.
  const { care, help, both: mixed } = splitAreas(areasOf(f))
  const area = PLAIN_LUCK.en.area
  return [head, f.behind ? BEHIND.en(f.behind) : '', care.length ? `Take care with ${list(care.map((k) => area[k]))}.` : '', help.length ? `Help comes through ${list(help.map((k) => area[k]))}.` : '', mixed.length ? `Expect some friction and some help with ${list(mixed.map((k) => area[k]))}.` : ''].filter(Boolean).join(' ')
}

export const BAZI_YA_EN: BaziYaWords = {
  monthTitle: (f) => {
    const s = PLAIN_LUCK.en.godShort
    return f.stemGod === f.branchGod || s[f.stemGod] === s[f.branchGod] ? `${cap(s[f.stemGod])} all month` : `${cap(s[f.stemGod])} first, then ${s[f.branchGod]}`
  },
  monthText: baziMonth,
  monthTerm: (gz) => `Month pillar ${gz} (月柱). The Chinese month starts about the 6th.`,
  yearTitle: (v) => `A new Bazi year begins: on the whole, ${VERDICT_WORD[v]}`,
  yearTerm: (gz) => `${gz} year (流年), counted from 立春, the start of spring in the Chinese solar calendar`,
  luckTitle: 'A new ten-year stretch of your life begins',
  luckTerm: (stem, branch) => `Ten-year luck pillar ${stem}${branch} (大運)`,
  yearText: PLAIN_LUCK.en.year,
  periodText: PLAIN_LUCK.en.period,
}
