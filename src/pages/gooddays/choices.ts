// The Good days page's art choices (all arts, one culture or one art) and the
// small helpers its parts share.
import type { ArtId, CultureId } from '../../arts/ids.ts'
import { ART_ORDER, artNameIn } from '../../calendar/gooddays/types.ts'
import type { DayResult } from '../../calendar/gooddays/finder.ts'
import { FAMILIES, familyOf, groupOfArt, type FamilyId } from '../../systems/groups.ts'
import { tr, type Lang, type Tr } from '../../i18n/lang.ts'
import { GOOD_DAYS_IN_GROUP, GRADE_WORD, type Grade } from '../../core/tone/index.ts'
import { KEYS, read } from '../../core/store/index.ts'
import { familyLens, isLens, isWide, lensArts, readLens, type Lens } from '../../shared/lens/lens.ts'

export const WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
export const MAX_ALL = 120
export const MAX_ONE = 400

/** One art, everything, or some cultures (`mix:chinese+korean+japanese`), as "What to see" writes them. */
export type Choice = ArtId | 'all' | `mix:${string}` | `culture:${CultureId}`

/** The good-day arts of one culture, in the order the reading page uses. */
const groupArts = (f: FamilyId): ArtId[] => ART_ORDER.filter((a) => familyOf(groupOfArt(a)).id === f)
/** The three families of arts, each with the Good days arts it holds and the choice its button makes. */
export const GD_GROUPS = FAMILIES.map((f) => ({ id: f.id, name: f.name, native: f.native, gdArts: groupArts(f.id), choice: familyLens(f.id) as Choice })).filter((g) => g.gdArts.length)
const isChoice = (v: string): v is Choice =>
  v === 'all' || (ART_ORDER as string[]).includes(v) || isCultures(v)
/** Whether a choice is some whole cultures, read together. */
const isCultures = (v: string): v is `mix:${string}` | `culture:${CultureId}` => isLens(v) && (v.startsWith('mix:') || v.startsWith('culture:'))
/** The family whose button makes this choice, if one does. */
export const groupOfChoice = (c: Choice): FamilyId | null => GD_GROUPS.find((g) => g.choice === c)?.id ?? null
/**
 * The arts the page reads for a choice. With everything chosen in the header and the arts
 * combined, the page's own choice stands; otherwise 'all' means every art in the header's
 * choice (ROADMAP J16).
 */
export const chosenArts = (c: Choice, wide: boolean, lens: Lens): ArtId[] => {
  const inLens = lensArts(lens)
  return wide || c !== 'all' ? artsOf(c).filter((a) => inLens.includes(a)) : inLens.filter((a) => ART_ORDER.includes(a))
}
/**
 * The page's choice inside the header's choice of what to see. Several arts are read together
 * only when the person combines them; otherwise the page reads one art at a time (ROADMAP J16).
 */
export function pageChoice(saved: Choice, lens: Lens, combined: boolean): Choice {
  const inLens = lensArts(lens).filter((a) => ART_ORDER.includes(a))
  // An art or a culture that isn't in the choice (a later art, with the first nine chosen) doesn't stand.
  if (isWide(lens) && combined && artsOf(saved).some((a) => inLens.includes(a))) return saved
  if (inLens.includes(saved as ArtId)) return saved
  if (combined && inLens.length > 1) return 'all'
  return inLens[0] ?? saved
}
export const artsOf = (c: Choice): ArtId[] => (c === 'all' ? ART_ORDER : isCultures(c) ? ART_ORDER.filter((a) => lensArts(c).includes(a)) : [c as ArtId])
/** The name of an art inside its culture's row (the Chinese almanac row would otherwise just say "Chinese"). */
const IN_GROUP: Partial<Record<ArtId, Tr>> = GOOD_DAYS_IN_GROUP
export const artName = (a: ArtId, lang: Lang) => artNameIn(a, lang)
export const artInGroup = (a: ArtId, lang: Lang) => (IN_GROUP[a] ? tr(IN_GROUP[a], lang) : artName(a, lang))
/** How many days the answer card shows. */
const BEST_SHOWN = 3
/** The days on the answer card, and on its picture: the first good ones of a ranked list. */
export const bestOf = (ranked: DayResult[], shown = BEST_SHOWN) => ranked.filter((d) => d.grade === 'Excellent' || d.grade === 'Good').slice(0, shown)

export const gradeWord = (g: Grade, lang: Lang) => tr(GRADE_WORD[g], lang)

export { todayIso as today } from '../../core/time/index.ts'

export const loadArt = (): Choice => {
  const saved = read(KEYS.goodDaysArt)
  // A family was once saved by its name (`group:east`): it stands for the cultures it held then.
  const v = saved?.startsWith('group:') ? readLens(`family:${saved.slice(6)}`) : saved
  return v && isChoice(v) ? v : 'all'
}

export type When = 'all' | 'weekdays' | 'weekends'
export type SortBy = 'score' | 'date'
