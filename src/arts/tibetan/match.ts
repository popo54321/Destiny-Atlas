// Two people the Tibetan way (rules.md 11, culture.md 7): the elements of their birth years in four of the five
// parts. No source says how the comparison is marked, so it is four things to talk about: no score, no mark,
// nothing for the other arts (`uncounted`), and neither person is told which side they are on.
import { pick, tr, type Lang } from '../../i18n/lang.ts'
import { MATCH_WORDS } from '../../match/words.ts'
import { finish, note, type ArtMatch, type MatchPerson, type MatchPoint } from '../../match/types.ts'
import type { Purpose } from '../../match/kinds.ts'
import { meet, tibetanOf, type El } from './tibetan.ts'
import { tibetanMatchNames } from './matchNames.ts'
import { TIBETAN_WORDS } from './words.ts'

export type PairCase = 'feeds' | 'differs' | 'easy' | 'same'
/** The same whichever of the two comes first. */
export const caseOf = (a: El, b: El): PairCase => ({ strong: 'feeds', even: 'feeds', good: 'differs', gently: 'differs', well: 'easy', bumps: 'same' } as const)[meet(a, b)]

export function tibetanMatch(a: MatchPerson, b: MatchPerson, purpose: Purpose, lang: Lang = 'en'): ArtMatch | null {
  const [x, y] = [tibetanOf(a.chart), tibetanOf(b.chart)]
  if (!x || !y) return null
  const w = pick(TIBETAN_WORDS, lang)
  const m = w.match
  const point = (text: string, term?: string): MatchPoint => ({ ...note(text), plain: text, ...(term ? { term } : {}) })
  const rows = (['vitality', 'body', 'power', 'luck'] as const).map((f) =>
    point(`${m.row[f]}${lang === 'th' ? '' : ':'} ${m.case[caseOf(x.forces[f], y.forces[f])]}`, m.terms(w.element[x.forces[f]], w.element[y.forces[f]])),
  )
  return finish(
    {
      art: 'tibetan', name: tr(tibetanMatchNames.name, lang), native: 'འབྱུང་རྩིས', method: tr(tibetanMatchNames.method, lang), purpose,
      points: [...rows, point(m.more)], headline: m.headline, score: 50, tone: 'mixed', topics: {}, tie: m.tie, tieLine: m.solo, noMark: true, uncounted: true,
    },
    pick(MATCH_WORDS, lang),
  )
}
