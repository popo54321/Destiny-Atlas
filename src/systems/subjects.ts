// Readings by subject (ROADMAP J37): what each chosen art says about love, work, money, health and
// family. The answers are the arts' own plain sentences, taken from their readings section by section,
// with the section's full text kept as the reason. Only where an art has a rule but no words for a
// subject (a Thai or Indian house, the Four Pillars' parent and child pillars) does subjectWords.ts
// add a line. An art with nothing on a subject is listed as silent, never padded. Each art's own
// answers are in its folder (src/arts/<id>/subjects.ts); this file puts them side by side.
import type { ChartResult } from '../chart/engine/chart.ts'
import { combineRow, type DayTopic, type RowResult, type TraditionId, type Verdict } from '../core/agree/index.ts'
import { andList } from '../core/text/index.ts'
import { pick, type Lang } from '../i18n/lang.ts'
import { thaiList } from '../i18n/thai.ts'
import { ART_ANSWERS } from '../arts/answers.ts'
import { ART_BASE } from '../arts/base.ts'
import type { ArtId } from '../arts/ids.ts'
import type { YaMonth, YearAhead } from '../yearahead/types.ts'
import { Context, type TogetherOptions } from './context.ts'
import { systemText } from './systems.ts'
import { SUBJECT_WORDS, type SubjectWords } from './subjectWords.ts'
import type { ArtSaid, Meet, SubjectId, SubjectReading, ThemeId } from './subjects.types.ts'

export { SUBJECTS, type ArtSaid, type Ease, type SubjectId, type SubjectReading } from './subjects.types.ts'

// ---------- What the arts share ----------

/**
 * What an answer mentions, found in the English words it shows, so a point is only called shared
 * when each art named really says it. The Thai page checks the same English sentences.
 */
const THEMES: Record<SubjectId, Partial<Record<ThemeId, RegExp>>> = {
  work: {
    teach: /\bteach|\beducation|\btraining\b/i, write: /\bwriting|\bpublishing|\bmedia\b|\bjournalis/i, care: /\bcounsel|\bcare work|\bcaring roles|\bhealing|\bhelping|\bnursing|\bcommunity work|\bhelps people/i,
    lead: /\blead(ing|ership)?\b|\bmanag(e|ing|ement)\b|\brun(ning)? your own/i, analyse: /\bresearch|\bscien|\btechnolog|\bengineering|\banalys|\bIT\b/, trade: /\btrad(e|ing)\b|\bsales\b|\bbusiness\b/i, create: /\bdesign|\bthe arts\b|\bcreati(ve|vity)\b|\bartist/i,
  },
  love: { talk: /\btalk|\bcommunicat|\bsay what you need|\bshow your feelings/i, patience: /\bpatien/i, room: /\b(room|space|freedom|quiet time)\b/i, loyal: /\bloyal|\bfaithful|\bdevoted/i },
  money: { save: /\bsav(e|ing|ings)\b/i, property: /\bproperty|\breal estate|\bland\b/i, uneven: /\buneven|\bup and down|\bcomes and goes|\bin waves/i, skill: /\bskill/i, support: /\bbacking|\bhelpful contacts|\bnetwork/i },
  health: {
    rest: /\brest\b|\bsleep/i, stomach: /\bstomach|\bdigesti/i, lungs: /\blungs?\b|\bbreathing/i, heart: /\bheart\b|\bcirculation/i, kidneys: /\bkidney/i, overwork: /\boverwork/i,
  },
  family: { duty: /\bresponsib|\bduty|\bpressure/i, support: /\bback(s)? you up|\bsupport from|\bprotective|\bhelpful\b|\bhelp from/i },
}

function meetOf(s: SubjectId, arts: ArtSaid[], english: ArtSaid[], w: SubjectWords, lang: Lang): Meet[] {
  if (arts.length < 2) return []
  const list = (ids: ArtId[]) => {
    const names = ids.map((id) => systemText(id, lang).name)
    return lang === 'th' ? thaiList(names) : andList(names)
  }
  const out: Meet[] = []
  const rated = (['easy', 'mixed', 'care'] as const).map((e) => arts.filter((a) => a.ease === e).map((a) => a.art))
  const total = rated.reduce((n, r) => n + r.length, 0)
  const only = rated.findIndex((r) => r.length === total)
  if (total > 1)
    out.push(
      only >= 0
        ? { kind: 'agree', text: [w.allEasy, w.allMixed, w.allCare][only](w.name[s], list(rated[only])) }
        : { kind: 'differ', text: w.differ({ easy: list(rated[0]), mixed: list(rated[1]), care: list(rated[2]) }) },
    )
  const found = (Object.entries(THEMES[s]) as [ThemeId, RegExp][])
    .map(([id, re]) => ({ id, arts: english.filter((a) => re.test(a.say.join(' '))).map((a) => a.art) }))
    .filter((t) => t.arts.length > 1)
    .sort((a, b) => b.arts.length - a.arts.length)
    .slice(0, 3)
  return [...out, ...found.map((t): Meet => ({ kind: 'agree', text: w.share(w.theme[t.id], list(t.arts)) }))]
}

/**
 * Reads any subject for one person: what the chosen arts say, in the order given. The charts and
 * full readings behind it are worked out once and shared by the five subjects.
 */
export function subjectReader(chart: ChartResult, opts: TogetherOptions = {}, lang: Lang = 'en'): (subject: SubjectId, arts: readonly ArtId[]) => SubjectReading {
  const today = opts.today ?? new Date()
  const mineX = new Context(chart, today, opts, lang)
  // The shared points are looked for in the English sentences, whatever language is shown.
  const englishX = lang === 'en' ? mineX : new Context(chart, today, opts, 'en')
  const read = (x: Context, subject: SubjectId, arts: readonly ArtId[]) =>
    arts.flatMap((id): ArtSaid[] => {
      const said = ART_ANSWERS[id]?.subjects?.read(x, subject, pick(SUBJECT_WORDS, x.lang))
      const t = systemText(id, x.lang)
      return said ? [{ art: id, name: t.name, native: t.native.split(' · ')[0], ...said, say: [...new Set(said.say.filter(Boolean))] }] : []
    })
  return (subject, arts) => {
    const mine = read(mineX, subject, arts)
    const english = lang === 'en' ? mine : read(englishX, subject, arts)
    const also = arts.flatMap((id) => {
      const lines = ART_ANSWERS[id]?.subjects?.also?.(mineX, subject) ?? []
      return lines.length ? [[id, lines] as const] : []
    })
    return {
      subject,
      arts: mine,
      ...(also.length ? { also: Object.fromEntries(also) } : {}),
      silent: arts.filter((id) => !mine.some((a) => a.art === id)).map((art) => ({ art, needsTime: !chart.input.time && !!ART_ANSWERS[art]?.subjects?.needsTime?.includes(subject) })),
      meet: meetOf(subject, mine, english, pick(SUBJECT_WORDS, lang), lang),
    }
  }
}

/** The arts' marks combined the way days and months are (core/agree): each tradition has one voice. */
export function combineSubject(arts: readonly ArtSaid[], own: TraditionId | null = null): RowResult {
  const score = { easy: 1, mixed: 0, care: -1 }
  return combineRow(arts.map((a) => ({ art: a.art, tradition: ART_BASE[a.art].tradition, weight: 1, score: a.ease && score[a.ease] })), { own })
}

/** The combined answer's words: which of the four headlines, and which thing to do. Null when no art rates the subject. */
export function subjectHead(r: RowResult): 'easy' | 'mixed' | 'care' | 'split' | null {
  return r.verdict === null ? null : r.verdict === 'veryGood' || r.verdict === 'good' ? 'easy' : r.verdict === 'avoid' ? 'care' : r.verdict
}

// ---------- When ----------

/** The Year ahead topic and the Good days purpose that go with a subject. */
export const SUBJECT_TOPIC: Record<SubjectId, DayTopic> = { love: 'love', work: 'work', money: 'money', health: 'health', family: 'home' }
export const SUBJECT_PURPOSE: Record<SubjectId, string> = { love: 'engagement', work: 'job', money: 'money', health: 'medical', family: 'visitfamily' }

export interface SubjectMonths {
  /** Whether any art shown rates the months for the subject at all. */
  rated: boolean
  better: YaMonth[]
  careful: YaMonth[]
}

/** The best three and the hardest two, back in date order; none when no month stands out. */
function outstanding(months: YaMonth[], score: (m: YaMonth) => number | null): SubjectMonths {
  const rated = months.flatMap((m) => {
    const n = score(m)
    return n === null ? [] : [{ m, n }]
  })
  const take = (xs: typeof rated, k: number) => xs.slice(0, k).map((x) => x.m).sort((a, b) => a.year - b.year || a.month - b.month)
  return {
    rated: rated.length > 0,
    better: take(rated.filter((x) => x.n > 0).sort((a, b) => b.n - a.n), 3),
    careful: take(rated.filter((x) => x.n < 0).sort((a, b) => a.n - b.n), 2),
  }
}

/** The months ahead for a subject, combined as the Year ahead page does, or in one art's own view. */
export function subjectMonths(ya: YearAhead, s: SubjectId, art?: ArtId): SubjectMonths {
  const t = SUBJECT_TOPIC[s]
  if (art) return outstanding(ya.months, (m) => m.arts.find((a) => a.art === art)?.topics?.[t] ?? null)
  const rank: Record<Verdict, number> = { veryGood: 2, good: 1, split: 0, mixed: 0, avoid: -1 }
  return outstanding(ya.months, (m) => {
    const v = m.together.topics[t]?.verdict
    return v ? rank[v] : null
  })
}
