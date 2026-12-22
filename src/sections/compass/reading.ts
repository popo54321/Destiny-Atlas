// The house reading behind the feng shui compass (J9), worked out entirely by the Flying Stars
// art's own code (src/arts/flyingstars/), so the compass and the Readings page's house chart
// always agree. Pages may not reach inside an art's folder (structure.test.ts), so the compass
// page comes here, as Lucky home's directions do (sections/house/directions.ts).
import type { ChartResult } from '../../chart/engine/chart.ts'
import type { Lang } from '../../i18n/lang.ts'
import type { ReadingSection } from '../../reading/types.ts'
import { solarYearMonth } from '../../core/luoshu/index.ts'
import {
  MOUNTAINS,
  kuaProfile,
  mountainAt,
  isPastFormation,
  mountainLabel,
  natalChart,
  periodAt,
  periodOfYear,
  periodStart,
  yearOverlay,
  type FormationId,
  type MansionStar,
  type Mountain,
  type NatalChart,
  type Palace,
  type Star,
} from '../../arts/flyingstars/flyingstars.ts'
import { chartYears, homeAdvice, houseFit, loadHomes, newHomeId, readSectors, saveHomes, touchyMoney, type Home, type Sector } from '../../arts/flyingstars/home.ts'
import { restingLuck } from '../../arts/flyingstars/place.ts'
import { PLACE_WORDS } from '../../arts/flyingstars/placeWords.ts'
import { flyingStarsReading } from '../../arts/flyingstars/reading.ts'
import { FLYINGSTARS_WORDS } from '../../arts/flyingstars/words.ts'
import { PLAIN_FS_VIEW, cellKind } from '../../arts/flyingstars/plainView.ts'

export type { FormationId, MansionStar, NatalChart, Palace, Sector, Star }

/** One of the 24 mountains (二十四山), the 15° slices of a luopan, in the reader's words. */
export interface MountainInfo {
  /** 0 to 23, clockwise from 壬 (north 1). */
  index: number
  zh: string
  pinyin: string
  palace: Palace
  /** The direction in plain words: "south". */
  dir: string
  /** 1 to 3, clockwise inside the direction. */
  slice: 1 | 2 | 3
  /** The slice's middle and its edges, in compass degrees (from may be above to, for north 2). */
  centre: number
  from: number
  to: number
  /** "S2", as feng shui books write it. */
  code: string
}

const info = (m: Mountain, lang: Lang): MountainInfo => ({
  index: m.index,
  zh: m.zh,
  pinyin: m.pinyin,
  palace: m.palace,
  dir: FLYINGSTARS_WORDS[lang].palace[m.palace],
  slice: ((m.index % 3) + 1) as 1 | 2 | 3,
  centre: m.centre,
  from: (m.centre + 352.5) % 360,
  to: (m.centre + 7.5) % 360,
  code: mountainLabel(m),
})

/** The mountain a compass bearing falls in. */
export const mountainOf = (deg: number, lang: Lang): MountainInfo => info(mountainAt(deg), lang)

/** All 24 mountains, clockwise from north 1 (壬), for the "pick a direction" list. */
export const allMountains = (lang: Lang): MountainInfo[] => MOUNTAINS.map((m) => info(m, lang))

/** The direction in plain words for any of the nine palaces. */
export const palaceName = (p: Palace, lang: Lang): string => (p === 'C' ? PLAIN_FS_VIEW[lang].centre : FLYINGSTARS_WORDS[lang].palace[p])

/** The building period (元運) for the year the home was built or moved into; the current one when no year is given. */
export function periodFor(year: number | null, today: Date = new Date()): { period: Star; from: number; to: number } {
  const y = year ?? solarYearMonth(today.getTime()).year
  const period = periodOfYear(y)
  const from = periodStart(period, y)
  return { period, from, to: from + 19 }
}

export interface FormationNote {
  id: FormationId
  /** The pattern's name in plain words: "The best layout". */
  name: string
  /** What it means, in a sentence. */
  text: string
  zh: string
  good: boolean | null
}

export interface PersonFit {
  /** The house is in the person's own group (East or West) in the Eight Mansions method. */
  fits: boolean
  houseGroup: 'East' | 'West'
  personGroup: 'East' | 'West'
  /** What the front and the back of the house are for this person. */
  front: MansionStar
  back: MansionStar
}

export interface HouseAnswer {
  facingDeg: number
  facing: MountainInfo
  sitting: MountainInfo
  period: Star
  from: number
  to: number
  chart: NatalChart
  sectors: Sector[]
  /** Where the facing star of the period running now sits: the place for the front door, a desk, a busy room. */
  money: Palace[]
  /** The part for bedrooms and rest, and the best part to work in, chosen as the home reading does. */
  rest: Palace[]
  work: Palace
  /** Luck that rests in the middle of the home for these 20 years, in a sentence each (J86). */
  resting: string[]
  /** The money places with a 5 or a sickness star beside them: use them, but no drilling. */
  touchy: Palace[]
  /** Where the Five Yellow (五黃) sits in either star, without the touchy money places: keep it quiet. */
  quiet: Palace[]
  formations: FormationNote[]
  /** The Eight Mansions check against the person chosen in the header, when they have a chart. */
  fit: PersonFit | null
  /** "It points near the middle…" or "…a slightly adjusted chart is used." */
  method: string
  /** Set when the direction sits on the line between two slices: measure again. */
  onLine: string | null
  /** "South-facing, sitting north" in the art's own words: 子山午向, Period 9, … */
  term: string
}

/**
 * The house reading for a front that faces `facingDeg`, built in `period`, for the person's chart (or
 * none). The chart is the building's; which stars are strong follows the period running on `today`.
 */
export function houseAnswer(facingDeg: number, period: Star, lang: Lang, person?: ChartResult | null, year: number | null = null, today: Date = new Date()): HouseAnswer {
  const c = natalChart(period, facingDeg)
  const w = FLYINGSTARS_WORDS[lang]
  const pv = PLAIN_FS_VIEW[lang]
  const now = periodAt(today)
  const sectors = readSectors(c, now, lang)
  const outer = sectors.filter((s) => s.palace !== 'C')
  const k = person ? kuaProfile(solarYearMonth(person.utcMillis).year, person.input.gender) : null
  const fit = k ? houseFit(k, c) : null
  const { from, to } = chartYears(c, now, year ?? solarYearMonth(today.getTime()).year)
  const money = outer.filter((s) => s.facingState === 'prosperous')
  const touchy = money.filter(touchyMoney).map((s) => s.palace)
  const advice = homeAdvice(sectors, k, yearOverlay(solarYearMonth(today.getTime()).year).afflictions, now)
  const off = Math.abs(Math.round(c.offset * 10) / 10)
  return {
    facingDeg: c.facingDeg,
    facing: info(c.facing, lang),
    sitting: info(c.sitting, lang),
    period,
    from,
    to,
    chart: c,
    sectors,
    money: money.map((s) => s.palace),
    touchy,
    rest: [advice.sleep],
    work: advice.work,
    resting: restingLuck(c, now, solarYearMonth(today.getTime()).year).map((r) => PLACE_WORDS[lang].resting(r)),
    quiet: outer.filter((s) => (s.mountain === 5 || s.facing === 5) && !touchy.includes(s.palace)).map((s) => s.palace),
    formations: c.formations.map((id) => {
      const past = isPastFormation(id, c.period, now)
      return { id, name: past ? pv.past(pv.formation[id], from, to) : pv.formation[id], text: past ? w.pastFormation(id, from, to) : w.plainFormation[id], zh: w.formation[id].zh, good: past ? null : w.formation[id].good }
    }),
    fit: fit && k ? { fits: fit.fits, houseGroup: fit.houseGroup, personGroup: k.group, front: fit.facingMansion, back: fit.sittingMansion } : null,
    method: c.method === 'replacement' ? pv.adjusted(off) : pv.usual,
    onLine: c.voidLine ? pv.onLine : null,
    term: w.chartSummary(c),
  }
}

/** What one part of the home is good for, in a sentence, with what suits it and how to balance it. */
export function sectorWords(a: HouseAnswer, palace: Palace, lang: Lang): { sentence: string; suits: string[]; cures: string[] } {
  const s = a.sectors.find((x) => x.palace === palace)!
  return { sentence: PLAIN_FS_VIEW[lang].cellSentence[cellKind(s, palace)], suits: s.suits, cures: s.cures }
}

/** The plain words the Flying Stars art uses for a personal direction ("success and money"). */
export const mansionWords = (m: MansionStar, lang: Lang): string => PLAIN_FS_VIEW[lang].mansion[m]

/** The art's own advice on measuring a home, worded for the Readings page's house form. */
export const measureNote = (lang: Lang, condo = false): string => (condo ? `${PLAIN_FS_VIEW[lang].measure} ${PLACE_WORDS[lang].condoMeasure}` : PLAIN_FS_VIEW[lang].measure)

const COMPASS_HOME = 'compass'

/**
 * The house parts of the Flying Stars reading (the whole chart, each room, this year, this month
 * and next year), exactly as the Readings page writes them. The part that checks the house against
 * a person's own directions, and the three answers it begins with, are kept only when there is a person.
 */
export function houseSections(a: HouseAnswer, name: string, lang: Lang, person?: ChartResult | null, today: Date = new Date()): ReadingSection[] {
  const k = person ? kuaProfile(solarYearMonth(person.utcMillis).year, person.input.gender) : kuaProfile(2000, 'male')
  const home: Home = { id: COMPASS_HOME, name, facing: a.facingDeg, period: a.period, year: a.from }
  const sections = flyingStarsReading({ kua: k, homes: [home], today }, lang).sections.filter((s) => s.id.startsWith(`home-${COMPASS_HOME}`))
  return person ? sections : sections.filter((s) => s.id !== `home-${COMPASS_HOME}-layout` && s.id !== `home-${COMPASS_HOME}-now`)
}

/**
 * Saves the house to the person's homes, the list the Flying Stars house chart on Readings reads
 * (`bazi.flyingstars.homes.v1`). A home already saved with the same direction and period is not
 * added twice. A condo is saved as one, read from its balcony. Returns the home's name.
 */
export function saveHouse(personId: string, a: HouseAnswer, name: string, year: number | null, condo = false): string {
  const homes = loadHomes(personId)
  const same = homes.find((h) => Math.abs(h.facing - a.facingDeg) < 0.25 && h.period === a.period)
  if (same) return same.name
  const home: Home = { id: newHomeId(), name, facing: a.facingDeg, period: a.period, ...(year ? { year } : {}), ...(condo ? { kind: 'condo' as const } : {}) }
  saveHomes(personId, [...homes, home])
  return name
}
