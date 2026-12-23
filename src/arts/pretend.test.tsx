// @vitest-environment happy-dom
// A pretend tenth art that has only a reading (J97, docs/world-2026/arts/app-fit.md step A1): every
// page must say in plain words that the art doesn't do that, and none may crash. It stands in for
// the arts to come, which may have no rule for choosing days, comparing people and so on.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
vi.hoisted(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-22T03:00:00Z'))
})
vi.mock('./base.ts', async (load) => {
  const real = await load<typeof import('./base.ts')>()
  // The app's own later arts are left out, so the pretend one is the only art that came after the first nine.
  const own = (xs: readonly ArtId[]) => real.firstNine(xs)
  const add = (xs: readonly ArtId[]) => [...own(xs), 'pretend' as ArtId]
  const base = { ...real.ART_BASE.ninestar, id: 'pretend', names: { ...real.ART_BASE.ninestar.names, short: { en: 'Pretend', th: 'สมมติ' } } }
  const ORDER = { ...Object.fromEntries(Object.entries(real.ORDER).map(([k, xs]) => [k, own(xs)])), info: add(real.ORDER.info), culture: add(real.ORDER.culture) }
  return { ...real, ORDER, ART_IDS: ORDER.info, ART_BASE: { ...real.ART_BASE, pretend: base } }
})
vi.mock('./lateArts.ts', () => ({ LATE_ARTS: {} }))
vi.mock('./lateParts.ts', () => ({ LATE_PARTS: {} }))
vi.mock('./registry.ts', async (load) => {
  const real = await load<typeof import('./registry.ts')>()
  const { info } = real.ARTS.ninestar
  const { ART_BASE } = await import('./base.ts')
  return { ...real, ARTS: { ...real.ARTS, pretend: { ...ART_BASE['pretend' as 'ninestar'], info } } }
})
vi.mock('./views.ts', async (load) => {
  const real = await load<typeof import('./views.ts')>()
  return { ...real, ART_VIEWS: { ...real.ART_VIEWS, pretend: () => <p>The pretend reading</p> } }
})
import { act } from 'react'
import type { ArtId } from './ids.ts'
import { createRoot, type Root } from 'react-dom/client'
import { DEFAULT_FORM } from '../chart/formState.ts'
import { _resetPeopleCache } from '../people/people.ts'
import { EVERYTHING, _resetLensCache, lensArts, lensCultures, lensOf, toggled } from '../shared/lens/lens.ts'
import { lensLabel } from '../shared/lens/lensLabel.ts'
import { chosenArts, pageChoice } from '../calendar/gooddays/choices.ts'
import { ART_ORDER } from '../calendar/gooddays/types.ts'
import { FIRST_NINE, ORDER } from './base.ts'
import { personLuck } from '../lucky/forPerson.ts'
import { computeChart } from '../chart/engine/chart.ts'
import { compare } from '../match/match.ts'
import { gdPerson } from '../calendar/gooddays/person.ts'
import { SYSTEMS } from '../systems/systems.ts'
import { SYSTEMS_TH } from '../systems/systems.th.ts'
import { TraditionPicker } from '../shared/agree/AgreeBlock.tsx'
import TodayPage from '../pages/today/TodayPage.tsx'
import YourDay from '../pages/today/YourDay.tsx'
import YearAheadPage from '../pages/yearahead/YearAheadPage.tsx'
import MatchPage from '../pages/match/MatchPage.tsx'
import ReadPage from '../pages/readings/ReadPage.tsx'
import CalendarPage from '../pages/calendar/CalendarPage.tsx'
import GoodDaysView from '../pages/gooddays/GoodDaysView.tsx'
import ExportPage from '../pages/export/ExportPage.tsx'

vi.mock('../shared/useInSteps.ts', () => import('../shared/atOnce.ts'))

let root: Root | null = null
let box: HTMLDivElement
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  window.scrollTo = () => {}
  SYSTEMS.push({ ...SYSTEMS.find((s) => s.id === 'ninestar')!, id: 'pretend' as 'ninestar', name: 'Pretend art' })
  ;(SYSTEMS_TH as Record<string, unknown>).pretend = { ...SYSTEMS_TH.ninestar, name: 'ศาสตร์สมมติ' }
})
afterEach(() => {
  act(() => root?.unmount())
  root = null
  box?.remove()
  localStorage.clear()
  _resetLensCache()
  _resetPeopleCache()
})
function show(el: React.ReactElement, lens: string, lang = 'en') {
  localStorage.setItem('bazi.lang.v1', lang)
  localStorage.setItem('bazi.lens.v1', JSON.stringify({ lens, combine: true, chosen: true }))
  const people = [['Ann', '1994-04-15'], ['Bob', '1987-11-03']].map(([name, date], i) => ({ id: `p${i}`, form: { ...DEFAULT_FORM, name, date, time: '09:31' }, updated: '2026-12-01T00:00:00.000Z' }))
  localStorage.setItem('bazi.people.v1', JSON.stringify({ people, activeId: 'p0', meId: 'p0' }))
  _resetLensCache()
  _resetPeopleCache()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(el))
  return box.textContent!
}

describe('an art that has only a reading, chosen alone', () => {
  const PAGES: [string, React.ReactElement, string, string][] = [
    ['Good days', <GoodDaysView key="page" />, 'Pretend art doesn’t say which days are good or bad.', 'ศาสตร์สมมติไม่ได้บอกว่าวันไหนดีหรือไม่ดี'],
    ['Today', <TodayPage key="page" />, 'Pretend art doesn’t say which days are good or bad.', 'ศาสตร์สมมติไม่ได้บอกว่าวันไหนดีหรือไม่ดี'],
    ['Your day on Home', <YourDay key="page" />, 'Pretend art doesn’t say which days are good or bad.', 'ศาสตร์สมมติไม่ได้บอกว่าวันไหนดีหรือไม่ดี'],
    ['Compatibility', <MatchPage key="page" />, 'Pretend art doesn’t compare two people.', 'ศาสตร์สมมติไม่ได้ใช้ดูดวงคู่'],
    ['Export', <ExportPage key="page" />, 'Pretend art can’t be exported yet.', 'ศาสตร์สมมติยังเอาไปถาม AI ไม่ได้'],
    ['Year ahead', <YearAheadPage key="page" />, 'Pretend art doesn’t read the year month by month.', 'ศาสตร์สมมติไม่ได้ดูดวงรายเดือน'],
  ]
  it.each(PAGES)('%s says so', (_, page, en, th) => {
    expect(show(page, 'art:pretend')).toContain(en)
    act(() => root?.unmount())
    box.remove()
    expect(show(page, 'art:pretend', 'th')).toContain(th)
    expect(box.querySelectorAll('.no-slot')).toHaveLength(1)
  })
  it('the Calendar keeps its month, with the Moon, and says so for the art’s own calendar', () => {
    expect(show(<CalendarPage />, 'art:pretend')).toContain('December 2026')
    expect(box.querySelectorAll('[data-iso]')).toHaveLength(31)
    act(() => [...box.querySelectorAll('button')].find((b) => /art/i.test(b.textContent!) && b.closest('.plan-view-switch'))!.click())
    expect(box.textContent).toContain('Pretend art has no calendar of its own.')
  })
  it('Readings opens its reading', () => {
    expect(show(<ReadPage onEdit={() => {}} />, 'art:pretend')).not.toContain('Could not')
    act(() => box.querySelector<HTMLButtonElement>('#art-pretend .art-toggle')!.click())
    expect(box.textContent).toContain('The pretend reading')
  })
})

describe('beside an art that does everything', () => {
  it.each([<GoodDaysView key="GoodDaysView" />, <TodayPage key="TodayPage" />, <MatchPage key="MatchPage" />, <YearAheadPage key="YearAheadPage" />, <ExportPage key="ExportPage" />, <CalendarPage key="CalendarPage" />])('the page answers from the other art', (page) => {
    expect(show(page, 'mix:thai+art.pretend').length).toBeGreaterThan(100)
    expect(box.querySelector('.no-slot')).toBeNull()
  })
  it('Compatibility lists it as left out', () => {
    show(<MatchPage />, 'mix:thai+art.pretend')
    expect(box.textContent).toContain('doesn’t compare people')
  })
})

describe('someone who chose Everything before the tenth art came', () => {
  it('keeps the first nine, still under the name Everything', () => {
    expect(lensArts('all')).toEqual([...FIRST_NINE])
    expect(lensCultures('all')).toHaveLength(6)
    expect(lensLabel('all', 'en')).toBe('Everything')
    expect(lensLabel('all', 'th')).toBe('ทั้งหมด')
    expect(lensOf(FIRST_NINE)).toBe('all')
    expect(chosenArts('all', true, 'all')).toEqual(ART_ORDER)
  })
  // The pretend art is Japanese, so a whole Japanese tradition chosen before it came must not hold it (J99).
  it.each(['all', 'culture:japanese'])('sees the tenth art on no page (%s)', (lens) => {
    for (const page of [<GoodDaysView key="gooddays" />, <TodayPage key="today" />, <MatchPage key="match" />, <YearAheadPage key="year" />, <ExportPage key="ExportPage" />, <CalendarPage key="CalendarPage" />, <ReadPage key="ReadPage" onEdit={() => {}} />]) {
      show(page, lens)
      box.querySelectorAll('.read-systems').forEach((x) => x.remove())
      expect(box.innerHTML).not.toMatch(/pretend/i)
      act(() => root?.unmount())
      box.remove()
    }
  })
  it('finds it in no list of a tradition’s arts either, unless they chose it', () => {
    show(<TraditionPicker lang="en" />, 'all')
    expect(box.textContent).toContain('Nine Star Ki')
    expect(box.textContent!.match(/Nine Star Ki/g)).toHaveLength(1)
    act(() => root?.unmount())
    box.remove()
    show(<TraditionPicker lang="en" />, 'world')
    expect(box.textContent!.match(/Nine Star Ki|Pretend/g)!.length).toBeGreaterThan(1)
  })
  it('is what the functions fall back to when no arts are named', () => {
    const chart = computeChart({ date: { year: 1994, month: 4, day: 15 }, time: { hour: 9, minute: 31 }, timeZone: 'Asia/Bangkok', gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' })
    const p = gdPerson(chart)
    expect(compare(p, p, 'love').skipped).toEqual([])
    expect(personLuck(chart).length).toBeGreaterThan(3)
  })
})

describe('someone who chooses every art, later ones too', () => {
  it('has all ten', () => {
    expect(EVERYTHING).toBe('world')
    expect(lensArts('world')).toEqual([...ORDER.culture])
    expect(lensLabel('world', 'en')).toBe('Everything')
    expect(lensOf(ORDER.culture)).toBe('world')
    expect(toggled('world', 'art:pretend' as 'art:bazi')).toBe('art:pretend')
    // A page's own saved choice of an art outside "What to see" doesn't stand.
    expect(pageChoice('vedic', 'all', true)).toBe('vedic')
  })
  it('sees it on Readings', () => {
    show(<ReadPage onEdit={() => {}} />, 'world')
    expect(box.querySelector('#art-pretend')).not.toBeNull()
  })
})
