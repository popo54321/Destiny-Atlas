// @vitest-environment happy-dom
// Good days for two people in the browser (ROADMAP J38): the days are read a few at a time so the
// page stays free, the answer comes when all are in, and each person's reasons name them.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
vi.hoisted(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-22T05:00:00Z'))
})
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { _resetPeopleCache } from '../../people/people.ts'
import { _resetLensCache, type Lens } from '../../shared/lens/lens.ts'
import { setLang } from '../../i18n/lang.ts'
import GoodDaysView from './GoodDaysView.tsx'
import { askGoodDays, clearGoodDaysAsk } from './handoff.ts'
import { inSlices } from './usePairDays.ts'

const place = { name: 'Bangkok', latitude: 13.75, longitude: 100.5, timeZone: 'Asia/Bangkok' }
const who = (id: string, name: string, date: string, gender: string) => ({ id, form: { name, date, time: '09:00', timeUnknown: false, place, manualZone: '', manualLongitude: '', manualLatitude: '', gender, useTrueSolarTime: false, ziHourRule: 'next-day' }, updated: '2026-12-01T00:00:00.000Z' })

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
  _resetPeopleCache()
  _resetLensCache()
  clearGoodDaysAsk()
  setLang('en')
})

function show(lang: 'en' | 'th', lens: Lens, days: number) {
  localStorage.setItem('bazi.people.v1', JSON.stringify({ people: [who('p1', 'Ann', '1991-03-04', 'female'), who('p2', 'Ben', '1990-09-12', 'male')], activeId: 'p1', meId: 'p1' }))
  localStorage.setItem('bazi.lens.v1', JSON.stringify({ lens, combine: false, chosen: true }))
  _resetPeopleCache()
  _resetLensCache()
  setLang(lang)
  askGoodDays({ purpose: 'wedding', from: '2027-01-01', days, with: 'p2' })
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(<GoodDaysView />))
}
const finish = async () => {
  for (let i = 0; i < 400 && box.querySelector('progress'); i++) await act(() => new Promise((r) => setTimeout(r, 5)))
  expect(box.querySelector('progress')).toBeNull()
}
const click = (text: string) => act(() => [...box.querySelectorAll<HTMLElement>('button, summary')].find((b) => b.textContent?.includes(text))!.click())

describe('reading days in slices', () => {
  it('stops for the page after each slice, runs every step in order, and stops when told', async () => {
    let now = 0
    const steps: number[] = []
    const slices: number[] = []
    await new Promise<void>((done) => {
      inSlices(5, (i) => { steps.push(i); now += 8 }, (n) => { slices.push(n); if (n === 5) done() }, () => now)
      expect(steps).toEqual([]) // nothing runs inside the render itself
    })
    expect(steps).toEqual([0, 1, 2, 3, 4])
    expect(slices).toEqual([2, 4, 5])
    let ran = 0
    inSlices(3, () => void ran++, () => {})()
    await new Promise((r) => setTimeout(r, 20))
    expect(ran).toBe(0)
  })
})

describe('Good days for two', () => {
  it('says it is working, then gives the best days for both', async () => {
    show('en', 'art:bazi', 60)
    expect(box.querySelector('[role=status]')?.textContent).toContain('Checking 60 days for both of you')
    expect(box.textContent).not.toContain('No day in these')
    await finish()
    for (const w of ['The best days for Ann and Ben', 'Good for both of you.', 'Good for one of you only']) expect(box.textContent).toContain(w)
    expect(box.textContent).toMatch(/Best hours for both: \d\d:\d\d–\d\d:\d\d|No daytime hours are good for both/)
  })

  it('names the person in every reason and hour, in English', async () => {
    show('en', 'art:bazi', 60)
    await finish()
    click('Every day, with the reasons')
    click('Show each person’s reasons')
    const said = [...box.querySelectorAll('.gd-pair-side, .gd-culture')].map((x) => x.textContent!)
    expect(said.length).toBeGreaterThan(5)
    for (const s of said) expect(s).not.toMatch(/\byou(r|rs)?\b/i)
    expect(said.join(' ')).toMatch(/(Ann|Ben)'s (own )?birth/)
  })

  it('names the person in every reason and hour, in Thai', async () => {
    show('th', 'art:thai', 60)
    await finish()
    expect(box.textContent).toContain('วันที่ดีที่สุดของ Ann และ Ben')
    click('ดูทุกวัน พร้อมเหตุผล')
    click('ดูเหตุผลและเวลาของแต่ละคน')
    const said = [...box.querySelectorAll('.gd-pair-side, .gd-culture')].map((x) => x.textContent!)
    expect(said.length).toBeGreaterThan(5)
    for (const s of said) expect(s).not.toMatch(/(?<!ขอบ)คุณ/)
    expect(said.join(' ')).toMatch(/ของ (Ann|Ben)/)
  })
})
