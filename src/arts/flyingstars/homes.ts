// The homes people save, each under its person, with the rooms, the shared beds and what stands outside.
// Kept apart from home.ts, which reads a home, so the people file can carry them without its rules.
import { useMemo } from 'react'
import { FLIGHT, type Palace, type Star } from '../../core/luoshu/index.ts'
import { KEYS, createSaved, isRecord, savedTime, useStore } from '../../core/store/index.ts'
import { OUTSIDE_KINDS, ROOM_KINDS, type BedMate, type OutsidePlan, type RoomPlan } from './home.types.ts'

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

/** `updated`: when it was last changed, ISO time. Missing on homes saved before J125. Only for joining a file (people/personal.ts); no reading sees it. */
type SavedHome = Home & { updated?: string }

const isBearing = (x: unknown): x is number => typeof x === 'number' && x >= 0 && x < 360

/** What stands outside, with only what can be read, or undefined when there is nothing. */
export function cleanOutside(x: unknown): OutsidePlan | undefined {
  if (!x || typeof x !== 'object') return undefined
  const from = x as Record<string, unknown>
  const out = Object.fromEntries(FLIGHT.filter((p) => p !== 'C').flatMap((p) => { const k = OUTSIDE_KINDS.find((o) => o === from[p]); return k ? [[p, k]] : [] })) as OutsidePlan
  return Object.keys(out).length ? out : undefined
}

const isHome = (h: unknown): h is SavedHome =>
  isRecord(h) && typeof h.id === 'string' && typeof h.name === 'string' && Number.isFinite(h.facing) && Number.isInteger(h.period) && Number(h.period) >= 1 && Number(h.period) <= 9 && (h.year === undefined || typeof h.year === 'number')

/** A saved home with only the parts of J42 that can be read; everything older is left as it was saved. */
function cleanHome(h: SavedHome): SavedHome {
  const { kind, entrance, rooms, door, shut, rent, studio, beds, outside, updated, ...old } = h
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
    facing: ((h.facing % 360) + 360) % 360,
    ...(kind === 'condo' ? { kind } : {}),
    ...(kind === 'condo' && isBearing(entrance) ? { entrance } : {}),
    ...(Object.keys(plan).length ? { rooms: plan } : {}),
    ...(kind === 'condo' && isBearing(door) ? { door } : {}),
    ...(kind === 'condo' && shut === true ? { shut } : {}),
    ...(rent === true ? { rent } : {}),
    ...(studio === true ? { studio } : {}),
    ...(Object.keys(mates).length ? { beds: mates } : {}),
    ...(sides ? { outside: sides } : {}),
    ...(savedTime(updated) ? { updated: savedTime(updated) } : {}),
  }
}

/** Every person's homes, from storage or a file. `lost` is called when one can't be read. */
export function cleanHomes(saved: unknown, lost: () => void = () => {}): Record<string, SavedHome[]> {
  if (saved !== undefined && !isRecord(saved)) lost()
  return Object.fromEntries(Object.entries(isRecord(saved) ? saved : {}).map(([id, v]) => {
    const list = Array.isArray(v) ? v.filter(isHome) : []
    if (!Array.isArray(v) || list.length < v.length) lost()
    return [id, list.map(cleanHome)]
  }))
}

export const homes = createSaved(KEYS.flyingstarsHomes, cleanHomes)

function plain(home: SavedHome): Home {
  const { updated: _, ...h } = home
  return h
}

/** Read afresh each time: the export workers are handed the storage after this file has loaded. */
export const loadHomes = (personId: string): Home[] => (homes.fresh()[personId] ?? []).map(plain)

const live = { ...homes, get: homes.fresh }
export function useHomes(personId: string): Home[] {
  const mine = useStore(live)[personId]
  return useMemo(() => (mine ?? []).map(plain), [mine])
}

export function saveHomes(personId: string, list: Home[]): void {
  const updated = new Date().toISOString()
  homes.change((all) => {
    const had = all[personId] ?? []
    const same = (h: Home) => had.find((x) => x.id === h.id && JSON.stringify(plain(x)) === JSON.stringify(h))
    return { ...all, [personId]: list.map((h) => same(h) ?? { ...h, updated }) }
  })
}

/** Homes with each shared bed's other person as they are saved now: a new name or birth date counts, and a removed person leaves the bed. */
export const freshBeds = (homes: Home[], others: readonly BedMate[]): Home[] =>
  homes.map((h) => {
    if (!h.beds) return h
    const beds = Object.fromEntries(Object.entries(h.beds).flatMap(([p, b]) => { const o = others.find((x) => x.id === b.id); return o ? [[p, o]] : [] }))
    return { ...h, beds }
  })

export const newHomeId = () => Math.random().toString(36).slice(2, 10)
