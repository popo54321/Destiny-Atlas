// What each art weighs when it picks a day: everyday words first, then the art's own terms. The words
// are in each art's folder (src/arts/<id>/goodDaysMethod.ts).
import { ARTS } from '../../arts/registry.ts'
import type { ArtId } from '../../arts/types.ts'
import { tr, type Lang } from '../../i18n/lang.ts'

/** What an art weighs, in everyday words, shown under the art buttons. */
export const artPlain = (a: ArtId, lang: Lang): string => tr(ARTS[a].goodDaysMethod?.plain ?? { en: '' }, lang)
/** The same in the art's own terms, under "Details". */
export const artMethod = (a: ArtId, lang: Lang): string => tr(ARTS[a].goodDaysMethod?.terms ?? { en: '' }, lang)
