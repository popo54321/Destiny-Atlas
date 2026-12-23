// @vitest-environment happy-dom
// Korea's New Year fortune book on the Year ahead page (ROADMAP J45): who sees it, and that it
// answers in plain words before the old verse.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
vi.hoisted(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-22T05:00:00Z'))
})
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { addPerson, setActive } from '../../people/people.ts'
import { setLang } from '../../i18n/lang.ts'
import { setLens, type Lens } from '../../shared/lens/lens.ts'
import YearAheadPage from './YearAheadPage.tsx'

vi.mock('../../shared/useInSteps.ts', () => import('../../shared/atOnce.ts'))

let root: Root | null = null
let box: HTMLDivElement
beforeAll(async () => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  setActive(addPerson({ ...DEFAULT_FORM, name: 'Nid', date: '1990-05-15', time: '09:31' }))
  await import('../small/KoreanYearBook.tsx')
})
afterEach(() => {
  act(() => root?.unmount())
  root = null
  box?.remove()
  setLang('en')
  setLens('all')
})
async function show(lens: Lens, lang: 'en' | 'th' = 'en') {
  setLang(lang)
  setLens(lens)
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  await act(async () => root!.render(<YearAheadPage />))
}
const book = () => box.querySelector<HTMLDetailsElement>('details.ya-korean')

describe('Korea’s New Year fortune book', () => {
  it('is closed with everything chosen, and open when Korea is the only choice', async () => {
    await show('all')
    expect(book()!.open).toBe(false)
    act(() => root!.unmount())
    await show('culture:korean')
    expect(book()!.open).toBe(true)
    // 15 May 1990 in 2027 is verse 163.
    expect(book()!.textContent).toContain('Your verse for 2027')
    expect(book()!.textContent).toContain('the autumn fan is put away')
    expect(book()!.textContent).toContain('What to do with it')
  })
  it('stays away from a choice without Korea', async () => {
    await show('culture:thai')
    expect(book()).toBeNull()
  })
  it('changes year with a tap, and stops a year either side', async () => {
    await show('culture:korean')
    const [back, on] = [...book()!.querySelectorAll<HTMLButtonElement>('.year-pick button')]
    act(() => back.click())
    expect(book()!.textContent).toContain('Your verse for 2026')
    expect(back.disabled).toBe(true)
    act(() => on.click())
    act(() => on.click())
    expect(book()!.textContent).toContain('Your verse for 2028')
    expect(on.disabled).toBe(true)
  })
  it('speaks Thai, with Thai years', async () => {
    await show('culture:korean', 'th')
    expect(book()!.textContent).toContain('คำทำนายปี 2570')
    expect(book()!.textContent).toContain('ลองทำตามนี้')
  })
})
