// The shapes of the readings by subject (ROADMAP J37), as types only.
import type { ArtId } from '../arts/ids.ts'

export const SUBJECTS = ['love', 'work', 'money', 'health', 'family'] as const
export type SubjectId = (typeof SUBJECTS)[number]

/** How the art rates the subject for this person; null when it describes the subject without rating it. */
export type Ease = 'easy' | 'mixed' | 'care'

export type ThemeId =
  | 'teach' | 'write' | 'care' | 'lead' | 'analyse' | 'trade' | 'create'
  | 'talk' | 'patience' | 'room' | 'loyal'
  | 'save' | 'property' | 'uneven' | 'skill'
  | 'rest' | 'stomach' | 'lungs' | 'heart' | 'kidneys' | 'overwork'
  | 'duty' | 'support'

/** One art's answer on one subject. */
export interface ArtSaid {
  art: ArtId
  name: string
  native: string
  /** The answer in everyday words, answer first. */
  say: string[]
  /** One thing to do, when the art gives one and the answer does not already hold it. */
  todo?: string
  ease: Ease | null
  /** The part of the art the answer comes from, in the art's own words. */
  term: string
  /** The reasons, as the art's full reading gives them. */
  why: string[]
}

export interface Meet {
  kind: 'agree' | 'differ'
  text: string
}

export interface SubjectReading {
  subject: SubjectId
  arts: ArtSaid[]
  /** Arts chosen that have nothing on the subject; needsTime when a birth time would change that. */
  silent: { art: ArtId; needsTime: boolean }[]
  /** What the arts share and where they differ. Empty with one art. */
  meet: Meet[]
  /**
   * Lines an art adds beside its answer (the Western year lord and lots). They are kept apart because
   * nothing that compares or combines the arts may read them.
   */
  also?: Partial<Record<ArtId, string[]>>
}
