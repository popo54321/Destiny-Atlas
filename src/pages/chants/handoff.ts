// A chant another page asks the chants page to open with, and a vow a place asks the vows page to
// begin.
import { EMPTY_VOW, type VowForm } from '../../people/vows.ts'
import { makeAsk } from '../../shared/makeAsk.ts'

const { ask: askChant, peek: peekChantAsk, clear: clearChantAsk } = makeAsk<string>()
const { ask: askVow, peek: peekVowAsk, clear: clearVowAsk } = makeAsk<VowForm>()
export { peekChantAsk, clearChantAsk, peekVowAsk, clearVowAsk }

/** Opens the chants page on one chant (an id from src/sections/chants/data.ts). */
export function openChant(go: (tab: string) => void, id: string): void {
  askChant(id)
  go('chants')
}

/** Opens the vows page with a new vow begun: who and where filled in. */
export function openVow(go: (tab: string) => void, part: Partial<VowForm>): void {
  askVow({ ...EMPTY_VOW, ...part })
  go('vows')
}
