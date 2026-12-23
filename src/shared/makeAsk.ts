/**
 * What one page asks another to open with: a place, a festival, a search. It is held in memory until
 * that page has opened with it, so it never sticks. `peek` is for the page's first render, which React
 * may run twice, so it clears nothing; the page calls `clear` in an effect.
 */
export function makeAsk<T>() {
  let pending: T | null = null
  return {
    ask: (x: T): void => {
      pending = x
    },
    peek: (): T | null => pending,
    clear: (): void => {
      pending = null
    },
  }
}
