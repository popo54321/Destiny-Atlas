// @vitest-environment happy-dom
// The header's "What to see" button and the Today page following it (ROADMAP J16): a
// choice of one culture shows only its arts, and several arts give one combined answer
// only when the person combines them.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
vi.hoisted(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-15T05:00:00Z'))
})
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import TodayPage from '../../pages/today/TodayPage.tsx'
import LensSwitch, { LensWelcome } from './LensSwitch.tsx'
import { _resetFollowed, getFollowed } from './customs.ts'
import { LensChoices } from './LensPanel.tsx'
import { _resetLensCache, getLensState } from './lens.ts'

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
  _resetFollowed()
})

function show(ui: React.ReactNode, lens?: object) {
  localStorage.setItem('bazi.lang.v1', 'en')
  if (lens) localStorage.setItem('bazi.lens.v1', JSON.stringify(lens))
  _resetLensCache()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(ui))
}
const chips = () => [...box.querySelectorAll('.today-filter .person-chip')].map((b) => b.textContent)
const row = (label: string) => [...box.querySelectorAll<HTMLButtonElement>('button.lens-row')].find((b) => b.querySelector('b')!.textContent === label)!
const button = (text: string) => [...box.querySelectorAll('button')].find((b) => b.textContent?.includes(text))!

describe('Today follows the choice of what to see', () => {
  it('shows only the chosen culture’s arts', () => {
    show(<TodayPage />, { lens: 'culture:western', combine: false, chosen: true })
    // The art buttons sit in the panel behind "Adjust" (ROADMAP J18).
    expect(chips()).toEqual([])
    act(() => button('Adjust').click())
    expect(chips()).toEqual(['Western', 'Numerology'])
    expect(box.textContent).not.toContain('Almanac and Bazi')
  })
  it('gives Thai readers one answer, from Thai astrology', () => {
    show(<TodayPage />, { lens: 'culture:thai', combine: false, chosen: true })
    act(() => button('Adjust').click())
    expect(box.querySelector('.today-filter')).toBeNull()
    expect(box.querySelector('.today-now')).not.toBeNull()
  })
  it('gives no combined answer for several arts until the person combines them', () => {
    show(<TodayPage />, { lens: 'all', combine: false, chosen: true })
    expect(box.querySelector('.lens-own')).not.toBeNull()
    expect(box.querySelector('.today-now')).toBeNull()
    // Each art answers on its own, one line each, in the answer card (ROADMAP J18).
    expect(box.querySelectorAll('.today-each li').length).toBeGreaterThan(1)
    act(() => button('Combine them into one answer').click())
    expect(getLensState().combine).toBe(true)
    expect(box.querySelector('.today-now')).not.toBeNull()
    expect(box.querySelector('.today-each')).toBeNull()
    expect(box.querySelector('.lens-own')).toBeNull()
  })
  it('gives one art’s own answer, with no filter, when one art is chosen', () => {
    show(<TodayPage />, { lens: 'art:vedic', combine: false, chosen: true })
    expect(box.querySelector('.today-filter')).toBeNull()
    expect(box.querySelector('.today-now')).not.toBeNull()
  })
})

describe('the header button', () => {
  it('names the choice and changes it from its panel', () => {
    show(<LensSwitch />, { lens: 'all', combine: false, chosen: true })
    const pill = box.querySelector<HTMLButtonElement>('.lens-pill')!
    expect(pill.textContent).toContain('Everything')
    // The label is on the button itself, not only in its accessible name (J47).
    expect(pill.querySelector('.lens-pill-label')!.textContent).toContain('What to see')
    expect(pill.getAttribute('aria-label')).toBe('What to see: Everything')
    act(() => pill.click())
    expect(box.querySelector('[role="dialog"]')).not.toBeNull()
    expect(box.querySelectorAll('.lens-region ul')).toHaveLength(0)
    expect([...box.querySelectorAll('.lens-region-head b')].map((b) => b.textContent)).toEqual(['East Asia', 'South and South-East Asia', 'Tibet, Mongolia and Central Asia', 'The West'])
    act(() => button('East Asia').click())
    act(() => row('Korean').click())
    expect(getLensState()).toEqual({ lens: 'culture:korean', combine: false, chosen: true })
    expect(pill.textContent).toContain('Korean')
    // Korean has one art, so there is nothing to combine.
    expect(box.querySelector('.lens-combine')).toBeNull()
    expect(box.querySelector('.lens-bar [role="status"]')!.textContent).toBe('Korean: 1 art')
    expect(box.querySelector('.lens-mine')).toBeNull()
    expect(button('East Asia').textContent).toContain('1 of 3 on')
    act(() => row('All of East Asia').click())
    expect(getLensState().lens).toBe('mix:korean+chinese+japanese+art.sukuyo')
    expect(box.querySelector('.lens-combine')).not.toBeNull()
    // Anything can be added to it, and a second tap takes it off.
    act(() => button('The West').click())
    act(() => row('Western').click())
    expect(getLensState().lens).toBe('mix:korean+chinese+japanese+art.sukuyo+western')
    expect(pill.textContent).toContain('+ 4 more')
    expect(row('Western').getAttribute('aria-pressed')).toBe('true')
    act(() => row('Western').click())
    expect(getLensState().lens).toBe('mix:korean+chinese+japanese+art.sukuyo')
    expect(row('Western').getAttribute('aria-pressed')).toBe('false')
    // Korean comes off from "Your choice" too, with no hunting for its region.
    act(() => box.querySelector<HTMLButtonElement>('[aria-label="Take off Korean"]')!.click())
    expect(getLensState().lens).toBe('mix:chinese+japanese+art.sukuyo')
    act(() => button('Done').click())
    expect(box.querySelector('[role="dialog"]')).toBeNull()
  })
  it('opens on what is chosen, and a culture’s arts are behind its arrow', () => {
    show(<LensSwitch />, { lens: 'mix:thai+art.numerology', combine: false, chosen: true })
    act(() => box.querySelector<HTMLButtonElement>('.lens-pill')!.click())
    expect([...box.querySelectorAll('.lens-region-head')].map((b) => b.getAttribute('aria-expanded'))).toEqual(['false', 'true', 'false', 'true'])
    // One art of two: the culture is half ticked and its arts are open.
    expect(row('Western').getAttribute('aria-pressed')).toBe('mixed')
    expect(row('Numerology').getAttribute('aria-pressed')).toBe('true')
    act(() => box.querySelector<HTMLButtonElement>('[aria-label="Take off Western"]')!.click())
    expect(getLensState().lens).toBe('culture:thai')
    act(() => row('Western').click())
    expect(getLensState().lens).toBe('mix:thai+western')
    act(() => row('Numerology').click())
    expect(getLensState().lens).toBe('mix:thai+art.numerology')
  })
  it('unticks every people followed for its customs at once, and can undo it (Po, 23 December 2026)', async () => {
    localStorage.setItem('bazi.customs.v1', JSON.stringify(['japanese', 'korean', 'indian']))
    _resetFollowed()
    show(<LensChoices lang="en" />, { lens: 'culture:thai', combine: false, chosen: true })
    await act(async () => {
      const fold = box.querySelector<HTMLDetailsElement>('.lens-customs-fold')!
      fold.open = true
      fold.dispatchEvent(new Event('toggle'))
    })
    const bar = () => box.querySelector('.lens-clear')
    expect(bar()!.textContent).toBe('You ticked 3Untick all')
    act(() => button('Untick all').click())
    expect(getFollowed()).toEqual([])
    expect(JSON.parse(localStorage.getItem('bazi.customs.v1')!)).toEqual([])
    expect(row('Japanese').getAttribute('aria-pressed')).toBe('false')
    // The fortune choice is not touched.
    expect(getLensState().lens).toBe('culture:thai')
    act(() => button('Undo').click())
    expect(getFollowed()).toEqual(['japanese', 'korean', 'indian'])
    // Ticking something after clearing starts a new list.
    act(() => button('Untick all').click())
    act(() => row('Korean').click())
    expect(bar()!.textContent).toBe('You ticked 1Untick all')
  })
  it('goes from many traditions back to one with a tap', () => {
    show(<LensChoices lang="en" />, { lens: 'mix:chinese+thai+western', combine: false, chosen: true })
    act(() => button('Keep only Chinese').click())
    expect(getLensState().lens).toBe('culture:chinese')
    expect(box.querySelector('.lens-mine')).toBeNull()
    act(() => root!.unmount())
    root = null
    show(<LensChoices lang="th" />, { lens: 'mix:chinese+thai+western', combine: false, chosen: true })
    act(() => button('เหลือแค่ไทย').click())
    expect(getLensState().lens).toBe('culture:thai')
  })
  it('asks once on first launch, in English', () => {
    show(<><LensSwitch /><LensWelcome /></>)
    expect(box.textContent).toContain('Which tradition do you follow?')
    // "More ways to choose" opens the header's own panel, which stays open after the first tick.
    act(() => button('More ways to choose').click())
    act(() => button('Done').click())
    expect(box.querySelector('[role="dialog"]')).toBeNull()
    act(() => button('Show me everything for now').click())
    // Someone who starts now gets every art, and later ones as they come.
    expect(getLensState()).toEqual({ lens: 'world', combine: false, chosen: true })
    expect(box.querySelector('.lens-welcome')).toBeNull()
  })
})
