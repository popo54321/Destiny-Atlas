// @vitest-environment happy-dom
// What the birthday year is about (ROADMAP J58) on Year ahead, in Print my year and by subject.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
vi.hoisted(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-22T05:00:00Z'))
})
import { act, type ReactNode } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { computeChart } from '../../chart/engine/chart.ts'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { addPerson, setActive } from '../../people/people.ts'
import { setLang } from '../../i18n/lang.ts'
import { lensArts, setLens, type Lens } from '../../shared/lens/lens.ts'
import { sectionText } from '../../shared/askai/sectionText.ts'
import SubjectView from '../readings/SubjectView.tsx'
import YearAheadPage from './YearAheadPage.tsx'

vi.mock('../../shared/useInSteps.ts', () => import('../../shared/atOnce.ts'))

let root: Root | null = null
let box: HTMLDivElement
let noTime = ''
let withTime = ''
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  const place = { name: 'Bangkok', country: 'Thailand', latitude: 13.75, longitude: 100.5, timeZone: 'Asia/Bangkok' }
  noTime = addPerson({ ...DEFAULT_FORM, name: 'No time', date: '1994-04-15', time: '12:00', timeUnknown: true, place })
  withTime = addPerson({ ...DEFAULT_FORM, name: 'Po', date: '1994-04-15', time: '09:31', timeUnknown: false, place })
})
afterEach(() => {
  act(() => root?.unmount())
  root = null
  box?.remove()
  setLang('en')
  setLens('all')
})
async function show(id: string, lens: Lens, node: ReactNode, lang: 'en' | 'th' = 'en') {
  setActive(id)
  setLang(lang)
  setLens(lens)
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  await act(async () => root!.render(node))
}
const card = () => box.querySelector<HTMLDetailsElement>('details.ya-art-years')
const text = () => card()!.textContent!

describe('the card on Year ahead', () => {
  it('is closed among nine arts, with the theme beside its name, and open when Western is the only culture', async () => {
    await show(withTime, 'all', <YearAheadPage />)
    expect(card()!.open).toBe(false)
    expect(card()!.querySelector('summary')!.textContent).toBe('What this birthday year is aboutWestern: travel and study')
    expect(text()).toContain('Neither replaces the other')
    act(() => root!.unmount())
    await show(withTime, 'culture:western', <YearAheadPage />)
    expect(card()!.open).toBe(true)
    expect(text()).toContain('Until 14 Apr 2027')
    expect(text()).toContain('Planet of the year: Saturn')
    expect(text()).toContain('From 15 Apr 2027: your work and your name')
    expect(text()).not.toContain('Neither replaces the other')
    // No mark, colour class or star.
    expect(card()!.querySelector('.ya-tone, .good, .hard')).toBeNull()
    // Ask AI on the card takes both years, folded away or not.
    expect(sectionText(card()!)).toMatch(/Planet of the year: Saturn[\s\S]*Planet of the year: Jupiter/)
  })
  it('speaks Thai, with the year in พ.ศ.', async () => {
    await show(withTime, 'culture:western', <YearAheadPage />, 'th')
    expect(text()).toContain('ปีนี้เรื่องไหนเด่น')
    expect(text()).toContain('ถึงวันที่ 14 เม.ย. 2570')
    expect(text()).toContain('ดาวเด่นของปี: ดาวเสาร์')
  })
  it('is on paper too, both years unfolded', async () => {
    await show(withTime, 'culture:western', <YearAheadPage />)
    act(() => box.querySelector<HTMLButtonElement>('.ya-print')!.click())
    const paper = box.querySelector('.print-year .ya-art-years')!
    expect(paper.querySelectorAll('h4')).toHaveLength(2)
    expect(paper.querySelector('details')).toBeNull()
  })
  it('is not there without a birth time, and one line says what the time would add', async () => {
    await show(noTime, 'culture:western', <YearAheadPage />)
    expect(card()).toBeNull()
    expect(box.querySelectorAll('.ya-month')).toHaveLength(12)
    expect(box.querySelector('.ya-silent')).toBeNull()
    expect(box.querySelector('.ya-how')!.textContent).toContain('what this year is about if you add your birth time and place')
  })
})

describe('health by subject', () => {
  const chart = (time: boolean) => computeChart({ date: { year: 1994, month: 4, day: 15 }, time: time ? { hour: 9, minute: 31 } : undefined, timeZone: 'Asia/Bangkok', longitude: 100.5, latitude: 13.75, gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' } as Parameters<typeof computeChart>[0])
  const health = async (lens: Lens, time = true) => {
    await show(time ? withTime : noTime, lens, <SubjectView chart={chart(time)} person={null} arts={lensArts(lens)} personId="x" onArts={() => {}} />)
    await act(async () => [...box.querySelectorAll<HTMLButtonElement>('.subject-chips button')].find((b) => b.textContent === 'Health')!.click())
  }
  it('gives Western a small card and no longer calls it silent', async () => {
    await health('all')
    const own = box.querySelector('[data-art="western"]')!
    expect(own.textContent).toContain('Your energy often comes from')
    expect(box.textContent).not.toMatch(/Western astrology has nothing/)
    act(() => root!.unmount())
    await health('art:western')
    expect(box.querySelectorAll('.subject-art')).toHaveLength(1)
    expect(box.querySelector('.subject-answer')!.textContent).not.toMatch(/another subject/i)
    expect(box.querySelector('.subject-doctor')).not.toBeNull()
  })
  it('stays silent without a birth time', async () => {
    await health('all', false)
    expect(box.querySelector('[data-art="western"]')).toBeNull()
  })
})
