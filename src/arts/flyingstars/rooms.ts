// Your rooms on the plan (J42): what the home's chart, this year and the person's own directions say
// about each room a person placed, as kinds the words can carry (roomWords.ts); how a condo's two
// readings compare; and where Indian Vastu and Japanese home lore (鬼門) would put the same rooms.
// Sources are listed in HANDOVER, "Your rooms on the plan".
import { solarYearMonth, type Star } from '../../core/luoshu/index.ts'
import { FLIGHT, natalChart, norm, periodAt, timely, yearOverlay, type KuaProfile, type MansionStar, type Palace } from './flyingstars.ts'
import { hasFive, homeAdvice, homeChart, readSectors, yearNoBuilding, type Home, type Sector } from './home.ts'
import { ROOM_KINDS, type HomeAdvice, type RoomKind, type RoomPlan } from './home.types.ts'
import { cellKind, type CellKind } from './plainView.ts'

export type RoomGrade = 'good' | 'fine' | 'care'

/** Puts a room in a part of the home, or takes it out when it is there already. */
export function toggleRoom(plan: RoomPlan | undefined, at: Palace, kind: RoomKind): RoomPlan {
  const now = plan?.[at] ?? []
  const next = now.includes(kind) ? now.filter((k) => k !== kind) : ROOM_KINDS.filter((k) => k === kind || now.includes(k))
  const { [at]: _, ...rest } = plan ?? {}
  return next.length ? { ...rest, [at]: next } : rest
}

/** Every room on the plan, room by room in the order of the buttons. */
export const placedRooms = (plan: RoomPlan | undefined): { kind: RoomKind; at: Palace }[] =>
  ROOM_KINDS.flatMap((kind) => FLIGHT.filter((at) => plan?.[at]?.includes(kind)).map((at) => ({ kind, at })))

// What each room needs from the part it is in. Doors, desks and living rooms want the money side,
// bedrooms the restful side, and toilets and storage can use up a weak part. The middle is kept
// open, so a kitchen, toilet or storeroom there needs the most care (Lucky home's sourced tips).
const GOOD: Record<RoomKind, readonly CellKind[]> = {
  door: ['money', 'both', 'touchy'],
  bedroom: ['rest', 'both'],
  kitchen: [],
  toilet: ['weak'],
  desk: ['money', 'both', 'touchy'],
  living: ['money', 'both', 'touchy', 'centre'],
  shelf: [],
  storage: ['weak'],
}
const CARE: Record<RoomKind, readonly CellKind[]> = {
  door: ['weak'],
  bedroom: ['weak'],
  kitchen: ['weak', 'centre'],
  toilet: ['centre'],
  desk: ['weak'],
  living: ['weak'],
  shelf: [],
  storage: ['centre'],
}

export const roomGrade = (kind: RoomKind, cell: CellKind): RoomGrade => (GOOD[kind].includes(cell) ? 'good' : CARE[kind].includes(cell) ? 'care' : 'fine')

/** What the year brings to the part: leave it alone (五黃), keep it airy (二黑) or start no building work (太歲, 歲破, 三煞). */
export type YearNote = 'five' | 'two' | 'noBuilding'

export interface RoomFacts {
  kind: RoomKind
  at: Palace
  cell: CellKind
  grade: RoomGrade
  /** The year's note for this part, until 4 February of `until`. */
  year: YearNote | null
  until: number
  /** A better part for a bedroom or a desk, when this one is not already good. */
  better: Palace | null
  /** The way to point the head of the bed or to face at the desk: the person's own good directions, best first. */
  turn: Palace[]
  /** The part has a 5 or a 2 out of season, where feng shui adds something metal. */
  metal: boolean
}

// West is left out for the bed, as Thai custom avoids it (Lucky home settles it the same way).
const TURN: Partial<Record<RoomKind, readonly MansionStar[]>> = {
  bedroom: ['tianYi', 'yanNian', 'fuWei', 'shengQi'],
  desk: ['shengQi', 'fuWei', 'tianYi', 'yanNian'],
}

export function roomFacts(home: Home, kua: KuaProfile, today: Date): RoomFacts[] {
  const now = periodAt(today)
  const { year } = solarYearMonth(today.getTime())
  const a = yearOverlay(year).afflictions
  const sectors = readSectors(homeChart(home), now)
  const advice = homeAdvice(sectors, kua, a, now)
  const noBuilding = yearNoBuilding(a)
  return placedRooms(home.rooms).map(({ kind, at }) => {
    const s = sectors.find((x) => x.palace === at)!
    const cell = cellKind(s, at)
    // A bedroom beside a 5 is never "one of the best": the home's own answer goes elsewhere (homeAdvice).
    const graded = roomGrade(kind, cell)
    const grade = kind === 'bedroom' && graded === 'good' && hasFive(s) ? 'fine' : graded
    const best = kind === 'bedroom' ? (advice.careful.sleep ? advice.sleepAlt : advice.sleep) : kind === 'desk' ? advice.work : null
    const turn = (TURN[kind] ?? []).map((m) => kua.dirs[m]).filter((p) => (kind === 'bedroom' ? p !== 'W' : p !== a.taiSui.palace))
    return {
      kind,
      at,
      cell,
      grade,
      year: at === a.five ? 'five' : at === a.two ? 'two' : noBuilding.includes(at) ? 'noBuilding' : null,
      until: year + 1,
      better: best && best !== at && grade !== 'good' ? best : null,
      turn: turn.slice(0, 2),
      metal: at !== 'C' && heavy(s),
    }
  })
}

/** A 5, or a 2 out of season: the stars the chart's own advice calms with metal. */
const heavy = (s: Sector) => s.mountain === 5 || s.facing === 5 || (s.mountain === 2 && !timely(s.mountainState)) || (s.facing === 2 && !timely(s.facingState))

// ---------- A condo's two readings ----------

export interface TwoFronts {
  /** Both directions give the same chart, so there is only one answer. */
  same: boolean
  /** Parts both readings call good for sleep, good for work, and best left quiet. */
  sleep: Palace[]
  work: Palace[]
  quiet: Palace[]
  balcony: HomeAdvice
  building: HomeAdvice
}

/** A condo read from its balcony and from the building's entrance, side by side; null until the entrance is known. */
export function twoFronts(home: Home, kua: KuaProfile, today: Date): TwoFronts | null {
  if (home.kind !== 'condo' || home.entrance === undefined) return null
  const now: Star = periodAt(today)
  const a = yearOverlay(solarYearMonth(today.getTime()).year).afflictions
  const [c1, c2] = [homeChart(home), natalChart(home.period, norm(home.entrance))]
  const [s1, s2] = [readSectors(c1, now), readSectors(c2, now)]
  const both = (want: readonly CellKind[], ok: (s: Sector) => boolean = () => true) =>
    FLIGHT.filter((p) => p !== 'C' && [s1, s2].every((ss) => { const s = ss.find((x) => x.palace === p)!; return want.includes(cellKind(s, p)) && ok(s) }))
  return {
    same: FLIGHT.every((p) => c1.mountainStars[p] === c2.mountainStars[p] && c1.facingStars[p] === c2.facingStars[p]),
    sleep: both(['rest', 'both'], (s) => !hasFive(s)),
    work: both(['money', 'both', 'touchy']),
    quiet: both(['weak']),
    balcony: homeAdvice(s1, kua, a, now),
    building: homeAdvice(s2, kua, a, now),
  }
}

// ---------- The same rooms in India and Japan ----------

/** Vastu's first choice of side for each room, and the sides its writers warn about. */
export const VASTU: Record<RoomKind, { best: readonly Palace[]; care: readonly Palace[] }> = {
  door: { best: ['N', 'NE', 'E'], care: ['SW'] },
  bedroom: { best: ['SW'], care: ['NE', 'SE'] },
  kitchen: { best: ['SE'], care: ['NE', 'SW', 'C'] },
  toilet: { best: ['NW'], care: ['NE', 'SW', 'C'] },
  desk: { best: ['E'], care: [] },
  living: { best: ['NE', 'E'], care: ['SW'] },
  shelf: { best: ['NE'], care: [] },
  storage: { best: ['SW'], care: ['NE', 'C'] },
}
export type VastuView = 'best' | 'other' | 'care'
export const vastuView = (kind: RoomKind, at: Palace): VastuView => (VASTU[kind].best.includes(at) ? 'best' : VASTU[kind].care.includes(at) ? 'care' : 'other')

/** Japan's 鬼門 (north-east) and 裏鬼門 (south-west): doors and water rooms are kept out, bedrooms and storage are fine. */
export function kimonView(kind: RoomKind, at: Palace): 'care' | 'fine' | null {
  if (at !== 'NE' && at !== 'SW') return null
  return kind === 'door' || kind === 'kitchen' || kind === 'toilet' ? 'care' : kind === 'bedroom' || kind === 'storage' ? 'fine' : null
}
