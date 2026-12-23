// @vitest-environment happy-dom
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import PlaceSearch from './PlaceSearch.tsx'
import type { Place } from './engine/places.ts'
import { setLang } from '../i18n/lang.ts'

const asked: { query: string; answer: (found: Place[], offline?: boolean) => void }[] = []
vi.mock('./engine/places.ts', async (load) => ({ ...(await load<typeof import('./engine/places.ts')>()), searchPlaces: (query: string) => new Promise((done) => asked.push({ query, answer: (places, offline = false) => done({ places, offline }) })) }))

const LONDON: Place = { name: 'London', country: 'United Kingdom', latitude: 51.5, longitude: -0.13, timeZone: 'Europe/London' }
let root: Root
let box: HTMLDivElement
const picked = vi.fn()

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  vi.useFakeTimers()
  asked.length = 0
  picked.mockClear()
  root = createRoot(document.body.appendChild((box = document.createElement('div'))))
  act(() => root.render(<PlaceSearch label="Town" placeholder="" onPick={picked} />))
})
afterEach(() => {
  act(() => root.unmount())
  box.remove()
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
  act(() => root.render(<PlaceSearch label="Town" placeholder="" using={LONDON} onPick={picked} />))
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
