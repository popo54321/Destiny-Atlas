// @vitest-environment happy-dom
// The small arts on the Readings page (ROADMAP J44): which choice of what to see shows which, and
// that they answer in plain words in both languages.
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { addPerson, setActive } from '../../people/people.ts'
import { setLang } from '../../i18n/lang.ts'
import { setLens, type Lens } from '../../shared/lens/lens.ts'
import ReadPage from '../readings/ReadPage.tsx'

let root: Root | null = null
let box: HTMLDivElement
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  window.scrollTo = () => {}
})
beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-12-22T05:00:00Z') })
  setActive(addPerson({ ...DEFAULT_FORM, name: 'Nid', date: '1994-04-15', time: '09:31' }))
})
afterEach(() => {
  act(() => root?.unmount())
  root = null
  box?.remove()
  vi.useRealTimers()
  setLang('en')
  setLens('all')
})
function show(lens: Lens, lang: 'en' | 'th' = 'en') {
  setLang(lang)
  setLens(lens)
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(<ReadPage onEdit={() => {}} />))
}
/** Opens a fold and gives back its text. */
function open(cls: string): string {
  const d = box.querySelector<HTMLDetailsElement>(`.${cls}`)!
  act(() => {
    d.open = true
    d.dispatchEvent(new Event('toggle'))
  })
  return d.textContent!
}

describe('the seven numbers', () => {
  it('shows with Thai in the choice, answer first', () => {
    show('culture:thai')
    const text = open('read-seven')
    expect(text).toContain('What helps you')
    expect(text).toContain('What to take care over')
    expect(box.querySelector('.read-maya')).toBeNull()
  })
  it('stays away from a choice without Thai', () => {
    show('culture:chinese')
    expect(box.querySelector('.read-seven')).toBeNull()
  })
  it('reads in Thai without a jargon word up front', () => {
    show('culture:thai', 'th')
    const text = open('read-seven')
    expect(text).toContain('เรื่องที่ช่วยกัน')
    expect(text).not.toMatch(/หินะ|มรณะ|พยายะ/)
  })
})

describe('the Maya day', () => {
  it('shows with everything, and says whose tradition it is', () => {
    show('all')
    const text = open('read-maya')
    // 6,825 days before 21 December 2012, which was 4 Ajaw: 525 thirteens back is 4 again, and
    // 341 twenties and 5 days back is Men, Tz'ikin in K'iche'.
    expect(text).toContain('4 Tz’ikin')
    expect(text).toContain('daykeepers in Zunil, Guatemala')
    expect(text).toMatch(/Your day comes round again on \w+ \d+ \w+ 2027/)
  })
  it('reads in Thai', () => {
    show('all', 'th')
    expect(open('read-maya')).toContain('ชุมชนชาวมายา')
  })
})
