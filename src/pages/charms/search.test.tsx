// @vitest-environment happy-dom
// The search of the Charms page (J103): charms and stones by name, look, wish and people, in both
// languages, the rest of the world's too, and the way from one list to the other.
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import CharmsPage from './CharmsPage.tsx'
import { searchBoth, searchEntries } from './search.ts'
import { stonePeople } from './filters.ts'
import { CHARMS } from '../../sections/charms/charmList.ts'
import type { Charm } from '../../sections/charms/charmTypes.ts'
import { STONES } from '../../sections/charms/data.ts'
import { CHARM_WORDS } from '../../sections/charms/searchWords.ts'
import { CHARMS_WORLD } from '../../sections/world.ts'
import { _resetLensCache } from '../../shared/lens/lens.ts'

const of = (c: Charm) => c.origins
const charms = (q: string) => searchEntries(CHARMS, q, of).found.map((c) => c.id)
const stones = (q: string) => searchEntries(STONES, q, stonePeople).found.map((s) => s.id)

describe('what a search finds', () => {
  it('has words of its own for every charm and stone, and none for anything else', () => {
    expect(Object.keys(CHARM_WORDS).sort()).toEqual([...CHARMS, ...STONES].map((x) => x.id).sort())
  })
  it.each([
    ['cat', 'maneki-neko'], ['lucky cat', 'maneki-neko'], ['แมวกวัก', 'maneki-neko'], ['evil eye', 'nazar'], ['สายตาอิจฉา', 'nazar'],
    ['red thread', 'yue-lao-thread'], ['แก้ชง', 'tai-sui-charm'], ['หาคู่', 'yue-lao-thread'], ['พระเครื่อง', 'buddha-amulet'], ['ท้าวเวสสุวรรณ', 'thao-wessuwan'],
  ])('“%s” gives %s among the first', (q, id) => expect(charms(q).slice(0, 5)).toContain(id))
  it('finds by people and by wish', () => {
    expect(charms('Korean').sort()).toEqual(CHARMS.filter((c) => c.origins.includes('korean')).map((c) => c.id).sort())
    expect(charms('ญี่ปุ่น')).toEqual(expect.arrayContaining(['omamori', 'ofuda']))
    for (const q of ['exam', 'สอบ']) expect(charms(q)).toEqual(expect.arrayContaining(CHARMS.filter((c) => c.uses.includes('study')).map((c) => c.id)))
  })
  it('finds stones the same way, and guesses a misspelt name', () => {
    expect(stones('lapis')).toEqual(['lapis-lazuli'])
    expect(stones('ตาแมว')).toContain('cats-eye')
    expect(searchEntries(STONES, 'amathyst', stonePeople)).toMatchObject({ found: [{ id: 'amethyst' }], meant: ['amethyst'] })
  })
  it('gives everything for nothing typed or for filler alone, and nothing for a word nobody has', () => {
    expect(charms(' ')).toHaveLength(CHARMS.length)
    expect(charms('lucky')).toHaveLength(CHARMS.length)
    expect(charms('xylophone')).toEqual([])
  })
  it('finds stones by colour', () => {
    for (const q of ['black stone', 'หินสีดำ']) expect(stones(q).sort(), q).toEqual(STONES.filter((s) => s.colours.includes('black')).map((s) => s.id).sort())
  })
  it('lets a whole name in the world’s list beat a part of it in the app’s own', () => {
    const far = [{ ...CHARMS[0], id: 'far', names: { en: 'Takrat', th: 'ธงม้าลม' } }]
    expect(searchBoth(CHARMS, far, 'ธงม้าลม', of)).toEqual({ own: [], world: far })
    expect(searchBoth(CHARMS, far, 'takrat', of)).toEqual({ own: [], world: far })
    expect(searchBoth(CHARMS, far, 'takrut', of).world).toEqual([])
  })
})

let root: Root | null = null
let box: HTMLDivElement
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  window.scrollTo = () => {}
})
afterEach(() => {
  act(() => root?.unmount())
  root = null
  box?.remove()
  localStorage.clear()
  _resetLensCache()
  CHARMS_WORLD._set()
})
function show(lens: string) {
  localStorage.setItem('bazi.lang.v1', 'en')
  localStorage.setItem('bazi.lens.v1', JSON.stringify({ lens, combine: false, chosen: true }))
  _resetLensCache()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(<CharmsPage />))
}
const type = (q: string) => {
  const input = box.querySelector<HTMLInputElement>('input[type=search]')!
  act(() => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, q)
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
}
const click = (text: string) => act(() => [...box.querySelectorAll('button')].find((x) => x.textContent?.includes(text))!.click())
const cards = () => [...box.querySelectorAll('.shelf-card strong')].map((x) => x.textContent)

describe('the search box', () => {
  it('narrows the charms, keeps the search when one is opened, and clears with everything else', () => {
    CHARMS_WORLD._set({})
    show('all')
    type('omamori')
    expect(cards()).toEqual(['Omamori, the shrine pouch'])
    click('Omamori')
    click('Back')
    expect(cards()).toEqual(['Omamori, the shrine pouch'])
    type('xylophone')
    expect(box.textContent).toContain('Nothing here about “xylophone”.')
    click('Show everything')
    expect(cards()).toHaveLength(CHARMS.length)
  })
  it('shows what matches the search and not the filter, and says so', () => {
    CHARMS_WORLD._set({})
    show('culture:thai')
    type('daruma')
    expect(cards()).toEqual(['Daruma doll'])
    expect(box.textContent).toContain('These match your search but not the filter you chose.')
  })
  it('leads to the stones when the word is a stone’s', () => {
    CHARMS_WORLD._set({})
    show('all')
    type('amethyst')
    click('See 1 stone for this search')
    expect(cards()).toEqual(['Amethyst'])
  })
  it('opens the rest of the world when the search finds something only there', () => {
    CHARMS_WORLD._set({ charms: [{ ...CHARMS[0], id: 'far', names: { en: 'Zebra stone', th: 'ทดลอง' }, origins: ['maltese'], search: ['quagga'] }] })
    show('culture:thai')
    type('quagga')
    expect(cards()).toEqual(['Zebra stone'])
  })
})
