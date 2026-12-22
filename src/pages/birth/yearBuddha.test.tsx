// @vitest-environment happy-dom
// The Buddha of the birth year by Japanese custom (守り本尊, ROADMAP J91) on Your birthday.
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { setLang } from '../../i18n/lang.ts'
import { addPerson, setActive } from '../../people/people.ts'
import { YEAR_BUDDHAS, japaneseAnimals } from '../../sections/birth/yearBuddha.ts'
import BirthdayPage from './BirthdayPage.tsx'

let root: Root | null = null
let box: HTMLDivElement
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  window.scrollTo = () => {}
})
afterEach(() => {
  act(() => root?.unmount())
  root = null
  box?.remove()
  setLang('en')
})
function show() {
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(<BirthdayPage go={() => {}} tabs={[]} />))
  return box.querySelector('.year-buddha')?.textContent ?? null
}
const born = (date: string) => setActive(addPerson({ ...DEFAULT_FORM, name: 'Nid', date, time: '12:00', timeUnknown: true }))

describe('the Buddha of the birth year', () => {
  it('has the eight figures of the sources', () => {
    expect([...'子丑寅卯辰巳午未申酉戌亥'].map((b) => YEAR_BUDDHAS[b as keyof typeof YEAR_BUDDHAS].local)).toEqual(['千手観音', '虚空蔵菩薩', '虚空蔵菩薩', '文殊菩薩', '普賢菩薩', '普賢菩薩', '勢至菩薩', '大日如来', '大日如来', '不動明王', '阿弥陀如来', '阿弥陀如来'])
  })
  it('counts from 1 January, and names the year before until the start of spring', () => {
    expect(japaneseAnimals({ year: 1990, month: 6, day: 1 })).toEqual({ own: '午', before: null })
    expect(japaneseAnimals({ year: 1990, month: 1, day: 1 })).toEqual({ own: '午', before: '巳' })
    // 立春 fell on 4 February 1990 in Japan.
    expect(japaneseAnimals({ year: 1990, month: 2, day: 3 }).before).toBe('巳')
    expect(japaneseAnimals({ year: 1990, month: 2, day: 4 }).before).toBeNull()
  })
  it('answers from the birth date, and only then', () => {
    expect(show()).toBeNull()
    act(() => root!.unmount())
    box.remove()
    born('1990-06-01')
    const text = show()!
    expect(text).toContain('Seishi')
    expect(text).not.toContain('some people count you')
  })
  it('says so when the year before has the same Buddha, or another', () => {
    born('1991-01-20') // Goat, or Horse
    expect(show()).toContain('the Horse, whose Buddha is Seishi')
    act(() => root!.unmount())
    box.remove()
    born('1992-01-20') // Monkey, or Goat
    expect(show()).toContain('the Goat, with the same Buddha')
  })
  it('reads in Thai', () => {
    setLang('th')
    born('1995-01-20') // Pig, or Dog
    const text = show()!
    expect(text).toContain('ปีกุน คือพระอมิตาภพุทธะ')
    expect(text).toContain('ปีหมูป่า')
    expect(text).toContain('นับเป็นปีจอ')
  })
})
