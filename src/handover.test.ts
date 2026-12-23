// HANDOVER.md and docs/handover/ are read by every new session, so what they name must be there: every
// file and folder, every name from the code, every link, and every part a comment in the code points to.
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { describe, expect, it } from 'vitest'

const read = (f: string) => readFileSync(f, 'utf8')
const under = (dir: string) => readdirSync(dir, { recursive: true, withFileTypes: true }).filter((e) => !/node_modules|\/build\b/.test(e.parentPath))
const DOCS = ['HANDOVER.md', 'README.md', 'ROADMAP.md', 'CLAUDE.md', 'docs/README.md', ...under('docs/handover').filter((e) => e.isFile()).map((e) => join(e.parentPath, e.name))]

const entries = ['src', 'scripts', 'public', 'docs', 'android/app/src', '.github'].flatMap(under)
/** Every file, and every folder with a slash at its end, each after a slash so that a name is met whole. */
const paths = [
  ...entries.map((e) => `/${join(e.parentPath, e.name)}${e.isDirectory() ? '/' : ''}`),
  ...['src', 'scripts', 'public', 'docs', 'android', 'node_modules'].map((d) => `/${d}/`),
  ...readdirSync('.').map((f) => `/${f}`),
]
const code = entries.filter((e) => e.isFile() && !e.parentPath.startsWith('docs') && /\.(tsx?|css|js|html|xml|java|yml|py|webmanifest)$/.test(e.name) && e.name !== 'handover.test.ts')
const text = [...code.map((e) => read(join(e.parentPath, e.name))), ...['package.json', 'vite.config.ts', 'capacitor.config.ts', 'index.html', 'android/app/build.gradle'].map(read)].join('\n')
const words = new Set(text.match(/[\p{L}\p{M}\p{N}_$]+/gu))

/** Stand-ins for "a file of yours", endings alone, and commands. */
const EXAMPLE = /<|…|\*|^(\.\/)?(x|words|View)\.|^\.[\w.]+$|\\|^(npm|npx|node|keytool|faketime|base64|gh) /
const isPath = (t: string) => /^[\w.@/-]+$/.test(t) && (t.includes('/') || /\.(tsx?|md|css|js|json|html|yml|py|java|txt|xml)$/.test(t))
/** What the build writes, and what isn't a file or a name of ours. */
const ELSEWHERE = ['version.json', 'stored.json', 'app/src/main/assets/public', 'popo54321/Destiny-Atlas', 'import/no-cycle', 'bazi-chart/v1', 'OFFICIAL_YEAR_TYPES']
const isThere = (t: string) => {
  if (ELSEWHERE.includes(t) || (t.startsWith('@') && text.includes(`"${t}"`))) return true
  const p = `/${t.replace(/^\.?\//, '')}`
  return paths.some((x) => x.endsWith(p) || (!/\.\w+$/.test(p) && x.endsWith(`${p.replace(/\/$/, '')}/`)))
}
const inBackticks = (md: string) => [...md.replace(/```[^]*?```/g, '').matchAll(/`([^`\n]+)`/g)].map((m) => m[1])

describe.each(DOCS)('%s', (doc) => {
  const names = inBackticks(read(doc)).filter((t) => !EXAMPLE.test(t))
  it('names only files and folders that are there', () => {
    expect(names.filter((t) => isPath(t) && !isThere(t))).toEqual([])
  })
  it('names only what the code has', () => {
    const missing = names.filter((t) => !isPath(t) && !ELSEWHERE.includes(t)).filter((t) => (t.match(/[A-Za-z_$][\w$]{2,}/g) ?? []).some((w) => !words.has(w)))
    expect(missing).toEqual([])
  })
  it('links to files that are there', () => {
    const links = [...read(doc).matchAll(/\]\((?!https?:|#)([^)#]+)/g)].map((m) => `/${join(dirname(doc), m[1])}`)
    expect(links.filter((l) => !paths.includes(l) && !paths.includes(`${l.replace(/\/$/, '')}/`))).toEqual([])
  })
})

it('a comment that sends the reader to HANDOVER names a heading it has', () => {
  const headings = DOCS.flatMap((d) => read(d).match(/^#+ .+$/gm)!.map((h) => h.replace(/^#+ /, '')))
  const asked = [...text.replace(/\s*\n\s*(\/\/|\*|#) */g, ' ').matchAll(/HANDOVER(?:\.md)?,? "([^"]+)"/g)].map((m) => m[1])
  expect(asked.length).toBeGreaterThan(20)
  expect([...new Set(asked)].filter((h) => !headings.includes(h))).toEqual([])
})
