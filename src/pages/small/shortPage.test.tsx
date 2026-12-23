// @vitest-environment happy-dom
// The Short readings page (ROADMAP J98): all the small arts whatever is chosen, what a newcomer sees,
// an art that needs no birth details, and a card that can't be fetched.
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, type ReactElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { setLang } from '../../i18n/lang.ts'
import { _resetPeopleCache, addPerson, setActive } from '../../people/people.ts'
import { SMALL_ARTS, type SmallArt } from '../../sections/small/registry.ts'
import { _resetFollowed, setFollowed } from '../../shared/lens/customs.ts'
import { setLens } from '../../shared/lens/lens.ts'
import ReadPage from '../readings/ReadPage.tsx'
import YearAheadPage from '../yearahead/YearAheadPage.tsx'
import ShortPage from './ShortPage.tsx'

vi.mock('../../shared/useInSteps.ts', () => import('../../shared/atOnce.ts'))

let root: Root | null = null
let box: HTMLDivElement
const go = vi.fn()
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  window.scrollTo = () => {}
})
beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-12-22T05:00:00Z') })
  localStorage.clear()
  _resetPeopleCache()
  _resetFollowed()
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
const nid = (more = {}) => setActive(addPerson({ ...DEFAULT_FORM, name: 'Nid', date: '1994-04-15', time: '09:31', ...more }))
function draw(page: ReactElement) {
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(page))
}
const show = (list?: readonly SmallArt[]) => draw(<ShortPage go={go} list={list} />)
const folds = () => [...box.querySelectorAll<HTMLDetailsElement>('.short-part > details')]
/** Follows every people with a small art, so that all of them stand in the page. */
const everybody = () => act(() => setFollowed(SMALL_ARTS.map((a) => a.origin)))
const wait = async (ok: () => boolean) => {
  for (let i = 0; i < 100 && !ok(); i++) await act(() => new Promise((r) => setTimeout(r, 20)))
}
async function open(i: number): Promise<string> {
  const d = folds()[i]
  act(() => {
    d.open = true
    d.dispatchEvent(new Event('toggle'))
  })
  await wait(() => d.querySelector('.small-art, [role=alert], a') !== null)
  return d.textContent!
}
const headings = () => [...box.querySelectorAll('h3')].map((h) => h.textContent)

describe('the Short readings page', () => {
  const graph = 'Thai life graph'
  const weekdays = 'The Thai year’s lucky and unlucky weekdays'
  it.each([
    ['culture:thai', ['Thai seven numbers', graph, weekdays]],
    ['culture:chinese', []],
    ['art:saju', ['Korea’s New Year fortune book', 'Korea’s three careful years']],
    ['all', ['Thai seven numbers', graph, 'Korea’s New Year fortune book', 'Korea’s three careful years', weekdays]],
  ] as const)('with %s shows the person’s own, and the rest in the line at the end (J124)', (lens, own) => {
    nid()
    setLens(lens)
    show()
    expect(folds().map((f) => f.querySelector('.fold-title')?.textContent)).toEqual([...own, `From the rest of the world (${SMALL_ARTS.length - own.length})`])
  })
  it('has every small art for someone who follows all their peoples, in the order of the questions', () => {
    nid()
    everybody()
    show()
    expect(folds().map((f) => f.querySelector('.fold-title')?.textContent)).toEqual([
      'Thai seven numbers', 'Maya day count (Cholq’ij)', graph, 'The medieval moon book', 'The Moon when you were born', 'The Turkic animal year', 'The Akan birth weekday', 'Your day in the Aztec day count',
      'Today in the medieval moon book', 'Good days in an old Greek poem', 'Medieval Europe’s unlucky dates', 'Today in the Maya day count', 'Today’s name in the Zoroastrian calendar', 'First sight of the new moon', 'The nine-day count of Bénin', 'The nights of the moon in Hawaiʻi', 'The old Chechen and Ingush week', 'The ancient Egyptian book of days', 'Babylonian lucky days', 'The Eight Stars',
      'Korea’s New Year fortune book', 'The Maya year, the same for everyone', 'Korea’s three careful years', weekdays, 'The eight Mongolian seats',
    ])
    expect(headings()).toEqual(['Your birth', 'Today', 'Your year'])
  })
  it('says whose art each is before the reading', async () => {
    everybody()
    nid()
    show()
    expect(await open(0)).toMatch(/Thai tradition\. Uses your birth date\..*What helps you/)
    expect(await open(1)).toMatch(/Maya tradition\. Uses your birth date\..*Your day: the bird/)
    expect(await open(folds().findIndex((f) => f.textContent!.includes('Korea’s New Year fortune book')))).toMatch(/Korean tradition\. Uses your birth date\..*Your verse for 2027/)
  })
  it('reads in Thai', async () => {
    everybody()
    nid()
    setLang('th')
    show()
    expect(headings()).toEqual(['ดูจากวันเกิด', 'ดูของวันนี้', 'ดูทั้งปี'])
    expect(await open(1)).toMatch(/ที่มา: ชาวมายา · ดูจากวันเกิด.*วันของคุณ/)
  })
  it('asks a newcomer for the birth date, and still names every reading', async () => {
    everybody()
    show()
    expect(folds()).toHaveLength(SMALL_ARTS.length)
    expect(await open(1)).toContain('This one needs your birth date.')
    act(() => box.querySelector<HTMLButtonElement>('.card .btn')!.click())
    expect(go).toHaveBeenCalledWith('people')
  })
  it('shows a card that needs no birth details to a newcomer, under Today', async () => {
    show([{ ...SMALL_ARTS[0], id: 'night', answers: 'today', needs: [], load: async () => () => <p className="small-art">A calm night</p> }])
    expect(headings()).toContain('Today')
    expect(await open(0)).toMatch(/No birth details needed\.A calm night/)
  })
  it('asks for the time only where a card needs it', async () => {
    everybody()
    nid({ timeUnknown: true })
    show([SMALL_ARTS[0], { ...SMALL_ARTS[1], needs: ['date', 'time'] }])
    expect(await open(0)).toContain('What helps you')
    expect(await open(1)).toContain('This one needs your birth date and birth time.')
  })
  it('says so when a card can’t be fetched, and fetches it on the next try', async () => {
    nid()
    let up = false
    show([{ ...SMALL_ARTS[0], load: async () => (up ? () => <p className="small-art">Here now</p> : Promise.reject(new Error('offline'))) }])
    expect(await open(0)).toContain('hasn’t downloaded this reading yet')
    up = true
    act(() => folds()[0].querySelector('button')!.click())
    await wait(() => folds()[0].querySelector('.small-art') !== null)
    expect(folds()[0].textContent).toContain('Here now')
  })
})

describe('the way there', () => {
  it.each(['culture:thai', 'culture:chinese', 'all'] as const)('is on Readings and Year ahead with %s chosen', (lens) => {
    nid()
    setLens(lens)
    for (const page of ['read', 'year']) {
      draw(page === 'read' ? <ReadPage onEdit={() => {}} /> : <YearAheadPage />)
      expect(box.querySelector('a[href="#short"]')?.textContent).toBe('See all short readings')
      act(() => root!.unmount())
      box.remove()
    }
    root = null
  })
})
