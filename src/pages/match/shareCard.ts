// Two people's match as a picture to share (ROADMAP J40): "Two people" stands where their names would.
import { countedArts, type Match } from '../../match/match.ts'
import { MATCH_TONE_WORD } from '../../core/tone/index.ts'
import { pick, tr, type Lang, type Tr } from '../../i18n/lang.ts'
import type { ShareCard } from '../../shared/picture/card.ts'
import { MATCH_PAGE_WORDS as W } from './words.ts'

/** `summary` is the page's own sentence; null when each art answers on its own. */
export function matchCard(m: Match, purpose: Tr, summary: string | null, lang: Lang): ShareCard {
  return {
    over: tr(purpose, lang),
    title: pick(W, lang).twoPeople,
    badge: summary && countedArts(m).some((x) => !x.noMark) ? { text: tr(MATCH_TONE_WORD[m.tone], lang), tone: m.tone } : undefined,
    lines: [...(summary ? [summary] : []), ...m.arts.flatMap((x) => x.always ?? [])],
    rows: m.arts.map((x) => (x.tie ? { text: x.name, value: x.tie, tone: x.tone } : { text: x.name, value: String(x.score), tone: x.tone, bar: x.score })),
  }
}
