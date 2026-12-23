// @vitest-environment happy-dom
// What a page says agrees with itself and with the choice of what to see (ROADMAP J110): each case here
// was seen wrong in the audit of 23 December 2026 (docs/audit-2026-12-23/).
import { act, type ReactElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
vi.hoisted(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-23T01:12:00Z'))
})
import '../arts/everyArt.ts'
import { closeNewestPanel, openPanels } from '../app/back.ts'
import PersonAvatar from '../app/PersonAvatar.tsx'
import SideBar from '../app/SideBar.tsx'
import { TABS } from '../app/tabs.tsx'
import { DEFAULT_FORM } from '../chart/formState.ts'
import { AGREE_WORDS } from '../core/agree/index.ts'
import { setLang, type Lang } from '../i18n/lang.ts'
import { _resetPeopleCache } from '../people/people.ts'
import ProfilePage from '../people/ProfilePage.tsx'
import PageGuard from '../shared/PageGuard.tsx'
import { _resetLensCache, getLensState, type Lens } from '../shared/lens/lens.ts'
import LensSwitch from '../shared/lens/LensSwitch.tsx'
import ChongPage from './birth/ChongPage.tsx'
import CalendarPage from './calendar/CalendarPage.tsx'
import CompassPage from './compass/CompassPage.tsx'
import GoodDaysView from './gooddays/GoodDaysView.tsx'
import { askGoodDays } from './gooddays/handoff.ts'
import HomePage from './home/HomePage.tsx'
import { openHouseChart } from './house/links.ts'
import { Directions } from './house/Directions.tsx'
import MatchPage from './match/MatchPage.tsx'
import ReadPage from './readings/ReadPage.tsx'
import SignsPage from './signs/SignsPage.tsx'
import EachArtAnswer from './today/EachArtAnswer.tsx'
import { javabaliDay } from '../arts/javabali/goodDays.ts'
import { purposeById } from '../calendar/purposes.ts'
import { BANGKOK } from '../core/time/index.ts'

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
})

const FORM = { ...DEFAULT_FORM, name: '', date: '1994-04-15', time: '09:31' }
const OTHER = { ...DEFAULT_FORM, name: '', date: '1996-08-02', time: '20:15', gender: 'female' as const }
interface Setup {
  lens?: Lens
  combine?: boolean
  people?: object[]
  confirmed?: boolean
}
function show(el: ReactElement, lang: Lang, { lens = 'world', combine = true, people = [FORM, OTHER], confirmed }: Setup = {}) {
  setLang(lang)
  localStorage.setItem('bazi.lens.v1', JSON.stringify({ lens, combine, chosen: true }))
  if (people.length) localStorage.setItem('bazi.people.v1', JSON.stringify({ people: people.map((form, i) => ({ id: `p${i}`, form, updated: '', confirmed })), activeId: 'p0', meId: 'p0' }))
  _resetLensCache()
  _resetPeopleCache()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(el))
}
const wait = async (ok: () => boolean) => {
  for (let k = 0; k < 600 && !ok(); k++) await act(() => new Promise((r) => setTimeout(r, 50)))
  expect(ok()).toBe(true)
}
const buttons = () => [...box.querySelectorAll('button')]
const button = (text: string) => buttons().find((b) => b.textContent?.trim() === text)!
const noop = () => {}

describe('words that must match what is shown', () => {
  it.each(['en', 'th'] as const)('Calendar’s best days are days with a green dot (%s)', async (lang) => {
    show(<CalendarPage />, lang)
    await wait(() => !!box.querySelector('.plan-best'))
    const best = [...box.querySelectorAll('.plan-best li button')].map((b) => Number(b.textContent!.match(/\d+/)![0]))
    expect(best.length).toBeGreaterThan(0)
    const cells = box.querySelectorAll('.mg-day')
    for (const day of best) expect(cells[day - 1].querySelector('.mg-dot.good'), String(day)).not.toBeNull()
  }, 60_000)

  it('Calendar speaks of nobody when nobody is entered', async () => {
    show(<CalendarPage />, 'th', { lens: 'culture:thai', people: [] })
    await wait(() => !!box.querySelector('.plan-best'))
    expect(box.querySelector('.plan-month h3')!.textContent).toBe('ธันวาคม 2569')
    expect(box.querySelector('.mg-legend')!.textContent).not.toContain('ของคุณ')
  }, 60_000)

  it.each([['en', /\bToday\b/i], ['th', /วันนี้/]] as const)('no best day in January says it is today (%s)', (lang, today) => {
    askGoodDays({ purpose: 'contract', from: '2027-01-01', days: 10 })
    show(<GoodDaysView />, lang)
    const best = box.querySelector('.gd-best-list')!.textContent!
    expect(best).toMatch(lang === 'th' ? /วันนั้น/ : /This day is/)
    expect(best).not.toMatch(today)
  })

  it('an art that marks nothing gives no verdict on the day', () => {
    const day = javabaliDay({ date: { year: 2026, month: 12, day: 23 }, iso: '2026-12-23', weekday: 3, purpose: purposeById('any')!, person: null, place: BANGKOK, daytimeOnly: false, lang: 'en' })!
    expect(day.noView).toBe(true)
    show(<EachArtAnswer arts={[day]} aim={{ en: 'Anything', th: 'เรื่องทั่วไป' }} live lang="en" />, 'en')
    expect(box.textContent).toContain('Not marked')
    expect(box.textContent).not.toMatch(/ordinary day/i)
  })

  it('Compatibility says “on the whole”, never “most arts”, and puts Java’s words after the scores', () => {
    show(<MatchPage />, 'th')
    const card = box.querySelector('.mt-summary')!
    expect(card.textContent).not.toContain('ศาสตร์ส่วนใหญ่')
    const texts = [...card.children]
    expect(texts.findIndex((x) => x.textContent!.startsWith('ชวา:'))).toBeGreaterThan(texts.findIndex((x) => x.classList.contains('mt-bars')))
  })

  it('Compatibility has no colour of a combined answer when each art answers alone', () => {
    show(<MatchPage />, 'en', { combine: false })
    expect(box.querySelector('.mt-summary')!.className).toBe('card mt-summary')
  })

  it('Compatibility asks for both people when nobody is saved', () => {
    show(<MatchPage />, 'en', { people: [] })
    expect(box.textContent).toContain('Add both people first')
  })

  it('Home’s heading follows Today, Tomorrow and 7 days', async () => {
    show(<HomePage sections={[]} more={[]} onGo={noop} />, 'en', { lens: 'art:thai' })
    await wait(() => !!button('Tomorrow'))
    act(() => button('Tomorrow').click())
    expect(box.querySelector('.moo-hero h2')!.textContent).toBe('Tomorrow’s luck for Person 1')
  })

  it('someone born on the example’s date who said so is not asked for a birth date again', () => {
    show(<ChongPage go={noop} tabs={TABS} />, 'en', { people: [DEFAULT_FORM], confirmed: true })
    expect(box.querySelector('.birth-answer')).not.toBeNull()
  })
})

describe('people with no name', () => {
  it.each([
    ['Lucky home', <Directions key="p" go={noop} />, 'ของคนที่ 1 '],
    ['Birth details', <ProfilePage key="p" onRead={noop} />, 'ล็อก คนที่ 1'],
  ])('%s calls them คนที่ 1 in Thai', (_name, el, said) => {
    show(el, 'th')
    expect(box.textContent).toContain(said)
    expect(box.textContent).not.toMatch(/Person \d/)
  })
})

describe('buttons that do what they say', () => {
  const later = ['พม่า', 'ทิเบต', 'ชวาและบาหลี']
  it('Good days offers no art outside “What to see”', () => {
    show(<GoodDaysView />, 'th', { lens: 'all' })
    act(() => button('เปลี่ยนตัวเลือก').click())
    const names = [...document.querySelectorAll('.gd-cultures button')].map((b) => b.textContent!)
    expect(names.some((n) => n.startsWith('เอเชียตะวันออก') && n.includes('ทั้ง 5 ศาสตร์'))).toBe(true)
    for (const x of [...later, 'ซูกูโย']) expect(names.some((n) => n.startsWith(x)), x).toBe(false)
  })

  const charts = [{ id: 'charts', name: 'Destiny', note: '', links: [{ id: 'read', label: 'Readings', note: '', icon: '' }] }]
  const cultures = () => [...box.querySelectorAll('.moo-culture')].map((b) => b.textContent)
  it('Home shows a button for each tradition in the choice, and no row for one', () => {
    show(<HomePage sections={charts} more={[]} onGo={noop} />, 'en', { lens: 'mix:thai+japanese' })
    expect(cultures()).toEqual(['Thai', 'Japanese'])
    act(() => root!.unmount())
    show(<HomePage sections={charts} more={[]} onGo={noop} />, 'en', { lens: 'culture:thai' })
    expect(box.querySelector('.moo-cultures')).toBeNull()
  })

  it('“Open my house chart” adds feng shui to the choice and opens the chart', () => {
    show(<p />, 'en', { lens: 'culture:thai', combine: false })
    const go = vi.fn()
    act(() => openHouseChart(go))
    expect(go).toHaveBeenCalledWith('read')
    expect(getLensState().lens).toBe('mix:thai+art.flyingstars')
    act(() => root!.render(<ReadPage onEdit={noop} />))
    expect(box.querySelector('#art-flyingstars .art-toggle')!.getAttribute('aria-expanded')).toBe('true')
    expect(box.querySelector('#art-thai .art-toggle')!.getAttribute('aria-expanded')).toBe('false')
    // Only once: the next visit opens as usual.
    act(() => root!.render(<ReadPage key="again" onEdit={noop} />))
    expect(box.querySelector('#art-flyingstars .art-toggle')!.getAttribute('aria-expanded')).toBe('false')
  })

  it('a page that crashed forgets its own saved view, and never the people', () => {
    const Broken = () => {
      if (localStorage.getItem('bazi.match.v1')) throw new Error('broken view')
      return <p>fine again</p>
    }
    vi.spyOn(console, 'error').mockImplementation(() => {})
    localStorage.setItem('bazi.match.v1', '{}')
    show(<PageGuard page="match"><Broken /></PageGuard>, 'en')
    const people = localStorage.getItem('bazi.people.v1')
    act(() => buttons()[1].click())
    expect(box.textContent).toBe('fine again')
    expect(localStorage.getItem('bazi.people.v1')).toBe(people)
  })

  it('Android’s back button closes an open sign', () => {
    show(<SignsPage />, 'en')
    act(() => box.querySelector<HTMLButtonElement>('.shelf-card')!.click())
    expect(box.querySelector('.shelf-detail')).not.toBeNull()
    expect(openPanels()).toBe(1)
    // Escape is for the panels over a page: it leaves an opened sign alone.
    act(() => void window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })))
    expect(box.querySelector('.shelf-detail')).not.toBeNull()
    act(() => void closeNewestPanel())
    expect(box.querySelector('.shelf-detail')).toBeNull()
    expect(openPanels()).toBe(0)
  })
})

describe('the two panels in the header', () => {
  it.each([
    ['What to see', <LensSwitch key="p" />, '.lens-pill', '.lens-panel'],
    ['the people', <PersonAvatar key="p" onEdit={noop} />, '.avatar-button', '.moo-sheet'],
  ])('%s holds the focus and stills the page, and gives both back', (_name, el, opener, panel) => {
    show(el, 'en')
    const open = box.querySelector<HTMLButtonElement>(opener)!
    open.focus()
    act(() => open.click())
    const dialog = document.querySelector(panel)!
    expect(dialog.getAttribute('aria-modal')).toBe('true')
    expect(document.activeElement).toBe(dialog)
    expect(document.body.style.overflow).toBe('hidden')
    act(() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })))
    expect(document.querySelector(panel)).toBeNull()
    expect(document.activeElement).toBe(open)
    expect(document.body.style.overflow).toBe('')
  })
})

describe('Thai pages', () => {
  it('show no name of a tradition in English letters', () => {
    show(<ReadPage onEdit={noop} />, 'th')
    const heads = [...box.querySelectorAll('.group-head h2, .family-head h2, .together-art .native, .art-head h2')].map((h) => h.textContent!)
    expect(heads.length).toBeGreaterThan(10)
    for (const h of heads) expect(h).not.toMatch(/[A-Za-z]/)
    expect(heads.map((h) => h.trim())).toContain('ศาสตร์ไทย')
    // A family of one tradition has no card of its own over that tradition's.
    expect(box.querySelectorAll('.family-head')).toHaveLength(2)
  })

  it('has the long names of both languages in “What to see” without a stray quote', async () => {
    const { LENS_WORDS } = await import('../shared/lens/words.ts')
    for (const w of [LENS_WORDS.en, LENS_WORDS.th]) for (const note of Object.values(w.artNote)) expect(note).not.toMatch(/[’'"]$/)
    expect(AGREE_WORDS.th.tradition.western).toBe('ตะวันตก')
  })
})

it('the computer’s sidebar brings the marked page into view', () => {
  const seen: (string | null)[] = []
  // As newer browsers do it: a promise comes back, and it must not be taken for the effect's clean-up.
  Element.prototype.scrollIntoView = function (this: Element) {
    seen.push(this.textContent)
    return Promise.resolve() as unknown as void
  }
  show(<SideBar tab="read" tabs={TABS} go={noop} />, 'en')
  act(() => root!.render(<SideBar tab="settings" tabs={TABS} go={noop} />))
  expect(seen.at(-1)).toContain('Settings')
})

it('Compass names no one in English in Thai', () => {
  show(<CompassPage go={noop} tabs={TABS} />, 'th')
  expect(box.textContent).not.toMatch(/Person \d/)
})
