// @vitest-environment happy-dom
// The feng shui compass page (J9): the phone's compass on iPhone, typing the direction in when the
// device has none, the answer card, "Why?", saving to the Flying Stars homes, the note when the
// choice of what to see leaves out feng shui, Thai, and the way in from Lucky home.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
vi.hoisted(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-15T05:00:00Z'))
})
import { act, type ReactElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { homes } from '../../arts/flyingstars/homes.ts'
import CompassPage from './CompassPage.tsx'
import { COMPASS_WORLD } from '../../sections/compass/handle.ts'
import HousePage from '../house/HousePage.tsx'
import { _resetPeopleCache } from '../../people/people.ts'
import { _resetLensCache } from '../../shared/lens/lens.ts'
import type { CompassWindow } from '../../sections/compass/sensor.ts'

const place = { name: 'Bangkok', country: 'Thailand', latitude: 13.75, longitude: 100.5, timeZone: 'Asia/Bangkok' }
const form = { name: 'Po', date: '1994-04-15', time: '09:31', timeUnknown: false, place, manualZone: '', manualLongitude: '', manualLatitude: '', gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' }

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
  homes.forget()
  _resetLensCache()
})

function show(el: ReactElement, lang: 'en' | 'th' = 'en', lens = 'culture:chinese') {
  localStorage.setItem('bazi.lang.v1', lang)
  localStorage.setItem('bazi.lens.v1', JSON.stringify({ lens, combine: false, chosen: true }))
  localStorage.setItem('bazi.people.v1', JSON.stringify({ people: [{ id: 'po', form, updated: '2026-12-01T00:00:00.000Z' }], activeId: 'po', meId: 'po' }))
  _resetPeopleCache()
  _resetLensCache()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(el))
}
const button = (text: string) => {
  const b = [...box.querySelectorAll('button')].find((x) => x.textContent?.trim() === text) ?? [...box.querySelectorAll('button')].find((x) => x.textContent?.includes(text))
  if (!b) throw new Error(`no button “${text}”`)
  return b
}
const click = (text: string) => act(() => button(text).click())
const text = () => box.textContent ?? ''
const until = async (ok: () => boolean) => {
  for (let i = 0; i < 40 && !ok(); i++)
    await act(async () => {
      await new Promise((r) => setTimeout(r, 20))
    })
}
const pick = (index: number) =>
  act(() => {
    const s = box.querySelector<HTMLSelectElement>('.compass-typed select')!
    s.value = String(index)
    s.dispatchEvent(new Event('change', { bubbles: true }))
  })

/** A window with no compass (a computer), or an iPhone that asks first and then sends `webkitCompassHeading`. */
function fakeWindow(kind: 'none' | 'iphone') {
  const fns = new Set<(e: Event) => void>()
  const win: CompassWindow = {
    addEventListener: (_t, fn) => fns.add(fn),
    removeEventListener: (_t, fn) => fns.delete(fn),
    setTimeout: (fn, ms) => setTimeout(fn, ms),
    clearTimeout: (id) => clearTimeout(id as number),
    ...(kind === 'iphone' ? { DeviceOrientationEvent: { requestPermission: () => Promise.resolve('granted') } } : {}),
  }
  const fire = (heading: number) => act(() => fns.forEach((fn) => fn({ alpha: 0, beta: 2, gamma: 1, webkitCompassHeading: heading, webkitCompassAccuracy: 5 } as unknown as Event)))
  return { win, fire, listening: () => fns.size }
}

describe('the feng shui compass page', () => {
  it('falls back to typing on a device with no compass, then answers for a house that sits north', async () => {
    const f = fakeWindow('none')
    show(<CompassPage go={() => {}} tabs={[]} win={f.win} />)
    expect(text()).toContain('Which way does your house face?')
    expect(box.querySelector('.compass-typed')).toBeNull()
    click('Start the compass')
    expect(text()).toContain('This device has no compass the app can read')
    expect(box.querySelector('.compass-typed')).not.toBeNull()
    // Standing inside with the back to the door, pointing north 2 (子): the front faces south.
    click('The way the back faces')
    pick(1)
    expect(text()).toContain('The front faces south (180°) and the back faces north.')
    click('Use this direction')
    const card = box.querySelector('.compass-answer')!
    expect(card.querySelector('h3')?.textContent).toContain('Your house faces south (180°)')
    expect(card.textContent).toContain('For the front door, a desk and busy rooms, the best part is the north.')
    expect(card.textContent).toContain('For bedrooms and rest, the best part is the north.')
    expect(card.textContent).toContain('Keep the north-west calm')
    expect(card.textContent).toContain('For Po: this house is in the other group')
    expect(card.textContent).toContain('子山午向')
    // "Why?" holds the art's own star chart and the full reading.
    const why = box.querySelector<HTMLDetailsElement>('details.fold-main')!
    expect(why.querySelector('.fs-grid')).toBeNull()
    act(() => {
      why.open = true
      why.dispatchEvent(new Event('toggle'))
    })
    expect(why.querySelectorAll('.fs-grid .fs-cell')).toHaveLength(9)
    expect(why.querySelector('.reading')).not.toBeNull()
    click('Measure again')
    expect(box.querySelector('.compass-card')).not.toBeNull()
  })

  it('reads the iPhone compass after asking, and uses the direction it points', async () => {
    const f = fakeWindow('iphone')
    show(<CompassPage go={() => {}} tabs={[]} win={f.win} />)
    click('Start the compass')
    expect(text()).toContain('Choose Allow')
    await until(() => f.listening() > 0)
    f.fire(181)
    await until(() => text().includes('The phone points'))
    expect(text()).toContain('The phone points south 2, 181°')
    expect(text()).toContain('So the front faces south and the back faces north.')
    expect(box.querySelector('.compass-dial svg')).not.toBeNull()
    click('Use this direction')
    expect(box.querySelector('.compass-answer h3')?.textContent).toContain('Your house faces south (181°)')
    expect(f.listening()).toBe(0)
  })

  it('saves the house to the Flying Stars homes', () => {
    show(<CompassPage go={() => {}} tabs={[]} win={fakeWindow('none').win} />)
    click('Type the direction in')
    pick(13)
    click('Use this direction')
    click('Save to my homes')
    expect(text()).toContain('Saved as “Home (compass)”')
    const homes = JSON.parse(localStorage.getItem('bazi.flyingstars.homes.v1')!)
    expect(homes.po).toEqual([expect.objectContaining({ name: 'Home (compass)', facing: 180, period: 9 })])
    expect(button('Open my house chart')).toBeTruthy()
  })

  it('tells what other peoples say of the side the front faces, closed, and changes nothing above (J106)', async () => {
    show(<CompassPage go={() => {}} tabs={[]} win={fakeWindow('none').win} />)
    expect(text()).not.toContain('This direction in other traditions')
    click('Type the direction in')
    pick(13)
    click('Use this direction')
    const answer = box.querySelector('.compass-answer')!.textContent
    const fold = box.querySelector<HTMLDetailsElement>('details.world-fold')!
    expect(fold.textContent).toBe('This direction in other traditions')
    act(() => fold.querySelector('summary')!.click())
    await act(async () => void (await COMPASS_WORLD.load()))
    const rows = [...fold.querySelectorAll('.custom-fold > summary')].map((s) => s.textContent)
    expect(rows).toHaveLength(8)
    expect(rows.join(' ')).toContain('South: Brahma, red')
    expect(rows.join(' ')).toContain('South: Yama, god of justice')
    act(() => fold.querySelector<HTMLElement>('.custom-fold > summary')!.click())
    expect(fold.querySelector('.compass-sides')).not.toBeNull()
    expect(box.querySelector('.compass-answer')!.textContent).toBe(answer)
  })

  it('says when the choice of what to see leaves out feng shui', () => {
    show(<CompassPage go={() => {}} tabs={[]} />, 'en', 'culture:thai')
    expect(text()).toContain('outside what you chose to see (Thai)')
    act(() => root?.unmount())
    root = null
    show(<CompassPage go={() => {}} tabs={[]} />, 'en', 'culture:chinese')
    expect(text()).not.toContain('outside what you chose to see')
  })

  it('speaks Thai', () => {
    show(<CompassPage go={() => {}} tabs={[]} win={fakeWindow('none').win} />, 'th')
    click('เปิดเข็มทิศ')
    expect(text()).toContain('เครื่องนี้ไม่มีเข็มทิศ')
    pick(13)
    click('ใช้ทิศนี้')
    expect(box.querySelector('.compass-answer h3')?.textContent).toContain('บ้านของคุณหันไปทางใต้ (180°)')
    expect(box.querySelector('.compass-answer')?.textContent).toContain('เหมาะกับทิศเหนือของบ้านที่สุด')
    expect(text()).not.toMatch(/\b(the|front|back|door)\b/i)
  })

  it('opens from Lucky home', () => {
    const go = vi.fn()
    show(<HousePage go={go} tabs={[]} />)
    expect(text()).not.toContain('coming later')
    click('Use the compass')
    expect(go).toHaveBeenCalledWith('compass')
  })

  it('measures a condo from its balcony and saves it as one (J42)', () => {
    show(<CompassPage tabs={[]} go={() => {}} win={{} as CompassWindow} />)
    click('Adjust')
    click('Condo or flat')
    expect(text()).toContain('Stand at the balcony or the largest window')
    click('Type the direction in')
    click('Use this direction')
    expect(text()).toContain('Your condo faces south')
    click('Save to my homes')
    expect(JSON.parse(localStorage.getItem('bazi.flyingstars.homes.v1')!).po[0].kind).toBe('condo')
  })

  it('shows Vastu and Japanese tips on Lucky home only when chosen (J42)', () => {
    show(<HousePage tabs={[]} go={() => {}} />, 'en', 'culture:chinese')
    expect(text()).not.toMatch(/Vastu|Japanese home lore/)
    act(() => root!.unmount())
    box.remove()
    show(<HousePage tabs={[]} go={() => {}} />, 'en', 'culture:indian')
    expect(text()).toContain('A kitchen in the south-east')
    expect(text()).not.toContain('Japanese home lore')
  })
})
