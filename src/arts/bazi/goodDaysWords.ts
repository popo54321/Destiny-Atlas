// The words Bazi's Good days scorer (goodDays.ts) writes: the Chinese almanac's verdict on the day,
// the twelve double hours with their hour gods, and the person's own chart, in English. The Thai is
// in goodDaysWords.th.ts and the plain screen words in goodDaysWords.plain(.th).ts.
// src/calendar/gooddays/words.ts puts these in GoodDaysWords as its chinese part, so the text is
// exactly as before.
import { enActivity } from '../../core/almanac/almanac.ts'
import { BRANCH_INFO, type Branch, type Element, type Stem, type PillarName } from '../../core/ganzhi/index.ts'
import type { WeddingWarnings } from './dayTaboos.ts'
import type { YearClash } from './yearClash.ts'
import type { Role } from '../../calendar/purposes.ts'

/** The Chinese almanac's verdict on a day, as facts, so each language can word it. */
export interface ChineseDayFacts {
  /** The day's own pillar, "甲子". */
  pillar: string
  nothing: boolean
  /** "Nothing else" (餘事勿取) and this matter is not on the list: what the list names. */
  onlyListed: string[] | null
  /** A 破 day: banned for this matter, or one of the few things it allows. */
  monthBreak: 'ban' | 'allowed' | null
  wedding: WeddingWarnings | null
  suits: string[]
  avoid: string[]
  yellow: boolean
  god: string
  officer: string
  officerEn: string
  officerGood: boolean | null
  /** The lucky mansion, when the day has one. */
  mansion: string | null
  /** The day's mansion, lucky or not. */
  star: string
  person?: {
    day: Branch
    year: Branch
    clashDay: boolean
    /** The day against the birth year: the animals alone, or the stems too, which rules the day out. */
    clashYear: YearClash | null
    yearPillar: string
    verdict: 'favourable' | 'challenging' | 'mixed'
    notes: ({ kind: 'el'; what: 'stem' | 'branch'; el: Element; good: boolean } | { kind: 'clash'; with: PillarName[]; zh: string; detail: string })[]
    harmony: { zh: string; detail: string }[]
    helps: Role[]
    /** What the day's pillar adds to the score for this person. */
    points: number
  }
}

/** Why a Chinese hour makes the best-time list. */
interface ChineseHourWhy {
  lucky: boolean
  god: string
  fits: string[]
  el?: Element
}

/** The chinese part of the Good days word set (GoodDaysWords). */
export interface BaziGdWords {
  pathHour: (lucky: boolean, god: string) => string
  clashDay: string
  suits: (terms: string[]) => string
  avoid: (terms: string[]) => string
  nothing: string
  clashMyDay: (b: Branch) => string
  elHelps: (el: Element) => string
  elWeak: (el: Element) => string
  clashMyYear: (b: Branch) => string
  hourLabel: (stem: Stem, branch: Branch, part: -1 | 0 | 1) => string
  bestWhy: (f: ChineseHourWhy) => string[]
  best: (range: string, gz: string, why: string[]) => string
  slotsNote: (chart: boolean) => string
  dayPillar: (gz: string) => string
  day: (f: ChineseDayFacts) => { reasons: string[]; warnings: string[] }
}

/** English for the twelve hour gods (lunar-typescript gives simplified forms). */
export const HOUR_GOD_EN: Record<string, string> = {
  青龙: 'Green Dragon', 明堂: 'Bright Hall', 金匮: 'Golden Coffer', 天德: 'Heavenly Virtue', 玉堂: 'Jade Hall', 司命: 'Life Keeper',
  天刑: 'Heavenly Punishment', 朱雀: 'Red Bird', 白虎: 'White Tiger', 天牢: 'Heavenly Prison', 玄武: 'Black Tortoise', 勾陈: 'Hooked Array',
}

const acts = (terms: string[]) => terms.map(enActivity).join(', ')
const lowerActs = (terms: string[]) => acts(terms).toLowerCase()

export const BAZI_GD_EN: BaziGdWords = {
  pathHour: (lucky, god) => `${lucky ? 'Yellow' : 'Black'} Path hour, ${god} ${HOUR_GOD_EN[god] ?? ''}`.trim(),
  clashDay: 'clashes the day (日破)',
  suits: (terms) => `suits ${lowerActs(terms)}`,
  avoid: (terms) => `almanac says avoid ${lowerActs(terms)}`,
  nothing: 'almanac: nothing suitable',
  clashMyDay: (b) => `clashes your day branch ${b}`,
  elHelps: (el) => `${el} hour helps you`,
  elWeak: (el) => `${el} is weak for you`,
  clashMyYear: (b) => `clashes your year branch ${b}`,
  hourLabel: (stem, branch, part) => {
    const name = `${stem}${branch} ${BRANCH_INFO[branch].animal} hour`
    return part === 1 ? `${name} (late 子, counted with the next day)` : branch === '子' ? `${name} (early 子)` : name
  },
  bestWhy: (f) => [...(f.lucky ? [`Yellow Path hour (${f.god})`] : []), ...(f.fits.length ? [`suits ${acts(f.fits)}`] : []), ...(f.el ? [`${f.el} hour helps you`] : [])],
  best: (range, gz, why) => `${range} (${gz} hour${why.length ? `: ${why.join(', ')}` : ''})`,
  slotsNote: (chart) => `The day's twelve Chinese double hours (clock time), rated by the hour god (Yellow or Black Path), the almanac's lists for each hour${chart ? ' and your Bazi chart' : ''}.`,
  dayPillar: (gz) => `Day pillar ${gz}.`,
  day: (f) => {
    const reasons: string[] = []
    const warnings: string[] = []
    if (f.nothing) warnings.push('The almanac marks this day "nothing is suitable".')
    if (f.monthBreak === 'ban') warnings.push('Month-breaking day (月破, officer 破): the almanac rules it out for all but clearing, demolition, medical treatment and a few rites.')
    if (f.onlyListed) warnings.push(f.onlyListed.length ? `The almanac allows only ${acts(f.onlyListed)} today and nothing else (餘事勿取).` : 'The almanac allows nothing beyond everyday business today (餘事勿取).')
    if (f.wedding?.yearBreak) warnings.push('The day clashes with the year (歲破), which many families avoid for a wedding.')
    if (f.wedding?.eve) warnings.push(f.wedding.eve === '四離' ? 'The day before an equinox or solstice (四離), avoided for weddings by custom.' : 'The day before a new season (四絕), avoided for weddings by custom.')
    if (f.wedding?.sanNiang) warnings.push(`Lunar day ${f.wedding.sanNiang}, a San Niang day (三娘煞): some families avoid it for weddings.`)
    if (f.wedding?.home) warnings.push(`A day old books keep free of weddings and long trips home (${f.wedding.home}).`)
    if (f.wedding?.mansion) warnings.push(`The old almanac's star of the day (${f.star}) isn't one for weddings.`)
    if (f.suits.length) reasons.push(`Almanac says suitable for ${acts(f.suits)}.`)
    if (f.avoid.length) warnings.push(`Almanac says avoid ${acts(f.avoid)}.`)
    if (f.yellow) reasons.push(`Yellow Path day (${f.god}).`)
    else warnings.push(`Black Path day (${f.god}).`)
    if (f.officerGood === true) reasons.push(`Officer ${f.officer} ${f.officerEn} is a good officer.`)
    else if (f.monthBreak === 'allowed') reasons.push('Month-breaking day (月破, officer 破): this is one of the few things the almanac still allows on it.')
    else if (f.officerGood === false && !f.monthBreak) warnings.push(`Officer ${f.officer} ${f.officerEn} is unfavourable for new starts.`)
    if (f.mansion) reasons.push(`Lucky mansion ${f.mansion}.`)
    const p = f.person
    if (p) {
      const branch = f.pillar[1]
      if (p.clashYear === 'animal') warnings.unshift(`The day branch ${branch} clashes your year branch ${p.year} (your animal).`)
      else if (p.clashYear) warnings.unshift(`The day ${f.pillar} clashes your birth year ${p.yearPillar}, stem and branch (${p.clashYear === 'same' ? '天比地沖' : '天剋地沖'}).`)
      if (p.clashDay) warnings.push(`The day branch ${branch} clashes your day branch ${p.day} (your own 破日).`)
      const note = (n: (typeof p.notes)[number]) =>
        n.kind === 'el' ? `${n.what === 'stem' ? 'Stem' : 'Branch'} ${n.el} is ${n.good ? 'favourable' : 'unfavourable'}` : `clashes your ${n.with.join(' and ')} branch (${n.detail})`
      if (p.verdict === 'favourable') reasons.push(`Good for you: ${p.notes.filter((n) => n.kind === 'el' && n.good).map(note).join(', ')}.`)
      if (p.verdict === 'challenging') warnings.push(`Weak for your chart: ${p.notes.map(note).join(', ')}.`)
      for (const h of p.harmony) reasons.push(`${h.zh} with your day pillar (${h.detail}).`)
      if (p.helps.length) reasons.push(`The day's Ten Gods bring ${p.helps.join(' and ')}, which helps this purpose.`)
    }
    return { reasons, warnings }
  },
}
