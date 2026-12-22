// What to see: one choice for the whole app (ROADMAP J16, Po 21 December 2026).
// It can be everything, a family of cultures, one culture, a single art or any mix of
// cultures and arts the person ticks, and every page shows only the arts in it. "Combine the arts" turns on the combined verdict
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
 * One part of a mix: a whole culture, or one art of a culture that has several. The arts carry
 * a mark because some share their culture's name ("western" is both).
 */
type MixPart = CultureId | `art.${ArtId}`

/** The choice: 'all', a family, a culture, one art, or a mix of parts in the order they were ticked ("mix:thai+chinese+art.numerology"). */
export type Lens = 'all' | `family:${FamilyId}` | `mix:${string}` | `culture:${CultureId}` | `art:${ArtId}`

/**
 * Offered as one button on first launch: Thai and Chinese together is how many families in
 * Thailand live (the weekday colours and the city pillar, ปีชง and Chinese New Year).
 */
export const THAI_CHINESE: Lens = 'mix:thai+chinese'
/** How that mix was saved before any mix could be ticked (J22, 22 December 2026). */
const OLD_THAI_CHINESE = 'mix:thai-chinese'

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
const artsIn = (c: CultureId): ArtId[] => GROUPS.find((g) => g.id === c)!.arts
const isPart = (v: string): v is MixPart => (v.startsWith('art.') ? isArt(v.slice(4)) : isCulture(v))

/** The parts of a mix, in the order they were ticked. */
export const mixParts = (lens: Lens): MixPart[] => (lens.startsWith('mix:') ? (lens.slice(4).split('+') as MixPart[]) : [])
const partCulture = (p: MixPart): CultureId => (p.startsWith('art.') ? groupOfArt(p.slice(4) as ArtId) : (p as CultureId))
const partArts = (p: MixPart): ArtId[] => (p.startsWith('art.') ? [p.slice(4) as ArtId] : artsIn(p as CultureId))

export function isLens(v: unknown): v is Lens {
  if (v === 'all') return true
  if (typeof v !== 'string') return false
  const [kind, id] = v.split(':')
  if (kind === 'family') return isFamily(id)
  if (kind === 'mix') {
    const parts = id.split('+')
    return parts.length > 1 && new Set(parts).size === parts.length && parts.every(isPart)
  }
  if (kind === 'culture') return isCulture(id)
  if (kind === 'art') return isArt(id)
  return false
}

/** The cultures a choice covers, in reading order. */
export function lensCultures(lens: Lens): CultureId[] {
  if (lens === 'all') return GROUPS.map((g) => g.id)
  const [kind, id] = lens.split(':')
  if (kind === 'family') return FAMILIES.find((f) => f.id === id)!.groups
  if (kind === 'mix') return [...new Set(mixParts(lens).map(partCulture))]
  if (kind === 'culture') return [id as CultureId]
  return [groupOfArt(id as ArtId)]
}

/** The arts a choice holds, in the culture-by-culture order. */
export function lensArts(lens: Lens): ArtId[] {
  if (lens.startsWith('art:')) return [lens.slice(4) as ArtId]
  const wanted = new Set<ArtId>(lens.startsWith('mix:') ? mixParts(lens).flatMap(partArts) : lensCultures(lens).flatMap(artsIn))
  return ORDER.culture.filter((a) => wanted.has(a))
}

/** The cultures a choice holds whole (every art of them); a single art of a bigger culture doesn't count. */
export function wholeCultures(lens: Lens): CultureId[] {
  const arts = new Set(lensArts(lens))
  return lensCultures(lens).filter((c) => artsIn(c).every((a) => arts.has(a)))
}

/**
 * The choice that holds exactly these arts, under its simplest name: everything, a family, a
 * culture or one art where it is one of those, else a mix. The order the cultures were ticked in
 * is kept, so the first one ticked comes first on the pages.
 */
export function lensOf(arts: readonly ArtId[]): Lens | null {
  const has = new Set(arts)
  if (!has.size) return null
  if (ORDER.culture.every((a) => has.has(a))) return 'all'
  const cultures = [...new Set([...has].map(groupOfArt))]
  const parts = cultures.flatMap((c): MixPart[] => (artsIn(c).every((a) => has.has(a)) ? [c] : artsIn(c).filter((a) => has.has(a)).map((a) => `art.${a}` as const)))
  if (parts.length === 1) return parts[0].startsWith('art.') ? `art:${parts[0].slice(4) as ArtId}` : `culture:${parts[0] as CultureId}`
  const family = FAMILIES.find((f) => f.groups.length === parts.length && f.groups.every((g) => parts.includes(g)))
  return family ? `family:${family.id}` : `mix:${parts.join('+')}`
}

/** The chosen arts in the order they were ticked, culture by culture. */
const tickedArts = (lens: Lens): ArtId[] => {
  const arts = lensArts(lens)
  return lensCultures(lens).flatMap((c) => arts.filter((a) => groupOfArt(a) === c))
}

/**
 * The choice after a tap on a culture, a whole family or one art in the panel. A tap adds it, and
 * a tap on something already ticked takes it off. Two taps narrow instead: with everything chosen,
 * a tap starts again from just that; and with a whole culture chosen, a tap on one of its arts
 * keeps only that art of it. The last thing ticked stays, so the choice is never empty.
 */
export function toggled(lens: Lens, tap: `family:${FamilyId}` | `culture:${CultureId}` | `art:${ArtId}`): Lens {
  const arts = lensArts(tap)
  if (lens === 'all') return lensOf(arts)!
  const now = tickedArts(lens)
  if (tap.startsWith('art:')) {
    const c = groupOfArt(arts[0])
    if (artsIn(c).length > 1 && wholeCultures(lens).includes(c)) return lensOf(now.filter((a) => groupOfArt(a) !== c || a === arts[0]))!
  }
  const next = arts.every((a) => now.includes(a)) ? now.filter((a) => !arts.includes(a)) : [...now, ...arts.filter((a) => !now.includes(a))]
  return lensOf(next) ?? lens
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
    const saved = (v?.lens as unknown) === OLD_THAI_CHINESE ? THAI_CHINESE : v?.lens
    cache = v && isLens(saved)
      ? { lens: saved, combine: v.combine === true, chosen: v.chosen !== false }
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
