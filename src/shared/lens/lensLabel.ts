// The names of the choices of what to see, in the reader's language (ROADMAP J16).
import type { ArtId, CultureId } from '../../arts/ids.ts'
import { tr, pick, type Lang } from '../../i18n/lang.ts'
import { familyInfo, groupInfo, groupText, type FamilyId } from '../../systems/groups.ts'
import { systemText } from '../../systems/systems.ts'
import { MIXES, getLensState, lensCultures, type CultureFilter, type Lens, type MixId } from './lens.ts'
import { LENS_WORDS } from './words.ts'

/** A culture's name in the reader's language. */
export const cultureName = (c: CultureId, lang: Lang) => groupText(groupInfo(c), lang).name

/** A choice's name in the reader's language: "Everything", "East Asian", "Thai" or an art's name. */
export function lensLabel(lens: Lens, lang: Lang): string {
  if (lens === 'all') return pick(LENS_WORDS, lang).everything
  const [kind, id] = lens.split(':')
  if (kind === 'family') return tr(familyInfo(id as FamilyId).name, lang)
  if (kind === 'mix') return MIXES[id as MixId].map((c) => cultureName(c, lang)).join(' + ')
  if (kind === 'culture') return cultureName(id as CultureId, lang)
  return systemText(id as ArtId, lang).name
}


/** The "mine" option of a page's culture filter, when the choice holds several cultures; else none. */
export const mineOption = (lang: Lang, lens: Lens = getLensState().lens): { id: 'mine'; label: string }[] =>
  lens !== 'all' && lensCultures(lens).length > 1 ? [{ id: 'mine', label: lensLabel(lens, lang) }] : []

/** What a page's culture filter is called in the line beside "Adjust"; null when it is off. */
export const filterLabel = <T extends string>(f: CultureFilter<T>, names: Record<T, string>, lang: Lang, lens: Lens = getLensState().lens): string | null =>
  f === null ? null : f === 'mine' ? lensLabel(lens, lang) : names[f as T]
