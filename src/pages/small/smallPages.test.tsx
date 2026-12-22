// @vitest-environment happy-dom
// The small arts on the Readings page (ROADMAP J44, J98): which choice of what to see shows which, and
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
async function open(cls: string): Promise<string> {
  const d = box.querySelector<HTMLDetailsElement>(`.${cls}`)!
  act(() => {
    d.open = true
    d.dispatchEvent(new Event('toggle'))
  })
  // The card is fetched on its own.
  for (let i = 0; i < 100 && d.querySelector('.fold-body') && !d.querySelector('.small-art'); i++) await act(() => new Promise((r) => setTimeout(r, 20)))
  return d.textContent!
}

describe('the seven numbers', () => {
  it('shows with Thai in the choice, answer first', async () => {
    show('culture:thai')
    const text = await open('read-seven')
    expect(text).toContain('What helps you')
    expect(text).toContain('What to take care over')
    expect(box.querySelector('.read-maya')).toBeNull()
  })
  it('holds the nine rows, and a picture without the name or birthday (J79)', async () => {
    show('culture:thai')
    await open('read-seven')
    await open('read-seven .small-art > .fold')
    expect([...box.querySelectorAll('.nine-rows tr')].map((r) => r.querySelectorAll('td').length)).toEqual(Array(9).fill(7))
    act(() => [...box.querySelectorAll('button')].find((b) => b.textContent!.includes('Share the nine rows'))!.click())
    const boxes = [...document.querySelectorAll<HTMLInputElement>('.pic-choices input')]
    expect(boxes.map((b) => b.checked)).toEqual([false, false])
  })
  it('stays away from a choice without Thai', () => {
    show('culture:chinese')
    expect(box.querySelector('.read-seven')).toBeNull()
  })
  it('reads in Thai without a jargon word up front', async () => {
    show('culture:thai', 'th')
    const text = await open('read-seven')
    expect(text).toContain('เรื่องที่ช่วยกัน')
    expect(text).not.toMatch(/หินะ|มรณะ|พยายะ/)
  })
})

describe('the Maya day', () => {
  it('shows with everything, and says whose tradition it is', async () => {
    show('all')
    const text = await open('read-maya')
    // 6,825 days before 21 December 2012, which was 4 Ajaw: 525 thirteens back is 4 again, and
    // 341 twenties and 5 days back is Men, Tz'ikin in K'iche'.
    expect(text).toContain('4 Tz’ikin')
    expect(text).toContain('daykeepers in Zunil, Guatemala')
    // What the name means comes first, the number and name after it.
    expect(text).toMatch(/^.*Your day: the bird4 Tz’ikin/)
    expect(text).not.toContain('is your day.')
    expect(text).toMatch(/Your day comes round again on \w+ \d+ \w+ 2027/)
  })
  it('says so when today is the person’s own day, and not the day before or after (J74)', async () => {
    const on = async (iso: string, lang: 'en' | 'th' = 'en') => {
      vi.setSystemTime(new Date(iso))
      show('all', lang)
      const text = await open('read-maya')
      act(() => root?.unmount())
      root = null
      box.remove()
      return text
    }
    expect(await on('2027-01-11T05:00:00Z')).toContain('Your day comes round again on Tuesday 12 January 2027.')
    const day = await on('2027-01-12T05:00:00Z')
    expect(day).toContain('Today, Tuesday 12 January 2027, is your day.')
    expect(day).toContain('The next one is Wednesday 29 September 2027.')
    expect(day).not.toContain('comes round again')
    expect(await on('2027-01-12T05:00:00Z', 'th')).toContain('วันนี้ วันอังคารที่ 12 มกราคม 2570 ตรงกับวันเกิดของคุณ')
    expect(await on('2027-01-13T05:00:00Z')).toContain('Your day comes round again on Wednesday 29 September 2027.')
  })
  it('says when a new round begins today, and leaves 2012 out', async () => {
    vi.setSystemTime(new Date('2027-03-09T05:00:00Z'))
    show('all')
    await open('read-maya')
    const text = await open('read-maya .maya-details')
    expect(text).toContain('Today is 8 B’atz’, when a new round of 260 days begins. The one after it begins on Wednesday 24 November 2027.')
    expect(text).toContain('18 January 2025 is 8 B’atz’')
    expect(text).not.toContain('2012')
  })
  it('reads in Thai', async () => {
    show('all', 'th')
    expect(await open('read-maya')).toContain('ชุมชนชาวมายา')
  })
})
