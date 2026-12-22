// Hindu astrology's words on the Year ahead page (yearahead/words.ts puts them under `vedic`).
// The plain words come from the art's own planetPlain set, so the page says what Readings says.
import type { YMD } from '../../core/time/index.ts'
import { SIGN_EN, type Graha } from './vedic.ts'
import { VEDIC_WORDS } from './words.ts'
import type { SaturnPhase } from './yogas.types.ts'
import type { Weight } from './ashtakavarga.ts'

/** How strong a dasha lord is in the chart. */
export type Strength = 'strong' | 'mixed' | 'weak'

export interface VedicYaWords {
  monthTitle: (maha: string, antar: string) => string
  monthText: (o: { antar: string; until: YMD; as: Strength }) => string
  monthTerm: (maha: string, antar: string) => string
  mahaTitle: (lord: string) => string
  mahaText: (lord: string, years: number) => string
  mahaTerm: (lord: string) => string
  antarTitle: (lord: string) => string
  antarText: (lord: string, months: number, s: Strength) => string
  antarTerm: (maha: string, antar: string) => string
  /** What Jupiter and Saturn in the sky add to a month (gochar), houses counted from the Moon. */
  gocharText: (o: { jupiter: number; jupiterGood: boolean; saturnGood: boolean; test: TestKind | null; weight: Weight | null; rest: boolean }) => string
  gocharTerm: (jupiter: number, saturn: number) => string
  /** Sade Sati by its three parts: Saturn 12th, 1st and 2nd from the Moon. */
  sadeTitle: (part: 12 | 1 | 2) => string
  sadeText: (part: 12 | 1 | 2, until: YMD, weight: Weight | null) => string
  sadeTerm: (part: number, end: YMD) => string
  /** Saturn 8th (ashtama) or 4th (kantaka) from the Moon. */
  testTitle: (kind: TestKind) => string
  testText: (kind: TestKind, until: YMD, weight: Weight | null) => string
  testTerm: (kind: TestKind) => string
  testEndTitle: string
  testEndText: string
  testEndTerm: (kind: TestKind) => string
  /** Saturn steps out of a stretch for a while, and comes back. */
  restTitle: string
  restText: (until: YMD) => string
  restTerm: (kind: TestKind) => string
  resumeTitle: string
  resumeText: string
  resumeTerm: (kind: TestKind) => string
  /** Rahu and Ketu change signs: a date, neither good nor bad. */
  nodesTitle: string
  nodesText: string
  nodesTerm: (rahu: number, ketu: number) => string
  jupiterTitle: (house: number, say: JupiterSay) => string
  jupiterText: (house: number, say: JupiterSay) => string
  jupiterTerm: (house: number) => string
}
export type JupiterSay = 'helps' | 'even' | 'tests'
export type TestKind = SaturnPhase['kind']

const SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const date = (d: YMD) => `${d.day} ${SHORT[d.month - 1]} ${d.year}`
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`
const planet = (g: string) => VEDIC_WORDS.en.planetPlain[g as Graha]
/** What a Vedic planet brings, by how strong it is in the chart. */
const brings = (g: string, s: Strength) => (s === 'strong' ? `expect ${planet(g).strong}` : s === 'weak' ? `watch for ${planet(g).weak}` : `the focus is ${planet(g).period}`)

/** What Jupiter helps from each place counted from the Moon, or where it asks for more care. */
const JUPITER: Record<number, string> = {
  1: 'your confidence and a fresh start', 2: 'your savings and your family', 3: 'brothers, sisters and short trips', 4: 'your home and your peace of mind',
  5: 'learning, children and romance', 6: 'debts, health and arguments', 7: 'marriage, partners and travel', 8: 'sudden changes and shared money',
  9: 'good fortune, teachers and long journeys', 10: 'your work and your good name', 11: 'your income, your friends and your hopes', 12: 'spending and rest',
}
const KIND_EN: Record<TestKind, string> = { 'sade-sati': 'Sade Sati', ashtama: 'Ashtama Shani, Saturn 8th from the Moon', kantaka: 'Kantaka Shani, Saturn 4th from the Moon' }
const nth = (n: number) => `${n}${n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'}`

/** How a Saturn stretch weighs by the person's own chart. */
const weigh = (w: Weight | null) => (w === 'heavy' ? ' By your own chart it’s on the heavy side, so take on one big thing at a time.' : w === 'even' ? ' By your own chart it’s neither heavy nor light.' : w === 'light' ? ' By your own chart it’s on the light side.' : '')

export const VEDIC_YA_EN: VedicYaWords = {
  gocharText: (o) =>
    [
      o.jupiterGood ? `Jupiter, the planet of luck, now helps ${JUPITER[o.jupiter]}.` : '',
      o.rest
        ? 'Saturn has stepped away for now, so you get a rest.'
        : o.test === 'sade-sati'
        ? o.weight === 'light' ? 'Saturn’s seven slower years are running, but this part is light by your own chart, so keep going steadily.' : 'Saturn’s seven slower years are running, so save a little more and take one step at a time.'
        : o.test === 'ashtama'
          ? 'Saturn asks you to slow down for now, so take big plans one step at a time.'
          : o.test === 'kantaka'
            ? 'Saturn asks for more care at home for now, so give home and rest more time.'
            : o.saturnGood
              ? 'Saturn pays you back for steady work now, so keep going.'
              : '',
    ]
      .filter(Boolean)
      .join(' '),
  gocharTerm: (j, s) => `. Gochar: Jupiter ${nth(j)} and Saturn ${nth(s)} from your Moon`,
  sadeTitle: (part) => (part === 12 ? 'Seven slower years begin' : part === 1 ? 'The middle of the seven slower years begins' : 'The last part of the seven slower years begins'),
  sadeText: (part, until, weight) =>
    `${part === 12 ? 'Money and sleep may feel tighter. Spend less, clear old debts and rest more.' : part === 1 ? 'You may feel tired and unsure of yourself. Rest properly, and leave big changes until you have.' : 'Money and family ask for care. Speak gently and keep a budget; earlier effort starts to pay.'} This part lasts until ${date(until)}.${weigh(weight)}`,
  sadeTerm: (part, end) => `Sade Sati: Saturn enters the ${nth(part)} sign from your Moon. The whole stretch ends on ${date(end)}`,
  testTitle: (k) => (k === 'ashtama' ? 'Saturn starts a slower stretch' : 'Saturn asks for more care at home'),
  testText: (k, until, weight) => `Until ${date(until)}, ${k === 'ashtama' ? 'take big plans one step at a time, and read things twice before you sign.' : 'give your home, your family and your rest more time, and think before you move or buy property.'}${weigh(weight)}`,
  testTerm: (k) => KIND_EN[k],
  testEndTitle: 'Saturn’s slower stretch ends',
  testEndText: 'Things should feel lighter from here. A good time to pick up a plan you put off.',
  testEndTerm: (k) => `End of ${KIND_EN[k]}`,
  restTitle: 'A rest from Saturn’s slower stretch',
  restText: (until) => `Saturn steps away until ${date(until)}. Use the lighter months to rest, or to finish something you put off.`,
  restTerm: (k) => `${KIND_EN[k]}: Saturn leaves for a while`,
  resumeTitle: 'Saturn’s slower stretch picks up again',
  resumeText: 'The rest is over. Go back to one thing at a time.',
  resumeTerm: (k) => `${KIND_EN[k]}: Saturn is back`,
  nodesTitle: 'Two points in the sky change sign',
  nodesText: 'Indian astrologers note this day, about every year and a half. They are the two points where eclipses happen. It is only a date to know, neither good nor bad.',
  nodesTerm: (r, k) => `Rahu enters ${SIGN_EN[r]} and Ketu ${SIGN_EN[k]} (mean nodes, Lahiri)`,
  jupiterTitle: (h, say) => (say === 'helps' ? `Jupiter begins to help ${JUPITER[h]}` : say === 'even' ? `Jupiter turns to ${JUPITER[h]}` : 'Jupiter moves on, and luck turns quieter'),
  jupiterText: (h, say) => (say === 'helps' ? 'Jupiter is the planet of luck and growth. Say yes to chances in this part of your life.' : say === 'even' ? 'Jupiter is the planet of luck and growth. This part of your life comes forward, neither easy nor hard, so give it some time.' : `Count on yourself more than on luck for now, and take care with ${JUPITER[h]}.`),
  jupiterTerm: (h) => `Jupiter enters the ${nth(h)} sign from your Moon (gochar)`,
  monthTitle: (maha, antar) => (maha === antar ? cap(planet(maha).short) : `${cap(planet(maha).short)}, with a turn of ${planet(antar).short}`),
  monthText: (o) => `Until ${date(o.until)}, ${brings(o.antar, o.as)}. ${planet(o.antar).tip}`,
  monthTerm: (maha, antar) => `${maha} mahadasha, ${maha === antar ? `opening ${antar}` : antar} antardasha (Vimshottari)`,
  mahaTitle: (lord) => `A new chapter of your life begins: ${planet(lord).short}`,
  mahaText: (lord, years) => `For the next ${years} years the focus is ${planet(lord).period}. ${planet(lord).tip}`,
  mahaTerm: (lord) => `${lord} mahadasha (Vimshottari)`,
  antarTitle: (lord) => `A new stretch inside your chapter: ${planet(lord).short}`,
  antarText: (lord, months, s) => `For about ${plural(months, 'month')}, ${brings(lord, s)}.`,
  antarTerm: (maha, antar) => `${maha}–${antar} antardasha`,
}
