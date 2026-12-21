// The bracelet maker (ROADMAP J2): the stones and colours for a person, picked from the lucky colours
// their chart gives in each chosen tradition (src/lucky), and the bead maths for their wrist.
//
// Colours: every art's lucky colours (lucky/forPerson.ts) are named swatches ("light blue",
// "navy blue", "gold"). `SWATCH_COLOURS` maps each name onto the bead colours of the stone list.
// A colour any chosen art says to avoid is left out, whatever the other arts say. A colour that
// an art gives for what the bracelet is for (a "Money" row for a money bracelet) counts double.
//
// Size: the bracelet is the wrist plus 1 cm (close) or 2 cm (loose), and the bead count is that
// length divided by the bead size, rounded (Perles & Co's rule; see braceletGuide.ts).
import type { ArtId } from '../../arts/ids.ts'
import type { ArtLuck } from '../../lucky/lucky.ts'
import { CORD_EXTRA_CM, FITS, WRIST_MAX, WRIST_MIN, type Fit } from '../../sections/charms/braceletGuide.ts'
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
 * src/arts/<art>/lucky.ts). Grey has no stone in the list, so it maps to none. White also takes the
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
  grey: [],
  'smoky grey': [],
  'dove grey': [],
}

/** The bead colours a swatch name stands for ([] for a name with no stone colour, such as grey). */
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
        if (row.avoid) add(p.avoid, c, luck.art)
        else {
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
  return (p.lucky.get(c)?.length ?? 0) + 2 * (p.forWish.get(c)?.length ?? 0)
}

/** One stone of the bracelet, in the colour to buy it in. */
export interface StonePick {
  stone: Stone
  colour: StoneColour
  /** The arts that give this colour (none when the chosen arts give no colours). */
  arts: ArtId[]
  fitsWish: boolean
  score: number
}

/**
 * Up to `max` stones, each in a different colour. A stone counts only in a colour the chosen arts
 * give and none avoids; when the arts give no colours at all, any colour will do. Stones that fit
 * the wish come first, then the best colours, then the list's own order.
 */
export function pickStones(stones: readonly Stone[], p: Palette, wish: CharmWish | null, max = 3): StonePick[] {
  const open = p.lucky.size === 0
  const candidates: StonePick[] = []
  for (const stone of stones) {
    const ok = stone.colours.filter((c) => !p.avoid.has(c) && (open || p.lucky.has(c)))
    if (!ok.length) continue
    const colour = ok.reduce((best, c) => (colourScore(p, c) > colourScore(p, best) ? c : best))
    const fitsWish = !!wish && stone.wishes.includes(wish)
    candidates.push({ stone, colour, arts: p.lucky.get(colour) ?? [], fitsWish, score: colourScore(p, colour) })
  }
  const order = candidates
    .map((c, i) => ({ c, i }))
    .sort((a, b) => Number(b.c.fitsWish) - Number(a.c.fitsWish) || b.c.score - a.c.score || a.i - b.i)
    .map((x) => x.c)
  const picks: StonePick[] = []
  for (const c of order) {
    if (picks.length >= max) break
    if (!picks.some((x) => x.colour === c.colour)) picks.push(c)
  }
  return picks
}

/** The stones the chosen arts rule out: every colour the stone comes in is one to avoid. */
export const leftOut = (stones: readonly Stone[], p: Palette): Stone[] => stones.filter((s) => s.colours.every((c) => p.avoid.has(c)))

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

/** The stone of each bead around the ring, the stones taking turns (0, 1, 2, 0, 1, 2, …). */
export const beadRing = (beads: number, stones: number): number[] => (stones > 0 ? Array.from({ length: beads }, (_, i) => i % stones) : [])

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
  black: '#1d1d22',
  brown: '#8a5a2b',
  clear: '#b8bcc4',
}
