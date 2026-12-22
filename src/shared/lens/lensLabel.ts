// The names of the choices of what to see, in the reader's language (ROADMAP J16).
import type { ArtId, CultureId } from '../../arts/ids.ts'
import { tr, pick, type Lang } from '../../i18n/lang.ts'
import { familyInfo, groupInfo, groupText, type FamilyId } from '../../systems/groups.ts'
import { systemText } from '../../systems/systems.ts'
import { getLensState, lensCultures, mixParts, type CultureFilter, type Lens } from './lens.ts'
import { LENS_WORDS } from './words.ts'

/** A culture's name in the reader's language. */
export const cultureName = (c: CultureId, lang: Lang) => groupText(groupInfo(c), lang).name

/** The name of each part of a mix: a culture, or one art. */
const mixNames = (lens: Lens, lang: Lang): string[] => mixParts(lens).map((p) => (p.startsWith('art.') ? systemText(p.slice(4) as ArtId, lang).name : cultureName(p as CultureId, lang)))

/** The choice's name for the header button, where a long mix has no room: "Thai + 2 more". */
export function shortLensLabel(lens: Lens, lang: Lang): string {
  const names = mixNames(lens, lang)
  return names.length > 2 ? pick(LENS_WORDS, lang).andMore(names[0], names.length - 1) : lensLabel(lens, lang)
}

/** A choice's name in the reader's language: "Everything", "East Asian", "Thai", an art's name, or the parts of a mix ("Thai + Western"). */
export function lensLabel(lens: Lens, lang: Lang): string {
  if (lens === 'all') return pick(LENS_WORDS, lang).everything
  const [kind, id] = lens.split(':')
  if (kind === 'family') return tr(familyInfo(id as FamilyId).name, lang)
  if (kind === 'mix') return mixNames(lens, lang).join(' + ')
  if (kind === 'culture') return cultureName(id as CultureId, lang)
  return systemText(id as ArtId, lang).name
}

/** The "mine" option of a page's culture filter, when the choice holds several cultures; else none. */
export const mineOption = (lang: Lang, lens: Lens = getLensState().lens): { id: 'mine'; label: string }[] =>
  lens !== 'all' && lensCultures(lens).length > 1 ? [{ id: 'mine', label: lensLabel(lens, lang) }] : []

/** What a page's culture filter is called in the line beside "Adjust"; null when it is off. */
export const filterLabel = <T extends string>(f: CultureFilter<T>, names: Record<T, string>, lang: Lang, lens: Lens = getLensState().lens): string | null =>
  f === null ? null : f === 'mine' ? lensLabel(lens, lang) : names[f as T]
