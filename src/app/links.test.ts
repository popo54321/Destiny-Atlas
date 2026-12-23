// Every place in the code that opens a page by name must name a page the app has: a wrong one does
// nothing at all when it is tapped (Home's New Year card did, until 23 December 2026).
import { expect, it } from 'vitest'
import { SECTIONS } from '../sections/registry.ts'
import { MORE_ORDER, PLACES } from './places.ts'

const files = import.meta.glob('../**/*.{ts,tsx}', { eager: true, query: '?raw', import: 'default' }) as Record<string, string>

it('every link and button inside the app goes to a page that exists', () => {
  const tabs = new Set(['home', ...PLACES.flatMap((p) => p.tabs), ...MORE_ORDER, ...SECTIONS.flatMap((s) => s.tabs.map((t) => t.id))])
  const found: string[] = []
  for (const [file, text] of Object.entries(files)) {
    if (file.includes('.test.')) continue
    for (const m of text.matchAll(/(?:\b(?:on)?[gG]o\(|href=")(?:'|#)([a-z]+)['"]/g)) found.push(`${m[1]} in ${file}`)
  }
  expect(found.length).toBeGreaterThan(40)
  expect(found.filter((x) => !tabs.has(x.split(' ')[0]))).toEqual([])
})
