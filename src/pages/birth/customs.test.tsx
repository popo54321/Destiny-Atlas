// @vitest-environment happy-dom
// Other peoples' birthdays and ages on the two birth pages (ROADMAP J105).
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, type ReactElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { setLang } from '../../i18n/lang.ts'
import { addPerson, setActive, _resetPeopleCache } from '../../people/people.ts'
import { BIRTH_WORLD } from '../../sections/birth/handle.ts'
import { SMALL_ARTS } from '../../sections/small/registry.ts'
import { _resetFollowed, toggleFollow } from '../../shared/lens/customs.ts'
import { customsOf } from '../../shared/lens/customsOf.ts'
import { setLens } from '../../shared/lens/lens.ts'
import { peekPlaceAsk } from '../pray/handoff.ts'
import BirthdayPage from './BirthdayPage.tsx'
import ChongPage from './ChongPage.tsx'

let root: Root | null = null
let box: HTMLDivElement
const go = vi.fn()
const born = (date: string, time?: string) => setActive(addPerson({ ...DEFAULT_FORM, name: 'Nid', date, time: time ?? '12:00', timeUnknown: !time }))
beforeAll(async () => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  window.scrollTo = () => {}
  await BIRTH_WORLD.load()
})
beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-12-22T05:00:00Z') })
  localStorage.clear()
  _resetPeopleCache()
  _resetFollowed()
  setLang('en')
  setLens('culture:thai')
  go.mockClear()
})
afterEach(() => {
  act(() => root?.unmount())
  root = null
  box?.remove()
  vi.useRealTimers()
  setLang('en')
  setLens('all')
})
function show(el: ReactElement) {
  act(() => root?.unmount())
  box?.remove()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(el))
}
const birthday = () => show(<BirthdayPage go={go} tabs={[]} />)
const ages = () => {
  show(<ChongPage go={go} tabs={[]} />)
  const b = [...box.querySelectorAll('button')].find((x) => /^(Unlucky ages|เบญจเพส)$/.test(x.textContent!))
  act(() => b!.click())
}
/** Opens every fold with this title, then all the folds inside. */
function open(title: RegExp) {
  for (const at of [title, /./]) {
    for (let i = 0; i < 3; i++) {
      const top = [...box.querySelectorAll<HTMLDetailsElement>('details')].filter((d) => title.test(d.querySelector('summary')!.textContent!) || (at !== title && d.closest('details[data-t]')))
      act(() => {
        for (const d of top) {
          d.dataset.t = '1'
          if (!d.open) {
            d.open = true
            d.dispatchEvent(new Event('toggle'))
          }
        }
      })
    }
  }
}

describe('Your birthday', () => {
  it('adds one closed line for a Thai reader, under the Thai answer', () => {
    born('1990-08-15', '10:00')
    birthday()
    expect(box.textContent).toContain('Your birthday in other traditions')
    expect(box.textContent).toContain('From the rest of the world (4)')
    expect(box.textContent).not.toContain('peridot')
    expect(box.textContent!.indexOf('Your birthday in other traditions')).toBeGreaterThan(box.textContent!.indexOf('Your birth-year chedi'))
  })
  it('answers from the birth date and time', () => {
    born('1990-08-15', '10:00')
    birthday()
    open(/rest of the world/)
    expect(box.textContent).toContain('Wednesday before noon: the elephant with tusks')
    expect(box.textContent).toContain('August: peridot, spinel or sardonyx')
    expect(box.textContent).toContain('Lunar month 6: lotus')
    act(() => [...box.querySelectorAll<HTMLButtonElement>('.birth-custom .birth-place')][0].click())
    expect(go).toHaveBeenCalledWith('pray')
    expect(peekPlaceAsk()).toBe('shwedagon-pagoda')
  })
  it('gives both Wednesdays with no birth time', () => {
    born('1990-08-15')
    birthday()
    open(/rest of the world/)
    expect(box.textContent).toContain('It depends on the hour you were born:')
    expect(box.textContent).toContain('Wednesday from noon: the elephant without tusks')
  })
  it('shows a reader of another culture their own first', () => {
    born('1990-08-15', '10:00')
    setLens('culture:western')
    birthday()
    expect(box.textContent).toContain('August: gladiolus or poppy')
    expect(box.textContent!.indexOf('gladiolus or poppy')).toBeLessThan(box.textContent!.indexOf('Say the prayer'))
    expect(box.textContent).not.toContain('elephant with tusks')
  })
  it('shows a followed people’s in the page', () => {
    born('1990-08-15', '10:00')
    toggleFollow('burmese')
    birthday()
    expect(box.textContent).toContain('elephant with tusks')
    expect(box.textContent).toContain('From the rest of the world (3)')
  })
  it('says what the birthday ranking is, and gives the Nine Star year in its place', () => {
    born('1990-08-15', '10:00')
    birthday()
    open(/birthday ranking/)
    expect(box.querySelector('.birth-ranking')!.textContent).toContain('A Japanese fortune website makes it')
    expect(box.querySelector('.birth-ranking')!.textContent).toMatch(/2027: .+/)
    setLang('th')
    birthday()
    open(/อันดับวันเกิด/)
    expect(box.querySelector('.birth-ranking')!.textContent).toMatch(/ปี 2570: ทั้งปีเป็น/)
  })
})

describe('the ages page', () => {
  it('keeps the happy ages at the bottom of both halves', () => {
    born('1990-08-15', '10:00')
    show(<ChongPage go={go} tabs={[]} />)
    expect(box.querySelectorAll('.happy-ages')).toHaveLength(1)
    ages()
    expect(box.querySelectorAll('.happy-ages')).toHaveLength(1)
    open(/Ages to celebrate/)
    const text = box.querySelector('.happy-ages')!.textContent!
    expect(text).toContain('you turn 60 on 15 Aug 2050')
    for (const x of ['Japan: 60, 70, 77', 'Korea: a feast at 60', 'India: married again', 'Nepal: a chariot ride at 77', 'Denmark: cinnamon at 25']) expect(text).toContain(x)
  })
  it('folds the careful ages elsewhere for a Thai reader', () => {
    born('1990-08-15', '10:00')
    ages()
    expect(box.textContent).toContain('Thailand: going on 25')
    expect(box.textContent).not.toContain('own animal’s year now')
    open(/rest of the world/)
    expect(box.textContent).toContain('It is your own animal’s year now, until 5 Feb 2027.')
    expect(box.textContent).toContain('Your next three are 2028 to 2030.')
    expect(box.textContent).toContain('Age 35 to 41: a clear mind')
  })
  it('gives each culture its own, and sends India to Year ahead', () => {
    born('1990-08-15', '10:00')
    setLens('culture:chinese')
    ages()
    expect(box.textContent).toContain('It is your own animal’s year now')
    setLens('culture:indian')
    ages()
    act(() => [...box.querySelectorAll('button')].find((b) => b.textContent === 'Open Year ahead')!.click())
    expect(go).toHaveBeenCalledWith('year')
  })
  it('leads to Korea’s three careful years once the app has the card (J89), and not before', () => {
    born('1990-08-15', '10:00')
    setLens('culture:korean')
    ages()
    expect(box.textContent).toContain('Korea: ages that end in nine')
    expect(box.textContent!.includes('See your three careful years')).toBe(SMALL_ARTS.some((a) => a.id === 'careful-years'))
  })
  it('reads in Thai with nobody’s birth date', () => {
    setLang('th')
    ages()
    open(/อายุที่ฉลองกัน/)
    expect(box.textContent).toContain('เนปาล: นั่งรถแห่ตอนอายุ 77')
  })
})

it('counts the lists for the customs in “What to see”, each under its own tab', async () => {
  const of = await customsOf()
  expect(of.get('burmese')).toContain('birthday')
  expect(of.get('newar')).toEqual(['chong'])
})
