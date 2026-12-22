// Thai astrology's words on the Year ahead page (yearahead/words.ts puts them under `thai`).
import type { TaksaPlace } from 'suriyayatra'
import type { Tone } from '../../core/tone/index.ts'
import type { YMD } from '../../core/time/index.ts'
import { andList as list } from '../../core/text/index.ts'
import { PLAIN_MAHA } from './plainTexts.ts'
import { BODY_EN, SIGN_EN, type Body, type DayPlanet } from './thai.ts'
import { TAKSA_TEXT } from './texts.ts'
import { THAI_WORDS } from './words.ts'

const dayPlanetName = THAI_WORDS.en.dayPlanetName
export type ThaiPoint = Body | 'ascendant'

/** One Thai trigger: a slow planet's sign change (or the Sun's) setting off birth points. */
export interface ThaiTrigger {
  body: Body
  sign: number
  joins: ThaiPoint[]
  faces: ThaiPoint[]
  houses: number[]
  from: YMD
  to: YMD
}

/** One of the eight อนุทักษา periods of a year of life. */
export interface ThaiPeriod {
  planet: DayPlanet
  /** The planet's place in the birth ทักษา. */
  place: TaksaPlace
  start: number
  end: number
}
/** A new year of life by ทักษาจร. */
export interface ThaiYearFacts {
  /** The running age (อายุย่าง) that begins. */
  age: number
  planet: DayPlanet
  /** The year's ศรี and กาลกิณี. */
  sri: DayPlanet
  bad: DayPlanet
}

export interface ThaiYaWords {
  /** What the month is about: its period's planet. */
  title: (planet: DayPlanet) => string
  /** Whether that goes the person's way, and what to do. */
  period: (planet: DayPlanet, tone: Tone) => string
  /** Another period that fills the first days of the month, until a date. */
  before: (planet: DayPlanet, until: YMD) => string
  /** Another period that starts in the month. */
  after: (planet: DayPlanet, from: YMD) => string
  periodTerm: (planet: DayPlanet, place: TaksaPlace) => string
  yearTitle: (f: ThaiYearFacts) => string
  yearText: (f: ThaiYearFacts) => string
  yearTerm: (f: ThaiYearFacts) => string
  /** A new chapter of life (ดาวเสวยอายุ). */
  lifeTitle: (planet: DayPlanet) => string
  lifeText: (planet: DayPlanet, end: YMD) => string
  lifeTerm: (planet: DayPlanet) => string
  /** One trigger in everyday words: when, and which parts of life. */
  trigger: (t: ThaiTrigger) => string
  /** One trigger in the art's words: which planet, in which sign, meets which birth points. */
  term: (t: ThaiTrigger) => string
  /** How the triggers of one month are run together. */
  join: (xs: string[]) => string
  joinTerms: (xs: string[]) => string
}

const SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const date = (d: YMD) => `${d.day} ${SHORT[d.month - 1]} ${d.year}`
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
/** The twelve houses as parts of everyday life. */
const PART = ['you yourself', 'money', 'brothers and sisters', 'home', 'children', 'rivals and obstacles', 'your partner', 'sudden trouble', 'luck', 'work', 'income', 'spending']
/** Up to four parts of life in full; more than that is "many parts of life", with the first three named. */
const parts = (hs: number[]) => (hs.length > 4 ? `many parts of your life, such as ${list(hs.slice(0, 3).map((h) => PART[h - 1]))}` : list(hs.map((h) => PART[h - 1])))
const days = (t: { from: YMD; to: YMD }) => (t.from.month === t.to.month ? `${t.from.day} to ${date(t.to)}` : `${date(t.from)} to ${date(t.to)}`)

export const THAI_YA_EN: ThaiYaWords = {
  title: (p) => `A time for ${PLAIN_MAHA[p].theme}`,
  period: (p, tone) => `${tone === 'good' ? 'These things tend to go your way now.' : tone === 'hard' ? 'These things take more care now, so go slowly and keep it simple.' : 'It is neither easy nor hard.'} ${PLAIN_MAHA[p].tip}`,
  before: (p, until) => `Until ${until.day} ${SHORT[until.month - 1]} it is still about ${PLAIN_MAHA[p].theme}.`,
  after: (p, from) => `From ${from.day} ${SHORT[from.month - 1]} it turns to ${PLAIN_MAHA[p].theme}.`,
  periodTerm: (p, place) => `${dayPlanetName(p)} period of the year (อนุทักษา), your ${place} (${TAKSA_TEXT[place].en.toLowerCase()})`,
  yearTitle: (f) => `A new year of your life, about ${PLAIN_MAHA[f.planet].theme}`,
  yearText: (f) => `${PLAIN_MAHA[f.planet].tip} What tends to go well this year: ${PLAIN_MAHA[f.sri].theme}. Take more care with ${PLAIN_MAHA[f.bad].theme}.`,
  yearTerm: (f) => `The yearly wheel (ทักษาจร) for running age ${f.age}: ${dayPlanetName(f.planet)} leads (บริวาร), ${dayPlanetName(f.sri)} is ศรี, ${dayPlanetName(f.bad)} is กาลกิณี`,
  lifeTitle: (p) => `A new chapter of your life begins: ${PLAIN_MAHA[p].theme}`,
  lifeText: (p, end) => `It runs until ${date(end)}. ${PLAIN_MAHA[p].tip}`,
  lifeTerm: (p) => `${dayPlanetName(p)} becomes the planet of these years (ดาวเสวยอายุ)`,
  trigger: (t) => `${cap(days(t))}: there may be news or changes to do with ${parts(t.houses)}.`,
  term: (t) => {
    const point = (x: ThaiPoint) => (x === 'ascendant' ? 'rising sign' : BODY_EN[x])
    const hits = [
      { verb: 'joins (กุม)', pts: t.joins.map(point) },
      { verb: 'faces (เล็ง)', pts: t.faces.map(point) },
    ]
      .filter((g) => g.pts.length)
      .map((g) => `${g.verb} your ${list(g.pts)}`)
    return `${BODY_EN[t.body]} in ${SIGN_EN[t.sign]} ${list(hits)} (ดาวจร)`
  },
  join: (xs) => [...new Set(xs)].join(' '),
  joinTerms: (xs) => xs.join('. '),
}
