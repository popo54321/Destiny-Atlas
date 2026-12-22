// Korean Saju's words on the Year ahead page (yearahead/words.ts puts them under `saju`): each
// month's 월운, the year's 세운 at 입춘, and the 입춘 that opens each of the three 삼재 years. The
// themes are the reading's own (plainTexts.ts), so the page says what Readings says.
import type { Branch, Element, Stem, TenGod } from '../../core/ganzhi/index.ts'
import { andList as list } from '../../core/text/index.ts'
import type { YMD } from '../../core/time/index.ts'
import type { Verdict } from '../bazi/flow.ts'
import type { PillarKey } from '../bazi/pillars.ts'
import { AREA_PLAIN, ELEMENT_PLAIN, GOD_PLAIN } from './plainTexts.ts'
import type { Samjae } from './sinsal.ts'

/** A month's or year's pillar as the words need it. */
export interface SajuFlowFacts {
  stem: Stem
  branch: Branch
  stemGod: TenGod
  branchGod: TenGod
  verdict: Verdict
  /** The elements it brings that balance the chart (용신 or 희신). */
  helps: Element[]
  /** The birth pillars its branch clashes with (충). */
  clash: PillarKey[]
}

export interface SajuYaWords {
  monthTitle: (f: SajuFlowFacts) => string
  monthText: (f: SajuFlowFacts) => string
  monthTerm: (f: SajuFlowFacts, from: YMD) => string
  yearTitle: (v: Verdict) => string
  yearText: (f: SajuFlowFacts) => string
  yearTerm: (f: SajuFlowFacts) => string
  title: (kind: Samjae) => string
  text: string
  term: (stem: string, branch: string, kind: Samjae) => string
}

const SAMJAE_WAY: Record<Samjae, string> = { 들삼재: 'coming in', 눌삼재: 'staying', 날삼재: 'going out' }
const SAMJAE_TITLE: Record<Samjae, string> = {
  들삼재: 'The first of three careful years begins',
  눌삼재: 'The second of three careful years begins',
  날삼재: 'The last of three careful years begins',
}
const MONTH_TIP: Record<Verdict, string> = {
  favourable: 'It works in your favour, so ask, launch or decide now.',
  mixed: 'It is an even month, so pick one or two things and finish them.',
  challenging: 'Expect more effort than usual, so keep plans simple, rest more and check details before you commit.',
}
const YEAR_TIP: Record<Verdict, string> = {
  favourable: 'It works in your favour, so plan your big steps for this year.',
  mixed: 'It is an even year, so pick one or two priorities and pace yourself.',
  challenging: 'Expect more effort than usual, so keep plans simple, rest more and check details before you commit.',
}
const YEAR_WORD: Record<Verdict, string> = { favourable: 'a good year for you', mixed: 'an even year for you', challenging: 'a year to go carefully' }
const SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
/** What balances the person, and what to go gently with. */
const more = (f: SajuFlowFacts) =>
  [
    f.helps.length ? `What helps you is ${list(f.helps.map((e) => `${ELEMENT_PLAIN[e].word} energy (${ELEMENT_PLAIN[e].gist})`))}.` : '',
    f.clash.length ? `Go gently with ${list(f.clash.map((k) => AREA_PLAIN[k]))}, where friction comes easily.` : '',
  ].filter(Boolean)
const under = (f: SajuFlowFacts) => (f.stemGod === f.branchGod ? '' : `It also brings ${GOD_PLAIN[f.branchGod]}.`)

export const SAJU_YA_EN: SajuYaWords = {
  monthTitle: (f) => cap(GOD_PLAIN[f.stemGod]),
  monthText: (f) => [under(f), MONTH_TIP[f.verdict], ...more(f)].filter(Boolean).join(' '),
  monthTerm: (f, d) => `월운 (月運) ${f.stem}${f.branch}, from about ${d.day} ${SHORT[d.month - 1]}`,
  yearTitle: (v) => `A new Korean year begins: ${YEAR_WORD[v]}`,
  yearText: (f) => [`This year is about ${GOD_PLAIN[f.stemGod]}.`, under(f), YEAR_TIP[f.verdict], ...more(f)].filter(Boolean).join(' '),
  yearTerm: (f) => `세운 (歲運) ${f.stem}${f.branch}, from 입춘`,
  title: (kind) => SAMJAE_TITLE[kind],
  text: 'Korean folk belief gives everyone three careful years in every twelve. Keep big starts modest and well prepared, and take extra care with risky deals, contracts and travel.',
  term: (stem, branch, kind) => `삼재 (三災), ${kind} (${SAMJAE_WAY[kind]}): the ${stem}${branch} year, from 입춘`,
}
