// What each art's subjects.ts (src/arts/<id>/) is written with: the shape of an answer and the small
// helpers they share. subjects.ts puts the arts' answers side by side.
import type { Element } from '../core/ganzhi/index.ts'
import type { Reading, ReadingSection } from '../reading/types.ts'
import type { ArtId } from '../arts/ids.ts'
import type { Context } from './context.ts'
import type { SubjectWords } from './subjectWords.types.ts'
import type { ArtSaid, Ease, SubjectId } from './subjects.types.ts'

export type Said = Omit<ArtSaid, 'art' | 'name' | 'native'>
export type Read = (x: Context, s: SubjectId, w: SubjectWords) => Said | null

/** One art in the readings by subject; an art without this is listed as silent. */
export interface ArtSubjects {
  read: Read
  /** More on the subject beside the answer, that no mark is read from (the Western theme of the year). */
  also?: (x: Context, s: SubjectId) => string[]
  /** The subjects it would have something to say on if the birth time were known. */
  needsTime?: readonly SubjectId[]
}

/** Each art's full reading once per person and language: five subjects read from the same one. */
const kept = new WeakMap<Context, Map<ArtId, Reading>>()
export function readingOf(x: Context, id: ArtId, make: () => Reading): Reading {
  const m = kept.get(x) ?? new Map<ArtId, Reading>()
  kept.set(x, m)
  const r = m.get(id) ?? make()
  m.set(id, r)
  return r
}

export const section = (r: Reading, id: string): ReadingSection => r.sections.find((s) => s.id === id)!
/** "Habits that help: swimming, rest." without its label and full stop, to stand after "What to do". */
export const afterColon = (t: string) => t.slice(t.indexOf(': ') + 2).replace(/\.$/, '')
export const reasons = (s: ReadingSection) => [...s.paragraphs, ...(s.bullets ?? [])]
export const termOf = (s: ReadingSection) => s.native ?? s.title
export const easeOf = (n: number): Ease => (n > 0 ? 'easy' : n < 0 ? 'care' : 'mixed')
/** The two-way lines have no middle: anything but "care" gets the lighter one. */
export const two = (e: Ease) => (e === 'care' ? 'care' : 'easy')

/** Whether an element helps the chart, by the useful and harmful elements it already has. */
export const elementEase = (el: Element, good: readonly Element[], bad: readonly Element[]): Ease => (good.includes(el) ? 'easy' : bad.includes(el) ? 'care' : 'mixed')
