// @vitest-environment happy-dom
// The four old arts of ROADMAP J109 on the Short readings page.
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { setLang } from '../../i18n/lang.ts'
import { _resetPeopleCache, addPerson, setActive } from '../../people/people.ts'
import { SMALL_ARTS } from '../../sections/small/registry.ts'
import { _resetFollowed, setFollowed } from '../../shared/lens/customs.ts'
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
const born = (date: string) => setActive(addPerson({ ...DEFAULT_FORM, name: 'Nid', date, time: '12:00', timeUnknown: true }))
const on = (iso: string) => vi.setSystemTime(new Date(`${iso}T05:00:00Z`))

const both = async (id: string) => {
  const en = (await card(id)).textContent!
  setLang('th')
  const th = (await card(id)).textContent!
  setLang('en')
  return { en, th }
}

describe('the ancient Egyptian book of days', () => {
  it('says how today is, with a line and the count, in both languages', async () => {
    const { en, th } = await both('egypt-days')
    expect(en).toMatch(/^Good all dayToday is day 13 of month 4 of the flood season in the old Egyptian year\.What the old book saysThe white crown comes out in triumph, and the gods feast\. Hold a feast at home today\./)
    expect(th).toMatch(/^ดีทั้งวันวันนี้เป็นวันที่ 13 เดือนที่ 4 ของฤดูน้ำหลาก/)
  })
  it('gives a bad day a way round and the next good day', async () => {
    on('2026-12-29') // day 20
    expect((await card('egypt-days')).textContent).toMatch(/^A day to take slowly.*light no oil lamp\.The next day that is good all day is 31 Dec 2026/)
    on('2027-01-18') // day 10 of the fifth month, with no line
    expect((await card('egypt-days')).textContent).toMatch(/On such days the book mostly says to stay at home/)
  })
  it('says so where the books disagree, where one is damaged, and at the year’s end', async () => {
    on('2026-12-16')
    expect((await card('egypt-days')).textContent).toMatch(/^The two old books disagree/)
    on('2027-01-03')
    expect((await card('egypt-days')).textContent).toMatch(/^The papyrus is damaged here/)
    on('2026-09-08')
    expect((await card('egypt-days')).textContent).toMatch(/^One of the days that close the yearThe old Egyptian year ends with five or six extra days/)
    on('2027-01-02')
    expect((await card('egypt-days')).textContent).toContain('this comes from a second one')
  })
})

describe('the Aztec day count', () => {
  it('gives the day, the better one with its date, and says that others count differently', async () => {
    born('2026-12-22') // 9 Ocelotl, as Tonalama prints it
    const { en, th } = await both('aztec-day')
    expect(en).toMatch(/^A day families put right by waitingYou were born on 9 Ocelotl \(jaguar\) in the Aztec day count\.Families would wait one day and bathe and name the child on 10 Cuauhtli \(eagle\), a lucky day\..*For you it was 23 Dec 2026/)
    expect(en).toContain('Some groups keep another count')
    expect(th).toContain('10 กวาอุตลี (นกอินทรี)')
  })
  it('explains Miquiztli, and only then', async () => {
    born('1990-05-15') // 3 Cuetzpalin
    expect((await card('aztec-day')).textContent).not.toContain('Miquiztli')
    born('1990-05-17') // 5 Miquiztli
    expect((await card('aztec-day')).textContent).toContain('It is only a name in the count')
  })
})

describe('the Babylonian lucky days', () => {
  it('never calls an unlisted day bad, and gives the next good ones and the month’s work', async () => {
    const { en, th } = await both('babylon-days') // day 12 of month 10
    expect(en).toMatch(/^Not one of the listed good daysToday is day 12 of Tebetu, month 10 in the Babylonian year\.That doesn’t make it a bad day.*The next good days23 Dec 2026 · 24 Dec 2026 · 31 Dec 2026This month suits \(until 9 Jan 2027\)Taking down an old house/)
    expect(th).toContain('ไม่ได้แปลว่าเป็นวันไม่ดี')
  })
  it('says a good day is one, and what is only good around midday', async () => {
    on('2026-12-23')
    expect((await card('babylon-days')).textContent).toMatch(/^A good day for any plan/)
    on('2026-12-21') // day 11 and a half
    expect((await card('babylon-days')).textContent).toMatch(/^Good around midday/)
  })
})

describe('the Eight Stars', () => {
  it('names the direction, the way round it and the next days, in both languages', async () => {
    const { en, th } = await both('eight-stars') // day 14
    expect(en).toMatch(/^Keep the south-west behind you todayToday is day 14 of the moon’s month, counted from the new moon\.If you can, set off towards the north-east\..*Going south-west anyway\? Set off another way first, then turn\./)
    expect(th).toMatch(/^วันนี้ให้หันหลังให้ทิศตะวันตกเฉียงใต้/)
  })
  it('has no direction on the 9th and 10th of the round, and never says not to travel', async () => {
    on('2026-12-27') // day 19
    expect((await card('eight-stars')).textContent).toMatch(/^No direction to avoid today.*under the earth/)
    on('2026-12-28')
    const { en } = await both('eight-stars')
    expect(en).toMatch(/straight overhead/)
    expect(en).not.toMatch(/don.t (go|travel|leave)|stay at home/i)
  })
})
