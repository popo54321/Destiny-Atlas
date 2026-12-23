// Compatibility by the Javanese couple sum, from both people's Javanese birth days. It gives a sentence and a
// question and never a mark: `noMark` keeps the score and the badge away, and `uncounted` keeps it out of the
// combined answer, because Java has several such sums and they disagree. The two fixed lines stand under every
// result, good ones too, on the page, in the copied text and on the picture (`always`). Bali's own sum is left out:
// its sources clash on two results of five. Friends, family and work: the sum is for couples.
import { pick, tr, type Lang } from '../../i18n/lang.ts'
import { MATCH_WORDS } from '../../match/words.ts'
import { finish, note, type ArtMatch, type MatchPerson, type MatchPoint } from '../../match/types.ts'
import type { Purpose } from '../../match/kinds.ts'
import { daysOf, type IslandDay } from './birth.ts'
import { dayName } from './calendarWords.ts'
import { coupleResult } from './javabali.ts'
import { javabaliMatchNames } from './matchNames.ts'
import { JAVABALI_WORDS } from './words.ts'

const possible = (d: IslandDay) => [d.day, ...(d.other ? [d.other.day] : [])]

export function javabaliMatch(a: MatchPerson, b: MatchPerson, purpose: Purpose, lang: Lang = 'en'): ArtMatch | null {
  const [ja, jb] = [daysOf(a.chart)?.java, daysOf(b.chart)?.java]
  if (!ja || !jb) return null
  const m = pick(JAVABALI_WORDS, lang).match
  const done = (tie: string, headline: string, lines: string[], always?: readonly string[]): ArtMatch =>
    finish(
      {
        art: 'javabali', name: tr(javabaliMatchNames.name, lang), native: 'weton', method: tr(javabaliMatchNames.method, lang), purpose,
        points: lines.map((text): MatchPoint => ({ ...note(text), plain: text })),
        headline, score: 50, tone: 'mixed', topics: {}, tie, noMark: true, uncounted: true, ...(always ? { always } : {}),
      },
      pick(MATCH_WORDS, lang),
    )
  if (purpose !== 'love') return done(m.othersWord, m.others, [])
  const results = [...new Set(possible(ja).flatMap((x) => possible(jb).map((y) => coupleResult(x, y))))]
  const days = m.days(a.name, dayName(ja.day, 'java', lang), b.name, dayName(jb.day, 'java', lang))
  if (results.length > 1) return done(m.depends, m.dependsSay(results.map((r) => m.result[r].head)), [days, ...m.fixed], m.fixed)
  const r = m.result[results[0]]
  return done(r.head, r.says, [m.asks(r.ask), days, ...m.fixed, m.rival], m.fixed)
}
