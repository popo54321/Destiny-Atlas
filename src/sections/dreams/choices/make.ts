// Short ways to write the "What happened in it?" choices (ROADMAP J32).
import type { ChoiceReading, DreamChoice } from '../types.ts'
import type { OriginId } from '../../../systems/regions.ts'

/** What a tradition says: English, Thai, then the Chinese book's own lines if there are any. */
type Says = [en: string, th: string, ...lines: string[]]

const reading = ([en, th, ...lines]: Says): ChoiceReading => ({ says: { en, th }, ...(lines.length ? { lines } : {}) })

/** One choice: choice('bitten', 'It bit you', 'โดนงูกัด', { thai: ['...', '...'] }). */
export const choice = (id: string, en: string, th: string, says: Partial<Record<OriginId, Says>>): DreamChoice => ({
  id,
  label: { en, th },
  says: Object.fromEntries(Object.entries(says).map(([k, v]) => [k, reading(v)])),
})
