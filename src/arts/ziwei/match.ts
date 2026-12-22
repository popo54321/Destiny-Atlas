// Compatibility in Zi Wei Dou Shu (合盤): each person's birth-year 四化 flying into the other's
// palaces, where one person's 命宮 lands in the other's board, the main stars both share, and (words
// only) the ten years each is in and what the palace-flight school says (couple.ts).
import type { Stem } from '../../core/ganzhi/index.ts'
import { tr, pick, type Lang } from '../../i18n/lang.ts'
import { ziweiMatchNames } from './matchNames.ts'
import { MATCH_WORDS } from '../../match/words.ts'
import type { MatchWords } from '../../match/words.types.ts'
import { MATCH_PLAIN } from '../../match/plainView.ts'
import type { MatchPlainWords } from '../../match/plainView.types.ts'
import type { MatchTopic } from '../../core/agree/types.ts'
import { finish, good, hard, note, on, say, type ArtMatch, type MatchPerson, type MatchPoint } from '../../match/types.ts'
import type { Purpose } from '../../match/kinds.ts'
import { lunarOf, type PalaceName, type ZiweiChart } from './chart.ts'
import { huaOf } from './flow.ts'
import { bondBox, flights, sharedStars, stretchOf, type Stretch } from './couple.ts'
import { COUPLE_WORDS } from './coupleWords.ts'
import type { CoupleWords } from './coupleWords.types.ts'
import { HUAS } from './stars.ts'

const KEY_PALACES: Record<Purpose, PalaceName[]> = {
  love: ['命宮', '夫妻', '福德', '子女'],
  business: ['命宮', '財帛', '官祿', '交友'],
  coworker: ['命宮', '官祿', '交友', '遷移'],
  friend: ['命宮', '交友', '福德', '遷移'],
  parent: ['命宮', '父母', '子女', '福德'],
  siblings: ['命宮', '兄弟', '福德', '田宅'],
}
/** What each palace is about between two people; 命宮 (the self) touches everything. */
const PALACE_ABOUT: Record<PalaceName, MatchTopic[]> = {
  命宮: ['talking', 'money', 'family', 'passion'],
  兄弟: ['family'],
  夫妻: ['passion', 'family'],
  子女: ['family'],
  財帛: ['money'],
  疾厄: ['family'],
  遷移: ['talking'],
  交友: ['talking'],
  官祿: ['money'],
  田宅: ['family'],
  福德: ['passion'],
  父母: ['family'],
}

/** Where one person's 命宮 lands in the other's board that counts as a close tie, for each bond. */
const MING_TARGETS: Record<Purpose, PalaceName[]> = {
  love: ['夫妻'],
  business: ['官祿', '財帛', '交友'],
  coworker: ['官祿', '交友'],
  friend: ['交友', '福德'],
  parent: ['父母', '子女'],
  siblings: ['兄弟'],
}

const yearStemOf = (p: MatchPerson): Stem => p.ziwei?.input.yearStem ?? lunarOf(p.birth.year, p.birth.month, p.birth.day).yearStem

/** The other person's birth-year 四化 flying into this chart's palaces. */
function flyIn(purpose: Purpose, me: MatchPerson, c: ZiweiChart, other: MatchPerson, w: MatchWords, p: MatchPlainWords): MatchPoint[] {
  const stem = yearStemOf(other)
  const key = KEY_PALACES[purpose]
  const out: MatchPoint[] = []
  for (const h of huaOf(c, stem)) {
    if (h.pos < 0) continue
    const name = c.palaces[h.pos].name
    const inKey = key.includes(name)
    const text = w.fly(other.name, stem, h.star, h.hua, w.hua[h.hua], w.where(me.name, name))
    const plain = p.hua[h.hua](other.name, me.name, p.area[name])
    const term = p.huaTerm(stem, h.star, h.hua, me.name, name)
    const about = PALACE_ABOUT[name]
    if (h.hua === '忌') {
      if (name === '命宮') out.push(say(on(hard(`${text} ${w.jiMing(other.name, me.name)}`, 10, 'worry'), ...about), p.jiMing(other.name, me.name), term))
      else if (inKey) out.push(say(on(hard(text, 8, 'worry'), ...about), plain, term))
      else out.push(say(on(hard(text, 2, 'worry'), ...about), plain, term))
    } else if (h.hua === '祿') out.push(say(on(good(inKey ? `${text} ${w.luKey(other.name, me.name)}` : text, inKey ? 10 : 3), ...about), inKey ? `${plain} ${p.luKey}` : plain, term))
    else if (inKey) out.push(say(on(good(text, 4), ...about), plain, term))
  }
  return out
}

/** Points for one, two, and three or more shared main stars: more is a stronger tie, and never more than a birth-year 化祿 brings. */
const SHARED = [0, 3, 5, 7]

/** The older of the two, for a parent and child. */
const isOlder = (x: MatchPerson, y: MatchPerson) => Date.UTC(x.birth.year, x.birth.month - 1, x.birth.day) <= Date.UTC(y.birth.year, y.birth.month - 1, y.birth.day)

/** The two lives side by side, and the other school's reading: words only, no points. */
function livesOf(a: MatchPerson, ca: ZiweiChart, boxA: PalaceName, b: MatchPerson, cb: ZiweiChart, boxB: PalaceName, today: Date, w: CoupleWords): ArtMatch['lives'] {
  const sa = stretchOf(ca, today)
  const sb = stretchOf(cb, today)
  if (!sa || !sb) return undefined
  const tell = (s: Stretch) => (s.area ? w.stretch(s, s.area, s.rating!) : w.child(s.to + 1))
  const together = !sa.rating || !sb.rating ? w.withChild : sa.rating !== sb.rating ? (sa.rating === 'good' ? w.oneEach(a.name, b.name) : w.oneEach(b.name, a.name)) : sa.rating === 'good' ? w.bothGood : w.bothHard
  const sent = [
    { me: a.name, to: b.name, xs: flights(ca, boxA, cb, boxB) },
    { me: b.name, to: a.name, xs: flights(cb, boxB, ca, boxA) },
  ]
  // One line for each kind of change a person sends, with where it goes in small type.
  const lines = sent.flatMap(({ me, to, xs }) =>
    HUAS.flatMap((h) => {
      const same = xs.filter((x) => x.hua === h)
      return same.length ? [{ text: w.flight[h](me, to), term: w.flightTerm(same) }] : []
    }),
  )
  const [x, y] = sent.map((s) => s.xs.length)
  const gap = Math.abs(x - y)
  const last = !lines.length ? w.none : gap >= 2 || !x || !y ? (x > y ? w.more(a.name, b.name) : w.more(b.name, a.name)) : w.even
  return {
    title: w.lives,
    people: [
      { name: a.name, text: tell(sa) },
      { name: b.name, text: tell(sb) },
    ],
    together,
    note: w.noScore,
    school: { title: w.school, lines: [...lines, { text: last }], note: w.schoolNote },
  }
}

export function ziweiMatch(a: MatchPerson, b: MatchPerson, purpose: Purpose, lang: Lang = 'en', today: Date = new Date()): ArtMatch | null {
  const w = pick(MATCH_WORDS, lang)
  const pw = pick(MATCH_PLAIN, lang)
  const ca = a.timeKnown ? a.ziwei : null
  const cb = b.timeKnown ? b.ziwei : null
  if (!ca && !cb) return null
  const points: MatchPoint[] = []
  let lives: ArtMatch['lives']
  if (ca) points.push(...flyIn(purpose, a, ca, b, w, pw))
  if (cb) points.push(...flyIn(purpose, b, cb, a, w, pw))
  if (ca && cb) {
    for (const [me, mine, other, theirs] of [[a, ca, b, cb], [b, cb, a, ca]] as const) {
      const theirMing = theirs.palaces[theirs.ming].branch
      const targets = MING_TARGETS[purpose]
      const hit = mine.palaces.find((p) => p.branch === theirMing && targets.includes(p.name))
      if (hit) points.push(say(on(good(w.mingOn(other.name, me.name, hit.name), purpose === 'love' ? 8 : 5), ...PALACE_ABOUT[hit.name]), pw.mingOn(other.name, me.name, purpose === 'love', pw.area[hit.name]), pw.mingTerm(other.name, me.name, hit.name)))
    }
    const cw = pick(COUPLE_WORDS, lang)
    const aFirst = isOlder(a, b)
    const boxA = bondBox(purpose, aFirst)
    const boxB = bondBox(purpose, !aFirst)
    const stars = sharedStars(ca, boxA, cb, boxB)
    if (stars.length) points.push(say(on(good(cw.sharedFull(a.name, b.name, stars, boxA, boxB), SHARED[Math.min(stars.length, 3)]), ...PALACE_ABOUT[boxA]), cw.shared(stars, purpose), cw.sharedTerm(stars)))
    lives = livesOf(a, ca, boxA, b, cb, boxB, today, cw)
  } else {
    const one = w.oneWay(ca ? a.name : b.name)
    points.push(say(note(one), one))
  }
  return finish({ art: 'ziwei', name: tr(ziweiMatchNames.name, lang), native: '合盤', method: tr(ziweiMatchNames.method, lang), points, purpose, ...(lives ? { lives } : {}) }, w)
}
