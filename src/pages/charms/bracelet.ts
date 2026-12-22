// The bracelet maker (ROADMAP J2): the stones and colours for a person, picked from the lucky colours
// their chart gives in each chosen tradition (src/lucky), and the bead maths for their wrist.
//
// Colours: every art's lucky colours (lucky/forPerson.ts) are named swatches ("light blue",
// "navy blue", "gold"). `SWATCH_COLOURS` maps each name onto the bead colours of the stone list.
// A colour any chosen art says to avoid is left out, whatever the other arts say. A colour that
// an art gives for what the bracelet is for (a "Money" row for a money bracelet) counts double.
//
// Stones (J33): the birth weekday's own stone comes first, then one in the colour the chart gives for
// the purpose, then one said to help with it. Precious and soft stones, and the pairs Indian
// astrology keeps apart, are left out (src/sections/charms/braceletRules.ts).
//
// Size: the bracelet is the wrist plus 1 cm (close) or 2 cm (loose), and the bead count is that
// length divided by the bead size, rounded (Perles & Co's rule; see braceletGuide.ts).
import type { ArtId } from '../../arts/ids.ts'
import type { ArtLuck } from '../../lucky/lucky.ts'
import type { DayPlanet } from 'suriyayatra'
import { BIRTH_STONES, beadStone, clash } from '../../sections/charms/braceletRules.ts'
import { CORD_EXTRA_CM, FITS, WRIST_MAX, WRIST_MIN, type Fit, type WristWay } from '../../sections/charms/braceletGuide.ts'
import type { BraceletChoice, CharmWish, Stone, StoneColour } from '../../sections/charms/types.ts'

/** The stones that fit a wish and colours chosen by hand. */
export function suggestStones(stones: readonly Stone[], choice: BraceletChoice): Stone[] {
  const fitsWish = (s: Stone) => !choice.wish || s.wishes.includes(choice.wish)
  const fitsColour = (s: Stone) => !choice.colours.length || s.colours.some((c) => choice.colours.includes(c))
  if (!choice.wish && !choice.colours.length) return []
  return stones.filter((s) => fitsWish(s) && fitsColour(s))
}

// ---------- Colours ----------

/**
 * The bead colours each swatch name in the lucky colours stands for (the English names used in
 * src/arts/<art>/lucky.ts). White also takes the
 * clear stones, and silver the white and clear ones, the nearest bead colours to them.
 */
export const SWATCH_COLOURS: Readonly<Record<string, readonly StoneColour[]>> = {
  red: ['red'],
  'copper red': ['red'],
  orange: ['orange'],
  yellow: ['yellow'],
  'mixed yellow': ['yellow'],
  gold: ['yellow'],
  green: ['green'],
  teal: ['green', 'blue'],
  'jade blue': ['green', 'blue'],
  blue: ['blue'],
  'light blue': ['blue'],
  'navy blue': ['blue'],
  'dark blue': ['blue'],
  indigo: ['blue', 'purple'],
  purple: ['purple'],
  violet: ['purple'],
  'royal purple': ['purple'],
  pink: ['pink'],
  rose: ['pink'],
  'pale pink': ['pink'],
  white: ['white', 'clear'],
  silver: ['white', 'clear'],
  black: ['black'],
  brown: ['brown'],
  'dark brown': ['brown'],
  'grey-brown': ['brown'],
  beige: ['brown'],
  grey: ['grey'],
  'smoky grey': ['grey'],
  'dove grey': ['grey'],
}

/** The bead colours a swatch name stands for ([] for a name it does not know). */
export const swatchColours = (name: string): readonly StoneColour[] => SWATCH_COLOURS[name.toLowerCase()] ?? []

/** The rows of an art's lucky colours that speak of what the bracelet is for, by their English occasion. */
const WISH_ROW: Record<CharmWish, RegExp | null> = {
  love: /love/i,
  money: /money/i,
  work: /work|career/i,
  health: /health/i,
  study: /study/i,
  luck: /luck/i,
  calm: null,
  protection: null,
}

/** Which arts name each bead colour as lucky, as lucky for the wish, and as one to avoid. */
export interface Palette {
  lucky: Map<StoneColour, ArtId[]>
  forWish: Map<StoneColour, ArtId[]>
  avoid: Map<StoneColour, ArtId[]>
}

const add = (m: Map<StoneColour, ArtId[]>, c: StoneColour, art: ArtId) => {
  const list = m.get(c) ?? []
  if (!list.includes(art)) list.push(art)
  m.set(c, list)
}

/** The bead colours from the lucky colours of the chosen arts. */
export function palette(lucks: readonly ArtLuck[], wish: CharmWish | null): Palette {
  const p: Palette = { lucky: new Map(), forWish: new Map(), avoid: new Map() }
  const wishRow = wish ? WISH_ROW[wish] : null
  for (const luck of lucks) {
    for (const row of luck.rows) {
      for (const c of row.colours.flatMap((s) => swatchColours(s.name.en))) {
        if (row.avoid) {
          add(p.avoid, c, luck.art)
          // Some Thai lists (KTC) name black with Rahu's grey as the colours to avoid.
          if (luck.art === 'thai' && c === 'grey') add(p.avoid, 'black', luck.art)
        } else {
          add(p.lucky, c, luck.art)
          if (wishRow?.test(row.occasion.en)) add(p.forWish, c, luck.art)
        }
      }
    }
  }
  return p
}

/** How good a colour is: -1 when any chosen art avoids it, else the arts that give it, wish rows counting double. */
export function colourScore(p: Palette, c: StoneColour): number {
  if (p.avoid.has(c)) return -1
  return (p.lucky.get(c)?.length ?? 0) + (p.forWish.get(c)?.length ?? 0)
}

/** Why a stone is in the bracelet: the birth weekday's own, the purpose's colour, the rest, or the person's own choice. */
export type PickRole = 'birth' | 'wishColour' | 'other' | 'swapped'

/** One stone of the bracelet, in the colour to buy it in. */
export interface StonePick {
  stone: Stone
  colour: StoneColour
  /** The arts that give this colour (none when the chosen arts give no colours). */
  arts: ArtId[]
  /** The arts that give this colour for what the bracelet is for. */
  wishArts: ArtId[]
  fitsWish: boolean
  score: number
  role: PickRole
}

export interface PickRules {
  /** The Thai birth weekday (1 Sunday to 7 Saturday, 8 Wednesday night) when Thai is in the choice. */
  birth?: DayPlanet | null
  /** Keep the pairs Indian astrology bars apart: on when Indian is in the choice. */
  indian?: boolean
}

/** A stone that can be grey is out when grey is to be avoided, in every colour it comes in. */
const greyOut = (s: Stone, p: Palette) => p.avoid.has('grey') && s.colours.includes('grey')

/** Every stone that can go in the bracelet, each in its best colour: bead stones, in a colour the arts give and none avoids. */
function candidates(stones: readonly Stone[], p: Palette, wish: CharmWish | null): StonePick[] {
  const open = p.lucky.size === 0
  // Ties go by the order the arts name their colours in, then stones mostly of that colour, then the list.
  const rank = [...p.lucky.keys()]
  const list: StonePick[] = []
  for (const stone of stones) {
    if (!beadStone(stone.id) || greyOut(stone, p)) continue
    const ok = stone.colours.filter((c) => !p.avoid.has(c) && (open || p.lucky.has(c)))
    if (!ok.length) continue
    list.push(pickOf(stone, ok.reduce((best, c) => (colourScore(p, c) > colourScore(p, best) ? c : best)), p, wish, 'other'))
  }
  return list.map((c, i) => ({ c, i })).sort((a, b) => Number(b.c.fitsWish) - Number(a.c.fitsWish) || b.c.score - a.c.score || rank.indexOf(a.c.colour) - rank.indexOf(b.c.colour) || Number(mainColour(b.c)) - Number(mainColour(a.c)) || a.i - b.i).map((x) => x.c)
}

/** Whether the pick is in the colour the stone mostly comes in. */
const mainColour = (x: StonePick) => x.stone.colours[0] === x.colour

const pickOf = (stone: Stone, colour: StoneColour, p: Palette, wish: CharmWish | null, role: PickRole): StonePick => ({
  stone,
  colour,
  arts: p.lucky.get(colour) ?? [],
  wishArts: p.forWish.get(colour) ?? [],
  fitsWish: !!wish && stone.wishes.includes(wish),
  score: colourScore(p, colour),
  role,
})

const clashes = (a: StonePick, others: readonly StonePick[], rules: PickRules) => !!rules.indian && others.some((x) => clash({ id: a.stone.id, colour: a.colour }, { id: x.stone.id, colour: x.colour }))

/** The stone of the person's birth weekday, or null when a chosen art says to avoid its colour. Among a day's stones, one said to help with the wish comes first. */
export function birthPick(stones: readonly Stone[], p: Palette, wish: CharmWish | null, birth: DayPlanet | null | undefined): StonePick | null {
  if (!birth) return null
  const { colour, stones: ids } = BIRTH_STONES[birth]
  const of = ids.map((id) => stones.find((s) => s.id === id)).filter((s): s is Stone => !!s)
  if (!of.length || p.avoid.has(colour)) return null
  return pickOf(of.find((s) => !!wish && s.wishes.includes(wish)) ?? of[0], colour, p, wish, 'birth')
}

/**
 * Up to `max` stones, each in a different colour, the main stone first: the birth weekday's own, then
 * one in the colour an art gives for the wish, then the rest, those said to help with the wish first.
 */
export function pickStones(stones: readonly Stone[], p: Palette, wish: CharmWish | null, rules: PickRules = {}, max = 3): StonePick[] {
  const list = candidates(stones, p, wish)
  const picks: StonePick[] = []
  const birth = birthPick(stones, p, wish, rules.birth)
  if (birth) picks.push(birth)
  const free = (c: StonePick) => !picks.some((x) => x.colour === c.colour || x.stone.id === c.stone.id) && !clashes(c, picks, rules)
  if (!picks.some((x) => x.wishArts.length)) {
    const c = list.filter((x) => x.wishArts.length && free(x)).sort((a, b) => b.score - a.score)[0]
    if (c) picks.push({ ...c, role: 'wishColour' })
  }
  for (const c of list) {
    if (picks.length >= max) break
    if (free(c)) picks.push(c)
  }
  return picks
}

/** The stones that could take the place of the one at `slot`: the same rules, and none already in the bracelet. */
export function alternatives(stones: readonly Stone[], p: Palette, wish: CharmWish | null, picks: readonly StonePick[], slot: number, rules: PickRules = {}): StonePick[] {
  const others = picks.filter((_, i) => i !== slot)
  return candidates(stones, p, wish)
    .filter((c) => !picks.some((x) => x.stone.id === c.stone.id) && !clashes(c, others, rules))
    .map((c) => ({ ...c, role: 'swapped' as const }))
}

/** The picks with the person's own swaps put in, by place in the bracelet. A swap that no longer fits is passed over. */
export function withSwaps(stones: readonly Stone[], p: Palette, wish: CharmWish | null, picks: readonly StonePick[], swaps: Readonly<Record<number, string>>, rules: PickRules = {}): StonePick[] {
  const out = [...picks]
  for (const [slot, id] of Object.entries(swaps)) {
    const i = Number(slot)
    const found = out[i] && alternatives(stones, p, wish, out, i, rules).find((x) => x.stone.id === id)
    if (found) out[i] = found
  }
  return out
}

/** The bead stones the chosen arts rule out: every colour the stone comes in is one to avoid. */
export const leftOut = (stones: readonly Stone[], p: Palette): Stone[] => stones.filter((s) => beadStone(s.id) && (greyOut(s, p) || s.colours.every((c) => p.avoid.has(c))))

// ---------- Which wrist ----------

/** The tradition whose wrist answer fits what the bracelet is for: a rule for this wish first, then a general one, else the first. */
export function wristWay(ways: readonly WristWay[], wish: CharmWish | null): { way: WristWay; fits: boolean } {
  const own = wish && ways.find((x) => x.only?.includes(wish))
  const way = own || ways.find((x) => !x.only)
  return way ? { way, fits: true } : { way: ways[0], fits: false }
}

// ---------- Size ----------

export interface BraceletSize {
  /** The wrist, in cm, as used (kept between WRIST_MIN and WRIST_MAX). */
  wristCm: number
  /** The bracelet to aim for: the wrist plus the fit, in cm. */
  targetCm: number
  beadMm: number
  beads: number
  /** How long the beads come to (beads × bead size), in cm. */
  lengthCm: number
  /** How much stretch cord to cut, in cm. */
  cordCm: number
}

const tenth = (n: number) => Math.round(n * 10) / 10

/** The bead count and lengths for a wrist (cm), a bead size (mm) and a fit. */
export function braceletSize(wristCm: number, beadMm: number, fit: Fit): BraceletSize {
  const wrist = Math.min(WRIST_MAX, Math.max(WRIST_MIN, Number.isFinite(wristCm) ? wristCm : WRIST_MIN))
  const targetCm = tenth(wrist + FITS[fit])
  const beads = Math.max(1, Math.round((targetCm * 10) / beadMm))
  const lengthCm = tenth((beads * beadMm) / 10)
  return { wristCm: wrist, targetCm, beadMm, beads, lengthCm, cordCm: tenth(lengthCm + CORD_EXTRA_CM) }
}

/** The stone of each bead around the ring: the main stone on every other bead, the others taking turns between (0, 1, 0, 2, …). */
export const beadRing = (beads: number, stones: number): number[] =>
  stones > 0 ? Array.from({ length: beads }, (_, i) => (stones === 1 || i % 2 === 0 ? 0 : 1 + (((i - 1) / 2) % (stones - 1)))) : []

/** How many beads of each stone the ring holds. */
export function beadCounts(beads: number, stones: number): number[] {
  const counts = Array.from({ length: stones }, () => 0)
  for (const s of beadRing(beads, stones)) counts[s]++
  return counts
}

/**
 * The colour each bead is drawn in, reusing the swatch colours of the lucky colours cards
 * (src/arts/thai/lucky.ts and the others), so the picture matches those cards.
 */
export const BEAD_HEX: Record<StoneColour, string> = {
  pink: '#e07fa8',
  red: '#c8312b',
  orange: '#e0822b',
  yellow: '#e8c547',
  green: '#2f8a4f',
  blue: '#2f5fa0',
  purple: '#6b3fa0',
  white: '#f4f1ea',
  grey: '#7d7b80',
  black: '#1d1d22',
  brown: '#8a5a2b',
  clear: '#b8bcc4',
}
