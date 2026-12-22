// The names of the choices of what to see, in the reader's language (ROADMAP J16).
import type { ArtId, CultureId } from '../../arts/ids.ts'
import { ART_BASE } from '../../arts/base.ts'
import { tr, pick, type Lang } from '../../i18n/lang.ts'
import { familyInfo } from '../../systems/groups.ts'
import { ORIGIN_NAMES, type OriginId } from '../../systems/regions.ts'
import { systemText } from '../../systems/systems.ts'
import { FIRST_NINE } from '../../arts/base.ts'
import { getFollowed } from './customs.ts'
import { HAS_LATER_ARTS, getLensState, isWide, lensArts, lensCultures, mixParts, shownOrigins, wholeFamily, type CultureFilter, type Lens } from './lens.ts'
import { LENS_WORDS } from './words.ts'

/** A culture's or any other people's name in the reader's language. */
export const cultureName = (c: OriginId, lang: Lang): string => ORIGIN_NAMES[lang][c]

/** The name of each part of a mix: a culture, or one art. All of the first nine go by that one name. */
function mixNames(lens: Lens, lang: Lang, artName: (a: ArtId) => string = (a) => systemText(a, lang).name): string[] {
  const arts = lensArts(lens)
  const nine = FIRST_NINE.every((a) => arts.includes(a))
  const parts = nine ? mixParts(lens).filter((p) => (p.startsWith('art.') ? !isFirst(p.slice(4)) : !lensArts(`culture:${p as CultureId}`).some(isFirst))) : mixParts(lens)
  return [...(nine ? [pick(LENS_WORDS, lang).firstNine] : []), ...parts.map((p) => (p.startsWith('art.') ? artName(p.slice(4) as ArtId) : cultureName(p as CultureId, lang)))]
}
const isFirst = (a: string) => (FIRST_NINE as readonly string[]).includes(a)

/** The arts whose full name is too long for the header button on a phone ("Feng shui Flying Stars"). */
const LONG_NAME = new Set<string>(['ziwei', 'flyingstars', 'western'])

/** One part's name for the header button: a long art's short name ("Feng shui"). */
const shortPart = (art: string, lang: Lang): string => (LONG_NAME.has(art) ? pick(ART_BASE[art as ArtId].names.short, lang) : systemText(art as ArtId, lang).name)

/** The choice's name for the header button, where a long name or mix has no room: "Feng shui", "Thai + 2 more". */
export function shortLensLabel(lens: Lens, lang: Lang): string {
  if (lens.startsWith('art:')) return shortPart(lens.slice(4), lang)
  const names = lens.startsWith('mix:') ? mixNames(lens, lang, (a) => shortPart(a, lang)) : []
  if (names.length > 2 && !wholeFamily(lens)) return pick(LENS_WORDS, lang).andMore(names[0], names.length - 1)
  return names.length && !wholeFamily(lens) ? names.join(' + ') : lensLabel(lens, lang)
}

/** A choice's name in the reader's language: "Everything", "East Asian", "Thai", an art's name, or the parts of a mix ("Thai + Western"). */
export function lensLabel(lens: Lens, lang: Lang): string {
  if (isWide(lens)) return lens === 'all' && HAS_LATER_ARTS ? pick(LENS_WORDS, lang).firstNine : pick(LENS_WORDS, lang).everything
  const [kind, id] = lens.split(':')
  const family = wholeFamily(lens)
  if (family) return tr(familyInfo(family).name, lang)
  if (kind === 'mix') return mixNames(lens, lang).join(' + ')
  if (kind === 'culture') return cultureName(id as CultureId, lang)
  return systemText(id as ArtId, lang).name
}

/** What "mine" is called on a page: the choice, with the peoples followed for their customs ("Thai + Turkish", "Thai + 3 more"). */
export function mineLabel(lang: Lang, lens: Lens = getLensState().lens): string {
  const more = getFollowed().filter((o) => !(lensCultures(lens) as readonly OriginId[]).includes(o))
  if (!more.length) return lensLabel(lens, lang)
  const names = [lensLabel(lens, lang), ...more.map((o) => cultureName(o, lang))]
  return names.length > 3 ? pick(LENS_WORDS, lang).andMore(names[0], names.length - 1) : names.join(' + ')
}

/** The "mine" option of a page's culture filter, when it holds several peoples; else none. */
export const mineOption = (lang: Lang, lens: Lens = getLensState().lens): { id: 'mine'; label: string }[] =>
  !isWide(lens) && shownOrigins(lens).length > 1 ? [{ id: 'mine', label: mineLabel(lang, lens) }] : []

/** What a page's culture filter is called in the line beside "Adjust"; null when it is off. */
export const filterLabel = <T extends string>(f: CultureFilter<T>, names: Record<T, string>, lang: Lang, lens: Lens = getLensState().lens): string | null =>
  f === null ? null : f === 'mine' ? mineLabel(lang, lens) : names[f as T]
