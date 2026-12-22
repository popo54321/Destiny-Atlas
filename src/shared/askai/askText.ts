// The text "Ask AI" copies: what it is, who it is about, what the section says, and the question.
import type { Lang } from '../../i18n/lang.ts'
import type { Person } from '../../people/people.ts'
import { isUnfilled, personLabel } from '../../people/people.ts'
import { ASK_AI_WORDS } from './words.ts'
import { pick } from '../../i18n/lang.ts'
import { isoOf } from '../../core/time/index.ts'

/** Today on this device, YYYY-MM-DD. */
export const todayIso = () => {
  const d = new Date()
  return isoOf({ year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate() })
}

/** Birth details in one line. The date stays as saved (YYYY-MM-DD, AD), whatever count of years the app shows. `called` stands in for the name. */
export function birthLine(p: Person, index: number, lang: Lang, called?: string): string | null {
  if (isUnfilled(p)) return null
  const w = pick(ASK_AI_WORDS, lang)
  const f = p.form
  const name = called ?? personLabel(p, index, lang)
  // Only a date was given: the place and sex in the form are nobody's (ROADMAP J76).
  if (p.dateOnly) return w.bornDateOnly(name, f.date)
  return w.born(name, f.date, f.timeUnknown || !f.time ? w.timeUnknown : f.time, f.place?.name ?? '', f.gender)
}

export interface AskParts {
  title: string
  /** What the section shows, from sectionText(). */
  body: string
  /** What the section belongs to, widest first: the culture, the art. */
  within?: readonly string[]
  /** One line for each person it is about; none when the reader leaves them out. */
  people: readonly string[]
  question: string
  lang: Lang
  /** The day it was copied, YYYY-MM-DD. */
  today: string
}

export function askText({ title, body, within = [], people, question, lang, today }: AskParts): string {
  const w = pick(ASK_AI_WORDS, lang)
  // The section often opens with its own heading, which the title already gives.
  const said = body.replace(/^(#+ )?(.*)\n+/, (all, mark: string | undefined, head: string) => (head.trim() === title.trim() || (mark && head.trim().endsWith(title.trim())) ? '' : all))
  return [
    `# ${title}`,
    '',
    w.from,
    `- ${w.copiedOn(today)}`,
    ...(within.length ? [`- ${w.within(within.join(' › '))}`] : []),
    ...people.map((p) => `- ${p}`),
    ...(/พ\.ศ\.|\b2[45]\d\d\b|\bBE\b/.test(body) ? [`- ${w.yearsNote}`] : []),
    '',
    '---',
    '',
    said,
    '',
    '---',
    '',
    question.trim() || w.usualQuestion,
    '',
  ].join('\n')
}
