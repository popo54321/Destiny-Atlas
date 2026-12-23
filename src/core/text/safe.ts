// Runs a calculation that may throw (an art that cannot read a chart, a date
// out of a table's range) and gives a stand-in value instead of the error.

let onHidden: ((error: unknown) => void) | undefined
/** Who hears of the errors hidden below: nobody in the app, and the tests (testSetup.ts), so an art that breaks can't pass for one with nothing to say. */
export const hearHiddenErrors = (listener: typeof onHidden): void => {
  onHidden = listener
}

/** The result of `f`, or `fallback` if it throws (pass `null` for callers that test against `null`). */
export const safeOr = <T, F>(f: () => T, fallback: F): T | F => {
  try {
    return f()
  } catch (error) {
    onHidden?.(error)
    return fallback
  }
}

/** The result of `f`, or `undefined` if it throws. */
export const safe = <T,>(f: () => T): T | undefined => safeOr(f, undefined)
