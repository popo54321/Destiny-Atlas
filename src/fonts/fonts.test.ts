// The Chinese and Japanese font holds only the characters the app uses, so a text with a new one needs
// the font made again. A missing character still shows, in the phone's own font.
import { describe, expect, it } from 'vitest'
import held from './characters.txt?raw'

const texts = import.meta.glob<string>('../**/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true })

describe('the app’s own fonts', () => {
  it('hold every Chinese and Japanese character in the app: if not, run scripts/fonts.py', () => {
    const missing = new Set<string>()
    for (const [file, text] of Object.entries(texts))
      if (!/\.test\.tsx?$/.test(file)) for (const [c] of text.matchAll(/[\u2e80-\u9fff\uf900-\ufaff\u{20000}-\u{3ffff}]/gu)) if (!held.includes(c)) missing.add(c)
    expect([...missing].join('')).toBe('')
  })
})
