// The biggest golden files repeat the same long texts many times over, such as an hour's note on 31 days.
// `fold` writes each once, with a mark after it, and only the mark where the text comes again:
//   … | Sun hour: good for asking a boss.⟦c0Vw1xk⟧
//   … | ⟦c0Vw1xk⟧
// The mark is made from the text, so a changed word changes its own lines and no others.
// To read such a file in full: node -e "import('./src/golden/fold.ts').then((m) => console.log(m.unfold(require('fs').readFileSync(process.argv[1], 'utf8'))))" <file>
import { createHash } from 'node:crypto'

/** Shorter texts stay as they are: a mark would save little. */
const LONG = 24
const markOf = (text: string) => `⟦${createHash('sha256').update(text).digest('base64url').slice(0, 7)}⟧`
/** Each part of a line (between " | "), without the spaces before it or a calendar file's line ending. */
const eachPart = (text: string, f: (part: string) => string) =>
  text.split('\n').map((line) => line.split(' | ').map((p) => p.replace(/^(\s*)(.*)(\r?)$/, (_, before, part, end) => before + f(part) + end)).join(' | ')).join('\n')

export function fold(text: string): string {
  const times = new Map<string, number>()
  eachPart(text, (p) => (times.set(p, (times.get(p) ?? 0) + 1), p))
  const written = new Set<string>()
  const folded = eachPart(text, (p) => {
    if (p.length < LONG || times.get(p) === 1) return p
    if (written.has(p)) return markOf(p)
    written.add(p)
    return p + markOf(p)
  })
  if (unfold(folded) !== text) throw new Error('This text cannot be folded: two texts have the same mark, or it has a mark of its own.')
  return folded
}

export function unfold(folded: string): string {
  const texts = new Map<string, string>()
  return eachPart(folded, (p) => {
    const m = /^(.*)(⟦.{7}⟧)$/.exec(p)
    if (!m) return p
    if (m[1]) texts.set(m[2], m[1])
    return texts.get(m[2]) ?? p
  })
}
