// @vitest-environment happy-dom
// Lucky spots in Places to pray (J102): under a heading of their own, and their pages never speak of praying.
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { PRAY_WORLD } from '../../sections/world.ts'
import { _resetLensCache } from '../../shared/lens/lens.ts'
import PrayPage from './PrayPage.tsx'

let root: Root | null = null
let box: HTMLDivElement
beforeAll(async () => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  await PRAY_WORLD.load()
}, 60_000)
afterEach(() => {
  act(() => root?.unmount())
  box.remove()
  localStorage.clear()
  _resetLensCache()
})
function show(lens: string) {
  localStorage.setItem('bazi.lang.v1', 'en')
  localStorage.setItem('bazi.lens.v1', JSON.stringify({ lens, combine: false, chosen: true }))
  _resetLensCache()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(<PrayPage />))
}
const press = (text: string) => act(() => [...box.querySelectorAll('button')].find((b) => b.textContent!.includes(text))!.click())
const inList = (el: Element) => !el.closest('.world-fold')

describe('lucky spots', () => {
  it('stand under their own heading for someone who follows the West, and hold every statue and stone', () => {
    show('culture:western')
    const spots = [...box.querySelectorAll('.pray-spots')].filter(inList)
    expect(spots).toHaveLength(1)
    expect(spots[0].querySelector('h3')!.textContent).toBe('Lucky spots')
    expect(spots[0].textContent).toContain('Trevi Fountain')
    expect([...box.querySelectorAll('.shelf-card')].filter((c) => inList(c) && !c.closest('.pray-spots'))).toEqual([])
  })
  it('stay in the closed fold for a Thai reader', () => {
    show('culture:thai')
    expect([...box.querySelectorAll('.pray-spots')]).toEqual([])
    expect(box.querySelector<HTMLDetailsElement>('.world-fold')!.open).toBe(false)
  })
  it('have a page with the story and what to do, and no word of praying or of temples', () => {
    show('culture:western')
    press('The Charging Bull')
    const heads = [...box.querySelectorAll('h3, h4')].map((h) => h.textContent)
    expect(heads).toEqual(expect.arrayContaining(['The story', 'What to do there']))
    expect(box.textContent).not.toMatch(/pray|worship|temple/i)
  })
  it('give the ask-for-anything topic something for a Thai reader', () => {
    show('culture:thai')
    press('Ask for anything')
    expect([...box.querySelectorAll('.shelf-card')].filter(inList).map((c) => c.querySelector('strong')!.textContent)).toEqual(['Wat Phothi Somphon'])
  })
})
