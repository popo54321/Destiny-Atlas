// Plain English for Bazi on the Good days screen (ROADMAP 8e). Same shape as BAZI_GD_EN: each
// reason leads with everyday words, and the art's own term follows after the TERM mark
// (src/calendar/gooddays/term.ts). Entries left as BAZI_GD_EN were plain already.
import { enActivity } from '../../core/almanac/almanac.ts'
import { joinTermed, pt, termOf, textOf, withTerm } from '../../calendar/gooddays/term.ts'
import type { Role } from '../../calendar/purposes.ts'
import { BRANCH_INFO, type Branch, type Element, type PillarName } from '../../core/ganzhi/index.ts'
import { BAZI_GD_EN, HOUR_GOD_EN, type BaziGdWords } from './goodDaysWords.ts'

const animal = (b: Branch) => BRANCH_INFO[b].animal
const lowerActs = (terms: string[]) => terms.map(enActivity).join(', ').toLowerCase()
const godTerm = (lucky: boolean, god: string) => `${lucky ? '黃道 Yellow Path' : '黑道 Black Path'}, ${god} ${HOUR_GOD_EN[god] ?? ''}`.trim()
/** The 子 hour's two halves, in words. */
const ziPart = (branch: Branch, part: -1 | 0 | 1, late: string) => (part === 1 ? `, ${late}` : branch === '子' ? ', early part' : '')

/** What each Ten Gods role brings, in everyday words. */
const ROLE: Record<Role, string> = { Wealth: 'money', Output: 'ideas and results', Influence: 'standing and authority', Resource: 'support and learning', Companion: 'friends and allies' }
const PILLAR: Record<PillarName, string> = { year: 'birth year', month: 'birth month', day: 'birth day', hour: 'birth hour' }
const elWord = (el: Element) => el.toLowerCase()

export const BAZI_GD_PLAIN_EN: BaziGdWords = {
  ...BAZI_GD_EN,
  pathHour: (lucky, god) => withTerm(lucky ? 'a lucky hour in the Chinese almanac' : 'an unlucky hour in the Chinese almanac', godTerm(lucky, god)),
  clashDay: withTerm('clashes with the day itself', '日破'),
  nothing: 'the almanac rates this hour bad for everything',
  clashMyDay: (b) => withTerm('clashes with your birth chart', `冲 day branch ${b}`),
  elHelps: (el) => `the hour's ${elWord(el)} element is good for you`,
  elWeak: (el) => `the hour's ${elWord(el)} element works against you`,
  clashMyYear: (b) => withTerm('clashes with your birth year', `冲 year branch ${b}`),
  hourLabel: (stem, branch, part) => withTerm(`${animal(branch)} hour${ziPart(branch, part, 'late part, counted with the next day')}`, `${stem}${branch}`),
  bestWhy: (f) => [
    ...(f.lucky ? [withTerm('a lucky hour', `黃道 ${f.god}`)] : []),
    ...(f.fits.length ? [`good for ${f.fits.map(enActivity).join(', ').toLowerCase()}`] : []),
    ...(f.el ? [`its ${elWord(f.el)} element is good for you`] : []),
  ],
  best: (range, gz, why) => withTerm(`${range}${why.length ? `: ${why.map(textOf).join(', ')}` : ''}`, `${gz} hour`, ...why.map(termOf)),
  slotsNote: (chart) =>
    withTerm(`The day in two-hour blocks. Each block is rated by the Chinese almanac's lucky and unlucky hours${chart ? ' and by your birth chart' : ''}.`, '時辰, 黃道 and 黑道 hours'),
  dayPillar: () => '',
  day: (f) => {
    const reasons: string[] = []
    const warnings: string[] = []
    if (f.nothing) warnings.push(withTerm('The Chinese almanac says today is good for nothing important.', '诸事不宜'))
    if (f.monthBreak === 'ban') warnings.push(withTerm('Today breaks with the month: the almanac rules it out for all but clearing, demolition, medical treatment and a few rites.', '月破, 建除 破'))
    if (f.onlyListed) warnings.push(withTerm(f.onlyListed.length ? `The almanac allows only ${lowerActs(f.onlyListed)} today, and nothing else.` : 'The almanac allows nothing beyond everyday business today.', '餘事勿取'))
    if (f.wedding?.yearBreak) warnings.push(withTerm('Today clashes with the year itself. Many families avoid such a day for a wedding.', '歲破'))
    if (f.wedding?.eve) warnings.push(f.wedding.eve === '四離' ? withTerm('Tomorrow is an equinox or solstice, and custom avoids weddings on the day before.', '四離') : withTerm('Tomorrow a new season begins, and custom avoids weddings on the day before.', '四絕'))
    if (f.wedding?.sanNiang) warnings.push(withTerm(`Day ${f.wedding.sanNiang} of the Chinese lunar month: some families don't hold weddings on it.`, '三娘煞'))
    if (f.wedding?.home) warnings.push(withTerm('Old books keep today free of weddings and long trips home.', f.wedding.home))
    if (f.wedding?.mansion) warnings.push(withTerm('The old almanac’s star of the day isn’t one for weddings.', `二十八宿 ${f.star}`))
    if (f.suits.length) reasons.push(withTerm(`The almanac marks today good for ${lowerActs(f.suits)}.`, `宜 ${f.suits.join(' ')}`))
    if (f.avoid.length) warnings.push(withTerm(`The almanac says avoid ${lowerActs(f.avoid)} today.`, `忌 ${f.avoid.join(' ')}`))
    if (f.yellow) reasons.push(withTerm('A lucky day in the Chinese almanac.', godTerm(true, f.god)))
    else warnings.push(withTerm('An unlucky day in the Chinese almanac.', godTerm(false, f.god)))
    const off = `建除 ${f.officer} ${f.officerEn}`
    if (f.officerGood === true) reasons.push(withTerm('Today is a good day in the almanac’s 12-day cycle.', off))
    else if (f.monthBreak === 'allowed') reasons.push(withTerm('Today breaks with the month, but this is one of the few things the almanac still allows on it.', '月破, 建除 破'))
    else if (f.officerGood === false && !f.monthBreak) warnings.push(withTerm('Today is a weak day in the almanac’s 12-day cycle: poor for new starts.', off))
    if (f.mansion) reasons.push(withTerm('The star group that rules today is a lucky one.', `二十八宿 ${f.mansion}`))
    const p = f.person
    if (p) {
      // The birth year first: it counts most, and the short cards show the first line.
      if (p.clashYear === 'animal') warnings.unshift(withTerm('Today clashes with your birth year (your Chinese zodiac animal). Keep anything big for another day.', `冲 year branch ${p.year}`))
      else if (p.clashYear) warnings.unshift(withTerm('Today is one of the strongest clashes with the year you were born in, so choose another day for anything important.', `${p.clashYear === 'same' ? '天比地沖' : '天剋地沖'} ${p.yearPillar}`))
      if (p.clashDay) warnings.push(withTerm('Today clashes with your own birth day: a poor day for you personally.', `冲 day branch ${p.day}, your 破日`))
      const note = (n: (typeof p.notes)[number]) =>
        n.kind === 'el'
          ? withTerm(`the day's ${elWord(n.el)} element ${n.good ? 'helps you' : 'works against you'}`, `day ${n.what}`)
          : withTerm(`it clashes with your ${n.with.map((x) => PILLAR[x]).join(' and ')}`, n.zh)
      if (p.verdict === 'favourable') reasons.push(pt`Today suits your birth chart: ${joinTermed(p.notes.filter((n) => n.kind === 'el' && n.good).map(note), ', ')}.`)
      if (p.verdict === 'challenging') warnings.push(pt`Today does not sit well with your birth chart: ${joinTermed(p.notes.map(note), ', ')}.`)
      for (const h of p.harmony) reasons.push(withTerm('Today gets on well with your own birth day.', h.zh))
      if (p.helps.length) reasons.push(withTerm(`Today brings ${p.helps.map((r) => ROLE[r]).join(' and ')}, which this matter needs.`, '十神 Ten Gods'))
    }
    return { reasons, warnings }
  },
}
