// @vitest-environment happy-dom
// Moles inside Signs (ROADMAP J44): every place is written in both languages, the two traditions stay
// apart, and nothing on the page frightens anyone or talks of removing a mole.
import { afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { setLang } from '../../i18n/lang.ts'
import { setLens } from '../../shared/lens/lens.ts'
import { MOLES, MOLE_SOURCES, nearestMole } from '../../sections/signs/moles.ts'
import SignsPage from './SignsPage.tsx'

let root: Root | null = null
let box: HTMLDivElement
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  window.scrollTo = () => {}
})
beforeEach(() => {
  setLang('en')
  setLens('all')
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(<SignsPage />))
})
afterEach(() => {
  act(() => root?.unmount())
  box.remove()
  setLang('en')
  setLens('all')
})
const tap = (label: string) => {
  const b = [...box.querySelectorAll('button')].find((x) => x.textContent!.trim() === label)
  expect(b, label).toBeTruthy()
  act(() => b!.click())
}
const readings = () => Object.fromEntries([...box.querySelectorAll('[data-tradition]')].map((x) => [x.getAttribute('data-tradition'), x.textContent!]))

describe('mole data', () => {
  const texts = MOLES.flatMap((m) => [m.thai, m.chinese].flatMap((r) => (r && r !== 'harsh' ? [r.text] : [])))
  it('has unique ids, both languages, and something from at least one tradition', () => {
    expect(new Set(MOLES.map((m) => m.id)).size).toBe(MOLES.length)
    for (const m of MOLES) {
      expect(m.thai || (m.chinese && m.chinese !== 'harsh'), m.id).toBeTruthy()
      expect(m.names.th).toMatch(/[ก-๙]/)
    }
    for (const t of texts) {
      expect(t.th).toMatch(/[ก-๙]/)
      expect(t.th, t.th).not.toMatch(/[A-Za-z,—]/)
    }
    for (const s of MOLE_SOURCES) expect(s.url).toMatch(/^https:\/\//)
  })
  it('says nothing of death, poverty or having a mole removed', () => {
    for (const t of texts) {
      expect(t.en).not.toMatch(/\b(die|death|dead|poor|poverty|widow|remove)/i)
      expect(t.th).not.toMatch(/ตาย|เสียชีวิต|ยากจน|ม่าย|เอาออก|ฆ่า/)
    }
    for (const m of MOLES) if (m.chinese && m.chinese !== 'harsh') expect(m.chinese.quote ?? '').not.toMatch(/死|贫|克|妨|丧/)
  })
  it('finds the nearest place to a tap', () => {
    for (const m of MOLES) expect(nearestMole(m.part, m.at[0] + 2, m.at[1] - 2).id).toBe(m.id)
  })
})

describe('the Moles shelf', () => {
  it('opens from the list of signs', () => {
    tap('Do you have a mole?Show where it is on a drawing, and see what Thai and Chinese belief say about it.')
    expect(box.textContent).toContain('Tap the spot nearest your mole')
  })
  it('answers from a button, Thai and Chinese apart, with the doctor line', () => {
    tap('Moles')
    expect(box.textContent).toContain('have a skin doctor look at it')
    tap('Cheek')
    expect(box.textContent).toContain('A mole here: cheek')
    expect(readings().thai).toContain('Likeable')
    expect(readings().chinese).toContain('cheekbone')
    tap('Ear')
    expect(readings().chinese).toContain('两耳轮上主聪慧')
    tap('Tip of the nose')
    expect(readings().chinese).toContain('left out')
    tap('Smile line')
    expect(readings().chinese).toContain('nothing on this place')
    tap('Body')
    tap('Knee')
    expect(readings().thai).toContain('travelling')
  })
  it('shows only the chosen tradition, with a way to see both', () => {
    act(() => setLens('culture:thai'))
    tap('Moles')
    tap('Cheek')
    expect(Object.keys(readings())).toEqual(['thai'])
    tap('Show all')
    expect(Object.keys(readings())).toEqual(['thai', 'chinese'])
  })
  it('reads in Thai', () => {
    act(() => setLang('th'))
    tap('ไฝ')
    tap('ใต้ตา')
    expect(box.textContent).toContain('ไฝที่ใต้ตา')
    expect(box.textContent).toContain('หมอผิวหนัง')
  })
})
