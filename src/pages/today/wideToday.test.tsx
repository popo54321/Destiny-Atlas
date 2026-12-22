// @vitest-environment happy-dom
// Today on a computer (ROADMAP J21): the answer card (and the lucky colours) in a column beside
// the hours and the detail, with "Why?" open. On a phone the page is as J18 left it.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
vi.hoisted(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-15T05:00:00Z'))
})
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import TodayPage from './TodayPage.tsx'
import { _resetPeopleCache } from '../../people/people.ts'
import { _resetLensCache } from '../../shared/lens/lens.ts'

const PO = { name: 'Po', date: '1994-04-15', time: '09:31', timeUnknown: false, place: { name: 'Bangkok', country: 'Thailand', latitude: 13.75, longitude: 100.5, timeZone: 'Asia/Bangkok' }, manualZone: '', manualLongitude: '', manualLatitude: '', gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' }

type HappyWindow = { happyDOM: { setViewport: (v: { width: number; height: number }) => void } }
const resize = (width: number) => (window as unknown as HappyWindow).happyDOM.setViewport({ width, height: 900 })

let root: Root | null = null
let box: HTMLDivElement
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})
afterEach(() => {
  act(() => root?.unmount())
  root = null
  box?.remove()
  localStorage.clear()
  _resetLensCache()
  resize(390)
})

function show(width: number, lens: object) {
  resize(width)
  localStorage.setItem('bazi.lang.v1', 'en')
  localStorage.setItem('bazi.lens.v1', JSON.stringify(lens))
  localStorage.setItem('bazi.people.v1', JSON.stringify({ people: [{ id: 'po', form: PO, updated: '2026-12-01T00:00:00.000Z' }], activeId: 'po', meId: 'po' }))
  _resetPeopleCache()
  _resetLensCache()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(<TodayPage />))
}

describe('Today on a computer', () => {
  it('puts the answer card beside the hours and the detail, with "Why?" open', () => {
    show(1280, { lens: 'all', combine: true, chosen: true })
    const left = box.querySelector('.today-cols > .today-answer-col')!
    const right = box.querySelector('.today-cols > .today-detail-col')!
    expect(left.querySelector('.card.today-now')?.textContent).toContain('Today overall')
    expect(left.querySelector('.today-luck')).not.toBeNull()
    const why = right.querySelector<HTMLDetailsElement>('details.today-why')!
    expect(why.open).toBe(true)
    expect(why.textContent).toContain('All arts together through the day')
    // The choices still sit behind "Adjust", above the two columns.
    expect(box.querySelector('.today-cols .today-adjust')).toBeNull()
    expect(box.querySelector('.today-adjust')).not.toBeNull()
  })
  it('puts each art\'s own answer on the left when the arts are not combined', () => {
    show(1280, { lens: 'culture:chinese', combine: false, chosen: true })
    expect(box.querySelector('.today-answer-col .today-each')).not.toBeNull()
    expect(box.querySelector('.today-answer-col .lens-own')).not.toBeNull()
  })
  it('keeps the phone page as it was', () => {
    show(390, { lens: 'all', combine: true, chosen: true })
    expect(box.querySelector('.today-cols')).toBeNull()
    // The answer card, then the times to set out (J66).
    expect([...box.querySelectorAll('.today-page > .card')].map((x) => x.classList.contains('set-out'))).toEqual([false, true])
    expect(box.querySelector<HTMLDetailsElement>('.today-page > details.today-why')!.open).toBe(false)
  })
})
