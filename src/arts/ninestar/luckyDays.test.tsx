// @vitest-environment happy-dom
// The next strong days of the Japanese almanac (ROADMAP J91).
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { setLang } from '../../i18n/lang.ts'
import { LuckyDays } from './LuckyDays.tsx'
import { nextLuckyDays, type LuckyDay } from './luckyDays.ts'

const at = (d: LuckyDay) => `${d.date.year}-${d.date.month}-${d.date.day}`

describe('the strong days', () => {
  const year = nextLuckyDays({ year: 2027, month: 1, day: 1 }, 60).filter((d) => d.date.year === 2027)

  it('has every 天赦日 of 2027', () => {
    // docs/world-2026/core/japanese.md section 8; bestcalendar.jp/guides/kichijitsu/tenshobi-ichiryumanbaibi
    expect(year.filter((d) => d.signs[0] === '天赦日').map(at)).toEqual(['2027-2-28', '2027-4-29', '2027-5-15', '2027-7-14', '2027-9-26', '2027-12-11'])
  })
  it('leaves out a date when a bad day undoes it, unless it is a 天赦日', () => {
    for (const d of year) if (d.against.includes('不成就日') || d.against.includes('仏滅')) expect(d.signs, at(d)).toContain('天赦日')
    expect(year.find((d) => at(d) === '2027-2-28')!.against).toEqual(['仏滅'])
    expect(year.find((d) => at(d) === '2027-9-26')!.against).toEqual(['不成就日'])
  })
  it('wants two lucky days on one date, or one of the rare ones', () => {
    for (const d of year) expect(d.signs.length >= 2 || ['天赦日', '己巳の日'].includes(d.signs[0]), at(d)).toBe(true)
  })
  it('keeps the money days apart from the days to open a shop', () => {
    expect(year.find((d) => at(d) === '2027-2-19')).toMatchObject({ signs: ['己巳の日'], shop: false })
    expect(year.find((d) => at(d) === '2027-3-7')).toMatchObject({ signs: ['一粒万倍日', '大安'], shop: true })
  })
  it('counts today', () => {
    expect(at(nextLuckyDays({ year: 2026, month: 12, day: 27 }, 1)[0])).toBe('2026-12-27')
  })
})

describe('the list on the Calendar tab', () => {
  let root: Root
  let box: HTMLDivElement
  beforeAll(() => {
    ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  })
  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-12-22T05:00:00Z') })
    box = document.createElement('div')
    document.body.append(box)
    root = createRoot(box)
  })
  afterEach(() => {
    act(() => root.unmount())
    box.remove()
    vi.useRealTimers()
    setLang('en')
  })
  const open = () =>
    act(() => {
      const d = box.querySelector('details')!
      d.open = true
      d.dispatchEvent(new Event('toggle'))
    })

  it('opens to six dates with their reasons, and a tap opens the day', () => {
    const picked: string[] = []
    act(() => root.render(<LuckyDays onPick={(iso) => picked.push(iso)} />))
    expect(box.querySelectorAll('li').length).toBe(0)
    open()
    expect(box.querySelectorAll('li').length).toBe(6)
    expect(box.textContent).toContain('Sunday 27 December 2026')
    expect(box.textContent).toContain('choose another date for a wedding') // 28 February 2027
    act(() => box.querySelector<HTMLButtonElement>('li button')!.click())
    expect(picked).toEqual(['2026-12-27'])
  })
  it('reads in Thai', () => {
    setLang('th')
    act(() => root.render(<LuckyDays />))
    open()
    expect(box.textContent).toContain('วันอาทิตย์ที่ 27 ธันวาคม 2569')
    expect(box.querySelector('li button')).toBeNull()
  })
})
