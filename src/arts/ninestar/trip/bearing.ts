// How the trip planner measures a direction: from home, along the shortest line over the globe (a
// great circle), from true north as maps show it. North, east, south and west are 30° wide each and
// the four corners 60° (docs/world-2026/core/japanese.md section 5 and rule E).
import type { Palace } from '../../../core/luoshu/index.ts'

export interface Spot {
  latitude: number
  longitude: number
}

export type Side = Exclude<Palace, 'C'>
/** The eight directions clockwise from north. */
export const SIDES: readonly Side[] = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']

const RAD = Math.PI / 180

export function kmBetween(a: Spot, b: Spot): number {
  const dLat = (b.latitude - a.latitude) * RAD
  const dLon = (b.longitude - a.longitude) * RAD
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.latitude * RAD) * Math.cos(b.latitude * RAD) * Math.sin(dLon / 2) ** 2
  return 2 * 6371 * Math.asin(Math.min(1, Math.sqrt(h)))
}

/** The way you set off, in degrees clockwise from true north. */
export function bearing(from: Spot, to: Spot): number {
  const dLon = (to.longitude - from.longitude) * RAD
  const y = Math.sin(dLon) * Math.cos(to.latitude * RAD)
  const x = Math.cos(from.latitude * RAD) * Math.sin(to.latitude * RAD) - Math.sin(from.latitude * RAD) * Math.cos(to.latitude * RAD) * Math.cos(dLon)
  return (Math.atan2(y, x) / RAD + 360) % 360
}

/** The direction a bearing falls in: 345° to 15° is north, 15° to 75° north-east, and so on. */
export function sideOf(deg: number): Side {
  const d = (((deg + 15) % 360) + 360) % 360 // north now starts at 0
  return SIDES[Math.floor(d / 90) * 2 + (d % 90 < 30 ? 0 : 1)]
}

/** Closer than this, two towns' names say too little about the direction from one bed to another. */
export const TOO_NEAR_KM = 25
/** How far off a home or a hotel may be from the middle of its town. */
const TOWN_KM = 15

/**
 * The direction of a trip, and the one next to it when the trip runs too close to the line between
 * two to tell from town names: within 3°, or more for a near town. The margin is the app's own.
 */
export function sidesOf(from: Spot, to: Spot): Side[] {
  const deg = bearing(from, to)
  const slack = Math.max(3, Math.atan(TOWN_KM / Math.max(1, kmBetween(from, to))) / RAD)
  const side = sideOf(deg)
  const next = [sideOf(deg - slack), sideOf(deg + slack)].find((s) => s !== side)
  return next ? [side, next] : [side]
}
