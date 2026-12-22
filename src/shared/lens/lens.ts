// What to see: one choice for the whole app (ROADMAP J16, Po 21 December 2026).
// It can be everything, a family of cultures, one culture or a single art, and every
// page shows only the arts in it. "Combine the arts" turns on the combined verdict
// ("4 of 6 traditions agree"); it is off by default and only counts when the choice
// holds more than one art. Kept under `bazi.lens.v1`. Every page re-renders together
// when it changes.
import type { ArtId, CultureId } from '../../arts/ids.ts'
import { ORDER } from '../../arts/base.ts'
import { createStore } from '../../core/store/createStore.ts'
import { useStore } from '../../core/store/hooks.ts'
import { KEYS } from '../../core/store/keys.ts'
import { readJson, writeJson } from '../../core/store/storage.ts'
import { getLang, type Lang } from '../../i18n/lang.ts'
import { FAMILIES, GROUPS, familyOf, groupOfArt, type FamilyId } from '../../systems/groups.ts'

/**
 * Ready-made mixes of cultures from different families. Thai and Chinese together is how many
 * families in Thailand live: the weekday colours and the city pillar, ปีชง and Chinese New Year.
 */
export const MIXES = { 'thai-chinese': ['thai', 'chinese'] } as const satisfies Record<string, readonly CultureId[]>
export type MixId = keyof typeof MIXES

/** The choice: 'all', a family, a ready-made mix, a culture or one art. */
export type Lens = 'all' | `family:${FamilyId}` | `mix:${MixId}` | `culture:${CultureId}` | `art:${ArtId}`

export interface LensState {
  lens: Lens
  /** Show the combined verdict when the choice holds more than one art. */
  combine: boolean
  /** The person has picked on purpose (the first-launch question is not asked again). */
  chosen: boolean
}

/**
 * Readings a culture's page shows besides its own arts. Numerology sits with the Western
 * arts, but it also reads the Thai way (เลขศาสตร์), so the Readings page shows it under Thai
 * too. It is not one of Thai's arts anywhere else, so a Thai choice still gives one answer
 * for a day, a month or a couple.
 */
export const CULTURE_EXTRA: Partial<Record<CultureId, ArtId[]>> = { thai: ['numerology'] }

const isArt = (v: string): v is ArtId => (ORDER.culture as readonly string[]).includes(v)
const isCulture = (v: string): v is CultureId => GROUPS.some((g) => g.id === v)
const isFamily = (v: string): v is FamilyId => FAMILIES.some((f) => f.id === v)

export function isLens(v: unknown): v is Lens {
  if (v === 'all') return true
  if (typeof v !== 'string') return false
  const [kind, id] = v.split(':')
  if (kind === 'family') return isFamily(id)
  if (kind === 'mix') return Object.hasOwn(MIXES, id)
  if (kind === 'culture') return isCulture(id)
  if (kind === 'art') return isArt(id)
  return false
}

/** The cultures a choice covers, in reading order. */
export function lensCultures(lens: Lens): CultureId[] {
  if (lens === 'all') return GROUPS.map((g) => g.id)
  const [kind, id] = lens.split(':')
  if (kind === 'family') return FAMILIES.find((f) => f.id === id)!.groups
  if (kind === 'mix') return [...MIXES[id as MixId]]
  if (kind === 'culture') return [id as CultureId]
  return [groupOfArt(id as ArtId)]
}

/** The arts a choice holds, in the culture-by-culture order. */
export function lensArts(lens: Lens): ArtId[] {
  if (lens.startsWith('art:')) return [lens.slice(4) as ArtId]
  const cultures = lensCultures(lens)
  const wanted = new Set<ArtId>()
  for (const c of cultures) for (const a of GROUPS.find((g) => g.id === c)!.arts) wanted.add(a)
  return ORDER.culture.filter((a) => wanted.has(a))
}

/** The one culture a choice points at (a culture, or an art's culture), else null. */
export function lensCulture(lens: Lens): CultureId | null {
  const c = lensCultures(lens)
  return c.length === 1 ? c[0] : null
}

/** The family a choice sits in, when it sits in one. */
export function lensFamily(lens: Lens): FamilyId | null {
  if (lens === 'all') return null
  const fams = new Set(lensCultures(lens).map((c) => familyOf(c).id))
  return fams.size === 1 ? [...fams][0] : null
}

/** Where a person starts before choosing: Thai readers start on Thai, everyone else on everything. */
export const startLens = (lang: Lang): Lens => (lang === 'th' ? 'culture:thai' : 'all')

let cache: LensState | null = null

export function getLensState(): LensState {
  if (!cache) {
    const v = readJson<Partial<LensState> | null>(KEYS.lens, null)
    cache = v && isLens(v.lens)
      ? { lens: v.lens, combine: v.combine === true, chosen: v.chosen !== false }
      : { lens: startLens(getLang()), combine: false, chosen: false }
  }
  return cache
}

const store = createStore(getLensState)

function save(next: LensState): void {
  cache = next
  writeJson(KEYS.lens, next) // storage blocked: the choice holds for this visit
  store.notify()
}

export const setLens = (lens: Lens): void => save({ ...getLensState(), lens, chosen: true })
export const setCombine = (combine: boolean): void => save({ ...getLensState(), combine })
/** The first-launch question was answered by keeping where the person started. */
export const keepLens = (): void => save({ ...getLensState(), chosen: true })

/** Forgets the cached choice, so the next read comes from storage (tests). */
export function _resetLensCache(): void {
  cache = null
}

export interface LensView extends LensState {
  /** The arts the choice holds. */
  arts: ArtId[]
  /** The combined verdict is shown: "Combine the arts" is on and there is more than one art. */
  combined: boolean
  /** Whether an art is in the choice. */
  has: (a: ArtId) => boolean
}

export function lensView(s: LensState): LensView {
  const arts = lensArts(s.lens)
  return { ...s, arts, combined: s.combine && arts.length > 1, has: (a) => arts.includes(a) }
}

/** With no browser (a page drawn to a string, as the tests do), everything shows, combined, as it did before the choice existed. */
const SERVER: LensState = { lens: 'all', combine: true, chosen: true }
/** One view per saved state, so a component sees the same object until the choice changes. */
const views = new WeakMap<LensState, LensView>()
function viewOf(s: LensState): LensView {
  let v = views.get(s)
  if (!v) views.set(s, (v = lensView(s)))
  return v
}

/** The current choice in a component. */
export function useLens(): LensView {
  return viewOf(useStore(store, () => SERVER))
}

/**
 * A page's own culture filter: one culture, "mine" (every culture in the choice of what to see,
 * when it holds several), or null for everything.
 */
export type CultureFilter<T extends string> = T | 'mine' | null

/**
 * Where a page's own culture filter starts: the cultures of the choice that the page has. One is
 * chosen outright; several start as "mine"; none, or all of them, is no filter. The page's "Show
 * all" still clears it.
 */
export function startFilter<T extends string>(options: readonly T[], lens: Lens = getLensState().lens): CultureFilter<T> {
  const mine = lens === 'all' ? [] : options.filter((o) => (lensCultures(lens) as readonly string[]).includes(o))
  if (mine.length === 1) return mine[0]
  return mine.length && mine.length < options.length ? 'mine' : null
}

/** Whether something held by these cultures passes a page's culture filter. */
export function inFilter(filter: CultureFilter<string>, of: string | readonly string[], lens: Lens = getLensState().lens): boolean {
  if (!filter) return true
  const held = typeof of === 'string' ? [of] : of
  return filter === 'mine' ? held.some((c) => (lensCultures(lens) as readonly string[]).includes(c)) : held.includes(filter)
}
