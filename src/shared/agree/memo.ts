// A small cache for the topic readings a page works out, so a clock tick or a re-render does not
// read every art again. Keyed by the person (dropped with them) and a string of the choices.
import { getThaiRegion } from '../thaiRegion/thaiRegion.ts'

const NOBODY = {}
const caches = new WeakMap<object, Map<string, unknown>>()

/** The value for `key`, made once per person and key. Keeps at most 200 keys per person. */
export function memoBy<T>(person: object | null | undefined, asked: string, make: () => T): T {
  // The Thai region changes how days read (ROADMAP J66), so a value kept under another region is not this one.
  const key = `${getThaiRegion() ?? ''}|${asked}`
  let m = caches.get(person ?? NOBODY)
  if (!m) caches.set(person ?? NOBODY, (m = new Map()))
  if (m.has(key)) return m.get(key) as T
  if (m.size >= 200) m.clear()
  const v = make()
  m.set(key, v)
  return v
}
