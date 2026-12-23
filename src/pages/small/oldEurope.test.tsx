// @vitest-environment happy-dom
// The old European cards (ROADMAP J62): the answer first, both numbers near sunset, nothing about good,
// quiet or unlucky days on a birth card, and today's cards for someone with no birth details.
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, type ReactElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { setLang } from '../../i18n/lang.ts'
import { _resetPeopleCache, addPerson, setActive } from '../../people/people.ts'
import { SMALL_ARTS } from '../../sections/small/registry.ts'
import { setFollowed } from '../../shared/lens/customs.ts'
import ShortPage from './ShortPage.tsx'

let root: Root | null = null
let box: HTMLDivElement
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})
beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-12-22T05:00:00Z') })
  localStorage.clear()
  _resetPeopleCache()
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
})
function draw(page: ReactElement) {
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(page))
}
/** One card of the page, opened. */
async function card(id: string): Promise<HTMLElement> {
  close()
  act(() => setFollowed(SMALL_ARTS.map((a) => a.origin))) // so that it stands in the page, not in the closed line
  draw(<ShortPage go={() => {}} list={SMALL_ARTS.filter((a) => a.id === id)} />)
  const fold = box.querySelector<HTMLDetailsElement>('.short-part > details')!
  act(() => {
    fold.open = true
    fold.dispatchEvent(new Event('toggle'))
  })
  for (let i = 0; i < 100 && !fold.querySelector('.small-art'); i++) await act(() => new Promise((r) => setTimeout(r, 20)))
  return fold.querySelector<HTMLElement>('.small-art')!
}
const born = (date: string, time?: string) => setActive(addPerson({ ...DEFAULT_FORM, name: 'Nid', date, time: time ?? '12:00', timeUnknown: !time }))
const NEVER_ON_BIRTH = /good day to start|easy-going|disagree|unlucky|quiet|harsh|no line|24 dates/i

describe('the moon book for a birth', () => {
  it('gives the line, then how it was found, and the Greek line on its days', async () => {
    born('1990-08-12', '12:00')
    const c = await card('moon-book')
    expect(c.textContent).toMatch(/^Clever, and good with the landYou were born on day 20 of the old European moon count\..*What the day suitsSchool.*A day when wise people are born/)
    expect(c.textContent).not.toMatch(NEVER_ON_BIRTH)
    expect(c.querySelector('.btn')).toBeNull()
  })
  it('swaps to the number after sunset when the time is unknown, and back', async () => {
    born('1990-08-12')
    const c = await card('moon-book')
    const button = () => c.querySelector<HTMLButtonElement>('.btn')!
    expect(button().textContent).toBe('Born after sunset? Read day 21')
    act(() => button().click())
    expect(c.textContent).toMatch(/^Well read, kind-hearted and hard-working/)
    expect(c.textContent).not.toContain('wise people are born')
    expect(button().textContent).toBe('Born before sunset? Read day 20')
  })
  it('draws day 5 like any other day', async () => {
    born('1945-07-15', '12:00')
    const five = await card('moon-book')
    expect(five.textContent).toMatch(/^A day for good advice and good friends.*day 5 of/)
    expect(five.textContent).not.toMatch(NEVER_ON_BIRTH)
    const shape = (c: HTMLElement) => [...c.children].map((x) => `${x.tagName}.${x.className}`)
    const was = shape(five)
    born('1945-07-16', '12:00')
    expect(shape(await card('moon-book'))).toEqual(was)
  })
  it('says nothing of the unlucky dates to someone born on one', async () => {
    born('1994-12-12', '12:00')
    for (const id of ['moon-book', 'moon-baltic']) expect((await card(id)).textContent).not.toMatch(NEVER_ON_BIRTH)
  })
  it('reads in Thai', async () => {
    born('1990-08-12', '12:00')
    setLang('th')
    expect((await card('moon-book')).textContent).toMatch(/^ฉลาดและเพาะปลูกเก่งคุณเกิดวันที่ 20 ของรอบพระจันทร์/)
  })
})

describe('the moon of birth in Lithuania and Latvia', () => {
  it('reads the sky’s own Moon', async () => {
    born('1990-08-12', '12:00')
    expect((await card('moon-baltic')).textContent).toMatch(/^Strong, thoughtful and unhurriedThe Moon was shrinking when you were born\./)
  })
  it('gives two lines when the Moon changed that day, and leaves "young" out beside the shrinking one', async () => {
    born('2020-10-17')
    const text = (await card('moon-baltic')).textContent
    expect(text).toContain('two lines')
    expect(text).toContain('was shrinking')
    expect(text).toContain('was growing')
    expect(text).not.toContain('stays young')
  })
})

describe('today', () => {
  it('needs no birth details, and says what changes at sunset', async () => {
    const text = (await card('moon-book-today')).textContent
    expect(text).toMatch(/^The old books disagree about todayToday is day 13 of the old European moon count\./)
    expect(text).toContain('From sunset it is day 14, which suits: a wedding, school.')
    expect(text).toContain('tell someone you trust')
  })
  it('gives Hesiod’s job for the day, or the next day that has one', async () => {
    expect((await card('greek-days')).textContent).toMatch(/^Good for planting out seedlingsToday is day 13/)
    vi.setSystemTime(new Date('2026-12-24T05:00:00Z'))
    expect((await card('greek-days')).textContent).toMatch(/^The poem names no job for today.*Saturday 26 December 2026: good for threshing/)
  })
  it('says whether today is on the list of unlucky dates, calmly', async () => {
    expect((await card('unlucky-dates')).textContent).toMatch(/^Today isn’t one of the 24 dates/)
    vi.setSystemTime(new Date('2027-01-01T05:00:00Z'))
    const text = (await card('unlucky-dates')).textContent
    expect(text).toMatch(/^An old calendar date.*Not everyone agreed.*keep doctor’s visits and medicine as usual/)
    expect(text).toContain('nothing about people born on them')
  })
})
