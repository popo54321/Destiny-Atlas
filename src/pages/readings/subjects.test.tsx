// @vitest-environment happy-dom
// Readings by subject (ROADMAP J37): five subjects, one answer when the arts are combined, each art on
// its own when they are not, only the arts chosen under "What to see", and every answer with its why.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import ReadPage from './ReadPage.tsx'
import { clearGoodDaysAsk, peekGoodDaysAsk } from '../gooddays/handoff.ts'
import { _resetPeopleCache } from '../../people/people.ts'
import { _resetLensCache } from '../../shared/lens/lens.ts'

const place = { name: 'Bangkok', country: 'Thailand', latitude: 13.75, longitude: 100.5, timeZone: 'Asia/Bangkok' }
let root: Root | null = null
let box: HTMLDivElement
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  window.scrollTo = () => {}
})
afterEach(() => {
  vi.useRealTimers()
  act(() => root?.unmount())
  root = null
  box?.remove()
  localStorage.clear()
  clearGoodDaysAsk()
  _resetLensCache()
})

function show(lang: 'en' | 'th', lens: object, timeUnknown = false) {
  vi.useFakeTimers({ now: new Date('2026-12-22T05:00:00Z') })
  localStorage.setItem('bazi.lang.v1', lang)
  localStorage.setItem('bazi.lens.v1', JSON.stringify(lens))
  const form = { name: 'A', date: '1994-04-15', time: '09:31', timeUnknown, place, manualZone: '', manualLongitude: '', manualLatitude: '', gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' }
  localStorage.setItem('bazi.people.v1', JSON.stringify({ people: [{ id: 'a', form, updated: '2026-12-01T00:00:00.000Z' }], activeId: 'a', meId: 'a' }))
  _resetPeopleCache()
  _resetLensCache()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(<ReadPage onEdit={() => {}} />))
}
const click = (text: string) => act(() => [...box.querySelectorAll<HTMLElement>('button, a')].find((b) => b.textContent?.trim() === text)!.click())
const months = () => act(() => void vi.advanceTimersByTime(50))
const arts = () => [...box.querySelectorAll('.subject-art')].map((a) => a.getAttribute('data-art'))
const answer = () => box.querySelector('.subject-answer')!.textContent!

describe('Readings by subject', () => {
  it('opens art by art, and switches to the five subjects and back', () => {
    show('en', { lens: 'culture:korean', combine: false, chosen: true })
    expect(box.querySelector('.subject-view')).toBeNull()
    click('By subject')
    expect([...box.querySelectorAll('.subject-chips button')].map((b) => b.textContent)).toEqual(['Love', 'Work', 'Money', 'Health', 'Family'])
    expect(box.querySelector('.group-page')).toBeNull()
    click('See the full readings, art by art')
    expect(box.querySelector('.group-page')).not.toBeNull()
  })

  it('gives one answer, with what to do and when, when the arts are combined', () => {
    show('en', { lens: 'all', combine: true, chosen: true })
    click('By subject')
    expect(answer()).toContain('What to do:')
    expect(answer()).toContain('Working out your months')
    months()
    expect(answer()).toMatch(/Better months|Months to take slowly|No month stands out/)
    expect(box.querySelector('.lens-own')).toBeNull()
    expect(arts()).toHaveLength(9)
    expect(box.querySelector('.subject-meet')!.textContent).toMatch(/agree|Who says what/)
    // Every art's answer has its reasons behind one tap.
    expect(box.querySelectorAll('.subject-art details.subject-why')).toHaveLength(9)
  })

  it('lets each art answer on its own when they are not combined', () => {
    show('en', { lens: 'all', combine: false, chosen: true })
    click('By subject')
    months()
    expect(box.querySelector('.lens-own')).not.toBeNull()
    expect(box.querySelector('.subject-head')).toBeNull()
    expect(box.querySelector('.subject-answer .subject-months')).toBeNull()
    expect(box.querySelector('.subject-art .subject-months')).not.toBeNull()
  })

  it('shows only the arts chosen, with numerology beside Thai as on the page by art', () => {
    show('th', { lens: 'culture:thai', combine: false, chosen: true })
    click('ดูทีละเรื่อง')
    expect(arts()).toEqual(['thai', 'numerology'])
    // Thai is the one art chosen, so there is nothing to combine and no offer to.
    expect(box.querySelector('.lens-own')).toBeNull()
    click('ครอบครัว')
    expect(arts()).toEqual(['thai'])
    expect(box.textContent).toContain('เลขศาสตร์ ไม่มีเรื่องนี้')
  })

  it('works with no birth time and says which art needs one', () => {
    show('en', { lens: 'culture:chinese', combine: false, chosen: true }, true)
    click('By subject')
    expect(arts()).not.toContain('ziwei')
    expect(box.textContent).toContain('needs a birth time for this subject')
  })

  it('ends health with one line on seeing a doctor', () => {
    show('en', { lens: 'all', combine: true, chosen: true })
    click('By subject')
    expect(answer()).not.toContain('see a doctor')
    click('Health')
    expect(answer()).toContain('see a doctor')
  })

  it('says that the good-day search for love is for couples', () => {
    show('en', { lens: 'art:thai', combine: false, chosen: true })
    click('By subject')
    click('For couples: find a good day to get engaged')
    expect(peekGoodDaysAsk()!.purpose).toBe('engagement')
  })

  it('sends Good days the subject’s purpose and leads to Year ahead', () => {
    show('en', { lens: 'art:thai', combine: false, chosen: true })
    click('By subject')
    months()
    // Thai rates every month since J36.
    expect(answer()).toMatch(/Better months: \w+ 20\d\d/)
    click('Family')
    expect(box.querySelector('.subject-links a')!.getAttribute('href')).toBe('#year')
    click('Find a good day: visiting parents or relatives')
    expect(peekGoodDaysAsk()).toEqual({ purpose: 'visitfamily', from: '2026-12-22', days: 30 })
  })

  it('says so when the chosen art does not rate the months', () => {
    show('en', { lens: 'art:flyingstars', combine: false, chosen: true })
    click('By subject')
    months()
    expect(answer()).toContain('do not rate the months')
  })
})
