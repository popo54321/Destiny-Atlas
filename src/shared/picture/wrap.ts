// Breaks text into lines for a canvas, which has no line breaking of its own. Thai has no spaces
// between words, so the browser's own word finder is used; without one, any letter with its marks
// may end a line.
type Splitter = (text: string) => string[]

const segments = (kind: 'word' | 'grapheme'): Splitter | null => {
  if (typeof Intl === 'undefined' || !('Segmenter' in Intl)) return null
  const s = new Intl.Segmenter('th', { granularity: kind })
  return (t) => [...s.segment(t)].map((x) => x.segment)
}
/** Letters with the marks that sit above or below them. */
const letters: Splitter = segments('grapheme') ?? ((t) => t.match(/\P{M}\p{M}*/gu) ?? [])
const words: Splitter = segments('word') ?? ((t) => t.split(/(\s+)/).flatMap((x) => (/[฀-๿]/.test(x) ? letters(x) : [x])).filter(Boolean))

/** Marks that never start a line: they stay with the word before. */
const CLINGS = /^[\p{Pe}\p{Pf}.,!?;:…ๆ ฯ%]+$/u

/** `text` in lines no wider than `max`, by the width `measure` gives. */
export function wrapText(text: string, max: number, measure: (s: string) => number): string[] {
  const out: string[] = []
  for (const para of text.split('\n')) {
    let line = ''
    const parts: string[] = []
    for (const p of words(para)) {
      if (parts.length && CLINGS.test(p)) parts[parts.length - 1] += p
      else parts.push(p)
    }
    for (const part of parts) {
      if (measure((line + part).trimEnd()) <= max) {
        line += part
        continue
      }
      if (line.trim()) out.push(line.trimEnd())
      line = part.trimStart()
      if (measure(line) <= max) continue
      // One word wider than the line: broken between letters.
      let bit = ''
      for (const l of letters(line)) {
        if (bit && measure(bit + l) > max) {
          out.push(bit)
          bit = ''
        }
        bit += l
      }
      line = bit
    }
    if (line.trim()) out.push(line.trimEnd())
  }
  return out
}
