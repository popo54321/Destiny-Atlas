// @vitest-environment happy-dom
// The rest of the world in the look-things-up topics, and following a people's customs (J100), with pretend
// entries, so the rules hold whatever the world files have in them.
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, type ReactElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { monthFestivals } from '../calendar/month/festivals.ts'
import type { FromWorker } from '../export/worker/protocol.ts'
import { createRunner } from '../export/worker/runner.ts'
import { _resetPeopleCache } from '../people/people.ts'
import { planNotices } from '../reminders/plan.ts'
import { planInput } from '../reminders/input.ts'
import { makeNotices } from '../reminders/run.ts'
import { setReminders } from '../reminders/settings.ts'
import { CHARMS } from '../sections/charms/charmList.ts'
import { STONES } from '../sections/charms/data.ts'
import { FESTIVALS } from '../sections/festivals/data.ts'
import type { Festival } from '../sections/festivals/types.ts'
import { holyDaysOn } from '../sections/festivals/upcoming.ts'
import { TIPS } from '../sections/house/data.ts'
import { PLACES } from '../sections/pray/data.ts'
import { SIGNS } from '../sections/signs/data.ts'
import { CHARMS_WORLD, DREAMS_WORLD, FESTIVALS_WORLD, HOUSE_WORLD, PRAY_WORLD, SIGNS_WORLD } from '../sections/world.ts'
import { _resetFollowed, getFollowed, toggleFollow } from '../shared/lens/customs.ts'
import { customsOf } from '../shared/lens/customsOf.ts'
import { _resetLensCache, getLensState, lensArts, shownOrigins, startFilter } from '../shared/lens/lens.ts'
import { mineLabel } from '../shared/lens/lensLabel.ts'
import { LensChoices } from '../shared/lens/LensPanel.tsx'
import type { OriginId } from '../systems/regions.ts'
import CharmsPage from './charms/CharmsPage.tsx'
import type { WorldDream } from '../sections/dreams/types.ts'
import DreamsPage from './dreams/DreamsPage.tsx'
import FestivalsPage from './festivals/FestivalsPage.tsx'
import HousePage from './house/HousePage.tsx'
import PrayPage from './pray/PrayPage.tsx'
import SignsPage from './signs/SignsPage.tsx'
import { holyToday } from './today/holyToday.ts'

vi.mock('../shared/useInSteps.ts', () => import('../shared/atOnce.ts'))

const T = (s: string) => ({ en: s, th: `ทดสอบ ${s}` })
const FAIR = { year: 2027, month: 3, day: 10 }
const festival = (id: string, name: string, origins: OriginId[]): Festival & Required<Pick<Festival, 'firstTime' | 'dates'>> => ({ ...FESTIVALS[0], id, names: T(name), origins, firstTime: T(`Try ${name}`), dates: (y) => (y === 2027 ? [{ start: FAIR }] : []) })

let root: Root | null = null
let box: HTMLDivElement
const clear = () => {
  act(() => root?.unmount())
  root = null
  box?.remove()
}
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})
const fill = () => {
  CHARMS_WORLD._set({ charms: [{ ...CHARMS[0], id: 'pretend-charm', names: T('Pretend charm'), origins: ['turkish'] }, { ...CHARMS[0], id: 'pretend-lace', names: T('Pretend lace'), origins: ['irish'] }], stones: [{ ...STONES[0], id: 'pretend-stone', names: T('Pretend stone'), origins: ['igbo'] }] })
  FESTIVALS_WORLD._set({ festivals: [festival('pretend-fair', 'Pretend fair', ['turkish', 'kurdish']), festival('pretend-dew', 'Pretend dew', ['lithuanian'])] })
  HOUSE_WORLD._set({ tips: [{ ...TIPS[0], id: 'pretend-tip', names: T('Pretend tip'), tradition: 'latvian' }] })
  PRAY_WORLD._set({ places: [{ ...PLACES[0], id: 'pretend-rock', names: T('Pretend rock'), search: ['zzyzx'], origins: ['mongolian'] }] })
  SIGNS_WORLD._set({
    signs: [{ ...SIGNS[0], id: 'pretend-sign', names: T('Pretend cuckoo'), readings: [{ tradition: 'slavic', tone: 'good', meaning: T('A pretend year of money') }] }],
    readings: [{ sign: 'black-cat', tradition: 'turkish', tone: 'good', meaning: T('A pretend welcome'), sources: SIGNS[0].sources }],
    undo: [],
  })
  DREAMS_WORLD._set({ readings: [{ dream: 'snake', tradition: 'ancient-greek', says: T('Pretend riches'), sources: [] }], customs: [] })
}
beforeEach(fill)
afterEach(() => {
  clear()
  localStorage.clear()
  _resetLensCache()
  _resetFollowed()
  for (const w of [CHARMS_WORLD, DREAMS_WORLD, FESTIVALS_WORLD, HOUSE_WORLD, PRAY_WORLD, SIGNS_WORLD]) w._set()
})

function choose(lens: string, followed: OriginId[] = []) {
  localStorage.setItem('bazi.lang.v1', 'en')
  localStorage.setItem('bazi.lens.v1', JSON.stringify({ lens, combine: false, chosen: true }))
  localStorage.setItem('bazi.customs.v1', JSON.stringify(followed))
  _resetLensCache()
  _resetFollowed()
  _resetPeopleCache()
}
function show(el: ReactElement, lens: string, followed: OriginId[] = []): void {
  if (root) clear()
  choose(lens, followed)
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(el))
}
const page = { go: () => {}, tabs: [] }
const fold = () => box.querySelector<HTMLDetailsElement>('.world-fold')
/** The titles of the cards in the list itself, outside the fold. */
const cards = () => [...box.querySelectorAll('.shelf-card')].filter((c) => !c.closest('.world-fold')).map((c) => c.querySelector('strong')!.textContent!)
const open = (d: HTMLDetailsElement) =>
  act(() => {
    d.open = true
    d.dispatchEvent(new Event('toggle'))
  })
const press = (text: string) => act(() => [...box.querySelectorAll<HTMLElement>('button')].find((b) => b.textContent!.includes(text))!.click())

describe('the closed line at the end of a list', () => {
  it.each([
    ['Charms', <CharmsPage key="p" {...page} />],
    ['Festivals', <FestivalsPage key="p" {...page} />],
    ['Lucky home', <HousePage key="p" {...page} />],
    ['Places to pray', <PrayPage key="p" {...page} />],
    ['Signs', <SignsPage key="p" />],
  ])('%s: a Thai reader’s list is what it was, with one closed line more', (_, el) => {
    for (const lens of ['culture:thai', 'mix:thai+chinese', 'all']) {
      fill()
      show(el, lens)
      const now = cards()
      expect(now.join()).not.toContain('Pretend')
      expect(fold()!.open).toBe(false)
      expect(fold()!.textContent).toMatch(/^From the rest of the world \(\d+\)$/)
      const adjust = box.querySelector('.shelf-adjust')!.textContent
      for (const w of [CHARMS_WORLD, FESTIVALS_WORLD, HOUSE_WORLD, PRAY_WORLD, SIGNS_WORLD]) w._set({})
      show(el, lens)
      expect(cards()).toEqual(now)
      expect(box.querySelector('.shelf-adjust')!.textContent).toBe(adjust)
    }
  })
  it('is not there when a topic has nothing from the rest of the world', () => {
    HOUSE_WORLD._set({})
    PRAY_WORLD._set({})
    show(<HousePage {...page} />, 'culture:thai')
    expect(fold()).toBeNull()
    // Places to pray always has one: Shwedagon and the rest of the app's own list that none of the first six keeps (J102).
    show(<PrayPage {...page} />, 'culture:thai')
    open(fold()!)
    expect(fold()!.textContent).toContain('Shwedagon')
    expect(fold()!.textContent).not.toContain('Pretend')
  })
  it('opens to a row a region, then the entries with their people’s name; an entry opened from it comes back to the open fold', () => {
    show(<CharmsPage {...page} />, 'culture:thai')
    open(fold()!)
    const rows = [...fold()!.querySelectorAll<HTMLDetailsElement>('details')]
    // The blue eye bead stands among the app's own charms, but it is Turkish first.
    expect(rows.map((r) => r.querySelector('.fold-title')!.textContent)).toEqual(['The Middle East and Africa (2)', 'The West (1)'])
    open(rows[0])
    expect(fold()!.textContent).toContain('Turkish')
    press('Pretend charm')
    expect(box.querySelector('h2')!.textContent).toBe('Pretend charm')
    press('Back to the list')
    expect(fold()!.open).toBe(true)
    expect(fold()!.textContent).toContain('Pretend charm')
  })
  it('puts a people that comes under a chosen culture in the list, its own entries first', () => {
    show(<CharmsPage {...page} />, 'culture:western')
    expect(cards().at(-1)).toBe('Pretend lace')
    show(<HousePage {...page} />, 'culture:western')
    expect(cards()).toEqual(['Pretend tip'])
  })
  it('holds what a search finds elsewhere, open when nothing else was found', () => {
    show(<PrayPage {...page} />, 'culture:thai')
    const input = box.querySelector('input')!
    act(() => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, 'zzyzx')
      input.dispatchEvent(new Event('input', { bubbles: true }))
    })
    expect(fold()!.open).toBe(true)
    expect(fold()!.textContent).toContain('Pretend rock')
    expect(cards()).toEqual([])
  })
})

describe('a sign and a dream that another people reads too', () => {
  it('keeps the card and the page as they were, with the new reading folded', () => {
    show(<SignsPage />, 'culture:thai')
    const card = [...box.querySelectorAll('.shelf-card')].find((c) => c.textContent!.includes('black cat'))!
    expect(card.textContent).toContain('+1 more')
    expect(card.textContent).not.toContain('Turkish')
    act(() => (card as HTMLElement).click())
    expect(box.textContent).not.toContain('A pretend welcome')
    open(fold()!)
    expect(box.textContent).toContain('A pretend welcome')
    show(<SignsPage />, 'culture:thai', ['turkish'])
    expect([...box.querySelectorAll('.shelf-card')].find((c) => c.textContent!.includes('black cat'))!.textContent).toContain('Turkish: ')
  })
  it('folds a new book with everything chosen, and opens it for someone who follows its people', () => {
    const snake = (lens: string, followed: OriginId[] = []) => {
      show(<DreamsPage />, lens, followed)
      act(() => [...box.querySelectorAll<HTMLElement>('.shelf-card')].find((c) => /snake/i.test(c.querySelector('strong')!.textContent!))!.click())
      return [...box.querySelectorAll('.shelf-part')].find((p) => p.textContent!.includes('Pretend riches'))?.closest('.dream-others') != null
    }
    expect(snake('all')).toBe(true)
    expect(snake('culture:thai')).toBe(true)
    expect(snake('all', ['ancient-greek'])).toBe(false)
  })
})

describe('dreams and moles of the rest of the world (J104)', () => {
  const type = (text: string) => {
    const input = box.querySelector('input')!
    act(() => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, text)
      input.dispatchEvent(new Event('input', { bubbles: true }))
    })
  }
  const snake = () => act(() => [...box.querySelectorAll<HTMLElement>('.shelf-card')].find((c) => /snake/i.test(c.querySelector('strong')!.textContent!))!.click())
  const page1 = { title: 'Pretend page', url: 'https://example.org/1' }
  it('puts a region’s readings on one card with their time, the agreeing line first and their pages last', () => {
    DREAMS_WORLD._set({
      readings: [{ dream: 'snake', tradition: 'ancient-greek', where: T('Pretend time'), says: T('Pretend riches'), sources: [page1] }, { dream: 'snake', tradition: 'irish', says: T('Pretend luck'), sources: [page1] }],
      shared: [{ dream: 'snake', origins: ['irish'], says: T('Pretend people agree'), sources: [page1] }],
    })
    // Western has Miller's book, so the peoples it brings along fold too.
    for (const lens of ['culture:thai', 'culture:western', 'all']) {
      show(<DreamsPage />, lens)
      snake()
      const others = box.querySelector('.dream-others')!
      const west = [...others.querySelectorAll('.shelf-part')].filter((p) => p.querySelector('h3')!.textContent === 'The West')
      expect(west).toHaveLength(1)
      expect(west[0].textContent).toMatch(/Pretend time.*Pretend riches.*Pretend luck/)
      expect(others.querySelector('.dream-shared')!.textContent).toBe('Pretend people agree')
      expect([...box.querySelectorAll('a')].filter((a) => a.textContent === 'Pretend page').map((a) => a.closest('.dream-others') === others)).toEqual([true])
    }
  })
  it('finds a dream only the rest of the world reads, and opens it', () => {
    const d: WorldDream = { id: 'pretend-kite', theme: 'nature', icon: '🪁', names: T('Pretend kite'), keywords: ['zzyzx'], calm: T('Pretend calm'), sources: [page1], readings: [{ tradition: 'irish', says: T('Pretend wind'), sources: [page1] }] }
    DREAMS_WORLD._set({ dreams: [d] })
    show(<DreamsPage />, 'culture:thai')
    expect(fold()!.open).toBe(false)
    type('zzyzx')
    expect(cards()).toEqual([])
    expect(fold()!.open).toBe(true)
    press('Pretend kite')
    expect(box.textContent).toContain('Pretend wind')
  })
  it('folds what another people says of a mole, and opens it for a follower', () => {
    SIGNS_WORLD._set({ moles: [{ place: 'forehead', tradition: 'native-hawaiian', tone: 'good', text: T('Pretend mole'), sources: [page1] }] })
    for (const followed of [[], ['native-hawaiian']] as OriginId[][]) {
      show(<SignsPage />, 'culture:thai', followed)
      act(() => box.querySelector<HTMLElement>('.sign-to-moles')!.click())
      act(() => [...box.querySelectorAll<HTMLElement>('.mole-places button')].find((b) => b.textContent === 'Forehead')!.click())
      expect(box.textContent!.includes('Pretend mole')).toBe(followed.length > 0)
      expect(fold() === null).toBe(followed.length > 0)
    }
  })
})

describe('following a people for its customs only', () => {
  it('adds its entries and changes no reading', () => {
    show(<CharmsPage {...page} />, 'culture:thai')
    const thai = cards()
    open(fold()!)
    open(fold()!.querySelector('details')!)
    press('Pretend charm')
    press('Always show Turkish customs')
    expect(JSON.parse(localStorage.getItem('bazi.customs.v1')!)).toEqual(['turkish'])
    press('Back to the list')
    expect(cards()).toEqual([...thai, 'Blue eye bead (nazar)', 'Pretend charm'].map((t) => (t.startsWith('Blue') ? CHARMS.find((c) => c.id === 'nazar')!.names.en : t)))
    expect(box.querySelector('.lens-only')!.textContent).toContain('Showing Thai + Turkish only')
    expect(lensArts(getLensState().lens)).toEqual(['thai'])
    expect(JSON.parse(localStorage.getItem('bazi.lens.v1')!).lens).toBe('culture:thai')
  })
  it('stands before the rest with everything chosen, and never hides a page that has nothing for the choice', () => {
    show(<PrayPage {...page} />, 'all', ['mongolian'])
    expect(cards()[0]).toBe('Pretend rock')
    show(<PrayPage {...page} />, 'culture:western', ['mongolian'])
    expect(cards().length).toBe(PLACES.length + 1)
  })
  it('works for one of the first six without its arts', () => {
    choose('culture:thai', ['japanese'])
    expect(shownOrigins()).toEqual(['thai', 'japanese'])
    expect(startFilter(['thai', 'chinese', 'japanese'] as const)).toBe('mine')
    expect(mineLabel('en')).toBe('Thai + Japanese')
    expect(holyToday({ year: 2027, month: 7, day: 7 }, 'culture:thai').festivals.map((f) => f.id)).toContain('tanabata')
    expect(lensArts('culture:thai')).toEqual(['thai'])
  })
  it('keeps what it reads from storage tidy', () => {
    localStorage.setItem('bazi.customs.v1', JSON.stringify(['turkish', 'martian', 'turkish', 7]))
    _resetFollowed()
    expect(getFollowed()).toEqual(['turkish'])
    localStorage.setItem('bazi.customs.v1', '"no"')
    _resetFollowed()
    expect(getFollowed()).toEqual([])
    toggleFollow('irish')
    toggleFollow('irish')
    expect(getFollowed()).toEqual([])
  })
})

describe('a festival of a new people on Today, Home, the Calendar and in reminders', () => {
  const told = (lens: string, followed: OriginId[] = []) => {
    choose(lens, followed)
    setReminders({ followed: true })
    const input = { ...planInput(), settings: { on: ['festival' as const], time: '07:00', purpose: 'any' } }
    return {
      home: holyToday(FAIR, getLensState().lens).festivals.map((f) => f.id),
      calendar: (monthFestivals(2027, 3, shownOrigins()).get('2027-03-10') ?? []).map((f) => f.festival.id),
      reminders: planNotices(input, { year: 2027, month: 3, day: 10 }, 1).map((n) => n.title),
    }
  }
  it('comes to nobody on Western, Everything or Thai', () => {
    for (const lens of ['culture:western', 'all', 'culture:thai', 'mix:thai+western']) {
      const t = told(lens)
      expect([...t.home, ...t.calendar].filter((id) => id.startsWith('pretend')), lens).toEqual([])
      expect(t.reminders.join(), lens).not.toContain('Pretend')
    }
  })
  it('comes to whoever follows its people, and the text is its own', () => {
    const t = told('culture:thai', ['lithuanian'])
    expect(t.home).toEqual(['pretend-dew'])
    expect(t.calendar).toEqual(['pretend-dew'])
    expect(t.reminders).toEqual(['Wed 10 March · Pretend dew'].map(() => expect.stringContaining('Pretend dew')))
    expect(holyDaysOn(FAIR, ['kurdish']).map((x) => x.f.id)).toEqual(['pretend-fair'])
  })
  it('is not in the reminders until the reader asks for it there (J107)', () => {
    choose('culture:thai', ['turkish', 'japanese'])
    setReminders({ followed: false })
    expect(planInput().cultures).toEqual(['thai'])
    setReminders({ followed: true })
    expect(planInput().cultures).toEqual(shownOrigins())
    expect(shownOrigins()).toContain('turkish')
  })
  it('is there when the reminders are planned in the page', async () => {
    choose('culture:thai', ['turkish'])
    setReminders({ followed: true })
    const input = { ...planInput(), settings: { on: ['festival' as const], time: '07:00', purpose: 'any' } }
    expect((await makeNotices(input, FAIR, 1, { makeWorker: null })).map((n) => n.title).join()).toContain('Pretend fair')
  })
  it('is there when a worker plans them', async () => {
    choose('culture:thai', ['turkish'])
    setReminders({ followed: true })
    const input = { ...planInput(), settings: { on: ['festival' as const], time: '07:00', purpose: 'any' } }
    const got = await new Promise<FromWorker>((done) => createRunner(done, () => {})({ type: 'notices', input, from: FAIR, days: 1, storage: [] }))
    expect(JSON.stringify(got)).toContain('Pretend fair')
  })
  it('still stands in the list to look up for someone who follows the West', () => {
    show(<FestivalsPage {...page} />, 'culture:western')
    // Its next day is in the 12 months from today only while 10 March 2027 is ahead.
    const list = cards().join()
    if (new Date() < new Date('2027-03-10')) expect(list).toContain('Pretend dew')
    expect(list).not.toContain('Pretend fair')
  })
})

describe('the customs in What to see', () => {
  it('offers a people only when a topic has something of it, and says where', async () => {
    const has = await customsOf()
    expect(has.get('turkish')).toContain('charms')
    expect(has.has('martian' as OriginId)).toBe(false)
    show(<LensChoices lang="en" />, 'culture:thai')
    const row = box.querySelector<HTMLDetailsElement>('.lens-customs-fold')!
    expect(row.open).toBe(false)
    open(row)
    await act(async () => void (await customsOf()))
    expect([...row.querySelectorAll('.lens-row b')].map((b) => b.textContent)).toEqual(expect.arrayContaining(['Chinese', 'Japanese', 'Turkish', 'Greek', 'Iranian']))
    expect(row.querySelector('.lens-locked')!.textContent).toBe('✓ThaiComes with your Thai arts🔒')
    press('Turkish')
    expect(getFollowed()).toEqual(['turkish'])
    expect(row.querySelector('summary')!.textContent).toContain('Turkish')
    expect(getLensState().lens).toBe('culture:thai')
  })
  it('locks each of the first six on with everything chosen, since they are all there', async () => {
    show(<LensChoices lang="en" />, 'all')
    open(box.querySelector<HTMLDetailsElement>('.lens-customs-fold')!)
    await act(async () => void (await customsOf()))
    expect([...box.querySelectorAll('.lens-locked b')].map((b) => b.textContent).sort()).toEqual(['Chinese', 'Indian', 'Japanese', 'Korean', 'Thai', 'Western'])
    expect([...box.querySelectorAll('.lens-customs b')].map((b) => b.textContent)).toContain('Turkish')
  })
})
