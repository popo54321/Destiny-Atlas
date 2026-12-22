// The rules of the bracelet maker (ROADMAP J33): the stone of each birth weekday, the stones that are
// too costly or too soft for a string of beads and what people wear in their place, and the pairs
// that Indian astrology keeps apart. Every page here was opened and read on 22 December 2026.
import type { DayPlanet } from 'suriyayatra'
import type { Both, Source } from '../content.types.ts'
import type { StoneColour } from './types.ts'
import { b, SRC } from './sources.ts'

export const RULE_SRC = {
  standIns: { title: 'Upratans of Navratans: The Substitutes of Nine Vedic Gems', by: 'Navratan (a gem seller)', url: 'https://www.navratan.com/blog/upratans-of-navratans-the-substitutes-of-nine-vedic-gems' },
  pairs: { title: 'Can you wear two gemstones together? Know which combinations to avoid', by: 'The Daily Jagran', url: 'https://www.thedailyjagran.com/spiritual/can-you-wear-two-gemstones-together-know-which-combinations-to-avoid-10327387' },
  lazadaDays: { title: 'อัญมณีประจำวันเกิด เสริมดวงชะตาได้ทุกวัน', by: 'Lazada Blog', url: 'https://www.lazada.co.th/blog/woman-birthstones/' },
  ktcColours: { title: 'สีกระเป๋าสตางค์ตามวันเกิด 2026', by: 'KTC', url: 'https://www.ktc.co.th/article/knowledge/lucky-wealthy-color-wallet-for-new-year' },
} satisfies Record<string, Source>

/**
 * The stones of each birth weekday that suit a string of beads, best first, with the day's colour.
 * Shopee Blog and Lazada Blog list them with the precious ones, which are left out here. Planet 8
 * is Wednesday night, whose own colour is grey.
 */
export const BIRTH_STONES: Readonly<Record<DayPlanet, { colour: StoneColour; stones: readonly string[] }>> = {
  1: { colour: 'red', stones: ['garnet'] },
  2: { colour: 'yellow', stones: ['citrine'] },
  3: { colour: 'pink', stones: ['rose-quartz'] },
  4: { colour: 'green', stones: ['peridot', 'jade', 'green-aventurine'] },
  5: { colour: 'orange', stones: ['carnelian'] },
  6: { colour: 'blue', stones: ['lapis-lazuli', 'aquamarine', 'turquoise'] },
  7: { colour: 'purple', stones: ['amethyst'] },
  8: { colour: 'grey', stones: ['smoky-quartz'] },
}

/** Stones that cost too much for a string of beads, and the stones worn in their place, best first. */
export const PRECIOUS: Readonly<Record<string, readonly string[]>> = {
  ruby: ['garnet'],
  emerald: ['peridot'],
  diamond: ['clear-quartz'],
  'blue-sapphire': ['amethyst', 'lapis-lazuli'],
  'yellow-sapphire': ['citrine'],
  zircon: [],
  'cats-eye': ['tigers-eye'],
}

/** Stones too soft to sit against harder beads: about 4 out of 10 or less. */
export const SOFT: Readonly<Record<string, readonly string[]>> = {
  pearl: ['moonstone'],
  'red-coral': ['carnelian'],
  amber: ['citrine'],
  malachite: ['green-aventurine'],
  fluorite: ['amethyst'],
}

/** Whether a stone can go on a string of mixed beads. */
export const beadStone = (id: string): boolean => !(id in PRECIOUS) && !(id in SOFT)

export type GemPlanet = 'sun' | 'moon' | 'mars' | 'mercury' | 'jupiter' | 'venus' | 'saturn' | 'rahu' | 'ketu'

/** The planet Indian astrology gives a stone, the gem itself or the one worn in its place. Garnet is the Sun's in red and Rahu's in orange. */
export function gemPlanet(id: string, colour: StoneColour): GemPlanet | null {
  if (id === 'garnet') return colour === 'orange' ? 'rahu' : 'sun'
  return GEM_PLANET[id] ?? null
}
const GEM_PLANET: Readonly<Record<string, GemPlanet>> = {
  ruby: 'sun',
  pearl: 'moon',
  moonstone: 'moon',
  'red-coral': 'mars',
  carnelian: 'mars',
  emerald: 'mercury',
  peridot: 'mercury',
  'yellow-sapphire': 'jupiter',
  citrine: 'jupiter',
  diamond: 'venus',
  'blue-sapphire': 'saturn',
  amethyst: 'saturn',
  'lapis-lazuli': 'saturn',
  'cats-eye': 'ketu',
  'tigers-eye': 'ketu',
}

/** The pairs The Daily Jagran bars: ruby, yellow sapphire or coral with blue sapphire, diamond with cat's eye, pearl with hessonite. */
const BARRED: readonly (readonly [GemPlanet, GemPlanet])[] = [
  ['sun', 'saturn'],
  ['jupiter', 'saturn'],
  ['mars', 'saturn'],
  ['venus', 'ketu'],
  ['moon', 'rahu'],
]

/** Whether Indian astrology keeps these two stones apart. */
export function clash(a: { id: string; colour: StoneColour }, z: { id: string; colour: StoneColour }): boolean {
  const pa = gemPlanet(a.id, a.colour)
  const pz = gemPlanet(z.id, z.colour)
  return !!pa && !!pz && BARRED.some(([x, y]) => (x === pa && y === pz) || (x === pz && y === pa))
}

/** Why some stones are never picked, for the "Why these stones" fold. */
export const RULE_LINES: Readonly<Record<'precious' | 'soft' | 'pairs' | 'greyBlack', Both>> = {
  precious: b(
    'Ruby, emerald, diamond and sapphire cost a lot, and old belief says the wrong one can bring bad luck. They suit a single ring, after asking an astrologer.',
    'ทับทิม มรกต เพชร บุษราคัม และไพลินราคาสูง ตำราโบราณยังว่าถ้าใส่เม็ดที่ไม่ถูกโฉลกอาจให้โทษ เหมาะทำแหวนเม็ดเดียวและถามโหรก่อน',
  ),
  soft: b('Pearl, coral, amber, malachite and fluorite are soft, and harder beads next to them would scratch them.', 'ไข่มุก ปะการัง อำพัน มาลาไคต์ และฟลูออไรต์เนื้ออ่อน ร้อยติดกับหินที่แข็งกว่าแล้วเป็นรอย'),
  pairs: b(
    'Indian belief keeps some stones apart, such as ruby with blue sapphire. The stones worn in their place are kept apart here too.',
    'ตำราอินเดียไม่ให้ใส่พลอยบางคู่ด้วยกัน เช่น ทับทิมกับไพลิน หินที่ใส่แทนพลอยคู่นั้นก็ไม่จับคู่กันเหมือนกัน',
  ),
  greyBlack: b('Some Thai lists add black to the grey you avoid, so black is left out as well.', 'ตำราไทยบางเล่มให้เลี่ยงสีดำพร้อมสีเทา จึงไม่ใช้หินสีดำด้วย'),
}

export const RULE_SOURCES = { birth: [SRC.shopeeWeekday, RULE_SRC.lazadaDays], pairs: RULE_SRC.pairs, standIns: RULE_SRC.standIns, grey: RULE_SRC.ktcColours } as const
