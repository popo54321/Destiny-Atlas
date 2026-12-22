// The arts word a day's notes as if it were today ("Today brings money", "วันนี้..."). On another
// day, such as one tapped in the Calendar or a date in the Good days list, "today" is wrong: a
// person would read a note about 24 December as one about now (22 December 2026).

const say = (s: string): string =>
  s
    .replace(/\bToday(?=['’]s\b)/g, 'The day')
    .replace(/\btoday(?=['’]s\b)/g, 'the day')
    .replace(/\bToday\b/g, 'This day')
    .replace(/\bfor today\b/g, 'for that day')
    .replace(/\btoday\b/g, 'that day')
    .replaceAll('วันนี้', 'วันนั้น')

/** Every piece of text in `x` (a string, or a list or an object holding them) put through `f`. */
export function mapText<T>(x: T, f: (s: string) => string): T {
  if (typeof x === 'string') return f(x) as T
  if (Array.isArray(x)) return x.map((y) => mapText(y, f)) as T
  if (x && Object.getPrototypeOf(x) === Object.prototype) return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, mapText(v, f)])) as T
  return x
}

/** What `x` says, said about another day. */
export const thatDay = <T>(x: T): T => mapText(x, say)
