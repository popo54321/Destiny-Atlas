// @vitest-environment happy-dom
import { act } from 'react'
import { box, redraw } from '../testing/page.tsx'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import PlaceSearch from './PlaceSearch.tsx'
import type { Place } from './engine/places.ts'
import { setLang } from '../i18n/lang.ts'

const asked: { query: string; answer: (found: Place[], offline?: boolean) => void }[] = []
vi.mock('./engine/places.ts', async (load) => ({ ...(await load<typeof import('./engine/places.ts')>()), searchPlaces: (query: string) => new Promise((done) => asked.push({ query, answer: (places, offline = false) => done({ places, offline }) })) }))

const LONDON: Place = { name: 'London', country: 'United Kingdom', latitude: 51.5, longitude: -0.13, timeZone: 'Europe/London' }
const picked = vi.fn()

beforeEach(() => {
  vi.useFakeTimers()
  asked.length = 0
  picked.mockClear()
  redraw(<PlaceSearch label="Town" placeholder="" onPick={picked} />)
})
afterEach(() => {
  vi.useRealTimers()
})

const type = (text: string) =>
  act(() => {
    const input = box.querySelector('input')!
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(input), 'value')!.set!.call(input, text)
    input.dispatchEvent(new Event('input', { bubbles: true }))
    vi.advanceTimersByTime(300)
  })
const answer = (i: number, found: Place[], offline?: boolean) => act(async () => asked[i].answer(found, offline))
const towns = () => box.querySelectorAll('.place-results button')
const searching = () => box.querySelector('div.muted.small') !== null

it('drops a late answer once the box is cleared', async () => {
  type('Lond')
  expect(searching()).toBe(true)
  type('')
  expect(searching()).toBe(false)
  await answer(0, [LONDON])
  expect(towns()).toHaveLength(0)
})

it('drops a newer search once a town is picked', async () => {
  type('Lond')
  await answer(0, [LONDON])
  type('Londo')
  act(() => (towns()[0] as HTMLElement).click())
  expect(picked).toHaveBeenCalledWith(LONDON)
  await answer(1, [LONDON])
  expect(towns()).toHaveLength(0)
})

it('keeps saying it is searching when an older search ends', async () => {
  type('Lond')
  type('Londo')
  await answer(0, [LONDON])
  expect(towns()).toHaveLength(0)
  expect(searching()).toBe(true)
  await answer(1, [LONDON])
  expect(towns()).toHaveLength(1)
  expect(searching()).toBe(false)
})

it('says so when no town is found, and which one is still in use', async () => {
  redraw(<PlaceSearch label="Town" placeholder="" using={LONDON} onPick={picked} />)
  const none = () => box.querySelector('.place-none')?.textContent
  type('Nowhere')
  expect(none()).toBeUndefined()
  await answer(0, [])
  expect(none()).toBe('We couldn’t find that town. Try the province, or a bigger town nearby. For now the app still uses London.')
  act(() => setLang('th'))
  expect(none()).toBe('ไม่เจอเมืองนี้ ลองพิมพ์ชื่อจังหวัด หรือเมืองใหญ่ที่อยู่ใกล้ๆ ตอนนี้แอปยังใช้ลอนดอนอยู่')
  act(() => setLang('en'))
  type('')
  expect(none()).toBeUndefined()
})

it('says when there is no internet, and still lists the towns the app knows', async () => {
  type('Lond')
  await answer(0, [LONDON], true)
  expect(box.textContent).toContain('No internet right now')
  expect(towns()).toHaveLength(1)
  type('Londo')
  await answer(1, [LONDON])
  expect(box.textContent).not.toContain('No internet')
})

it('tells a screen reader how many towns there are and which was picked, and keeps the focus in the form', async () => {
  const says = () => box.querySelector('.said-only[role=status]')!.textContent
  expect(says()).toBe('')
  type('Lond')
  expect(says()).toBe('Searching…')
  await answer(0, [LONDON])
  expect(says()).toBe('1 town found, in the list below.')
  act(() => (towns()[0] as HTMLElement).click())
  expect(says()).toBe('Picked London, United Kingdom.')
  expect(document.activeElement).toBe(box.querySelector('.said-only'))
})
