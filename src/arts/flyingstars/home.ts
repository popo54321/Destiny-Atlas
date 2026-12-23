// Reading a home's chart sector by sector, and the saved homes.
import { CTRL, GEN, type Star } from '../../core/luoshu/index.ts'
import { FLIGHT, GOOD_MANSIONS, elementOf, houseGua, groupOf, natalChart, periodStart, timeliness, timely, isPastFormation, type Afflictions, type FormationId, type KuaProfile, type MansionStar, type NatalChart, type Palace, type Timeliness } from './flyingstars.ts'
import { pick, type Lang } from '../../i18n/lang.ts'
import { ROOM_KINDS, type BedMate, type HomeAdvice, type LayoutMood, type OutsidePlan, type RoomPlan, type VisitKind } from './home.types.ts'
import { cleanOutside } from './place.ts'
import { FLYINGSTARS_WORDS } from './words.ts'
import { KEYS, readJson, writeJson } from '../../core/store/index.ts'

export interface Home {
  id: string
  name: string
  /** Compass bearing the front faces, in degrees. A condo's front is its balcony or largest window. */
  facing: number
  /** Period (元運) when it was built or moved into. */
  period: Star
  /** Year built or moved into, if given. */
  year?: number
  /** A condo or flat (J42); left out for a house, so homes saved before it still read as they did. */
  kind?: 'condo'
  /** A condo's second reading: the way the building's main entrance faces, in degrees. */
  entrance?: number
  /** Where the rooms are (J42). */
  rooms?: RoomPlan
  /** A condo's third reading: the way its own front door faces, in degrees (J86). */
  door?: number
  /** A condo whose balcony stays shut is read from its own door instead, once `door` is known (J86). */
  shut?: true
  /** The home is rented, so nothing that needs drilling, painting or moving a stove is suggested (J86). */
  rent?: true
  /** One room for everything (J86). */
  studio?: true
  /** Who else sleeps in the bed in each part of the home (J86). */
  beds?: Partial<Record<Palace, BedMate>>
  /** What stands outside on each side (J86). */
  outside?: OutsidePlan
}

export interface Sector {
  palace: Palace
  base: Star
  mountain: Star
  facing: Star
  mountainState: Timeliness
  facingState: Timeliness
  /** −3 (worst) to +3 (best). */
  score: number
  tone: 'favourable' | 'mixed' | 'challenging'
  suits: string[]
  pair: string
  cures: string[]
}

const hard = (s: Star, state: Timeliness) => s === 5 || (s === 2 && state !== 'prosperous') || state === 'killing'

/**
 * One sector of the natal chart, read the classical way: the mountain star rules people and health,
 * the facing star money and action. The chart is the building's; `now` is the period running on the
 * date being read, and it decides which stars are strong.
 */
export function readSector(c: NatalChart, palace: Palace, now: Star, lang: Lang = 'en'): Sector {
  const w = pick(FLYINGSTARS_WORDS, lang)
  const room = w.room
  const m = c.mountainStars[palace]
  const f = c.facingStars[palace]
  const ms = timeliness(m, now)
  const fs = timeliness(f, now)
  let score = 0
  if (ms === 'prosperous') score += 1.5
  else if (ms === 'growing') score += 1
  else if (ms === 'retreating') score += 0.25
  if (fs === 'prosperous') score += 1.5
  else if (fs === 'growing') score += 1
  else if (fs === 'retreating') score += 0.25
  if (m === 5 || f === 5) score -= 1.5
  if ((m === 2 && ms !== 'prosperous') || (f === 2 && fs !== 'prosperous')) score -= 0.5
  const pairKey = [m, f].sort().join('-')
  if (['2-5', '5-5', '2-3', '3-7', '6-7', '7-9', '5-9', '2-9', '6-9'].includes(pairKey)) score -= 1
  if (['1-4', '1-6', '6-8', '8-9', '4-9', '2-6', '7-8'].includes(pairKey)) score += 0.5
  score = Math.max(-3, Math.min(3, Math.round(score * 2) / 2))

  const suits: string[] = []
  if (palace !== 'C') {
    if (timely(fs)) suits.push(room.door, room.work)
    if (timely(ms) && m !== 5 && f !== 5) suits.push(room.bed)
    if (!timely(fs) && !timely(ms) && (hard(m, ms) || hard(f, fs))) suits.push(room.quiet)
  }

  const cures: string[] = []
  if (m === 5 || f === 5 || (m === 2 && ms !== 'prosperous' && ms !== 'growing') || (f === 2 && fs !== 'prosperous' && fs !== 'growing')) {
    cures.push(w.sector.metal)
  } else if (!timely(ms) && !timely(fs)) {
    const a = elementOf(m)
    const b = elementOf(f)
    const ctrl = CTRL[a] === b ? a : CTRL[b] === a ? b : null
    if (ctrl) cures.push(w.sector.clash(ctrl, CTRL[ctrl], GEN[ctrl]))
    else if (m === 3 || f === 3) cures.push(w.sector.quarrel)
  }
  if (palace === 'C') cures.push(w.sector.centre)

  return {
    palace,
    base: c.base[palace],
    mountain: m,
    facing: f,
    mountainState: ms,
    facingState: fs,
    score,
    tone: score >= 1.5 ? 'favourable' : score <= -0.5 ? 'challenging' : 'mixed',
    suits,
    pair: w.pairText[`${Math.min(m, f)}-${Math.max(m, f)}`],
    cures,
  }
}

/** The side a home is read from: a condo's own door when the balcony stays shut and the door is known, else the facing. */
export const frontBy = (h: Home): 'balcony' | 'door' => (h.kind === 'condo' && h.shut && h.door !== undefined ? 'door' : 'balcony')
export const homeFront = (h: Home): number => (frontBy(h) === 'door' ? h.door! : h.facing)

export const homeChart = (h: Home) => natalChart(h.period, homeFront(h))

export const readSectors = (c: NatalChart, now: Star, lang: Lang = 'en') => FLIGHT.map((p) => readSector(c, p, now, lang))

/** Trouble in the square beside a money star in season: a 5, or a 2 out of season. Use the room, but no drilling. */
export const touchyMoney = (s: Sector): boolean => s.palace !== 'C' && timely(s.facingState) && (s.mountain === 5 || (s.mountain === 2 && !timely(s.mountainState)))

/** A 5 in either star of the square. A bedroom goes elsewhere when it can, however good the star for rest. */
export const hasFive = (s: Sector): boolean => s.mountain === 5 || s.facing === 5

/** The years a home's chart belongs to, and whether they are over on the date being read. */
export function chartYears(c: NatalChart, now: Star, nearYear: number): { from: number; to: number; past: boolean } {
  const from = periodStart(c.period, nearYear)
  return { from, to: from + 19, past: c.period !== now }
}

export function layoutMood(c: NatalChart, now: Star): LayoutMood {
  const live = c.formations.filter((f) => !isPastFormation(f, c.period, now)).map((f) => FLYINGSTARS_WORDS.en.formation[f].good)
  const good = live.includes(true)
  const bad = live.includes(false)
  if (good && bad) return 'split'
  return bad ? 'challenging' : good ? 'favourable' : c.formations.length ? 'past' : 'mixed'
}

/** The patterns to name in plain words: at most two, one of a past period first, and never leaving out the thing to watch. */
export function mainFormations(c: NatalChart, now: Star): FormationId[] {
  const live = c.formations.filter((f) => !isPastFormation(f, c.period, now))
  const old = c.formations.filter((f) => isPastFormation(f, c.period, now))
  const isGood = (f: FormationId) => FLYINGSTARS_WORDS.en.formation[f].good
  const good = live.filter(isGood)
  const bad = live.filter((f) => !isGood(f))
  if (old.length) return [old[0], bad[0] ?? good[0] ?? old[1]].filter((f): f is FormationId => !!f)
  return good.length && bad.length ? [good[0], bad[0]] : live.slice(0, 2)
}

const uniq = <T,>(xs: T[]) => [...new Set(xs)]

/** The parts where the year's Grand Duke, Year Breaker and Three Killings fall, without the Five Yellow's own. */
export const yearNoBuilding = (a: Afflictions): Palace[] => uniq([a.taiSui.palace, a.breaker.palace, a.sanSha.palace]).filter((p) => p !== a.five)

/**
 * Picks the three answers. The star of the period running now comes first, then the next period's; a
 * 5 in the square counts against it; then the person's own good directions (when there is a person) and
 * the better score. Every page that names a bedroom or a workroom takes it from here, so a home gets one answer.
 */
export function homeAdvice(sectors: Sector[], k: KuaProfile | null, year: Afflictions, now: Star): HomeAdvice {
  const outer = sectors.filter((s) => s.palace !== 'C')
  const mine = (p: Palace) => !!k && GOOD_MANSIONS.some((m) => k.dirs[m] === p)
  const next = ((now % 9) + 1) as Star
  const ranked = (star: 'mountain' | 'facing') => {
    const v = (s: Sector) => (s[star] === now ? 100 : s[star] === next ? 50 : 0) - (s.mountain === 5 || s.facing === 5 ? 60 : 0) + (mine(s.palace) ? 10 : 0) + s.score
    return outer.filter((s) => timely(s[`${star}State`])).sort((a, b) => v(b) - v(a))
  }
  // A part with a 5 is never the bedroom while another will do: first the other star in season, then
  // the best part with neither a 5 nor a 2.
  const inSeason = ranked('mountain')
  const beds = inSeason.filter((s) => !hasFive(s))
  const work = ranked('facing')[0]
  const plainPart = (ok: (s: Sector) => boolean) => outer.filter((s) => ok(s) && ![s.mountain, s.facing].some((x) => x === 5 || x === 2)).sort((a, b) => b.score - a.score)[0]
  const sleep = beds[0] ?? plainPart((s) => s !== work && s.palace !== year.five) ?? inSeason[0]
  const free = (s: Sector) => s !== sleep && s !== work && s.palace !== year.five
  // With no other star in season, the best part without a 5 or a 2 for the people in it.
  const other = beds.find(free) ?? plainPart(free)
  return {
    sleep: sleep.palace,
    sleepAlt: sleep === work || sleep.palace === year.five ? (other?.palace ?? null) : null,
    work: work.palace,
    leave: year.five,
    noBuilding: yearNoBuilding(year),
    careful: { sleep: sleep.palace === year.five, work: work.palace === year.five || touchyMoney(work) },
  }
}

/** The visiting star by itself, whatever is in the square: all nine have something to say. */
const ALONE: Record<Star, VisitKind> = { 1: 'one', 2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine' }

/**
 * What the annual (or monthly) star adds to a sector, as kinds the words can carry. `now` is the
 * period running then: its star brings good luck. Without a chart, the visitor is read by itself.
 */
export function visitKinds(c: NatalChart | null, palace: Palace, visitor: Star, now: Star, a?: Afflictions, kind: 'year' | 'month' = 'year'): VisitKind[] {
  const out: VisitKind[] = []
  const here = (s: Star) => c !== null && (c.mountainStars[palace] === s || c.facingStars[palace] === s)
  if (visitor === 5) out.push(here(5) || here(2) ? 'fiveOnHeavy' : 'five')
  else if (visitor === 2) out.push(here(5) ? 'twoOnFive' : here(3) ? 'twoOnThree' : 'two')
  else if (visitor === now) out.push('period')
  else if (visitor === 3 && here(2)) out.push('threeOnTwo')
  else if (visitor === 7 && here(3)) out.push('sevenOnThree')
  else if ((visitor === 1 && here(4)) || (visitor === 4 && here(1))) out.push('oneFour')
  else if ((visitor === 6 && here(8)) || (visitor === 8 && here(6))) out.push('sixEight')
  else out.push(ALONE[visitor])
  if (visitor === 9 && (here(5) || here(2))) out.push('nineOnEarth')
  if (a) {
    if (kind === 'year' && a.taiSui.palace === palace) out.push('taiSui')
    if (a.breaker.palace === palace) out.push('breaker')
    if (a.sanSha.palace === palace) out.push('sanSha')
  }
  return out
}

/** What the annual (or monthly) star adds to a sector. */
export function visitNote(c: NatalChart, palace: Palace, visitor: Star, now: Star, a?: Afflictions, kind: 'year' | 'month' = 'year', lang: Lang = 'en'): string[] {
  const v = pick(FLYINGSTARS_WORDS, lang).visit
  return visitKinds(c, palace, visitor, now, a, kind).map((k) =>
    k === 'taiSui' ? v.taiSui(a!.taiSui.zh) : k === 'breaker' ? v.breaker(kind, a!.breaker.zh) : v[k],
  )
}

/** Does the person's Gua fit the house in Eight Mansions? */
export function houseFit(k: KuaProfile, c: NatalChart): { houseGua: Star; houseGroup: 'East' | 'West'; fits: boolean; sittingMansion: MansionStar; facingMansion: MansionStar } {
  const hg = houseGua(c)
  const find = (p: Palace) => (Object.entries(k.dirs).find(([, v]) => v === p)![0] as MansionStar)
  return { houseGua: hg, houseGroup: groupOf(hg), fits: groupOf(hg) === k.group, sittingMansion: find(c.sitting.palace), facingMansion: find(c.facing.palace) }
}

// ---------- Saved homes (per person) ----------

const isBearing = (x: unknown): x is number => typeof x === 'number' && x >= 0 && x < 360

/** A saved home with only the parts of J42 that can be read; everything older is left as it was saved. */
function cleanHome(h: Home): Home {
  const { kind, entrance, rooms, door, shut, rent, studio, beds, outside, ...old } = h
  const sides = cleanOutside(outside)
  const mates = Object.fromEntries(FLIGHT.flatMap((p) => { const b = beds?.[p]; return b && typeof b.id === 'string' && typeof b.name === 'string' && b.kua >= 1 && b.kua <= 9 && b.kua !== 5 ? [[p, b]] : [] }))
  const plan: RoomPlan = {}
  if (rooms && typeof rooms === 'object')
    for (const p of FLIGHT) {
      const list: unknown = rooms[p]
      const kinds = Array.isArray(list) ? ROOM_KINDS.filter((k) => list.includes(k)) : []
      if (kinds.length) plan[p] = kinds
    }
  return {
    ...old,
    ...(kind === 'condo' ? { kind } : {}),
    ...(kind === 'condo' && isBearing(entrance) ? { entrance } : {}),
    ...(Object.keys(plan).length ? { rooms: plan } : {}),
    ...(kind === 'condo' && isBearing(door) ? { door } : {}),
    ...(kind === 'condo' && shut === true ? { shut } : {}),
    ...(rent === true ? { rent } : {}),
    ...(studio === true ? { studio } : {}),
    ...(Object.keys(mates).length ? { beds: mates } : {}),
    ...(sides ? { outside: sides } : {}),
  }
}

export function loadHomes(personId: string): Home[] {
  try {
    const all = readJson<Record<string, Home[]>>(KEYS.flyingstarsHomes, {})
    return (all[personId] ?? []).filter((h) => typeof h.facing === 'number' && h.period >= 1 && h.period <= 9).map(cleanHome)
  } catch {
    return []
  }
}

/** Homes with each shared bed's other person as they are saved now: a new name or birth date counts, and a removed person leaves the bed. */
export const freshBeds = (homes: Home[], others: readonly BedMate[]): Home[] =>
  homes.map((h) => {
    if (!h.beds) return h
    const beds = Object.fromEntries(Object.entries(h.beds).flatMap(([p, b]) => { const o = others.find((x) => x.id === b.id); return o ? [[p, o]] : [] }))
    return { ...h, beds }
  })

export function saveHomes(personId: string, homes: Home[]): void {
  const all = readJson<Record<string, Home[]>>(KEYS.flyingstarsHomes, {})
  all[personId] = homes
  writeJson(KEYS.flyingstarsHomes, all)
}

export const newHomeId = () => Math.random().toString(36).slice(2, 10)
