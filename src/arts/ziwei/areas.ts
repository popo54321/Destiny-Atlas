// Zi Wei Dou Shu: one area of life read with the three boxes that reach it (三方四正), in the order what it
// is like, what helps, what gets in the way, one thing to do (J84, ziwei-fengshui.md, rule 5). The 紫微斗數全書
// reads every palace this way; how many are named, and the order, are the app's own choice.
import type { ZiweiWords } from './words.ts'
import { mainStarsAt, sanFang, type PalaceName, type ZiweiChart, type ZiweiPalace } from './chart.ts'
import { PAIR_TONE } from './areaWords.ts'
import type { Help, PairArea, Snag } from './areaWords.types.ts'
import { MAIN_STARS, mod, type MainStar, type StarPlacement } from './stars.ts'

const HELP_STAR: Record<string, Help> = { 左輔: 'friends', 右弼: 'friends', 文昌: 'study', 文曲: 'study', 天魁: 'seniors', 天鉞: 'seniors', 祿存: 'saving' }

const calm = (s: StarPlacement) => s.brightness === '廟' || s.brightness === '旺'
const fallen = (s: StarPlacement) => s.brightness === '陷' || s.brightness === '不'

/** What reaches an area, its own box first. */
export function reaches(c: ZiweiChart, p: ZiweiPalace): { help: Help[]; snag: Snag[] } {
  const help: Help[] = []
  const snag: Snag[] = []
  for (const pos of sanFang(p.pos)) {
    const own = pos === p.pos
    const { stars } = c.palaces[pos]
    const hua = (h: string) => stars.some((s) => s.hua === h)
    if (hua('祿')) help.push(own ? 'lu' : 'luNear')
    if (hua('權')) help.push('power')
    if (hua('科')) help.push('fame')
    for (const s of stars) if (HELP_STAR[s.name]) help.push(HELP_STAR[s.name])
    if (hua('忌')) snag.push(own ? 'ji' : 'jiNear')
    // A harsh star that is at home behaves (areaScore says the same); the harshest comes first.
    const harsh = stars.filter((s) => s.kind === 'malefic' && !calm(s))
    for (const s of [...harsh.filter(fallen), ...harsh.filter((x) => !fallen(x))]) snag.push(s.name as Snag)
  }
  return { help: [...new Set(help)], snag: [...new Set(snag)] }
}

const isPairArea = (p: PalaceName): p is PairArea => p === '夫妻' || p === '官祿' || p === '財帛'

/** The main stars that speak for an area, and the key of its two-star text when there is one. */
function speakers(c: ZiweiChart, p: ZiweiPalace): { stars: MainStar[]; lent: boolean; pair?: string } {
  const own = mainStarsAt(c, p.pos)
  const from = own.length ? own : mainStarsAt(c, mod(p.pos + 6))
  const stars = from.map((s) => s.name as MainStar).sort((a, b) => MAIN_STARS.indexOf(a) - MAIN_STARS.indexOf(b))
  return { stars: from.map((s) => s.name as MainStar), lent: !own.length, pair: stars.length === 2 && isPairArea(p.name) ? stars.join('') : undefined }
}

export interface AreaRead {
  /** What it is like. */
  like: string
  /** The stars are lent by the box opposite, so all this shows more softly. */
  lent: boolean
  /** What helps and what gets in the way. */
  weigh: string
  help: Help[]
  snag: Snag[]
  todo: string
  /** What `like` says of the area, when it is a two-star text; undefined when the first star speaks alone. */
  pairTone?: 'easy' | 'care' | 'none'
}

/** What was already said of an earlier area: love, work and money share two boxes, so without this they would repeat each other. */
export type Said = Set<Help | Snag>

/** Two of each for one area on its own; with `said`, the first of each that is new. */
export function readArea(c: ZiweiChart, p: ZiweiPalace, w: ZiweiWords, said?: Said): AreaRead {
  const { stars, lent, pair } = speakers(c, p)
  const all = reaches(c, p)
  const take = <T extends Help | Snag>(xs: T[]) => (said ? xs.filter((x) => !said.has(x)).slice(0, 1) : xs.slice(0, 2))
  const help = take(all.help)
  const snag = take(all.snag)
  for (const x of [...help, ...snag]) said?.add(x)
  // Nothing about health may sound like an illness, so it gets rest and habits only.
  const health = p.name === '疾厄'
  const like = pair ? w.areas.pair[pair][p.name as PairArea] : stars[0] ? w.plainIn(stars[0], p.name) : w.areaNone
  const worst = snag[0]
  return {
    like,
    lent,
    weigh: health ? '' : w.areas.weigh(help.map((h) => w.areas.help[h]), snag.map((s) => w.areas.snag[s])),
    help,
    snag,
    todo: health || worst === 'ji' || (!worst && (!help.length || all.snag.length)) ? w.layer.careDo[p.name] : worst ? w.areas.todo[worst as Exclude<Snag, 'ji'>] : w.areas.todoFree,
    pairTone: pair ? (PAIR_TONE[pair][p.name as PairArea] ?? 'none') : undefined,
  }
}

/** The area in one short paragraph. */
export function areaText(c: ZiweiChart, p: ZiweiPalace, w: ZiweiWords, said?: Said): string {
  const r = readArea(c, p, w, said)
  return [r.like, r.weigh, r.todo].filter(Boolean).join(' ')
}

/** For readers of the art: which boxes reach this one, and with what. */
export function reachText(c: ZiweiChart, p: ZiweiPalace, w: ZiweiWords): string {
  const items = sanFang(p.pos).slice(1).map((pos) => {
    const q = c.palaces[pos]
    return { p: q.name, stars: q.stars.filter((s) => s.kind === 'main' || s.hua || s.kind === 'malefic' || HELP_STAR[s.name]).map((s) => `${s.name}${s.hua ? `化${s.hua}` : ''}`) }
  })
  return w.areas.reach(w.palaceLabel(p.name), items)
}
