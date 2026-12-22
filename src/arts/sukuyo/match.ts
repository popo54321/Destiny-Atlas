// Compatibility in Sukuyō (三九の秘法): what each one's birth station is to the other's, and how far apart
// they are. The art names a kind of tie and gives no mark, so the page shows `tie` where other arts
// show a score; the number is only for combining the arts. Never call a pair the worst one, and show the
// characters 壊 ("break") and 危 ("danger") only as small terms.
import { pick, tr, type Lang } from '../../i18n/lang.ts'
import { MATCH_WORDS } from '../../match/words.ts'
import { bondOf, finish, good, hard, note, say, type ArtMatch, type MatchPerson, type MatchPoint } from '../../match/types.ts'
import type { Purpose } from '../../match/kinds.ts'
import { sukuyoMatchNames } from './matchNames.ts'
import { stationLabel, stationName } from './reading.ts'
import { GOOD_TIES, STATIONS, stationOf, tieOf, type Pair } from './sukuyo.ts'
import { SUKUYO_WORDS } from './words.ts'

/** What each tie adds and takes away: the order is the research's, the numbers the app's own. 50 is even. */
const WEIGHTS: Record<Pair, [helps: number, strains: number]> = { 栄親: [25, 0], 命: [10, 0], 業胎: [10, 0], 友衰: [12, 10], 危成: [12, 10], 安壊: [8, 13] }

export function sukuyoMatch(a: MatchPerson, b: MatchPerson, purpose: Purpose, lang: Lang = 'en'): ArtMatch {
  const w = pick(SUKUYO_WORDS, lang)
  const m = w.match
  const sa = stationOf(a.chart)
  const sb = stationOf(b.chart)
  const tie = tieOf(sa.i, sb.i)
  const p = w.pair[tie.pair]
  const term = `${tie.pair} · ${STATIONS[sa.i]} → ${STATIONS[sb.i]} ${tie.aSees}, ${STATIONS[sb.i]} → ${STATIONS[sa.i]} ${tie.bSees}`
  // The words say it all; the copied text puts the term after them in brackets.
  const point = (make: (text: string) => MatchPoint, plain: string, t?: string) => say(make(t ? `${plain} (${t})` : plain), plain, t)
  const [helps, strains] = WEIGHTS[tie.pair]
  // 危成 is known as a pair for work, so it is counted a little higher there.
  const work = tie.pair === '危成' && bondOf(purpose) === 'work' ? 8 : 0

  const points: MatchPoint[] = [point((x) => good(x, helps + work), p.helps, term)]
  if (p.strains) points.push(point((x) => hard(x, strains), p.strains))
  points.push(point(note, m.todo(p.todo)))
  points.push(point(note, m.born(a.name, stationName(sa.i, lang), b.name, stationName(sb.i, lang)), `本命宿 ${STATIONS[sa.i]}, ${STATIONS[sb.i]}`))
  if (tie.pair !== '命') {
    const fine = [GOOD_TIES.includes(tie.aSees), GOOD_TIES.includes(tie.bSees)]
    points.push(point(note, fine[0] && fine[1] ? m.sides.both : fine[0] || fine[1] ? m.sides.one(fine[0] ? a.name : b.name) : m.sides.none, 'T1299 三九秘宿品'))
  }
  if (tie.distance) points.push(point(note, w.distance[tie.distance], { near: '近距離', middle: '中距離', far: '遠距離' }[tie.distance]))
  for (const [who, s] of [[a, sa], [b, sb]] as const) if (s.other !== null) points.push(point(note, m.other(who.name), stationLabel(s.other, lang)))
  points.push(point(note, m.notAlone))
  // One thing is read of the two of them, so it gives one mood and counts half in each topic.
  return finish({ art: 'sukuyo', name: tr(sukuyoMatchNames.name, lang), native: '三九の秘法', method: tr(sukuyoMatchNames.method, lang), points, purpose, mood: true, headline: p.headline, tie: p.label }, pick(MATCH_WORDS, lang))
}
