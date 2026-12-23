import { AGREE_WORDS } from '../../core/agree/index.ts'
import { YEAR_TONE_WORD } from '../../core/tone/index.ts'
import { pick, tr, type Lang } from '../../i18n/lang.ts'
import type { YaMonth } from '../../yearahead/types.ts'

/** A month's mark in a word: the combined result's own (Very good, Split) when several arts are read, else the art's. */
export function monthWord(m: YaMonth, lang: Lang): string {
  const verdict = m.arts.length > 1 ? m.together.overall.result.verdict : null
  return verdict ? pick(AGREE_WORDS, lang).verdict[verdict] : tr(YEAR_TONE_WORD[m.tone], lang)
}
