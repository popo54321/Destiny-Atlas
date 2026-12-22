// The shapes of the words in subjectWords.ts, as types only, so the English and Thai files do not import each other.
import type { SubjectId, Ease, ThemeId } from './subjects.types.ts'

export type HeadKey = Ease | 'split'

export interface SubjectWords {
  name: Record<SubjectId, string>
  /** An art's phrase as a full sentence. */
  sentence: (t: string) => string
  /** The combined answer for a subject. */
  head: Record<SubjectId, Record<HeadKey, string>>
  /** One thing to do, for the combined answer. */
  todo: Record<SubjectId, Record<Ease, string>>
  /** An art's own mark. */
  ease: Record<Ease, string>
  /** How a house of the Thai or Indian chart is doing, by the strength of the planet that rules it. */
  house: (s: SubjectId, e: Ease) => string
  /** The same without a birth time: read from the planet that stands for the subject. */
  planet: (s: SubjectId, e: Ease) => string
  /** Where the ruling planet sits: another part of life the subject is tied to. */
  tied: (area: string) => string
  /** A planet sitting in the house. */
  sits: (label: string, gift: string) => string
  lean: (gift: string) => string
  watch: (risk: string) => string
  habits: (habits: string) => string
  askDay: (day: string) => string
  dealDay: (day: string) => string
  /** The month pillar of the Four Pillars stands for parents, brothers and sisters. */
  parents: (e: Ease, theme: string) => string
  /** The hour pillar stands for children. */
  children: (e: Ease, theme: string) => string
  baziDo: { love: Record<'easy' | 'care', string>; family: Record<'easy' | 'care', string> }
  sajuDo: { love: string; family: Record<'easy' | 'care', string> }
  ziweiDo: Record<SubjectId, string>
  westernMoney: (gift: string) => string
  westernFamily: (gift: string) => string
  face: Record<Exclude<SubjectId, 'family'>, (dir: string) => string>
  familyFace: (dir: string) => string
  /** Reasons, for readers who know the art. */
  why: {
    house: (n: number, sign: string) => string
    empty: string
    pillar: (gz: string, term: string, el: string, e: Ease) => string
    taksa: (place: string, planet: string) => string
    mansion: (term: string, dir: string) => string
  }
  theme: Record<ThemeId, string>
  allEasy: (s: string, arts: string) => string
  allMixed: (s: string, arts: string) => string
  allCare: (s: string, arts: string) => string
  differ: (o: { easy: string; mixed: string; care: string }) => string
  share: (theme: string, arts: string) => string
  /** The page itself. */
  page: {
    how: string
    byArt: string
    bySubject: string
    pick: string
    /** No chosen art rates the subject; each still describes it. */
    unrated: string
    toDo: string
    meet: string
    each: string
    why: (art: string) => string
    fullReadings: string
    silent: (arts: string, one: boolean) => string
    needsTime: (arts: string, one: boolean) => string
    nothing: string
    when: string
    better: string
    careful: string
    /** None of the arts shown rates months for the subject. */
    noRatings: string
    noMonths: string
    working: string
    year: string
    days: (purpose: string) => string
    /** Love's search suits couples only, so the link says so. */
    loveDays: string
    doctor: string
  }
}
