// Small helpers for writing Thai sentences from parts.

const THAI_START = /^[฀-๿]/
const THAI_END = /[฀-๿]$/

/** "ของสมชาย", but "ของ Tester": a space before a name that is not in Thai letters. */
export const thaiOf = (name: string | number) => `ของ${THAI_START.test(String(name)) ? '' : ' '}${name}`

/** "สำหรับสมชาย", but "สำหรับ Po". */
export const thaiFor = (name: string) => `สำหรับ${THAI_START.test(name) ? '' : ' '}${name}`

/**
 * "ก ข และค" in Thai. Items with spaces inside (dates, two-word names) are
 * kept apart with commas, which reads more clearly than spaces alone.
 * A space follows และ when the last item starts with a number or another script.
 * Two short Thai words run straight on: "รายจ่ายและรายได้".
 */
export function thaiList(xs: string[]): string {
  if (xs.length <= 1) return xs.join('')
  const sep = xs.some((x) => /\s/.test(x)) ? ', ' : ' '
  const last = xs[xs.length - 1]
  const gap = xs.length === 2 && sep === ' ' && THAI_END.test(xs[0]) && !xs.some((x) => x.includes('และ')) ? '' : ' '
  return `${xs.slice(0, -1).join(sep)}${gap}และ${THAI_START.test(last) ? '' : ' '}${last}`
}

/** A year as Thai readers write it, พ.ศ.: 2027 is 2570. */
export const thaiYear = (ce: number): number => ce + 543

/** A four-figure year as typed, พ.ศ. or ค.ศ. (2558 and 2015 are the same), or null while it is not one yet. */
export function typedYear(text: string): number | null {
  const y = Number(text)
  if (text.length !== 4 || !(y > 1000 && y < 3000)) return null
  return y >= 2400 ? y - 543 : y
}
