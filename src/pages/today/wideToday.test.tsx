// @vitest-environment happy-dom
// Today on a computer (ROADMAP J21): the answer card (and the lucky colours) in a column beside
// the hours and the detail, with "Why?" open. On a phone the page is as J18 left it.
import { afterEach, describe, expect, it, vi } from 'vitest'
vi.hoisted(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-15T05:00:00Z'))
})
import { TEST_PERSON, box, draw, reset, savePeople } from '../../testing/page.tsx'
import TodayPage from './TodayPage.tsx'
import { _resetPeopleCache } from '../../people/people.ts'
import { _resetLensCache } from '../../shared/lens/lens.ts'

type HappyWindow = { happyDOM: { setViewport: (v: { width: number; height: number }) => void } }
const resize = (width: number) => (window as unknown as HappyWindow).happyDOM.setViewport({ width, height: 900 })

afterEach(() => {
  reset()
  resize(390)
})

function show(width: number, lens: object) {
  resize(width)
  localStorage.setItem('bazi.lang.v1', 'en')
  localStorage.setItem('bazi.lens.v1', JSON.stringify(lens))
  savePeople(TEST_PERSON)
  draw(<TodayPage />)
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
    expect(box.querySelector('.today-cols .adjust-btn')).toBeNull()
    expect(box.querySelector('.adjust-btn')).not.toBeNull()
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
