// Two Zi Wei charts read together (合盤, J85, docs/world-2026/core/ziwei-fengshui.md, rule 8): the main
// stars both share, one chart's boxes sending their changes into the other's, and the ten years each
// is in. Facts only; the words are in coupleWords.ts and match.ts puts them on the page.
import type { Purpose } from '../../match/kinds.ts'
import { lunarOf, mainStarsAt, palaceOf, type PalaceName, type ZiweiChart } from './chart.ts'
import { borrowedFrom, huaOf, periodFor } from './flow.ts'
import { judgeYear, type Rating } from './layers.ts'
import { MAIN_STARS, type Hua, type MainStar } from './stars.ts'

/**
 * The box read beside the Life box. A couple's is the Spouse box, as the source has it. For the other
 * bonds it is the first one of `KEY_PALACES` that names the bond (the app's own rule): a parent looks
 * to the children's box and a child to the parents'.
 */
export function bondBox(purpose: Purpose, older: boolean): PalaceName {
  if (purpose === 'parent') return older ? '子女' : '父母'
  return ({ love: '夫妻', business: '財帛', coworker: '官祿', friend: '交友', siblings: '兄弟' } as const)[purpose]
}

/** The main stars that speak for a person here: in the Life box and the box for this bond. An empty box borrows those opposite. */
function starsOf(c: ZiweiChart, box: PalaceName): Set<string> {
  return new Set([c.ming, palaceOf(c, box).pos].flatMap((pos) => mainStarsAt(c, borrowedFrom(c, pos) ?? pos)).map((s) => s.name))
}

/** The main stars both people hold there, in the usual order of the stars. */
export function sharedStars(a: ZiweiChart, boxA: PalaceName, b: ZiweiChart, boxB: PalaceName): MainStar[] {
  const x = starsOf(a, boxA)
  const y = starsOf(b, boxB)
  return MAIN_STARS.filter((s) => x.has(s) && y.has(s))
}

export interface Flight {
  hua: Hua
  star: string
  from: PalaceName
  to: PalaceName
}

/** The four changes of a person's own two boxes that land in the other's two boxes. Another school reads by these. */
export function flights(me: ZiweiChart, myBox: PalaceName, other: ZiweiChart, theirBox: PalaceName): Flight[] {
  const targets = [other.ming, palaceOf(other, theirBox).pos]
  return (['命宮', myBox] as const).flatMap((from) =>
    huaOf(other, palaceOf(me, from).stem)
      .filter((h) => targets.includes(h.pos))
      .map((h) => ({ hua: h.hua, star: h.star, from, to: other.palaces[h.pos].name })),
  )
}

export interface Stretch {
  /** The lunar years it covers. */
  from: number
  to: number
  /** Null in early childhood, before the first ten years. */
  area: PalaceName | null
  rating: Rating | null
}

/** The ten years a person is in today, rated as the year page rates them. */
export function stretchOf(c: ZiweiChart, today: Date): Stretch | null {
  const year = lunarOf(today.getFullYear(), today.getMonth() + 1, today.getDate()).year
  const per = periodFor(c, year)
  if (!per.decade) return null
  if (per.decade.childhood) return { from: year, to: c.input.lunarYear + c.bureau.n - 2, area: null, rating: null }
  const born = c.input.lunarYear
  return { from: born + per.decade.start! - 1, to: born + per.decade.end! - 1, area: c.palaces[per.decade.pos].name, rating: judgeYear(c, per).ten }
}
