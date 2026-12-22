// Turns a part of the page into plain text an AI chat can read, so that "Ask AI" gives exactly
// what that part shows: the words, the lists and the tables, with what is folded away as well,
// and none of the buttons, menus or boxes to type in.
//
// Where that is not enough, the page can say how to read a piece of it:
// - data-ask-keep: on a button that holds part of the reading, or on something hidden, keeps it in;
// - data-ask-say="…": these words in place of what is drawn (a month's grid, a chart drawing);
// - data-ask-as="line": the piece is one line of a list, its parts apart with a dot (a tile, a card);
// - data-ask-cols="4": a grid of so many columns, given as a table.

/** Left out: controls, and anything marked as not part of the reading. */
const SKIP = 'button:not([data-ask-keep], [data-ask-as], [data-ask-say]), nav, select, input, textarea, script, style, .ask-ai, .mode-switch, .pic-open, .shelf-cow, [data-no-ask], [hidden]:not([data-ask-keep])'
const BLOCK = new Set(['ADDRESS', 'ARTICLE', 'ASIDE', 'BLOCKQUOTE', 'DD', 'DETAILS', 'DIV', 'DL', 'DT', 'FIELDSET', 'FIGCAPTION', 'FIGURE', 'FOOTER', 'HEADER', 'HR', 'LEGEND', 'LI', 'MAIN', 'OL', 'P', 'PRE', 'SECTION', 'SUMMARY', 'TABLE', 'UL'])

const squeeze = (s: string) => s.replace(/\s+/g, ' ').trim()

/** Is it drawn as a block of its own? A span can be, by its styles. */
function isBlock(el: Element): boolean {
  if (BLOCK.has(el.tagName)) return true
  // Pieces laid out side by side in a row count as blocks to the browser, but read as one line.
  const row = el.parentElement && getComputedStyle(el.parentElement)
  if (row && /flex$/.test(row.display) && !/^column/.test(row.flexDirection)) return false
  return /^(block|flex|grid|table|list-item)$/.test(getComputedStyle(el).display)
}

function isHidden(el: Element): boolean {
  return !el.hasAttribute('data-ask-keep') && getComputedStyle(el).display === 'none'
}

/** The words of one line: everything inside, on one line. */
const inline = (el: Element): string => squeeze(insideOf(el, 0).replace(/^\s*(#+|-) /gm, ''))

/** The pieces a block is made of, one string for each line it would take. */
const pieces = (el: Element): string[] => (el.getAttribute('data-ask-say') ?? insideOf(el, 0)).split('\n').map((l) => squeeze(l.replace(/^\s*(#+|-) /, ''))).filter(Boolean)
const oneLine = (el: Element) => pieces(el).join(' · ')

function gridText(grid: Element, cols: number): string {
  const cells = [...grid.children].map((c) => (isHidden(c) ? '' : oneLine(c)))
  const rows: string[] = []
  for (let i = 0; i < cells.length; i += cols) rows.push(`| ${cells.slice(i, i + cols).join(' | ')} |`)
  return rows.join('\n')
}

function tableText(table: Element): string {
  const rows = [...table.querySelectorAll('tr')].filter((r) => r.closest('table') === table && !isHidden(r))
  const lines = rows.map((r) => [...r.children].map((c) => inline(c)))
  const caption = table.querySelector('caption')
  const out = lines.filter((cells) => cells.some(Boolean)).map((cells) => `| ${cells.join(' | ')} |`)
  // The first row carries the headings when it is made of them; that is what a Markdown table needs.
  if (out.length && rows[0] && [...rows[0].children].every((c) => c.tagName === 'TH')) out.splice(1, 0, `|${' --- |'.repeat(rows[0].children.length)}`)
  return `${caption ? `${inline(caption)}\n` : ''}${out.join('\n')}`
}

/** Two of the same kind side by side: a row of colours or numbers, which needs commas once it is text. */
const alike = (a: Element, b: Element) => !!a.className && a.className === b.className && a.tagName === b.tagName && !a.classList.contains('small')

function insideOf(node: Element, depth: number): string {
  let out = ''
  let before: ChildNode | null = null
  for (const child of node.childNodes) {
    const said = textOf(child, depth)
    // Two pieces side by side with no space between them in the page's code are apart on the screen.
    if (said && out && before instanceof Element && child instanceof Element && !/\s$/.test(out) && !/^\s/.test(said)) out += alike(before, child) ? ', ' : ' '
    out += said
    if (child.nodeType !== Node.COMMENT_NODE) before = child
  }
  return out
}

/** One item of a list: its own words on one line, then any list inside it, then what comes after that. */
function itemText(out: string): string {
  const [first = '', ...rest] = out.split('\n').map((l) => l.replace(/^#+ /, '').trimEnd()).filter((l) => l.trim())
  const lines = [first.trim()]
  let nested = false
  for (const l of rest) {
    if (/^\s*- /.test(l)) nested = !!lines.push(l)
    else if (nested) lines.push(`  ${l.trim()}`)
    else lines[0] += ` ${l.trim()}`
  }
  return lines.join('\n')
}

function textOf(node: Node, depth: number): string {
  if (node.nodeType === Node.TEXT_NODE) return (node.nodeValue ?? '').replace(/\s+/g, ' ')
  if (!(node instanceof Element) || node.matches(SKIP) || isHidden(node)) return ''
  if (node.getAttribute('data-ask-as') === 'line') return `\n- ${oneLine(node)}`
  const say = node.getAttribute('data-ask-say')
  if (say !== null) return isBlock(node) ? `\n${say}\n` : say
  const cols = Number(node.getAttribute('data-ask-cols'))
  if (cols) return `\n\n${gridText(node, cols)}\n\n`
  const tag = node.tagName.toUpperCase()
  // A fold that draws its inside only once opened has nothing to give yet but its title.
  if (tag === 'DETAILS' && node.children.length === 1 && !node.hasAttribute('data-ask-keep')) return ''
  if (tag === 'BR') return '\n'
  // A drawing says what it shows in its label; one without a label is decoration.
  if (tag === 'SVG' || tag === 'IMG' || node.getAttribute('role') === 'img') return node.getAttribute('aria-label') ?? node.getAttribute('alt') ?? squeeze(node.querySelector('title')?.textContent ?? '')
  if (node.getAttribute('aria-hidden') === 'true') return ''
  if (tag === 'TABLE') return `\n\n${tableText(node)}\n\n`
  if (/^H[1-6]$/.test(tag)) return `\n\n${'#'.repeat(Math.max(2, Number(tag[1])))} ${inline(node)}\n\n`
  // A label and its answer belong on one line.
  if (tag === 'DT') return `\n- ${inline(node)}: `
  if (tag === 'SUMMARY') return `\n\n${inline(node)}\n\n`
  const out = insideOf(node, tag === 'UL' || tag === 'OL' ? depth + 1 : depth)
  if (tag === 'LI') return `\n${'  '.repeat(Math.max(0, depth - 1))}- ${itemText(out)}`
  if (tag === 'DD') return `${out.trim().replace(/\n+/g, ' · ')}\n`
  if (tag === 'UL' || tag === 'OL') return `\n${out}\n`
  // An empty block is only drawing, such as a bar: it must not break the line it is in.
  return isBlock(node) && out.trim() ? `\n${out}\n` : out
}

/** The section's text, tidied: no trailing spaces, and at most one empty line in a row. */
export function sectionText(root: Element): string {
  return textOf(root, 0)
    .split('\n')
    .map((l) => l.replace(/[ \t]+$/, '').replace(/^ (?! )/, '').replace(/(\S) {2,}/g, '$1 '))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    // A heading whose part held only buttons has nothing under it.
    .replace(/^(#{2,6}) [^\n]*\n\n(?=(#{2,6}) )/gm, (all, own: string, next: string) => (next.length <= own.length ? '' : all))
    // Lines of one list stand together, however far apart the page draws them.
    .replace(/^( *- .*)\n\n(?= *- )/gm, '$1\n')
    .trim()
}
