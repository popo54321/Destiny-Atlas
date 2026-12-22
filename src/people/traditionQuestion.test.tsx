// @vitest-environment happy-dom
// Birth details asks "Which tradition do you follow most?" only while the arts are combined (J47), folds the
// birth-time choices, and the copy button under the Bazi chart speaks the reader's language.
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import ProfilePage from './ProfilePage.tsx'
import { CopyForClaudeButton } from '../arts/bazi/CopyForClaudeButton.tsx'
import { _resetLensCache } from '../shared/lens/lens.ts'
import { setLang, type Lang } from '../i18n/lang.ts'
import { DEFAULT_FORM } from '../chart/formState.ts'
import { _resetPeopleCache, addPerson, setActive } from './people.ts'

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
  _resetPeopleCache()
  setLang('en')
})
function show(ui: React.ReactNode, lang: Lang = 'en') {
  setLang(lang)
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(ui))
}

describe('Which tradition do you follow most?', () => {
  it.each([
    [{ lens: 'all', combine: true, chosen: true }, true],
    [{ lens: 'all', combine: false, chosen: true }, false],
    [{ lens: 'culture:korean', combine: true, chosen: true }, false],
  ])('%j: %s', (lens, asked) => {
    localStorage.setItem('bazi.lens.v1', JSON.stringify(lens))
    _resetLensCache()
    show(<ProfilePage onRead={() => {}} />)
    expect(box.querySelector('.agree-picker') !== null).toBe(asked)
  })
})

describe('the closed birth-time choices, in Thai', () => {
  it('say what a saved person has changed', () => {
    setActive(addPerson({ ...DEFAULT_FORM, name: 'Po', useTrueSolarTime: true, artTime: { ziweiZi: 'next-day', thaiDayStart: 'midnight' } }))
    show(<ProfilePage onRead={() => {}} />, 'th')
    const fold = box.querySelector<HTMLDetailsElement>('.time-fold')!
    expect(fold.open).toBe(false)
    expect(fold.querySelector('summary')!.textContent).toBe('วิธีนับเวลาเกิดเปลี่ยนไว้: นับตามดวงอาทิตย์ · จื่อเวยตั้งแยกไว้ · ดวงไทยขึ้นวันใหม่ตอนเที่ยงคืน')
  })
})

describe('the copy button', () => {
  it('is in the reader’s language', () => {
    show(<CopyForClaudeButton chart={null} />, 'th')
    expect(box.textContent).toBe('คัดลอกดวงนี้ไปให้ Claude')
  })
})
