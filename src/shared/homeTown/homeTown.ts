// "Where I live now" (ROADMAP J93): one town, saved on the device, for the hours on Today, the Indian calendar
// and Good days. The birth chart keeps using the birth place. Nothing changes for anyone who hasn't picked a
// town. `on` is false once someone goes back to Bangkok or the birth place; the town stays in the list then.
import { BANGKOK } from '../../core/time/index.ts'
import type { Place } from '../../core/time/index.ts'
import { createStore } from '../../core/store/createStore.ts'
import { useStore } from '../../core/store/hooks.ts'
import { KEYS } from '../../core/store/keys.ts'
import { read, write } from '../../core/store/storage.ts'
import { townName } from './towns.ts'

export interface HomeTown extends Place {
  country: string
  on: boolean
}

const num = (x: unknown, most: number): x is number => typeof x === 'number' && Math.abs(x) <= most
const zoneOk = (tz: unknown): tz is string => {
  if (typeof tz !== 'string' || !tz) return false
  try {
    return !!new Intl.DateTimeFormat('en', { timeZone: tz })
  } catch {
    return false
  }
}
/** What was saved, or null when there is nothing or it can't be used. */
export function parseHome(raw: string | null): HomeTown | null {
  if (!raw) return null
  try {
    const v = JSON.parse(raw) as Partial<HomeTown> | null
    if (!v || typeof v.name !== 'string' || !v.name || !num(v.latitude, 90) || !num(v.longitude, 180) || !zoneOk(v.timeZone)) return null
    return { name: v.name, country: typeof v.country === 'string' ? v.country : '', latitude: v.latitude, longitude: v.longitude, timeZone: v.timeZone, on: v.on !== false }
  } catch {
    return null
  }
}

/** Holds the choice for this visit when the browser keeps nothing. */
let held: string | null = null
let last: { raw: string | null; v: HomeTown | null } = { raw: null, v: null }
/** The saved town, used or not. The same object until it changes. */
export function savedHome(): HomeTown | null {
  const raw = held ?? read(KEYS.homeTown)
  if (raw !== last.raw) last = { raw, v: parseHome(raw) }
  return last.v
}
/** The town whose hours to use, or null when none is picked or it is switched off. */
export const homePlace = (): HomeTown | null => {
  const h = savedHome()
  return h?.on ? h : null
}

const store = createStore(savedHome)
function save(h: HomeTown) {
  const raw = JSON.stringify(h)
  write(KEYS.homeTown, raw)
  held = read(KEYS.homeTown) === raw ? null : raw
  store.notify()
}
export const setHome = (p: Place & { country?: string }): void => save({ name: p.name, country: p.country ?? '', latitude: p.latitude, longitude: p.longitude, timeZone: p.timeZone, on: true })
/** Use the saved town, or go back to what each page was set to before. */
export function switchHome(on: boolean): void {
  const h = savedHome()
  if (h && h.on !== on) save({ ...h, on })
}
export const useHomeTown = (): HomeTown | null => useStore(store, () => null)

/** A place's name in the language shown: Thai for the towns the app knows, as written otherwise. */
export const placeNameIn = (p: Place, lang: 'en' | 'th'): string => (lang === 'th' && p === BANGKOK ? 'กรุงเทพฯ' : townName(p.name, lang))
