// Which part Lucky numbers opens on when another page sends people there (Lucky home's
// house number link).
import { makeAsk } from '../../shared/makeAsk.ts'
import type { NumberKind } from '../../shared/numbers/words.types.ts'

export type PartId = NumberKind

const { ask, peek: peekNamesPart, clear: clearNamesPart } = makeAsk<PartId>()
export { peekNamesPart, clearNamesPart }

/** Opens Lucky numbers on one part. */
export function openNames(go: (tab: string) => void, part: PartId): void {
  ask(part)
  go('names')
}
