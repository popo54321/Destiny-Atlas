// @vitest-environment happy-dom
// The plan on the house chart (J42): press a room and a square, by finger or keyboard alike, and it is
// saved with the home; Vastu and Japanese notes follow the choice of what to see; a condo's two readings.
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
vi.hoisted(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-22T05:00:00Z'))
})
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { computeChart } from '../../chart/engine/chart.ts'
import { _resetPeopleCache } from '../../people/people.ts'
import { _resetLensCache } from '../../shared/lens/lens.ts'
import FlyingStarsView from './FlyingStarsView.tsx'

const KEY = 'bazi.flyingstars.homes.v1'
const chart = computeChart({ date: { year: 1990, month: 6, day: 1 }, time: { hour: 9, minute: 0 }, timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, gender: 'female', useTrueSolarTime: false, ziHourRule: 'next-day' })
let root: Root | null = null
let box: HTMLDivElement
let me = ''

beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})
beforeEach(() => {
  localStorage.setItem('bazi.lang.v1', 'en')
  localStorage.setItem('bazi.people.v1', JSON.stringify({ people: [{ id: 'me', form: { name: 'Tester', date: '1990-06-01', time: '09:00', timeUnknown: false, place: null, gender: 'female' }, updated: '2026-12-01T00:00:00.000Z' }], activeId: 'me', meId: 'me' }))
  me = 'me'
})
afterEach(() => {
  act(() => root?.unmount())
  root = null
  box?.remove()
  localStorage.clear()
  _resetLensCache()
  _resetPeopleCache()
})

function show(home: object, lens = 'culture:chinese') {
  localStorage.setItem('bazi.lens.v1', JSON.stringify({ lens, combine: false, chosen: true }))
  localStorage.setItem(KEY, JSON.stringify({ [me]: [home] }))
  _resetPeopleCache()
  _resetLensCache()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(<FlyingStarsView chart={chart} />))
}
const old = { id: 'a', name: 'Old house', facing: 40, period: 8, year: 2010 }
const plan = () => box.querySelector('.fs-rooms')!
const press = (el: Element | undefined | null) => act(() => (el as HTMLElement).click())
const chip = (t: string) => [...box.querySelectorAll('.fs-room-picks button')].find((b) => b.textContent!.includes(t))
const square = (t: string) => [...box.querySelectorAll('.fs-plan button')].find((b) => b.getAttribute('aria-label')!.startsWith(t))
const saved = () => JSON.parse(localStorage.getItem(KEY)!)[me][0]

describe('your rooms on the plan', () => {
  it('opens a home saved before, saves a room in two presses, and takes it off again', () => {
    show(old)
    expect(saved()).toEqual(old)
    expect(box.querySelectorAll('.fs-plan button')).toHaveLength(9)
    press(chip('Kitchen'))
    press(square('South:'))
    expect(saved()).toEqual({ ...old, rooms: { S: ['kitchen'] }, updated: expect.any(String) })
    expect(plan().textContent).toContain('Kitchen in the south')
    expect(box.querySelector('[role=status]')!.textContent).toBe('Kitchen added: South.')
    expect(square('South:')!.getAttribute('aria-label')).toBe('South: Kitchen. Take off kitchen')
    press(square('South:'))
    expect(plan().textContent).not.toContain('Kitchen in the south')
  })
  it('uses real buttons, so the keyboard works, and leaves nothing to drag', () => {
    show(old)
    for (const b of box.querySelectorAll('.fs-plan > *, .fs-room-picks > *')) expect([b.tagName, b.hasAttribute('disabled'), b.hasAttribute('draggable')]).toEqual(['BUTTON', false, false])
  })
  it('shows Vastu and the Japanese note only when the choice of what to see has them', () => {
    const home = { ...old, rooms: { NE: ['toilet'] } }
    show(home, 'culture:chinese')
    expect(plan().textContent).not.toMatch(/Vastu|Japan/)
    act(() => root!.unmount())
    box.remove()
    show(home, 'all')
    expect(plan().textContent).toMatch(/Indian Vastu.*Japanese home lore.*鬼門/)
  })
  it('reads a condo from the balcony, asks for the entrance, then shows both', () => {
    show({ ...old, kind: 'condo' })
    expect(box.textContent).toContain('Press edit to add its direction')
    expect(box.textContent).toContain('What a renter can change')
    act(() => root!.unmount())
    box.remove()
    show({ ...old, kind: 'condo', entrance: 200 })
    expect(box.querySelector('.fs-fronts')!.textContent).toMatch(/By the balcony.*By the building’s entrance/)
  })
  it('keeps the rooms when the home is edited', () => {
    show({ ...old, rooms: { S: ['desk'] } })
    press([...box.querySelectorAll('button')].find((b) => b.textContent === 'edit'))
    press([...box.querySelectorAll('button')].find((b) => b.textContent === 'Condo or flat'))
    press([...box.querySelectorAll('button')].find((b) => b.textContent === 'Save'))
    expect(saved()).toEqual({ ...old, kind: 'condo', rooms: { S: ['desk'] }, updated: expect.any(String) })
  })
})

describe('condos, rented rooms and what is outside (J86)', () => {
  it('saves what is outside in two presses, and says what it means', () => {
    show(old)
    press([...box.querySelectorAll('button')].find((b) => b.textContent!.includes('Water or a wide road')))
    press([...box.querySelectorAll('.fs-around button')].find((b) => b.getAttribute('aria-label')!.startsWith('North:')))
    expect(saved().outside).toEqual({ N: 'water' })
    expect(box.textContent).toContain('water to the north is welcome for any building')
  })
  it('asks who else sleeps in the bed, and saves the person', () => {
    const people = JSON.parse(localStorage.getItem('bazi.people.v1')!)
    const form = people.people[0].form
    people.people.push({ id: 'qi', form: { ...form, name: 'Qi', date: '1995-03-03', gender: 'male', place: { name: 'Bangkok', latitude: 13.75, longitude: 100.5, timeZone: 'Asia/Bangkok' } }, updated: '2026-12-01T00:00:00.000Z' })
    localStorage.setItem('bazi.people.v1', JSON.stringify(people))
    show({ ...old, rooms: { S: ['bedroom'] } })
    const select = box.querySelector('.fs-bed select') as HTMLSelectElement
    act(() => {
      Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value')!.set!.call(select, 'qi')
      select.dispatchEvent(new Event('change', { bubbles: true }))
    })
    expect(saved().beds.S).toMatchObject({ id: 'qi', name: 'Qi' })
    expect(plan().textContent).toMatch(/good direction for (you|Qi)/)
  })
  it('leaves out what needs the owner once the home is rented, and offers fixes for one room', () => {
    show({ ...old, rent: true, studio: true })
    expect(box.textContent).toContain('What a renter can change')
    expect(box.textContent).not.toContain('Ask the owner first')
    expect(box.textContent).toContain('Bed, desk and stove in one room')
  })
})
