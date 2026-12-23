// @vitest-environment happy-dom
// The tabs come from the sections registry (step 12, PR 19), and since J17 (21 December
// 2026) the bottom bar groups them into five places: Today, Me, Calendar, Together and
// More. The addresses that open them must stay as they were: people keep links such as
// #chart. Fortune telling was removed (16 December 2026), so #fortune and #iching open
// the home page. Herbs and remedies were scrapped (17 December 2026), so #herbs opens
// the home page too.
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import App from '../App.tsx'
import { HOME, SHELL_TABS, TABS, buildTabs, tabOf } from './tabs.tsx'
import { SECTIONS, TAB_ORDER } from '../sections/registry.ts'
import { ORDER } from '../arts/base.ts'
import { ATLAS_LOOK } from '../systems/pageTheme.ts'
import { placeOf } from './places.ts'

/** Every tab, in TAB_ORDER, then the tabs it doesn't list, section by section. */
const IDS = ['home', 'today', 'read', 'year', 'short', 'match', 'gooddays', 'calendar', 'charms', 'pray', 'dreams', 'signs', 'house', 'learn', 'people', 'export', 'settings', 'reminders', 'wallpaper', 'more', 'monthdays', 'festivals', 'names', 'compass', 'chong', 'birthday', 'moves', 'chants', 'vows']
const BAR_EN = ['Today', 'Me', 'Calendar', 'Together', 'More']
const BAR_TH = ['วันนี้', 'ดวงของฉัน', 'ปฏิทิน', 'ดวงคู่', 'เพิ่มเติม']
/** Which bar button each address marks (none for the home page). */
const PLACE_OF: Record<string, string | undefined> = {
  home: undefined,
  today: 'Today',
  read: 'Me',
  chart: 'Me',
  year: 'Me',
  short: 'More',
  calendar: 'Calendar',
  gooddays: 'Calendar',
  monthdays: 'Calendar',
  match: 'Together',
  charms: 'More',
  pray: 'More',
  dreams: 'More',
  signs: 'More',
  house: 'More',
  festivals: 'More',
  compass: 'More',
  chong: 'More',
  birthday: 'More',
  moves: 'More',
  chants: 'More',
  vows: 'More',
  names: 'More',
  learn: 'More',
  people: 'More',
  export: 'More',
  settings: 'More',
  reminders: 'More',
  wallpaper: 'More',
  more: 'More',
  iching: undefined,
  fortune: undefined,
  herbs: undefined,
  nonsense: undefined,
}

describe('tabs from the registry', () => {
  it('keeps the order', () => {
    expect([...TAB_ORDER]).toEqual(IDS.slice(0, 16))
    expect(TABS.map((t) => t.id)).toEqual(IDS)
  })
  it('gives every tab an id once, with a label, note and icon in both languages', () => {
    const all = [...SHELL_TABS, ...SECTIONS.flatMap((s) => s.tabs)]
    expect(new Set(all.map((t) => t.id)).size).toBe(all.length)
    for (const t of all) {
      expect(t.label.en && t.label.th && t.note.en && t.note.th && t.icon).toBeTruthy()
    }
  })
  it('links every tab but the home page and the More list from the home page', () => {
    expect(TABS.filter((t) => t.onHome !== false).map((t) => t.id)).toEqual(IDS.filter((id) => id !== 'home' && id !== 'more'))
  })
  it('puts every tab in a place, but the home page', () => {
    for (const id of IDS) expect(placeOf(id)?.id === undefined).toBe(id === HOME)
  })
  it('opens each tab from its own address and the old ones', () => {
    for (const id of IDS) {
      expect(tabOf(id).id).toBe(id)
      expect(tabOf(`#${id}`).id).toBe(id)
    }
    expect(tabOf('chart').id).toBe('read')
    expect(tabOf('#iching').id).toBe(HOME)
    expect(tabOf('#fortune').id).toBe(HOME)
    expect(tabOf('#herbs').id).toBe(HOME)
    expect(tabOf('').id).toBe(HOME)
    expect(tabOf('nonsense').id).toBe(HOME)
  })
  it('lists the sections and their arts', () => {
    expect(SECTIONS.map((s) => s.id)).toEqual(['charts', 'charms', 'pray', 'dreams', 'festivals', 'signs', 'names', 'house', 'compass', 'birth', 'chants'])
    expect(SECTIONS[0].arts).toEqual(ORDER.culture)
    for (const s of SECTIONS.slice(1)) expect(s.arts).toEqual([])
    expect(SECTIONS.filter((s) => s.placeholder)).toEqual([])
    for (const t of TABS) expect(t.look).toBe(ATLAS_LOOK)
  })
  it('puts a tab missing from TAB_ORDER last, so a new section needs no other change', () => {
    const spells = { ...SECTIONS[1], tabs: [{ ...SECTIONS[1].tabs[0], id: 'spells' }] }
    expect(buildTabs([...SECTIONS, spells]).map((t) => t.id)).toEqual([...IDS, 'spells'])
    expect(placeOf('spells')?.id).toBe('more')
  })
})

describe('the shell', () => {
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
    localStorage.clear()
  })
  function show(hash: string, lang: 'en' | 'th' = 'en') {
    localStorage.setItem('bazi.lang.v1', lang)
    history.replaceState(null, '', hash ? `#${hash}` : '#')
    box = document.createElement('div')
    document.body.append(box)
    root = createRoot(box)
    act(() => root!.render(<App />))
  }
  const bar = () => [...box.querySelectorAll<HTMLButtonElement>('nav.bottom-bar button')]
  const here = () => box.querySelector('nav.bottom-bar button[aria-current="page"]')?.querySelectorAll('span')[1].textContent ?? undefined
  const sub = () => [...box.querySelectorAll<HTMLButtonElement>('nav.sub-tabs button')]
  const until = async (ok: () => boolean) => {
    for (let i = 0; i < 60 && !ok(); i++)
      await act(async () => {
        await new Promise((r) => setTimeout(r, 50))
      })
  }

  it.each([
    ['en', BAR_EN],
    ['th', BAR_TH],
  ] as const)('draws the five places, in %s', (lang, labels) => {
    show('', lang)
    expect(bar().map((b) => b.querySelectorAll('span')[1].textContent)).toEqual(labels)
    for (const b of bar()) expect(b.querySelector('.bottom-bar-icon')?.getAttribute('aria-hidden')).toBe('true')
    expect(here()).toBeUndefined()
  })
  it('has no row of tabs and no language switch in the header', () => {
    show('')
    expect(box.querySelector('.app-header nav')).toBeNull()
    expect(box.querySelector('.lang-switch')).toBeNull()
    expect(box.querySelector('.app-header .avatar-button')).not.toBeNull()
    expect(box.querySelector('.app-header .lens-pill')).not.toBeNull()
  })
  it.each(Object.entries(PLACE_OF))('#%s marks %s', (hash, place) => {
    show(hash)
    expect(here()).toBe(place)
    expect(document.documentElement.dataset.look).toBe('atlas')
  })
  it.each([
    ['read', ['Readings', 'Year ahead'], 'Readings'],
    ['chart', ['Readings', 'Year ahead'], 'Readings'],
    ['year', ['Readings', 'Year ahead'], 'Year ahead'],
    ['calendar', ['Calendar', 'Find a good day for…', 'Best days by month'], 'Calendar'],
    ['gooddays', ['Calendar', 'Find a good day for…', 'Best days by month'], 'Find a good day for…'],
    ['today', [], undefined],
    ['match', [], undefined],
    ['more', [], undefined],
    ['charms', [], undefined],
  ])('#%s shows the tabs at the top: %j', (hash, labels, on) => {
    show(hash)
    expect(sub().map((b) => b.textContent)).toEqual(labels)
    expect(box.querySelector('nav.sub-tabs button[aria-current="page"]')?.textContent).toBe(on)
  })
  it('gives Thai names to the tabs at the top', () => {
    show('gooddays', 'th')
    expect(sub().map((b) => b.textContent)).toEqual(['ปฏิทิน', 'หาฤกษ์', 'ฤกษ์รายเดือน'])
    act(() => root!.unmount())
    box.remove()
    show('year', 'th')
    expect(sub().map((b) => b.textContent)).toEqual(['ดูดวง', 'ดวง 12 เดือน'])
  })
  it('moves the address when a place or a tab at the top is chosen, one history entry each', () => {
    show('')
    const start = history.length
    const go = ['today', 'read', 'calendar', 'match', 'more']
    for (const [i, b] of bar().entries()) {
      act(() => b.click())
      expect(location.hash).toBe(`#${go[i]}`)
      expect(here()).toBe(BAR_EN[i])
      expect((history.state as { moo: number }).moo).toBe(i + 1)
    }
    expect(history.length).toBe(start + go.length)
    // Tapping the place already open adds nothing.
    act(() => bar()[4].click())
    expect(history.length).toBe(start + go.length)
    act(() => bar()[2].click())
    act(() => sub()[1].click())
    expect(location.hash).toBe('#gooddays')
    expect(here()).toBe('Calendar')
  })
  it('goes back a screen when the browser goes back', async () => {
    show('')
    act(() => bar()[1].click())
    act(() => sub()[1].click())
    expect(location.hash).toBe('#year')
    await act(async () => {
      history.back()
      await new Promise((r) => setTimeout(r, 50))
    })
    await until(() => location.hash === '#read')
    expect(location.hash).toBe('#read')
    await until(() => box.querySelector('nav.sub-tabs button[aria-current="page"]')?.textContent === 'Readings')
    expect(box.querySelector('nav.sub-tabs button[aria-current="page"]')?.textContent).toBe('Readings')
  })
  it('lists the other sections on More, and opens them', async () => {
    show('more')
    await until(() => box.querySelectorAll('.more-row').length > 0)
    const rows = [...box.querySelectorAll<HTMLButtonElement>('.more-row')]
    expect(rows.map((r) => r.querySelector('b')?.textContent)).toEqual(['Short readings', 'Charms', 'Places to pray', 'Chants', 'My promises and thanks', 'Clash year (ปีชง)', 'Your birthday', 'Rahu, Saturn and Jupiter moves', 'Dream meanings', 'Signs', 'Lucky home', 'Feng shui compass', 'Festivals and offerings', 'Lucky numbers', 'Reminders', 'Lucky wallpaper', 'About the arts', 'Birth details', 'Export', 'Settings'])
    act(() => rows[13].click())
    expect(location.hash).toBe('#names')
    expect(here()).toBe('More')
    await until(() => !!box.textContent?.includes('Car plate'))
    expect(box.textContent).toContain('Car plate')
  })
  it('changes the language on Settings', async () => {
    show('settings')
    const chips = (id: string) => [...box.querySelectorAll<HTMLButtonElement>(`.settings-langs[aria-labelledby="settings-${id}"] button`)]
    await until(() => chips('language').length === 2)
    const langs = chips('language')
    expect(langs.map((b) => b.textContent)).toEqual(['English', 'ไทย'])
    expect(langs[0].getAttribute('aria-pressed')).toBe('true')
    act(() => langs[1].click())
    expect(localStorage.getItem('bazi.lang.v1')).toBe('th')
    expect(here()).toBe('เพิ่มเติม')
    await until(() => !!box.querySelector('.settings-page h2'))
    expect(box.querySelector('.settings-page h2')?.textContent).toBe('ตั้งค่า')
    expect(box.querySelector('.settings-page .lens-choices')).not.toBeNull()
    // The years are a choice of their own: changing the language leaves a pick as it is.
    const pressed = () => chips('years').find((b) => b.getAttribute('aria-pressed') === 'true')?.textContent
    expect(pressed()).toMatch(/^พ\.ศ\. 25/)
    act(() => chips('years')[1].click())
    expect(pressed()).toMatch(/^ค\.ศ\. 20/)
    act(() => chips('language')[0].click())
    await until(() => box.querySelector('.settings-page h2')?.textContent === 'Settings')
    expect(pressed()).toMatch(/^AD 20/)
    localStorage.removeItem('bazi.years.v1')
  })
})
