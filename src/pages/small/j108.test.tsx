// @vitest-environment happy-dom
// The filter and the seven small arts of ROADMAP J108. The dates are published ones where the comment says so.
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { setLang } from '../../i18n/lang.ts'
import { _resetPeopleCache, addPerson, setActive } from '../../people/people.ts'
import { SMALL_ARTS } from '../../sections/small/registry.ts'
import { _resetFollowed, setFollowed, toggleFollow } from '../../shared/lens/customs.ts'
import { setLens } from '../../shared/lens/lens.ts'
import ShortPage from './ShortPage.tsx'

let root: Root | null = null
let box: HTMLDivElement
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})
const NOW = '2026-12-22T05:00:00Z'
beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date(NOW) })
  localStorage.clear()
  _resetPeopleCache()
  _resetFollowed()
  setLens('all')
})
const close = () => {
  act(() => root?.unmount())
  root = null
  box?.remove()
}
afterEach(() => {
  close()
  vi.useRealTimers()
  setLang('en')
  setLens('all')
})
function show(ids?: string[]) {
  close()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(<ShortPage go={() => {}} list={ids ? SMALL_ARTS.filter((a) => ids.includes(a.id)) : SMALL_ARTS} />))
}
const titles = () => [...box.querySelectorAll('.short-part > details .fold-title')].map((t) => t.textContent)
async function card(id: string): Promise<HTMLElement> {
  act(() => setFollowed(SMALL_ARTS.map((a) => a.origin))) // so that it stands in the page, not in the closed line
  show([id])
  const fold = box.querySelector<HTMLDetailsElement>('.short-part > details')!
  act(() => {
    fold.open = true
    fold.dispatchEvent(new Event('toggle'))
  })
  for (let i = 0; i < 100 && !fold.querySelector('.small-art'); i++) await act(() => new Promise((r) => setTimeout(r, 20)))
  return fold.querySelector<HTMLElement>('.small-art')!
}
function choose(select: HTMLSelectElement, value: string) {
  act(() => {
    select.value = value
    select.dispatchEvent(new Event('change', { bubbles: true }))
  })
}
const born = (date: string, time?: string) => setActive(addPerson({ ...DEFAULT_FORM, name: 'Nid', date, time: time ?? '12:00', timeUnknown: !time }))
const on = (iso: string) => vi.setSystemTime(new Date(`${iso}T05:00:00Z`))

describe('the rest of the world', () => {
  const line = () => box.querySelector<HTMLDetailsElement>('.world-fold')
  const open = (d: HTMLDetailsElement) =>
    act(() => {
      d.open = true
      d.dispatchEvent(new Event('toggle'))
    })
  it('waits in one closed line, by part of the world (J124)', () => {
    show()
    expect(line()!.open).toBe(false)
    open(line()!)
    const rows = [...line()!.querySelectorAll<HTMLDetailsElement>('.fold-body > details')]
    expect(rows.map((r) => r.querySelector('.fold-title')!.textContent)).toEqual(['Tibet, Mongolia and Central Asia (3)', 'The Middle East and Africa (7)', 'The West (5)', 'The Americas and the Pacific (5)'])
    open(rows[0])
    expect(rows[0].textContent).toContain('The Turkic animal year')
  })
  it('is open, under a line that says why, when nothing here belongs to the choice', () => {
    setLens('culture:chinese')
    show()
    expect(box.querySelector('.lens-only')!.textContent).toContain('nothing here from the Chinese tradition')
    expect(line()!.open).toBe(true)
  })
  it('isn’t there when everything is the person’s own', () => {
    act(() => toggleFollow('maya'))
    show(['maya', 'maya-year'])
    expect(line()).toBeNull()
    expect(titles()).toHaveLength(2)
  })
  it('leaves the person’s own cultures and the peoples they follow in the page', () => {
    setLens('culture:western')
    show()
    expect(titles().slice(0, -1)).toEqual(['The medieval moon book', 'The Moon when you were born', 'Today in the medieval moon book', 'Good days in an old Greek poem', 'Medieval Europe’s unlucky dates'])
    setLens('all')
    act(() => toggleFollow('maya'))
    show()
    expect(titles().slice(0, 2)).toEqual(['Maya day count (Cholq’ij)', 'Thai seven numbers'])
  })
})

describe('the Turkic animal year', () => {
  it('gives the kind line, and says why the animal may be another one', async () => {
    born('1990-03-05')
    const c = await card('turkic-year')
    expect(c.textContent).toMatch(/^Likes the company of important peopleYou were born in the year of the snake\./)
    expect(c.textContent).toMatch(/belong to the year before.*By those you are a horse\./)
    born('1990-05-10')
    expect((await card('turkic-year')).textContent).not.toMatch(/year before,|1 March/)
  })
})

describe('the Akan birth weekday', () => {
  it('gives a nature and no name', async () => {
    born('1994-04-15')
    const c = await card('akan-weekday')
    expect(c.textContent).toMatch(/^The travellerYou were born on a Friday\./)
    expect(c.textContent).toContain('It isn’t shown here')
    expect(c.textContent).not.toMatch(/Kofi|Afia|Okyin/)
  })
})

describe('the Zoroastrian day', () => {
  it('names today, follows the calendar chosen, and looks up a date without reading the person', async () => {
    const c = await card('zoroastrian-day')
    expect(c.textContent).toMatch(/^Named after: life without end, and plantsAmurdad, day 7 of month 10/)
    choose(c.querySelector<HTMLSelectElement>('.maya-pick select')!, 'shahanshahi')
    expect(c.textContent).toMatch(/^Named after God, the CreatorDay-pa-Adar|^Named after/)
    expect(c.textContent).not.toMatch(/^Named after: life without end/)
    choose(c.querySelector<HTMLSelectElement>('.maya-pick select')!, 'fasli')
    on('2027-03-18')
    expect((await card('zoroastrian-day')).textContent).toMatch(/^One of the holy days at the end of the year/)
  })
})

describe('the first sight of the new moon', () => {
  it('gives the next evening, or says it is tonight', async () => {
    expect((await card('new-moon-sight')).textContent).toMatch(/^Next chance: around .*January 2027/)
    on('2026-12-10')
    expect((await card('new-moon-sight')).textContent).toMatch(/^Look for the new moon this evening/)
  })
})

describe('the nine-day count of Bénin', () => {
  it('names today and the next nine days, with no birth details', async () => {
    const c = await card('benin-days')
    expect(c.textContent).toMatch(/^A good dayToday is day 5 of nine, called Vo\.What the day suitsPutting something rightThis line is the app’s own/)
    expect(c.querySelector('.ask-ai')).not.toBeNull()
    on('2027-01-07')
    expect((await card('benin-days')).textContent).toContain('called Mêdjo')
  })
})

describe('the nights of the moon in Hawaiʻi', () => {
  it('says what tonight suits, warns that it is no sea forecast, and stays quiet where the books do', async () => {
    const c = await card('hawaiian-night')
    expect(c.textContent).toMatch(/^Good for planting anything that bears fruitTonight in Hawaiʻi is Hua, night 13 of the moon\..*aren’t a sea forecast/)
    on('2027-01-04') // night 26
    const quiet = await card('hawaiian-night')
    expect(quiet.textContent).toMatch(/^The old books say nothing about planting/)
    expect(quiet.textContent).not.toContain('sea forecast')
  })
})

describe('the old Chechen and Ingush week', () => {
  it('says whose day it is, and where there is no line, which comes next', async () => {
    expect((await card('vainakh-week')).textContent).toMatch(/^The oxen’s dayToday is Tuesday\./)
    on('2026-12-25')
    expect((await card('vainakh-week')).textContent).toMatch(/^No old line for todayToday is Friday\.The next is Saturday: the wolves’ day\./)
  })
})
