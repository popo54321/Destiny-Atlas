// Compatibility by the old Burmese lists of birth days (rules.md 7, sources.md 3). The art gives a sentence
// and never a mark: `noMark` keeps the score, the bar and the "Needs care" badge off every page. The
// number is only for combining the arts, and a pair on no list isn't counted at all. The birth houses as a
// pair are left out: the only old rule about them forbids matches. A workmate, a friend or family: the
// lists say nothing.
import { pick, tr, type Lang } from '../../i18n/lang.ts'
import { MATCH_WORDS } from '../../match/words.ts'
import { finish, note, type ArtMatch, type MatchPerson, type MatchPoint } from '../../match/types.ts'
import type { Purpose } from '../../match/kinds.ts'
import { listsOf, mahaboteOf, pairOf, type PairAnswer } from './mahabote.ts'
import { mahaboteMatchNames } from './matchNames.ts'
import { MAHABOTE_WORDS } from './words.ts'

/** On the scale of 50 for neither: good +1, mixed 0, patience −0.5 when the arts are combined. The app's own numbers. */
const SCORE: Record<PairAnswer, number> = { partners: 60, friends: 60, element: 60, mixed: 50, patience: 45, none: 50 }

export function mahaboteMatch(a: MatchPerson, b: MatchPerson, purpose: Purpose, lang: Lang = 'en'): ArtMatch | null {
  const ma = mahaboteOf(a.chart)
  const mb = mahaboteOf(b.chart)
  if (!ma || !mb) return null
  const w = pick(MAHABOTE_WORDS, lang)
  const m = w.match
  const points: MatchPoint[] = []
  const say = (text: string) => points.push({ ...note(text), plain: text })
  const done = (label: keyof typeof m.label, headline: string, score: number, uncounted = false): ArtMatch =>
    finish(
      {
        art: 'mahabote', name: tr(mahaboteMatchNames.name, lang), native: 'မဟာဘုတ်', method: tr(mahaboteMatchNames.method, lang), points, purpose,
        headline, score, tone: score >= 60 ? 'good' : 'mixed', topics: {}, tie: m.label[label], noMark: true, sharedWith: { art: 'thai', why: m.thai }, ...(uncounted ? { uncounted } : {}),
      },
      pick(MATCH_WORDS, lang),
    )
  if (purpose !== 'love' && purpose !== 'business') return done('none', m.otherBond, 50, true)

  const read = (x: number, y: number): PairAnswer => {
    const p = pairOf(x, y)
    // Business has the list of partners and nothing else.
    return purpose === 'business' && !listsOf(x, y).includes('partners') ? 'none' : p
  }
  const said = (p: PairAnswer) => (p === 'none' && purpose === 'business' ? m.noPartner : m.answer[p])
  const all = ma.days.flatMap((x) => mb.days.map((y) => ({ x, y, p: read(x, y) })))
  const one = new Set(all.map((k) => k.p)).size === 1
  const stop = lang === 'th' ? '' : '.'
  if (!one)
    for (const { x, y, p } of all) {
      const when = [ma.days.length > 1 ? m.ifBorn(a.name, x === 3 ? 'before' : 'after') : '', mb.days.length > 1 ? m.ifBorn(b.name, y === 3 ? 'before' : 'after') : ''].filter(Boolean)
      say(`${when.join(lang === 'th' ? ' และ' : ', and ').replace(/, and If/, ', and if')}: ${said(p)}${stop}`)
    }
  const day = (days: number[]) => (days.length > 1 ? w.weekday[3] : w.birthDay[days[0]].on)
  say(m.born(a.name, day(ma.days), b.name, day(mb.days)))
  const lists = one && all.length === 1 && all[0].p !== 'none' ? (purpose === 'business' ? (['partners'] as const) : listsOf(all[0].x, all[0].y)) : []
  if (lists.length) say(m.lists(lists.map((k) => m.list[k])))
  say(m.talk)
  return one ? done(all[0].p, said(all[0].p), SCORE[all[0].p], all[0].p === 'none') : done('depends', m.depends, 50, true)
}
