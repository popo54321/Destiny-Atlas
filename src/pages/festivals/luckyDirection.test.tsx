// @vitest-environment happy-dom
// The year's lucky direction (恵方, ROADMAP J91): the four directions by the last digit of the year,
// the arrow on the Setsubun page, with and without a phone's compass, and the calendar file.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { festivalById } from '../../sections/festivals/data.ts'
import { festivalDates } from '../../sections/festivals/dates.ts'
import { luckyDirection, turnTo } from '../../sections/festivals/luckyDirection.ts'
import { festivalEvents } from './calendarFile.ts'
import FestivalsPage from './FestivalsPage.tsx'
import { askFestival, clearFestivalAsk } from './handoff.ts'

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
  clearFestivalAsk()
  vi.unstubAllGlobals()
})
async function open(lang: 'en' | 'th', year = 2027) {
  localStorage.setItem('bazi.lang.v1', lang)
  askFestival({ id: 'setsubun', year })
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  await act(async () => root!.render(<FestivalsPage go={() => {}} tabs={[]} />))
}
const start = async () => {
  const b = box.querySelector<HTMLButtonElement>('.eho-go button')!
  await act(async () => b.click())
}
const point = async (alpha: number) => {
  const e = Object.assign(new Event('deviceorientationabsolute'), { alpha, beta: 0, gamma: 0, absolute: true })
  await act(async () => {
    window.dispatchEvent(e)
    await new Promise((r) => requestAnimationFrame(() => r(null)))
  })
}

describe('the lucky direction', () => {
  it('goes by the last digit of the year', () => {
    // media.jreast.co.jp/articles/2681
    expect(Array.from({ length: 10 }, (_, i) => luckyDirection(2020 + i).degrees)).toEqual([255, 165, 345, 165, 75, 255, 165, 345, 165, 75])
  })

  it('turns the short way round', () => {
    expect([turnTo(0, 345), turnTo(350, 75), turnTo(345, 345), turnTo(170, 345)]).toEqual([-15, 85, 0, 175])
  })

  it('shows 2027’s arrow in both languages', async () => {
    await open('en')
    expect(box.textContent).toContain('North-north-west')
    expect(box.querySelector('.eho-dial g')?.getAttribute('transform')).toBe('rotate(345 100 100)')
    act(() => root!.unmount())
    box.remove()
    await open('th')
    expect(box.textContent).toContain('ทิศเหนือค่อนไปทางตะวันตก')
    expect(box.textContent).toContain('ปี 2570')
  })

  it('turns with the phone, and says when to stop', async () => {
    vi.stubGlobal('ondeviceorientationabsolute', null)
    vi.stubGlobal('DeviceOrientationEvent', class {})
    await open('en')
    await start()
    await point(270) // facing 90°, east
    expect(box.querySelector('.eho-turn')?.textContent).toBe('Turn to the left')
    expect(box.querySelector('.eho-dial g')?.getAttribute('transform')).toBe('rotate(255 100 100)')
    for (let i = 0; i < 40; i++) await point(15) // facing 345°
    expect(box.querySelector('.eho-turn')?.textContent).toContain('This is it')
  })

  it('keeps the arrow on a device with no compass', async () => {
    vi.stubGlobal('DeviceOrientationEvent', undefined)
    await open('en')
    await start()
    expect(box.textContent).toContain('can’t tell the app where north is')
    expect(box.querySelector('.eho-dial')).toBeTruthy()
  })

  it('goes into the calendar file', () => {
    const f = festivalById('setsubun')!
    const [e] = festivalEvents([{ f, dates: festivalDates('setsubun', 2027) }], 'en')
    expect(e.date).toEqual({ year: 2027, month: 2, day: 3 })
    expect(e.description).toContain('The lucky direction to face in 2027: north-north-west.')
  })
})
