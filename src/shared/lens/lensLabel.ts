// The names of the choices of what to see, in the reader's language (ROADMAP J16).
import type { ArtId, CultureId } from '../../arts/ids.ts'
import { tr, pick, type Lang } from '../../i18n/lang.ts'
import { familyInfo, groupInfo, groupText, type FamilyId } from '../../systems/groups.ts'
import { systemText } from '../../systems/systems.ts'
import type { Lens } from './lens.ts'
import { LENS_WORDS } from './words.ts'

/** A culture's name in the reader's language. */
export const cultureName = (c: CultureId, lang: Lang) => groupText(groupInfo(c), lang).name

/** A choice's name in the reader's language: "Everything", "East Asian", "Thai" or an art's name. */
export function lensLabel(lens: Lens, lang: Lang): string {
  if (lens === 'all') return pick(LENS_WORDS, lang).everything
  const [kind, id] = lens.split(':')
  if (kind === 'family') return tr(familyInfo(id as FamilyId).name, lang)
  if (kind === 'culture') return cultureName(id as CultureId, lang)
  return systemText(id as ArtId, lang).name
}

