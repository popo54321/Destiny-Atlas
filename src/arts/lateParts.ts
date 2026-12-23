// The page parts of the arts that load on their own (lateArts.ts): the reading on Readings, its
// other answers there (answers.ts) and its calendar, where it has them. Fetched with the art's code, in the page only.
//
//   burmese: () => import('./burmese/parts.ts'),   // exports View, and Calendar and answers where it has them
import type { LateArt } from './lateArts.ts'
import type { ArtAnswers, ArtCalendar, ArtView } from './types.ts'

export interface ArtParts {
  View: ArtView
  Calendar?: ArtCalendar
  answers?: ArtAnswers
}

export const LATE_PARTS: Record<LateArt, () => Promise<ArtParts>> = {
  sukuyo: () => import('./sukuyo/parts.ts'),
  mahabote: () => import('./mahabote/parts.ts'),
  tibetan: () => import('./tibetan/parts.ts'),
  javabali: () => import('./javabali/parts.ts'),
}
