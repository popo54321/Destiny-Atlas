// A chant another page asks the chants page to open with, and a vow a place asks the vows page to
// begin. Held in memory until the page opens, then cleared, so neither sticks.
import { EMPTY_VOW, type VowForm } from '../../people/vows.ts'

let chant: string | null = null
/** The waiting chant, if any. Read during render (twice in React's strict mode), so it is not cleared here. */
export const peekChantAsk = (): string | null => chant
export function clearChantAsk(): void {
  chant = null
}
/** Opens the chants page on one chant (an id from src/sections/chants/data.ts). */
export function openChant(go: (tab: string) => void, id: string): void {
  chant = id
  go('chants')
}

let vow: VowForm | null = null
export const peekVowAsk = (): VowForm | null => vow
export function clearVowAsk(): void {
  vow = null
}
/** Opens the vows page with a new vow begun: who and where filled in. */
export function openVow(go: (tab: string) => void, part: Partial<VowForm>): void {
  vow = { ...EMPTY_VOW, ...part }
  go('vows')
}
