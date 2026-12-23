// The size of the letters in every chant (the chants page and Your birthday), kept in this browser.
import { KEYS, createStore, read, useStore, write } from '../../core/store/index.ts'

export const CHANT_SIZES = ['medium', 'large', 'larger', 'largest'] as const
export type ChantSize = (typeof CHANT_SIZES)[number]
/** In rem, so a larger text setting on the phone still counts. */
export const SIZE_REM: Record<ChantSize, number> = { medium: 1.15, large: 1.4, larger: 1.8, largest: 2.3 }

const get = (): ChantSize => {
  const v = read(KEYS.chantSize)
  return CHANT_SIZES.find((s) => s === v) ?? 'large'
}
const store = createStore(get, KEYS.chantSize)
export const useChantSize = (): ChantSize => useStore(store, () => 'large')
export function setChantSize(size: ChantSize): void {
  write(KEYS.chantSize, size)
  store.notify()
}
