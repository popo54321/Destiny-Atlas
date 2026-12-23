// @vitest-environment happy-dom
// Year ahead, answer first (ROADMAP J18): the year in one card, twelve months closed to a line to
// tap open, the start month and the arts behind "Adjust", and Print my year kept.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
vi.hoisted(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-15T05:00:00Z'))
})
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import YearAheadPage from './YearAheadPage.tsx'
import { _resetPeopleCache } from '../../people/people.ts'
import { _resetLensCache } from '../../shared/lens/lens.ts'

vi.mock('../../shared/useInSteps.ts', () => import('../../shared/atOnce.ts'))

const PO = { name: 'Po', date: '1994-04-15', time: '09:31', timeUnknown: false, place: { name: 'Bangkok', country: 'Thailand', latitude: 13.75, longitude: 100.5, timeZone: 'Asia/Bangkok' }, manualZone: '', manualLongitude: '', manualLatitude: '', gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' }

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
})

function show(lang: 'en' | 'th', lens: object) {
  localStorage.setItem('bazi.lang.v1', lang)
  localStorage.setItem('bazi.lens.v1', JSON.stringify(lens))
  localStorage.setItem('bazi.people.v1', JSON.stringify({ people: [{ id: 'po', form: PO, updated: '2026-12-01T00:00:00.000Z' }], activeId: 'po', meId: 'po' }))
  _resetPeopleCache()
  _resetLensCache()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(<YearAheadPage />))
}
const button = (text: string) => [...box.querySelectorAll('button')].find((b) => b.textContent?.includes(text))!
const months = () => [...box.querySelectorAll<HTMLDetailsElement>('details.ya-month')]

describe('Year ahead, answer first', () => {
  it('opens on the year in one card, with twelve closed months under it', () => {
    show('en', { lens: 'all', combine: true, chosen: true })
    const year = box.querySelector('.ya-year')!
    expect(year.textContent).toContain('Best months')
    expect(year.textContent).toContain('Months that need the most care')
    expect(year.querySelectorAll('.ya-cell')).toHaveLength(12)
    expect(year.textContent).toContain('Next date to note')
    expect(year.querySelector('button')!.textContent).toBe('Print my year')
    // The one main button on the screen.
    expect(box.querySelectorAll('.year-ahead button.btn:not(.secondary)')).toHaveLength(1)
    expect(months()).toHaveLength(12)
    expect(months().every((m) => !m.open)).toBe(true)
    const first = months()[0].querySelector('summary')!
    expect(first.textContent).toContain('December 2026')
    expect(first.querySelector('.ya-tone')).not.toBeNull()
    expect(first.querySelector('.ya-month-line')!.textContent).toMatch(/\w/)
    // Tapped open, a month shows its topics and every art's line.
    expect(months()[0].querySelector('.agree-rows')).not.toBeNull()
    expect(months()[0].querySelectorAll('.ya-arts li').length).toBeGreaterThan(3)
    // The dates and the marks fold up too.
    expect(box.querySelector<HTMLDetailsElement>('details.ya-dates')!.open).toBe(false)
    expect(box.querySelector<HTMLDetailsElement>('details.ya-key')!.open).toBe(false)
  })

  it('moves the start month and the arts into the Adjust panel', () => {
    show('en', { lens: 'all', combine: true, chosen: true })
    expect(box.querySelector('select')).toBeNull()
    expect(box.querySelector('.ya-adjust-row')!.textContent).toContain('12 months for Po, from December 2026')
    act(() => button('Adjust').click())
    const sheet = box.querySelector('.sheet')!
    expect(sheet.textContent).toContain('Adjust the year')
    const start = sheet.querySelector('select')!
    act(() => {
      start.value = start.options[1].value
      start.dispatchEvent(new Event('change', { bubbles: true }))
    })
    act(() => button('Done').click())
    expect(box.querySelector('.sheet')).toBeNull()
    expect(box.querySelector('.ya-adjust-row')!.textContent).toContain('from January 2027')
    expect(months()[0].querySelector('summary')!.textContent).toContain('January 2027')
  })

  it('lets each art speak for itself when the arts are not combined', () => {
    show('en', { lens: 'culture:western', combine: false, chosen: true })
    expect(box.querySelector('.lens-own')).not.toBeNull()
    const year = box.querySelector('.ya-year')!
    expect(year.textContent).toContain('What each art says about the year')
    expect(year.querySelector('.ya-strip')).toBeNull()
    expect(year.querySelectorAll('.ya-art-year li')).toHaveLength(2)
    expect(year.textContent).toContain('Says what each month is about')
    // No mark on a month: one coloured dot per art instead, named for screen readers.
    const head = months()[0].querySelector('summary')!
    expect(head.querySelector('.ya-tone')).toBeNull()
    expect(head.querySelectorAll('.ya-dot')).toHaveLength(2)
    expect(head.querySelector('.ya-sr')!.textContent).toContain('Western')
  })

  it('speaks Thai', () => {
    show('th', { lens: 'culture:thai', combine: false, chosen: true })
    expect(button('เปลี่ยนตัวเลือก')).toBeTruthy()
    expect(box.querySelector('.ya-adjust-row')!.textContent).toContain('12 เดือนของ Po')
    expect(button('พิมพ์ทั้งปี')).toBeTruthy()
    expect(box.querySelector('.ya-tap')!.textContent).toBe('กดเดือนเพื่อดูว่าแต่ละศาสตร์ว่าอย่างไร')
  })
})
