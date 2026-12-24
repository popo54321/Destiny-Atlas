// @vitest-environment happy-dom
// Life at a glance and the flags at the top of Readings (Po, 24 December 2026).
import { act } from 'react'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { TEST_PERSON, box, draw, reset, savePeople } from '../../testing/page.tsx'
import ReadPage from './ReadPage.tsx'

vi.mock('../../shared/useInSteps.ts', () => import('../../shared/atOnce.ts'))

beforeAll(() => {
  window.scrollTo = () => {}
})
afterEach(reset)

function show(lang: 'en' | 'th', lens: object) {
  localStorage.setItem('bazi.lang.v1', lang)
  localStorage.setItem('bazi.lens.v1', JSON.stringify(lens))
  savePeople(TEST_PERSON)
  draw(<ReadPage onEdit={() => {}} />)
}
const rows = () => [...box.querySelectorAll<HTMLButtonElement>('.glance-row')]
const openFlags = () =>
  act(() => {
    const fold = box.querySelector<HTMLDetailsElement>('.read-flags')!
    fold.open = true
    fold.dispatchEvent(new Event('toggle'))
  })

describe('Life at a glance', () => {
  it('has a bar and a word for each part of life, and opens that part at a tap', () => {
    show('en', { lens: 'all', combine: true, chosen: true })
    expect(rows().map((r) => r.querySelector('.glance-name')!.textContent)).toEqual(['Love', 'Money', 'Work', 'Health', 'Family'])
    expect(rows().every((r) => /^(Good|Mixed|Needs care|Split)$/.test(r.querySelector('.glance-word')!.textContent!))).toBe(true)
    expect(box.querySelector('.life-glance')!.textContent).toContain('In short:')
    expect(box.querySelector('.glance-arts')).toBeNull()
    act(() => rows()[3].click())
    expect(box.querySelector('.subject-chips [aria-pressed="true"]')!.textContent).toBe('Health')
  })
  it('shows one art at a time when they are not combined', () => {
    show('en', { lens: 'culture:chinese', combine: false, chosen: true })
    const chips = [...box.querySelectorAll('.glance-arts button')]
    expect(chips.map((c) => c.textContent)).toEqual(['Bazi', 'Zi Wei Dou Shu'])
    // Bazi gives no mark for work, so there is no bar for it.
    expect(rows().map((r) => r.querySelector('.glance-name')!.textContent)).not.toContain('Work')
  })
  it('is not there for an art that marks nothing', () => {
    show('en', { lens: 'art:numerology', combine: false, chosen: true })
    expect(box.querySelector('.life-glance')).toBeNull()
    expect(box.querySelector('.read-flags')).not.toBeNull()
  })
})

describe('Green flags and red flags', () => {
  it('shows three of each once opened, with where each comes from', () => {
    show('en', { lens: 'all', combine: false, chosen: true })
    expect(box.querySelector('.flags')).toBeNull()
    openFlags()
    const [good, care] = box.querySelectorAll('.flags > section')
    expect(good.querySelectorAll('.flag.good')).toHaveLength(3)
    expect(care.querySelectorAll('.flag.care')).toHaveLength(3)
    expect(good.querySelector('small')!.textContent).toMatch(/^\S.*: /)
    expect(box.querySelector('.flags')!.textContent).toContain('Share my flags as a picture')
  })
  it('uses plain Thai names, not the dating slang', () => {
    show('th', { lens: 'all', combine: false, chosen: true })
    openFlags()
    const text = box.querySelector('.read-flags')!.textContent!
    expect(text).toContain('ข้อดี')
    expect(text).toContain('เรื่องที่ต้องระวัง')
    expect(text).not.toMatch(/ธงเขียว|ธงแดง/)
  })
  it('is not there for feng shui alone, which reads a home', () => {
    show('en', { lens: 'art:flyingstars', combine: false, chosen: true })
    expect(box.querySelector('.read-flags')).toBeNull()
  })
})
