// "One question" on the Export page (ROADMAP J96): one subject and one time, as a text short enough for
// any AI chat. It holds what each art says about the subject with its reason from the birth chart, the
// app's own answer for the time, the question, and how to answer. Nothing is worked out here: the subject
// comes from systems/subjects.ts, a day from the Today page's answer and the months from Year ahead.
import type { ArtId } from '../../arts/types.ts'
import { AGREE_WORDS, type RowResult, type TraditionId } from '../../core/agree/index.ts'
import { longDate, monthYear } from '../../i18n/dates.ts'
import { pick, tr, type Lang } from '../../i18n/lang.ts'
import { yearsFor } from '../../i18n/yearText.ts'
import type { PersonView } from '../../people/usePerson.ts'
import { memoBy } from '../../shared/agree/memo.ts'
import { SOLO_WORD } from '../../shared/agree/soloWord.ts'
import { askText } from '../../shared/askai/askText.ts'
import type { LensView } from '../../shared/lens/lens.ts'
import { combineSubject, subjectHead, subjectMonths, SUBJECT_TOPIC, type SubjectId, type SubjectMonths, type SubjectReading } from '../../systems/subjects.ts'
import { SUBJECT_WORDS } from '../../systems/subjectWords.ts'
import { systemText } from '../../systems/systems.ts'
import { filterYear, yearAhead } from '../../yearahead/yearAhead.ts'
import { answerOfOne, dayAnswer, dayAnswerSteps, placeOfSaved, type DayAsk } from '../today/dayAnswer.ts'
import type { Saved } from '../today/dayParts.ts'
import { nowIn } from '../today/today.ts'
import { ONE_QUESTION_WORDS } from './oneQuestionWords.ts'
import type { TimeId } from './oneQuestionWords.types.ts'

/** The whole copied text stays under this many characters (docs/world-2026/core/thai-users.md, gap 9). */
export const ONE_MAX = 3000
/** The most a typed question may hold, so that the chart facts keep their room. */
export const QUESTION_MAX = 400

export type { TimeId } from './oneQuestionWords.types.ts'
export const TIMES: readonly TimeId[] = ['today', 'month', 'year']

export interface OneAsk {
  who: PersonView
  subject: SubjectId
  time: TimeId
  lens: LensView
  own: TraditionId | null
  lang: Lang
  /** The Today page's saved choices: whose hours, and the arts switched off there. */
  saved: Saved
  /** One person's subjects, from subjectReader. */
  read: (subject: SubjectId, arts: readonly ArtId[]) => SubjectReading
  now: Date
}

export interface OneFacts {
  subject: SubjectId
  time: TimeId
  /** The day, the month, or the first and last of the twelve months. */
  when: string
  /** The app's own answer, a line for each thing it says. */
  answer: string[]
  /** What each art says about the subject, the first line first. */
  arts: { head: string; lines: string[] }[]
}

const wordOf = (r: RowResult, lang: Lang): string | null => (r.verdict ? (r.solo ? tr(SOLO_WORD[r.verdict], lang) : pick(AGREE_WORDS, lang).verdict[r.verdict]) : null)

/** One art's reason can run to 700 characters: it is cut at a space, so that every art has room. */
const LINE_MAX = 260
const clip = (t: string) => (t.length <= LINE_MAX ? t : `${t.slice(0, t.lastIndexOf(' ', LINE_MAX)).replace(/[\s,;:.]+$/, '')}…`)

/** Reads everything in short steps (useInSteps), so the page stays quick. */
export function* oneQuestionSteps(q: OneAsk): Generator<void, OneFacts> {
  const { who, subject, time, lens, own, lang, now } = q
  const w = pick(ONE_QUESTION_WORDS, lang)
  const sw = pick(SUBJECT_WORDS, lang)
  const aw = pick(AGREE_WORDS, lang)
  const topic = SUBJECT_TOPIC[subject]
  const said = yearsFor(q.read(subject, lens.arts), lang)
  yield
  const reason = (term: string, why: string) => w.because(term.split(' · ').some((t) => why.includes(t)) ? '' : term, why)
  const one = lens.combined || lens.arts.length === 1
  const answer: string[] = []
  const name = (a: ArtId) => systemText(a, lang).name

  const head = one && said.arts.length ? subjectHead(combineSubject(said.arts, own)) : null
  if (head) answer.push(w.inChart(sw.head[subject][head]))

  /** The combined word with how many traditions agree, or each art's own word. */
  const verdict = (r: RowResult | undefined): string => {
    const word = r && wordOf(r, lang)
    if (!r || !word) return w.noView
    return [word, r.solo ? '' : r.sides && r.verdict === 'split' ? aw.splitLine(r.sides.yes.map((t) => aw.tradition[t.tradition]), r.sides.no.map((t) => aw.tradition[t.tradition])) : aw.agreeCount(r.agree, r.total)].filter(Boolean).join(lang === 'th' ? ' ' : '. ').replace(/\.$/, '')
  }

  let when: string
  if (time === 'today') {
    const { iso } = nowIn(placeOfSaved(q.saved, who).timeZone, now)
    when = longDate(iso, lang)
    // Read for no one purpose, so that every subject has its own row.
    const ask: DayAsk = { iso, saved: { ...q.saved, purpose: 'any' }, who, lens, own, lang }
    yield* dayAnswerSteps(ask)
    const day = dayAnswer(ask)
    if (!day.arts.length) answer.push(w.noView)
    else if (day.oneAnswer) answer.push(w.inTime(w.time.today, verdict(day.ag?.topics[topic])))
    else for (const a of day.arts) answer.push(w.artSays(name(a.art), verdict(answerOfOne(day, a.art, own).ag?.topics[topic])))
  } else {
    const start = { year: now.getFullYear(), month: now.getMonth() + 1 }
    const full = memoBy(who.views, `one-question|${start.year}-${start.month}|${lang}|${own}`, () => yearAhead(who.views, start, 12, lang, own))
    yield
    const ya = filterYear(full, [...new Set(full.months.flatMap((m) => m.arts.map((a) => a.art)))].filter((a) => !lens.has(a)))
    const arts = lens.arts.filter((a) => ya.months.some((m) => m.arts.some((x) => x.art === a)))
    const last = ya.months[ya.months.length - 1]
    const label = (m: { year: number; month: number }) => monthYear(m.year, m.month, lang)
    when = time === 'month' ? label(start) : w.range(label(start), label(last))
    if (time === 'month') {
      const [m] = ya.months
      if (one) answer.push(w.inTime(w.time.month, verdict(m.together.topics[topic])))
      else
        for (const a of arts) {
          const n = m.arts.find((x) => x.art === a)?.topics?.[topic]
          if (n !== undefined) answer.push(w.artSays(name(a), sw.ease[n > 0 ? 'easy' : n < 0 ? 'care' : 'mixed']))
        }
    } else {
      const list = (ms: SubjectMonths['better']) => ms.map(label).join(lang === 'th' ? ' · ' : ', ')
      const lines = (s: SubjectMonths) => [s.better.length ? `${sw.page.better}: ${list(s.better)}` : '', s.careful.length ? `${sw.page.careful}: ${list(s.careful)}` : ''].filter(Boolean)
      if (one) {
        const s = subjectMonths(ya, subject)
        answer.push(...(lines(s).length ? lines(s) : [s.rated ? sw.page.noMonths : sw.page.noRatings]))
      } else
        for (const a of arts) {
          const ls = lines(subjectMonths(ya, subject, a))
          if (ls.length) answer.push(w.artSays(name(a), ls.join(lang === 'th' ? ' ' : '. ')))
        }
    }
    if (answer.length === (head ? 1 : 0)) answer.push(w.noView)
  }
  return {
    subject,
    time,
    when,
    answer,
    arts: said.arts.map((a) => ({
      head: `${a.name}${a.ease ? ` (${sw.ease[a.ease]})` : ''}`,
      // The answer, then its reason in the chart, then the rest of both.
      lines: [a.say[0], ...(a.why.length ? [reason(a.term, clip(a.why[0]))] : []), ...a.say.slice(1), ...(a.todo ? [`${sw.page.toDo}: ${a.todo}`] : []), ...a.why.slice(1).map(clip)].filter(Boolean),
    })),
  }
}

export interface OneTextOptions {
  lang: Lang
  question: string
  /** Lines about the person, as the reader chose. */
  people: readonly string[]
  /** The day it was copied, YYYY-MM-DD. */
  today: string
}

/** The text to paste. Each art gets its first line; then the arts take turns while there is room. */
export function oneQuestionText(f: OneFacts, o: OneTextOptions): string {
  const w = pick(ONE_QUESTION_WORDS, o.lang)
  const sw = pick(SUBJECT_WORDS, o.lang)
  const name = sw.name[f.subject]
  const title = w.title(name, w.time[f.time])
  const ask = `${o.question.trim().slice(0, QUESTION_MAX) || w.usual[f.time](name)}\n\n${[...w.manner, ...(f.subject === 'health' ? [sw.page.doctor] : [])].join(o.lang === 'th' ? '\n' : ' ')}`
  const { arts } = f
  const build = (counts: number[]) =>
    askText({
      title,
      body: [
        `## ${w.answer} (${f.when})`,
        ...f.answer.map((l) => `- ${l}`),
        ...(arts.length ? ['', `## ${w.chart(name)}`] : []),
        ...arts.flatMap((a, i) => (counts[i] ? [`- ${a.head}: ${a.lines[0]}`, ...a.lines.slice(1, counts[i]).map((l) => `  - ${l}`)] : [])),
      ].join('\n'),
      people: o.people,
      question: ask,
      lang: o.lang,
      today: o.today,
    })
  const counts = arts.map(() => 0)
  const full = arts.map(() => false)
  for (let more = true; more; ) {
    more = false
    arts.forEach((a, i) => {
      if (full[i] || counts[i] >= a.lines.length) return
      counts[i]++
      if (build(counts).length >= ONE_MAX) {
        counts[i]--
        full[i] = true
      } else more = true
    })
  }
  return build(counts)
}
