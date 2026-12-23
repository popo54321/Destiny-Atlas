// The arts that came after the first nine, and what each person said to them (J99). A new art starts
// switched off for someone who already uses the app: one card on Home offers it (NewArtCard.tsx), and
// the answer is kept under `bazi.newArts.v1`, so the card is shown for each art until it is answered,
// then never again. An art somebody ticks in "What to see" counts as answered (setLens in lens.ts).
import type { ArtId } from '../../arts/ids.ts'
import { FIRST_NINE, ORDER } from '../../arts/base.ts'
import { createStore } from '../../core/store/createStore.ts'
import { useStore } from '../../core/store/hooks.ts'
import { KEYS } from '../../core/store/keys.ts'
import { readJson, writeJson } from '../../core/store/storage.ts'

export type NewArtAnswer = 'added' | 'left'
type Answers = Partial<Record<ArtId, NewArtAnswer>>

/** Every art after the first nine, in reading order. */
export const laterArts = (): ArtId[] => ORDER.culture.filter((a) => !(FIRST_NINE as readonly ArtId[]).includes(a))

const NONE: Answers = {}
let cache: Answers | null = null
function get(): Answers {
  if (!cache) {
    const v = readJson<Answers | null>(KEYS.newArts, null)
    cache = v && typeof v === 'object' ? v : NONE
  }
  return cache
}
const store = createStore(get, KEYS.newArts, () => { cache = null })

export function answerNewArts(arts: readonly ArtId[], answer: NewArtAnswer): void {
  if (arts.every((a) => get()[a] === answer)) return
  cache = { ...get(), ...Object.fromEntries(arts.map((a) => [a, answer])) }
  writeJson(KEYS.newArts, cache) // storage blocked: the answer holds for this visit
  store.notify()
}

/** The first new art not answered yet, or null. None while drawn to a string. */
export function useNewArt(): ArtId | null {
  const answers = useStore(store, () => NONE)
  return laterArts().find((a) => !answers[a]) ?? null
}

/** Forgets the cached answers, so the next read comes from storage (tests). */
export function _resetNewArtsCache(): void {
  cache = null
}
