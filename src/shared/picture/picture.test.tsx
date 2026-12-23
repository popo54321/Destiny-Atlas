// @vitest-environment happy-dom
// Pictures to share (ROADMAP J40): lines that break where they may, no names or birthdays unless
// they are turned on, and the right way to hand the picture over.
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { withPeople, type ShareCard } from './card.ts'
import { SharePicture } from './SharePicture.tsx'
import { wrapText } from './wrap.ts'
import { PICTURE_WORDS } from './words.ts'

const drawn = vi.hoisted(() => ({ cards: [] as unknown[] }))
vi.mock('./draw.ts', () => ({
  drawCard: async (c: unknown) => {
    drawn.cards.push(c)
    return {}
  },
  imageOf: async () => null,
  pngOf: async () => new Blob(['png'], { type: 'image/png' }),
}))

const CARD: ShareCard = { over: 'Marriage', title: 'Two people', lines: ['A good match.'] }
const PEOPLE = [{ name: 'Aom', born: '17 May 1988' }, { name: 'Ben' }]
const w = PICTURE_WORDS.en

describe('wrapText', () => {
  const byLetters = (s: string) => [...s].length
  it('breaks between words and loses nothing', () => {
    expect(wrapText('A good day for a wedding, they say.', 12, byLetters)).toEqual(['A good day', 'for a', 'wedding,', 'they say.'])
  })
  it('breaks Thai between words, never before a vowel or tone mark', () => {
    const text = 'วันนี้เหมาะกับการเริ่มเรื่องสำคัญ ทำได้เลยตั้งแต่เช้า'
    const lines = wrapText(text, 14, byLetters)
    expect(lines.length).toBeGreaterThan(2)
    expect(lines.join('').replace(/ /g, '')).toBe(text.replace(/ /g, ''))
    for (const l of lines) {
      expect(byLetters(l)).toBeLessThanOrEqual(14)
      expect(l).not.toMatch(/^\p{M}/u)
    }
  })
  it('cuts a word wider than the line, and keeps line breaks', () => {
    expect(wrapText('abcdefgh\nij', 3, byLetters)).toEqual(['abc', 'def', 'gh', 'ij'])
  })
})

describe('names and birthdays', () => {
  const titled = ([a, b]: string[]) => `${a} and ${b}`
  it('leaves the card alone until they are turned on', () => {
    expect(withPeople(CARD, PEOPLE, { names: false, birth: false }, w, titled)).toBe(CARD)
  })
  it('adds only what is turned on', () => {
    expect(withPeople(CARD, PEOPLE, { names: true, birth: false }, w, titled)).toEqual({ ...CARD, title: 'Aom and Ben', who: [] })
    expect(withPeople(CARD, PEOPLE, { names: false, birth: true }, w, titled)).toEqual({ ...CARD, who: ['17 May 1988'] })
    expect(withPeople(CARD, [PEOPLE[0]], { names: true, birth: true }, w).who).toEqual(['Aom: born 17 May 1988'])
    expect(withPeople(CARD, [PEOPLE[0]], { names: true, birth: false }, w).who).toEqual(['For Aom'])
  })
})

describe('the panel', () => {
  let root: Root
  let host: HTMLElement
  beforeEach(() => {
    ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
    drawn.cards = []
    host = document.body.appendChild(document.createElement('div'))
    root = createRoot(host)
    URL.createObjectURL = () => 'blob:x'
    URL.revokeObjectURL = () => {}
  })
  afterEach(async () => {
    await act(async () => root.unmount())
    host.remove()
    vi.unstubAllGlobals()
  })
  const button = (t: string) => [...host.querySelectorAll('button')].find((b) => b.textContent!.includes(t))
  const open = async () => {
    await act(async () => root.render(<SharePicture name="holy-moo-match" card={() => CARD} people={PEOPLE} />))
    await act(async () => button(w.open)!.click())
    await vi.waitFor(async () => {
      await act(async () => {})
      expect(host.querySelector('.pic-box img')).toBeTruthy()
    })
  }
  it('draws the picture with no names, and both switches off, each time it opens', async () => {
    await open()
    expect([...host.querySelectorAll('input')].map((i) => i.checked)).toEqual([false, false])
    expect(JSON.stringify(drawn.cards)).not.toMatch(/Aom|Ben|1988/)
    await act(async () => host.querySelector('input')!.click())
    await vi.waitFor(() => expect(JSON.stringify(drawn.cards.at(-1))).toContain('Aom'))
    await act(async () => (host.querySelector('.sheet-done') as HTMLElement).click())
    await act(async () => button(w.open)!.click())
    expect([...host.querySelectorAll('input')].map((i) => i.checked)).toEqual([false, false])
  })
  it('takes a picture with a name away at once when the name is unticked, so it can’t be saved', async () => {
    await open()
    const name = () => host.querySelector('input')!
    await act(async () => name().click())
    await vi.waitFor(() => expect(host.querySelector('.pic-box img')).toBeTruthy())
    // Straight after the tap, before the new picture is drawn.
    act(() => name().click())
    expect(host.querySelector('.pic-box')).toBeNull()
    await vi.waitFor(async () => {
      await act(async () => {})
      expect(host.querySelector('.pic-box img')).toBeTruthy()
    })
    expect(JSON.stringify(drawn.cards.at(-1))).not.toContain('Aom')
  })
  it('offers a share sheet where the browser has one for pictures, and a download everywhere', async () => {
    await open()
    expect(button(w.save)).toBeTruthy()
    expect(host.querySelector('.pic-buttons')!.children).toHaveLength(1)
    await act(async () => root.unmount())
    root = createRoot(host)
    const share = vi.fn<(d: { files: File[] }) => Promise<void>>(async () => {})
    Object.assign(navigator, { share, canShare: () => true })
    await open()
    await act(async () => (host.querySelector('.pic-buttons button') as HTMLElement).click())
    expect(share.mock.calls[0][0].files[0].name).toBe('holy-moo-match.png')
    Object.assign(navigator, { share: undefined, canShare: undefined })
  })
})
