// Which part Lucky names and numbers opens on when another page sends people there (Lucky home's
// house number link). Held in memory for the next time the page opens, then cleared.
import type { NumberKind } from '../../shared/numbers/words.types.ts'

export type PartId = 'name' | 'find' | NumberKind

let pending: PartId | null = null

/** Opens Lucky names and numbers on one part. */
export function openNames(go: (tab: string) => void, part: PartId): void {
  pending = part
  go('names')
}

/** The waiting part, if any. Read during render (twice in React's strict mode), so it is not cleared here. */
export const peekNamesPart = (): PartId | null => pending

export function clearNamesPart(): void {
  pending = null
}
