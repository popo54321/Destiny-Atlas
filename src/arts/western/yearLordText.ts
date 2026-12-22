// The year lord, day and night births and the two lots, as each page says them: the two parts of the
// reading, the card on Year ahead, a line or two by subject, and the export. The sums are in
// yearLord.ts and the words in yearLordWords.ts. Nothing here carries a mark or a score, and nothing
// is said without a birth time and place.
import { ymdOf } from '../../yearahead/dates.ts'
import type { ArtYear } from '../../yearahead/types.ts'
import type { ReadingSection } from '../../reading/types.ts'
import { isoOf, type YMD } from '../../core/time/index.ts'
import type { Deg } from './words.types.ts'
import type { WesternChart } from './western.ts'
import { ADULT, childOn, helpers, lordSigns, lots, wheelDiffers, yearSpans, type Lord, type YearSpan } from './yearLord.ts'
import type { AreaText, LordText, YearLordWords, YearSubject } from './yearLordWords.types.ts'

const area = (w: YearLordWords, house: number, child: boolean): AreaText => (child && w.childArea[house]) || w.area[house - 1]
const lordText = (w: YearLordWords, k: Lord, child: boolean): LordText => (child && w.childLord[k]) || w.lord[k]
const hereText = (w: YearLordWords, k: Lord, child: boolean): string => (child && w.childHere[k]) || w.here[k]
const fortune = (w: YearLordWords, house: number, child: boolean) => (child && w.childFortune[house]) || w.fortune[house - 1]
const spirit = (w: YearLordWords, house: number, child: boolean) => (child && w.childSpirit[house]) || w.spirit[house - 1]
const said = (t: LordText, care: boolean) => (care ? `${t.well} ${t.care}` : t.well)
const cap = (s: string) => s[0].toUpperCase() + s.slice(1)
const isChild = (y: YearSpan) => y.age < ADULT

/** The year of life running on a date, with its first and last day. */
const spanOn = (c: WesternChart, day: YMD): YearSpan | null => yearSpans(c, day, day)[0] ?? null

/** "What this year is about", for the reading. */
export function yearSection(c: WesternChart, today: Date, w: YearLordWords): ReadingSection | null {
  const y = spanOn(c, ymdOf(today.getTime()))
  if (!y) return null
  const child = isChild(y)
  const t = area(w, y.house, child)
  const signs = lordSigns(c, y.lord)!
  const own = signs.ease.includes('own sign') || signs.ease.includes('exaltation')
  return {
    id: 'year',
    title: w.year.title,
    native: w.year.native,
    paragraphs: [
      w.year.full({ house: y.house, sign: y.sign, lord: y.lord, lordHouse: y.at.house, lordSign: y.at.sign, dignity: own ? 'strong' : signs.care.includes('unfriendly sign') ? 'effort' : null, retro: signs.care.includes('retrograde') }),
      w.year.counted,
      ...(wheelDiffers(c) ? [w.wheel] : []),
      ...(w.year.localCount ? [w.year.localCount] : []),
    ],
    ...(y.here.length ? { bullets: y.here.map((k) => `${w.card.here(k)}${w.stop}${hereText(w, k, child)}`) } : {}),
    plainTitle: w.year.plainTitle,
    plain: [
      `${t.theme} ${w.year.when(isoOf(y.from), isoOf(y.to))}`,
      said(lordText(w, y.lord, child), y.care),
      [y.at.house === y.house ? w.year.secondSame : w.year.second(area(w, y.at.house, child).name), w.year.sameAge, ...(c.risingEdge ? [w.risingEdge] : [])].join(' '),
    ],
  }
}

/** "What helps you, and where to take your time", for the reading. `other`: about someone else, so the patience planet is left out. */
export function helpersSection(c: WesternChart, today: Date, w: YearLordWords, deg: (d: Deg) => string, other = false): ReadingSection | null {
  const h = helpers(c)
  const l = lots(c)
  if (!h || !l) return null
  const child = childOn(c, ymdOf(today.getTime()))
  const name = (house: number) => area(w, house, child).name
  // House 4 is a child's parents and home, so the patience planet isn't named there.
  const patience = !other && !(child && h.patienceAt.house === 4)
  const x = w.helpers
  return {
    id: 'helpers',
    title: x.title,
    native: x.native,
    paragraphs: [
      x.fullTeams(h.day),
      [x.fullHelper({ planet: h.helper, ...h.helperAt }), ...(patience ? [x.fullPatience({ planet: h.patience, ...h.patienceAt }), x.oldLine] : [])].join(' '),
      x.fullFortune(deg(c.fortune!), l.fortune.house),
      x.fullSpirit(deg(c.spirit!), l.spirit.house),
      ...(c.dayEdge ? [x.fullEdge(c.dayEdge, patience)] : []),
      ...(x.localDay ? [x.localDay] : []),
      ...(wheelDiffers(c) ? [w.wheel] : []),
    ],
    plainTitle: x.plainTitle,
    plain: [
      [x.born(h.day), x.helps[h.helper as 'Jupiter' | 'Venus'], x.helperArea(name(h.helperAt.house)), ...(c.dayEdge ? [x.edge(c.dayEdge)] : [])].join(' '),
      ...(patience ? [x.patienceArea(name(h.patienceAt.house))] : []),
      l.fortune.house === l.spirit.house ? x.together(name(l.fortune.house)) : `${x.fortune(fortune(w, l.fortune.house, child))} ${x.spirit(spirit(w, l.spirit.house, child))}`,
    ],
  }
}

/** Year ahead: one entry for each year of life in the window. */
export function yearCards(c: WesternChart, from: YMD, to: YMD, w: YearLordWords): ArtYear[] {
  return yearSpans(c, from, to).map((y) => {
    const child = isChild(y)
    const t = area(w, y.house, child)
    return {
      art: 'western',
      from: y.from,
      to: y.to,
      heading: w.card.heading,
      intro: w.card.intro,
      title: t.name,
      summary: t.theme,
      rows: [
        { name: w.card.planet(y.lord), text: said(lordText(w, y.lord, child), y.care), term: w.card.term(y.sign) },
        { name: w.card.also, text: y.at.house === y.house ? w.card.alsoSame : cap(area(w, y.at.house, child).name) },
        ...y.here.map((k) => ({ name: w.card.here(k), text: hereText(w, k, child) })),
      ],
      notes: [w.card.sameAge, w.card.notCounted, ...(c.risingEdge ? [w.risingEdge] : [])],
    }
  })
}

/** The theme's short name on a date, and the last day it runs. */
export function themeOn(c: WesternChart, day: YMD, w: YearLordWords): { name: string; to: string; lord: Lord } | null {
  const y = spanOn(c, day)
  return y && { name: area(w, y.house, isChild(y)).name, to: isoOf(y.to), lord: y.lord }
}

const PATIENCE_IN: Record<Exclude<YearSubject, 'health'>, number[]> = { love: [7, 5], work: [10, 6], money: [2, 8], family: [4, 3] }
const HELPER_IN: Record<YearSubject, number[]> = { ...PATIENCE_IN, health: [1, 6] }

/**
 * Up to two lines on a subject, the year first, then the helper or patience line, then the lots.
 * Shown beside the art's answer and never read when the arts are compared. Under 18 there are none
 * on love or work, and on money only the child's own line.
 */
export function subjectLines(c: WesternChart, today: Date, s: YearSubject, w: YearLordWords): string[] {
  const y = spanOn(c, ymdOf(today.getTime()))
  const h = helpers(c)
  const l = lots(c)
  if (!y || !h || !l) return []
  const child = isChild(y)
  const x = w.subject
  if (child && (s === 'love' || s === 'work')) return []
  if (child && s === 'money') return y.house === 2 ? [x.childMoney] : []
  const out: (string | undefined)[] = [x.year[s][y.house] ?? x.lord[s][y.lord]]
  if (HELPER_IN[s].includes(h.helperAt.house)) out.push(x.helper[s])
  if (s !== 'health' && PATIENCE_IN[s].includes(h.patienceAt.house) && !(child && h.patienceAt.house === 4)) out.push(x.patience[s][h.patience as 'Mars' | 'Saturn'])
  const f = fortune(w, l.fortune.house, child)
  const sp = spirit(w, l.spirit.house, child)
  if (s === 'health') out.push(x.energy(f))
  if (s === 'money') out.push(w.helpers.fortune(f))
  if (s === 'work') out.push(w.helpers.spirit(sp))
  if (s === 'love' || s === 'family') {
    if (HELPER_IN[s].includes(l.fortune.house)) out.push(w.helpers.fortune(f))
    if (HELPER_IN[s].includes(l.spirit.house)) out.push(w.helpers.spirit(sp))
  }
  return out.filter((t): t is string => !!t).slice(0, 2)
}
