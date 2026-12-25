// @vitest-environment happy-dom
// "Which tradition do you follow most?" offers only what is chosen in "What to see" (Po, 25 December 2026).
import { act } from 'react'
import { afterEach, describe, expect, it } from 'vitest'
import { box, choose, clear, draw, reset } from '../../testing/page.tsx'
import { getLensState, lensArts, setLens } from '../lens/lens.ts'
import { followedIn, getTradition, setTradition, useTradition } from '../tradition.ts'
import { TraditionPicker } from './AgreeBlock.tsx'

afterEach(() => {
  act(() => setTradition(null))
  reset()
})

const options = () => [...box.querySelectorAll('option')].map((o) => o.textContent)
const Own = () => <i>{useTradition()[0] ?? 'none'}</i>

describe('the drop-down for the tradition followed most', () => {
  it('lists the chosen traditions and no others, in both languages', () => {
    choose('mix:chinese+korean', 'en', true)
    draw(<TraditionPicker lang="en" compact />)
    expect(options().map((o) => o!.split(' (')[0])).toEqual(['None: weigh them all the same', 'Chinese', 'Korean'])
    draw(<TraditionPicker lang="th" compact />)
    expect(options().map((o) => o!.split(' (')[0])).toEqual(['เชื่อทุกตำราเท่ากัน', 'จีน', 'เกาหลี'])
  })

  it('names only the chosen arts of a tradition', () => {
    choose('mix:art.bazi+thai', 'en', true)
    draw(<TraditionPicker lang="en" compact />)
    expect(options()[1]).toBe('Chinese (Bazi)')
    expect(options()[2]).toBe('Thai and Indian (Thai astrology)')
  })

  it('offers a later tradition once it is chosen', () => {
    choose('mix:thai+burmese', 'en', true)
    draw(<TraditionPicker lang="en" compact />)
    expect(options()).toHaveLength(3)
    expect(options()[2]).toMatch(/^Burmese/)
  })

  it.each(['culture:chinese', 'mix:thai+indian'])('is not there with one tradition chosen, nor its empty card (%s)', (lens) => {
    choose(lens, 'en', true)
    draw(<TraditionPicker lang="en" />)
    expect(box.innerHTML).toBe('')
  })

  it('a followed tradition stops counting while it is out of the choice, and comes back with it', () => {
    choose('mix:chinese+korean', 'en', true)
    act(() => setTradition('chinese'))
    draw(<><TraditionPicker lang="en" compact /><Own /></>)
    expect(box.querySelector('select')!.value).toBe('chinese')
    for (const lens of ['mix:thai+korean', 'culture:chinese'] as const) {
      act(() => setLens(lens))
      expect(box.querySelector('i')!.textContent).toBe('none')
      expect(box.querySelector('select')?.value ?? '').toBe('')
      expect(followedIn(lensArts(getLensState().lens))).toBeNull()
      expect(getTradition()).toBe('chinese')
    }
    act(() => setLens('mix:chinese+korean'))
    expect(box.querySelector('i')!.textContent).toBe('chinese')
    clear()
  })
})
