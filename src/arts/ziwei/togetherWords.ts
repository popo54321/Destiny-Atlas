// Zi Wei Dou Shu's words on the Read together card (systems/togetherWords.ts puts them under
// `ziwei`). zwStars and zwPalace are also used by the notes there that compare Zi Wei with Bazi.
import { andList } from '../../core/text/index.ts'
import type { PalaceName } from './chart.ts'
import type { MainStar } from './stars.ts'
import { MAIN_STAR_TEXT, PALACE_TEXT } from './texts.ts'
import { PLAIN_AREA } from './plainTexts.ts'

/** A palace's main stars, or the opposite palace's when it has none. */
export interface ZwMains {
  stars: MainStar[]
  borrowed: boolean
}

export interface ZiweiTogetherWords {
  noTime: string
  stars: (m: ZwMains) => string
  life: string
  lifeValue: (gz: string, m: ZwMains) => string
  body: string
  palace: (p: PalaceName) => string
  bureau: string
  bureauValue: (b: { n: 2 | 3 | 4 | 5 | 6; name: string; en: string }) => string
  decade: string
  decadeValue: (o: { palace: PalaceName; start?: number; end?: number; m: ZwMains }) => string
  year: string
  yearValue: (gz: string, palace: PalaceName) => string
}

export const zwStars = (m: ZwMains) => (m.stars.length ? `${m.stars.join(' ')}${m.borrowed ? ' (borrowed from the opposite palace)' : ''}` : 'no main star')
export const zwPalace = (p: PalaceName) => `${p} ${PALACE_TEXT[p].en}`

/** "Strategist star and Elder star", with the Chinese names after it. */
const named = (m: ZwMains) =>
  m.stars.length ? `${andList(m.stars.map((s) => MAIN_STAR_TEXT[s].en))}${m.borrowed ? ', borrowed from the box opposite' : ''}` : 'no main star'
const area = (p: PalaceName) => PLAIN_AREA[p].short

export const ZIWEI_TOGETHER_EN: ZiweiTogetherWords = {
  noTime: 'Zi Wei Dou Shu needs the birth time.',
  stars: zwStars,
  life: 'Who you are (命宮)',
  lifeValue: (gz, m) => `${named(m)} (${m.stars.join(' ')}, ${gz})`,
  body: 'Later life leans towards (身宮)',
  palace: (p) => `${area(p)} (${p})`,
  bureau: 'Element group (五行局)',
  bureauValue: (b) => `${b.en} (${b.name})`,
  decade: 'These ten years are about (大限)',
  decadeValue: (o) => `${area(o.palace)}${o.start ? `, ages ${o.start} to ${o.end}` : ', in childhood'} (${o.palace}: ${o.m.stars.join(' ')})`,
  year: 'This year is about (流年)',
  yearValue: (gz, p) => `${area(p)} (${p}, ${gz})`,
}
