// The colours of the lucky wallpaper (ROADMAP J40): straight from the person's own lucky colours
// (src/lucky), never the ones their art says to avoid.
import type { ArtId } from '../../arts/ids.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import type { Tr } from '../../i18n/lang.ts'
import { personLuck } from '../../lucky/forPerson.ts'
import type { Swatch } from '../../lucky/lucky.ts'

export interface ColourChoice {
  id: string
  art: ArtId
  /** What these colours are for: money, work, love. */
  occasion: Tr
  colours: Swatch[]
}

/** Every set of lucky colours the person has in the arts given, in the order the pages list them. */
export function colourChoices(chart: ChartResult, arts: readonly ArtId[]): ColourChoice[] {
  return personLuck(chart, arts).flatMap((a) => {
    const avoid = new Set(a.rows.filter((r) => r.avoid).flatMap((r) => r.colours.map((c) => c.hex)))
    return a.rows
      .filter((r) => !r.avoid)
      .map((r, i) => ({ id: `${a.art}-${i}`, art: a.art, occasion: r.occasion, colours: r.colours.filter((c) => !avoid.has(c.hex)) }))
      .filter((c) => c.colours.length > 0)
  })
}

type Rgb = [number, number, number]
const rgb = (hex: string): Rgb => {
  const h = hex.length === 4 ? hex.replace(/[0-9a-f]/gi, '$&$&') : hex
  return [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)) as Rgb
}
/** `a` with `part` of `b` mixed in. */
export function mix(a: string, b: string, part: number): string {
  const [x, y] = [rgb(a), rgb(b)]
  return `#${x.map((v, i) => Math.round(v + (y[i] - v) * part).toString(16).padStart(2, '0')).join('')}`
}
/** 0 (black) to 1 (white), roughly as the eye sees it. */
export const lightness = (hex: string): number => {
  const [r, g, b] = rgb(hex)
  return (r * 0.299 + g * 0.587 + b * 0.114) / 255
}

/** The background from top to bottom and the inks of the pattern. */
export interface Paint {
  sky: [string, string]
  inks: string[]
}

export function paintOf(hexes: readonly string[]): Paint {
  const main = hexes[0]
  const inks = [...hexes]
  // A dark lucky colour gives a dark wallpaper; any other a soft, light one.
  if (lightness(main) < 0.25) return { sky: [mix(main, '#ffffff', 0.08), mix(main, '#ffffff', 0.28)], inks: inks.map((x) => mix(x, '#ffffff', 0.45)) }
  // White on white would not show, so a very pale colour is drawn a shade deeper. On a strong colour it stays white.
  return { sky: [mix(main, '#ffffff', 0.78), mix(main, '#ffffff', 0.35)], inks: inks.map((x) => (lightness(x) > 0.85 && lightness(main) > 0.6 ? mix(x, '#8a7b7b', 0.28) : x)) }
}
