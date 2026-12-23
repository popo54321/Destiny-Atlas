// What to see: one choice for the whole app (ROADMAP J16, Po 21 December 2026).
// It can be everything, one culture, a single art or any mix of
// cultures and arts the person ticks, and every page shows only the arts in it. "Combine the arts" turns on the combined verdict
// ("4 of 6 traditions agree"); it is off by default and only counts when the choice
// holds more than one art. Kept under `bazi.lens.v1`. Every page re-renders together
// when it changes.
import type { ArtId, CultureId } from '../../arts/ids.ts'
import { FIRST_NINE, ORDER, firstNine } from '../../arts/base.ts'
import { isMissing, onMissing } from '../../arts/loadParts.ts'
import { createStore } from '../../core/store/createStore.ts'
import { useStore } from '../../core/store/hooks.ts'
import { KEYS } from '../../core/store/keys.ts'
import { readJson, writeJson } from '../../core/store/storage.ts'
import { getLang, type Lang } from '../../i18n/lang.ts'
import { FAMILIES, GROUPS, familyInfo, familyOf, groupOfArt, type FamilyId } from '../../systems/groups.ts'
import { getFollowed } from './customs.ts'
import { answerNewArts } from './newArts.ts'
import { OLD_FAMILIES, ORIGINS, shownWith, toldWith, type OriginId, type Owned, type RegionId } from '../../systems/regions.ts'

/**
 * One part of a mix: a whole culture, or one art of a culture that has several. The arts carry
 * a mark because some share their culture's name ("western" is both).
 */
type MixPart = CultureId | `art.${ArtId}`

/**
 * The choice: 'all' (the first nine arts, whatever comes later), 'world' (every art the app has,
 * later ones too), a culture, one art, or a mix of parts in the order they were ticked
 * ("mix:thai+chinese+art.numerology").
 */
export type Lens = 'all' | 'world' | `mix:${string}` | `culture:${CultureId}` | `art:${ArtId}`

/** Whether the app has an art beyond the first nine, so that 'all' and 'world' differ. */
export const HAS_LATER_ARTS = ORDER.culture.length > FIRST_NINE.length
/** What the "Everything" buttons save. Until a tenth art is out it stays 'all', so nobody is signed up for arts they haven't heard of. */
export const EVERYTHING: Lens = HAS_LATER_ARTS ? 'world' : 'all'
/** Everything is chosen, with or without the later arts: the pages then show all they have and offer their own filters. */
export const isWide = (lens: Lens): boolean => lens === 'all' || lens === 'world'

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
/** Every art of a culture, later ones too. */
const allArtsIn = (c: CultureId): ArtId[] => GROUPS.find((g) => g.id === c)!.arts
/**
 * What a chosen culture holds. For the six the app began with that is their arts among the first
 * nine, for good, as with 'all': an art that comes later is ticked beside its culture
 * ("mix:japanese+art.sukuyo"), so it never joins a choice made before it came (J99). A culture that
 * comes later holds all its arts.
 */
const artsIn = (c: CultureId): ArtId[] => {
  const first = firstNine(allArtsIn(c))
  return first.length ? first : allArtsIn(c)
}
/** The arts a tap ticks beside a chosen culture, one by one: those that came after it. */
export const laterArtsIn = (c: CultureId): ArtId[] => allArtsIn(c).filter((a) => !artsIn(c).includes(a))
const isPart = (v: string): v is MixPart => (v.startsWith('art.') ? isArt(v.slice(4)) : isCulture(v))

/** The parts of a mix, in the order they were ticked. */
export const mixParts = (lens: Lens): MixPart[] => (lens.startsWith('mix:') ? (lens.slice(4).split('+') as MixPart[]) : [])
const partCulture = (p: MixPart): CultureId => (p.startsWith('art.') ? groupOfArt(p.slice(4) as ArtId) : (p as CultureId))
const partArts = (p: MixPart): ArtId[] => (p.startsWith('art.') ? [p.slice(4) as ArtId] : artsIn(p as CultureId))

export function isLens(v: unknown): v is Lens {
  if (v === 'all' || v === 'world') return true
  if (typeof v !== 'string') return false
  const [kind, id] = v.split(':')
  if (kind === 'mix') {
    const parts = id.split('+')
    return parts.length > 1 && new Set(parts).size === parts.length && parts.every(isPart)
  }
  if (kind === 'culture') return isCulture(id)
  if (kind === 'art') return isArt(id)
  return false
}

/** Several cultures as a choice: the culture itself when there is one. */
const mixOf = (cultures: readonly CultureId[]): Lens => (cultures.length === 1 ? `culture:${cultures[0]}` : `mix:${cultures.join('+')}`)

/**
 * A saved choice as it is read today, or null when it is not one. Families are no longer saved
 * (J97): an old `family:south` stands for the cultures it held then, and so does the first Thai + Chinese.
 */
export function readLens(v: unknown): Lens | null {
  if (v === OLD_THAI_CHINESE) return THAI_CHINESE
  const old = typeof v === 'string' && v.startsWith('family:') ? OLD_FAMILIES[v.slice(7)] : undefined
  if (old) return mixOf(old)
  return isLens(v) ? v : null
}

/** A whole family of cultures as a choice. */
export const familyLens = (id: FamilyId): Lens => mixOf(familyInfo(id).groups)

/** The family of several cultures a choice holds exactly, no more and no less, else null: its pages then go by the family's name. */
export function wholeFamily(lens: Lens): FamilyId | null {
  const parts = mixParts(lens)
  return FAMILIES.find((f) => f.groups.length > 1 && f.groups.length === parts.length && f.groups.every((g) => parts.includes(g)))?.id ?? null
}

/** The cultures a choice covers, in reading order. */
export function lensCultures(lens: Lens): CultureId[] {
  if (lens === 'world') return GROUPS.map((g) => g.id)
  if (lens === 'all') return GROUPS.filter((g) => firstNine(g.arts).length).map((g) => g.id)
  const [kind, id] = lens.split(':')
  if (kind === 'mix') return [...new Set(mixParts(lens).map(partCulture))]
  if (kind === 'culture') return [id as CultureId]
  return [groupOfArt(id as ArtId)]
}

/**
 * Whose festivals, charms, signs and places a person sees: the cultures of the choice, then the peoples
 * whose customs they follow without the fortune art (J100). Only the look-things-up topics, the
 * festival lines and the reminders ask this; a reading asks lensCultures or lensArts.
 */
export function shownOrigins(lens: Lens = getLensState().lens): OriginId[] {
  return [...new Set<OriginId>([...lensCultures(lens), ...getFollowed()])]
}

/**
 * The chosen culture that brings a people's customs along, so that they can't be taken off (J124): its own, or
 * for the Javanese and Balinese the culture that holds their art. Null for a people whose customs are followed freely.
 */
export const broughtBy = (o: OriginId, lens: Lens = getLensState().lens): CultureId | null => lensCultures(lens).find((c) => toldWith({ origins: [o] }).includes(c)) ?? null

/** Whether a people's customs are the person's own: brought by a chosen culture, or followed. */
export const isMine = (o: OriginId, lens: Lens = getLensState().lens): boolean => broughtBy(o, lens) !== null || getFollowed().includes(o)

/**
 * Whether an entry always shows, with the person's own. A chosen culture brings the peoples under it too (Irish charms
 * with Western), but not with everything chosen, when Western would bring half of Europe into every list.
 */
export function isOwn(e: Owned, lens: Lens = getLensState().lens): boolean {
  const mine = shownOrigins(lens)
  return isWide(lens) ? e.origins.some((o) => isMine(o, lens)) : shownWith(e).some((o) => mine.includes(o))
}

/** The arts a choice holds, in the culture-by-culture order. */
export function lensArts(lens: Lens): ArtId[] {
  if (lens.startsWith('art:')) return [lens.slice(4) as ArtId]
  if (lens === 'all') return firstNine(ORDER.culture)
  if (lens === 'world') return [...ORDER.culture]
  const wanted = new Set<ArtId>(lens.startsWith('mix:') ? mixParts(lens).flatMap(partArts) : lensCultures(lens).flatMap(artsIn))
  return ORDER.culture.filter((a) => wanted.has(a))
}

/** Whether a choice holds all of the first nine arts, alone or with later ones: it then goes by the name "Everything". */
export const holdsFirstNine = (lens: Lens): boolean => {
  const arts = lensArts(lens)
  return FIRST_NINE.every((a) => arts.includes(a))
}

/** The cultures a choice holds whole (every art of them); a single art of a bigger culture doesn't count. */
export function wholeCultures(lens: Lens): CultureId[] {
  const arts = new Set(lensArts(lens))
  return lensCultures(lens).filter((c) => artsIn(c).every((a) => arts.has(a)))
}

/**
 * The choice that holds exactly these arts, under its simplest name: everything, a culture or one
 * art where it is one of those, else a mix. The order the cultures were ticked in is kept, so the
 * first one ticked comes first on the pages; a whole family keeps the family's own order.
 */
export function lensOf(arts: readonly ArtId[]): Lens | null {
  const has = new Set(arts)
  if (!has.size) return null
  if (has.size === FIRST_NINE.length && FIRST_NINE.every((a) => has.has(a))) return 'all'
  return ORDER.culture.every((a) => has.has(a)) ? 'world' : mixLens(arts)
}

/** The arts as cultures and single arts, however many: only the Everything button chooses arts still to come. */
function mixLens(arts: readonly ArtId[]): Lens {
  const has = new Set(arts)
  const cultures = [...new Set([...has].map(groupOfArt))]
  const parts = cultures.flatMap((c): MixPart[] => {
    const whole = artsIn(c).every((a) => has.has(a))
    return [...(whole ? [c] : []), ...(whole ? laterArtsIn(c) : allArtsIn(c)).filter((a) => has.has(a)).map((a) => `art.${a}` as const)]
  })
  if (parts.length === 1) return parts[0].startsWith('art.') ? `art:${parts[0].slice(4) as ArtId}` : `culture:${parts[0] as CultureId}`
  const mix: Lens = `mix:${parts.join('+')}`
  const family = wholeFamily(mix)
  return family ? familyLens(family) : mix
}

/** The choice after ticking by hand: 'all' for the first nine, never 'world', which would sign the person up for later arts. */
const tickedLens = (arts: readonly ArtId[]): Lens | null => {
  const lens = lensOf(arts)
  return lens === 'world' ? mixLens(arts) : lens
}

/** The chosen arts in the order they were ticked, culture by culture. */
const tickedArts = (lens: Lens): ArtId[] => {
  const arts = lensArts(lens)
  return lensCultures(lens).flatMap((c) => arts.filter((a) => groupOfArt(a) === c))
}

/** The cultures of a region that can be chosen, in reading order. */
export const regionCultures = (id: RegionId): CultureId[] => Object.keys(ORIGINS).filter((c): c is CultureId => isCulture(c) && ORIGINS[c].region === id)

/**
 * The choice after a tap on a culture, a whole region or one art in the panel. A tap adds it, and
 * a tap on something already ticked takes it off. A culture is added with its later arts, which then
 * show as ticked beside it. Two taps narrow instead: with everything chosen,
 * a tap starts again from just that; and with a whole culture chosen, a tap on one of its arts
 * keeps only that art of it. The last thing ticked stays, so the choice is never empty.
 */
export function toggled(lens: Lens, tap: `region:${RegionId}` | `culture:${CultureId}` | `art:${ArtId}`): Lens {
  const cultures = tap.startsWith('region:') ? regionCultures(tap.slice(7) as RegionId) : tap.startsWith('culture:') ? [tap.slice(8) as CultureId] : []
  const arts = cultures.length ? cultures.flatMap(allArtsIn) : [tap.slice(4) as ArtId]
  if (isWide(lens)) return tickedLens(arts)!
  const now = tickedArts(lens)
  if (tap.startsWith('art:')) {
    const c = groupOfArt(arts[0])
    // An art that came later stands beside the whole culture, so it is only ticked or taken off.
    const narrows = artsIn(c).length > 1 && artsIn(c).includes(arts[0])
    if (narrows && wholeCultures(lens).includes(c)) return tickedLens(now.filter((a) => groupOfArt(a) !== c || a === arts[0] || !artsIn(c).includes(a)))!
  }
  const on = cultures.length ? cultures.every((c) => artsIn(c).every((a) => now.includes(a))) : now.includes(arts[0])
  const next = on ? now.filter((a) => !arts.includes(a)) : [...now, ...arts.filter((a) => !now.includes(a))]
  return tickedLens(next) ?? lens
}

/** The choice with one more art in it, for "Add it" on the card for a new art. */
export const withArt = (lens: Lens, art: ArtId): Lens => tickedLens([...tickedArts(lens), art]) ?? lens
/** The choice without an art, for "Leave it out". The last art stays. */
export const withoutArt = (lens: Lens, art: ArtId): Lens => tickedLens(tickedArts(lens).filter((a) => a !== art)) ?? lens

/** The one culture a choice points at (a culture, or an art's culture), else null. */
export function lensCulture(lens: Lens): CultureId | null {
  const c = lensCultures(lens)
  return c.length === 1 ? c[0] : null
}

/** The family a choice sits in, when it sits in one. */
export function lensFamily(lens: Lens): FamilyId | null {
  if (isWide(lens)) return null
  const fams = new Set(lensCultures(lens).map((c) => familyOf(c).id))
  return fams.size === 1 ? [...fams][0] : null
}

/** Where a person starts before choosing: Thai readers start on Thai, everyone else on everything. */
export const startLens = (lang: Lang): Lens => (lang === 'th' ? 'culture:thai' : 'all')

let cache: LensState | null = null

export function getLensState(): LensState {
  if (!cache) {
    const v = readJson<Partial<LensState> | null>(KEYS.lens, null)
    const saved = readLens(v?.lens)
    cache = v && saved
      ? { lens: saved, combine: v.combine === true, chosen: v.chosen !== false }
      : { lens: startLens(getLang()), combine: false, chosen: false }
  }
  return cache
}

const store = createStore(getLensState, KEYS.lens, () => { cache = null })
// An art whose files couldn't be fetched is left out until they come (arts/loadParts.ts): a fresh copy
// of the same choice makes every page read it again.
onMissing(() => {
  if (cache) cache = { ...cache }
  store.notify()
})

function save(next: LensState): void {
  cache = next
  writeJson(KEYS.lens, next) // storage blocked: the choice holds for this visit
  store.notify()
}

export function setLens(lens: Lens): void {
  // A later art somebody chose for themselves needs no card to offer it.
  answerNewArts(lensArts(lens).filter((a) => !(FIRST_NINE as readonly ArtId[]).includes(a)), 'added')
  save({ ...getLensState(), lens, chosen: true })
}
export const setCombine = (combine: boolean): void => save({ ...getLensState(), combine })

/** Forgets the cached choice, so the next read comes from storage (tests). */
export function _resetLensCache(): void {
  cache = null
}

export interface LensView extends LensState {
  /** The arts the choice holds, but for one whose files couldn't be fetched on this visit. */
  arts: ArtId[]
  /** The combined verdict is shown: "Combine the arts" is on and there is more than one art. */
  combined: boolean
  /** Whether an art is in the choice. */
  has: (a: ArtId) => boolean
}

export function lensView(s: LensState): LensView {
  const arts = lensArts(s.lens).filter((a) => !isMissing(a))
  return { ...s, arts, combined: s.combine && arts.length > 1, has: (a) => arts.includes(a) }
}

/** With no browser (a page drawn to a string, as the tests do), the first nine arts show, combined, as they did before the choice existed. */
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
 * A page's own culture filter: one culture, "mine" (every culture in the choice of what to see
 * and every people followed for their customs, when there are several), or null for everything.
 */
export type CultureFilter<T extends string> = T | 'mine' | null

/**
 * Where a page's own culture filter starts: the cultures of the choice that the page has, and the
 * peoples followed for their customs. One is chosen outright; several start as "mine"; none of the choice's
 * own, or all of them, is no filter. The page's "Show all" still clears it.
 */
export function startFilter<T extends string>(options: readonly T[], lens: Lens = getLensState().lens): CultureFilter<T> {
  if (isWide(lens)) return null
  const cultures: readonly string[] = lensCultures(lens)
  const direct = options.filter((o) => broughtBy(o as string as OriginId, lens))
  // A page with nothing Western itself can still have something Latvian, which Western shows too.
  const own = direct.length ? direct : options.filter((o) => ORIGINS[o as string as OriginId]?.withCultures.some((c) => cultures.includes(c)))
  if (!own.length) return null
  const mine = options.filter((o) => own.includes(o) || (getFollowed() as readonly string[]).includes(o))
  if (mine.length === 1) return mine[0]
  // With every culture of the page in the choice there is nothing to narrow.
  return direct.length && mine.filter(isCulture).length === options.filter(isCulture).length ? null : 'mine'
}

/** Whether something held by these peoples passes a page's culture filter. */
export function inFilter(filter: CultureFilter<string>, of: string | readonly string[], lens: Lens = getLensState().lens): boolean {
  if (!filter) return true
  const held = typeof of === 'string' ? [of] : of
  return filter === 'mine' ? held.some((c) => (shownOrigins(lens) as readonly string[]).includes(c)) : held.includes(filter)
}
