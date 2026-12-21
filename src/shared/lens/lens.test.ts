// The app-wide choice of what to see (ROADMAP J16): which arts each choice holds, how it is
// saved, and where the pages' own filters start.
import { afterEach, describe, expect, it } from 'vitest'
import { ORDER } from '../../arts/base.ts'
import { pageChoice } from '../../pages/gooddays/choices.ts'
import { _resetLensCache, getLensState, isLens, lensArts, lensCulture, lensFamily, lensView, setCombine, setLens, startFilter, startLens } from './lens.ts'

const mem = new Map<string, string>()
globalThis.localStorage = {
  getItem: (k: string) => mem.get(k) ?? null,
  setItem: (k: string, v: string) => void mem.set(k, String(v)),
  removeItem: (k: string) => void mem.delete(k),
  clear: () => mem.clear(),
  key: (i: number) => [...mem.keys()][i] ?? null,
  get length() {
    return mem.size
  },
} as Storage

afterEach(() => {
  mem.clear()
  _resetLensCache()
})

describe('what each choice holds', () => {
  it('everything holds all nine arts', () => {
    expect(lensArts('all')).toEqual([...ORDER.culture])
  })
  it('a family holds its cultures’ arts', () => {
    expect(lensArts('family:east')).toEqual(['bazi', 'ziwei', 'flyingstars', 'ninestar', 'saju'])
    expect(lensArts('family:west')).toEqual(['western', 'numerology'])
  })
  it('a culture holds its own arts', () => {
    expect(lensArts('culture:thai')).toEqual(['thai'])
    expect(lensArts('culture:western')).toEqual(['western', 'numerology'])
    expect(lensArts('culture:indian')).toEqual(['vedic'])
  })
  it('one art holds only that art', () => {
    expect(lensArts('art:ziwei')).toEqual(['ziwei'])
    expect(lensCulture('art:ziwei')).toBe('chinese')
    expect(lensFamily('art:ziwei')).toBe('east')
  })
  it('knows a real choice from a made-up one', () => {
    expect(isLens('culture:thai')).toBe(true)
    expect(isLens('culture:mars')).toBe(false)
    expect(isLens('art:tarot')).toBe(false)
    expect(isLens(42)).toBe(false)
  })
})

describe('the combined verdict', () => {
  it('shows only when turned on and the choice holds more than one art', () => {
    expect(lensView({ lens: 'all', combine: false, chosen: true }).combined).toBe(false)
    expect(lensView({ lens: 'all', combine: true, chosen: true }).combined).toBe(true)
    expect(lensView({ lens: 'art:bazi', combine: true, chosen: true }).combined).toBe(false)
  })
})

describe('saving the choice', () => {
  it('starts Thai readers on Thai and everyone else on everything, before they choose', () => {
    expect(startLens('th')).toBe('culture:thai')
    expect(startLens('en')).toBe('all')
    expect(getLensState()).toEqual({ lens: 'all', combine: false, chosen: false })
  })
  it('keeps what was picked, and a bad saved value falls back to the start', () => {
    setLens('culture:korean')
    setCombine(true)
    _resetLensCache()
    expect(getLensState()).toEqual({ lens: 'culture:korean', combine: true, chosen: true })
    mem.set('bazi.lens.v1', JSON.stringify({ lens: 'culture:atlantis', combine: true }))
    _resetLensCache()
    expect(getLensState().lens).toBe('all')
  })
})

describe('where a page’s own filter starts', () => {
  it('is the chosen culture when the page offers it, else no filter', () => {
    expect(startFilter(['thai', 'chinese'] as const, 'culture:thai')).toBe('thai')
    expect(startFilter(['thai', 'chinese'] as const, 'art:bazi')).toBe('chinese')
    expect(startFilter(['thai', 'chinese'] as const, 'culture:western')).toBeNull()
    expect(startFilter(['thai', 'chinese'] as const, 'family:east')).toBeNull()
  })
})

describe('Good days inside the choice', () => {
  it('reads one art at a time unless the arts are combined', () => {
    expect(pageChoice('all', 'culture:western', false)).toBe('western')
    expect(pageChoice('all', 'culture:western', true)).toBe('all')
    expect(pageChoice('vedic', 'culture:western', true)).toBe('all')
    expect(pageChoice('numerology', 'culture:western', false)).toBe('numerology')
    expect(pageChoice('all', 'culture:thai', true)).toBe('thai')
    expect(pageChoice('group:east', 'all', true)).toBe('group:east')
    expect(pageChoice('group:east', 'all', false)).toBe('bazi')
  })
})
