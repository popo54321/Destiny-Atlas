// Long work done in short steps, as a generator that yields wherever it may be stopped, so a cheap phone
// can draw and scroll in between. React pages run it with shared/useInSteps.ts.

/** How long one step may keep the phone busy, in milliseconds, before it lets the page draw. */
export const BUSY = 12

/** The result of work in steps, all at once. */
export function whole<T>(run: Generator<unknown, T>): T {
  let r = run.next()
  while (!r.done) r = run.next()
  return r.value
}
