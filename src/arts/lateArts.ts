// The arts that load on their own (J97, HANDOVER "Arts that load on their own"): every art after the
// first nine. The first nine are in the registry's own file, which Home loads for everyone. A later
// art gets one line here and one in lateParts.ts, and its files are fetched only for someone who chose it.
//
// Only `import()`s here, never an art's code: the app's first screen reads this list. The export
// worker reads it too, so an art's page parts (React) are kept in lateParts.ts.
//
//   burmese: () => import('./burmese/index.ts').then((m) => m.burmese),
import type { FIRST_NINE } from './base.ts'
import type { ArtId } from './ids.ts'
import type { ArtModule } from './types.ts'

/** An art that is in the registry from the start. */
export type FirstArt = (typeof FIRST_NINE)[number]
/** An art that loads on its own. An id added to ArtId must have a line in this list, or the build fails. */
export type LateArt = Exclude<ArtId, FirstArt>

export const LATE_ARTS: Record<LateArt, () => Promise<ArtModule>> = {
  sukuyo: () => import('./sukuyo/index.ts').then((m) => m.sukuyo),
  mahabote: () => import('./mahabote/index.ts').then((m) => m.mahabote),
  tibetan: () => import('./tibetan/index.ts').then((m) => m.tibetan),
  javabali: () => import('./javabali/index.ts').then((m) => m.javabali),
}
