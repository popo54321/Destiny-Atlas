// @vitest-environment happy-dom
// Today, answer first (ROADMAP J18): one card answers, "Why?" holds the rest, and the choices
// (what for, whose hours, waking hours, which arts) sit in a panel behind "Adjust".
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
import { closeTopSheet } from '../../shared/sheet/sheetStack.ts'
import { KEYS } from '../../core/store/keys.ts'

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
  act(() => root!.render(<TodayPage />))
}
const button = (text: string) => [...box.querySelectorAll('button')].find((b) => b.textContent?.includes(text))!
const sheet = () => box.querySelector('.sheet')

describe('Today, answer first', () => {
  it('opens on one card, with the detail and the choices closed', () => {
    show('en', { lens: 'all', combine: true, chosen: true })
    // The answer first, then the times to set out (J66).
    const cards = box.querySelectorAll('.today-page > .card')
    expect(cards.length).toBe(2)
    expect(cards[1].classList.contains('set-out')).toBe(true)
    const card = cards[0]
    expect(card.classList.contains('today-now')).toBe(true)
    expect(card.textContent).toContain('Today overall')
    expect(card.querySelector('.today-advice')!.textContent).toContain('Any important matter')
    expect(card.querySelector('.today-best')!.textContent).toMatch(/\d\d:\d\d/)
    // "Why?" is closed and holds the topics, the hours together and every art.
    const why = box.querySelector<HTMLDetailsElement>('details.today-why')!
    expect(why.open).toBe(false)
    expect(why.querySelector('summary')!.textContent).toContain('Why?')
    for (const t of ['All arts together through the day', 'Right now in each art', 'Each art through the day']) expect(why.textContent).toContain(t)
    expect(why.querySelector('.agree-rows')).not.toBeNull()
    // The lucky colours fold up too, and no choice shows until Adjust is tapped.
    expect(box.querySelector<HTMLDetailsElement>('details.today-luck')!.open).toBe(false)
    expect([...box.querySelectorAll('select')].filter((s) => !s.closest('.today-why'))).toEqual([])
    expect(sheet()).toBeNull()
  })

  it('changes what the day is read for from the Adjust panel', () => {
    show('en', { lens: 'all', combine: true, chosen: true })
    expect(box.querySelector('.today-adjust-row')!.textContent).toContain('What for: Any important matter')
    act(() => button('Adjust').click())
    expect(sheet()!.getAttribute('role')).toBe('dialog')
    expect(sheet()!.textContent).toContain('Adjust the reading')
    const [purpose] = sheet()!.querySelectorAll('select')
    act(() => {
      purpose.value = 'wedding'
      purpose.dispatchEvent(new Event('change', { bubbles: true }))
    })
    expect(JSON.parse(localStorage.getItem(KEYS.today)!).purpose).toBe('wedding')
    act(() => button('Done').click())
    expect(sheet()).toBeNull()
    expect(box.querySelector('.today-adjust-row')!.textContent).toContain('Wedding')
    expect(box.querySelector('.today-advice')!.textContent).toContain('Wedding')
  })

  it('notes arts switched off, and closes the panel from the back button', () => {
    show('en', { lens: 'culture:western', combine: false, chosen: true })
    act(() => button('Adjust').click())
    act(() => button('Numerology').click())
    expect(box.querySelector('.today-adjust-row')!.textContent).toContain('1 art hidden')
    act(() => {
      expect(closeTopSheet()).toBe(true)
    })
    expect(sheet()).toBeNull()
    // Western alone is left, so it answers by itself.
    expect(box.querySelector('.today-now')).not.toBeNull()
  })

  it('lets each art answer on its own when the arts are not combined', () => {
    show('en', { lens: 'culture:western', combine: false, chosen: true })
    expect(box.querySelector('.today-now')).toBeNull()
    const lines = [...box.querySelectorAll('.today-each li')].map((li) => li.textContent)
    expect(lines).toHaveLength(2)
    expect(lines[0]).toContain('Western')
    expect(lines[1]).toContain('Numerology')
    expect(box.querySelector('.today-each h3')!.textContent).toBe('What each art says about today')
  })

  it('speaks Thai', () => {
    show('th', { lens: 'culture:thai', combine: false, chosen: true })
    expect(button('เปลี่ยนตัวเลือก')).toBeTruthy()
    expect(box.querySelector('.today-adjust-row')!.textContent).toContain('ดูวันสำหรับ:')
    expect(box.querySelector('.today-why summary')!.textContent).toContain('ทำไม')
    act(() => button('เปลี่ยนตัวเลือก').click())
    expect(sheet()!.textContent).toContain('เปลี่ยนตัวเลือก')
    expect(button('เสร็จ')).toBeTruthy()
  })
})
