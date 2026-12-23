// @vitest-environment happy-dom
// Choosing a tradition also chooses its customs, and they can't be taken off (J124).
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { act, type ReactElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { ART_BASE, ORDER } from '../../arts/base.ts'
import type { ArtId } from '../../arts/ids.ts'
import { _resetPeopleCache } from '../../people/people.ts'
import { DREAMS } from '../../sections/dreams/data.ts'
import type { WorldDream } from '../../sections/dreams/types.ts'
import { TIPS } from '../../sections/house/data.ts'
import { STONES } from '../../sections/charms/data.ts'
import { CHARMS, CHARM_ORIGINS } from '../../sections/charms/charmList.ts'
import { CHARMS_WORLD, DREAMS_WORLD, HOUSE_WORLD, PRAY_WORLD } from '../../sections/world.ts'
import { GROUPS } from '../../systems/groups.ts'
import { ORIGINS, type OriginId } from '../../systems/regions.ts'
import CharmsPage from '../../pages/charms/CharmsPage.tsx'
import ChantsPage from '../../pages/chants/ChantsPage.tsx'
import DreamsPage from '../../pages/dreams/DreamsPage.tsx'
import HousePage from '../../pages/house/HousePage.tsx'
import { _resetFollowed, getFollowed } from './customs.ts'
import { customsOf } from './customsOf.ts'
import { LensChoices } from './LensPanel.tsx'
import { _resetLensCache, broughtBy, inFilter, isMine, isOwn, lensOf, setLens, startFilter, toggled, type Lens } from './lens.ts'
import { mineLabel } from './lensLabel.ts'
import { sortWorld } from './useWorld.ts'

const T = (t: string) => ({ en: t, th: t })
const page = { go: () => {}, tabs: [] }
let root: Root | null = null
let box: HTMLDivElement
const clear = () => {
  act(() => root?.unmount())
  root = null
  box?.remove()
}
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  window.scrollTo = () => {}
})
afterEach(() => {
  clear()
  localStorage.clear()
  _resetLensCache()
  _resetFollowed()
  for (const w of [CHARMS_WORLD, DREAMS_WORLD, HOUSE_WORLD, PRAY_WORLD]) w._set()
})
function choose(lens: Lens, followed: OriginId[] = [], lang = 'en') {
  localStorage.setItem('bazi.lang.v1', lang)
  localStorage.setItem('bazi.lens.v1', JSON.stringify({ lens, combine: false, chosen: true }))
  localStorage.setItem('bazi.customs.v1', JSON.stringify(followed))
  _resetLensCache()
  _resetFollowed()
  _resetPeopleCache()
}
function show(el: ReactElement, lens: Lens, followed: OriginId[] = []) {
  if (root) clear()
  choose(lens, followed)
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(el))
}
const locked = (lens: Lens) => (Object.keys(ORIGINS) as OriginId[]).filter((o) => broughtBy(o, lens))

describe('which peoples a choice brings', () => {
  it('is each culture with an art in the choice, from the registry: whole, by any one of its arts, or in a mix', () => {
    expect(GROUPS).toHaveLength(9)
    for (const g of GROUPS) {
      expect(locked(`culture:${g.id}`), g.id).toContain(g.id)
      for (const a of g.arts) expect(locked(`art:${a}`), a).toEqual(locked(`culture:${g.id}`))
    }
    for (const a of ORDER.culture as readonly ArtId[]) expect(broughtBy(ART_BASE[a].culture, lensOf([a])!)).toBe(ART_BASE[a].culture)
    expect(locked('mix:thai+art.flyingstars')).toEqual(['thai', 'chinese'])
  })
  it('is every culture with an art with Everything, and never a people without one', () => {
    for (const g of GROUPS) expect(broughtBy(g.id, 'world')).toBe(g.id)
    expect(locked('all')).toEqual(['thai', 'chinese', 'japanese', 'korean', 'indian', 'western'])
    for (const o of ['turkish', 'irish', 'greek', 'mongolian'] as const) expect(broughtBy(o, 'world'), o).toBeNull()
  })
  it('counts the Javanese and the Balinese with the one art they share', () => {
    expect(locked('culture:javabali')).toEqual(['javabali', 'javanese', 'balinese'])
    expect(startFilter(['thai', 'chinese', 'javanese', 'balinese', 'turkish'] as const, 'mix:thai+javabali')).toBe('mine')
  })
})

describe('the list of customs in “What to see”', () => {
  const open = async () => {
    await act(async () => {
      const fold = box.querySelector<HTMLDetailsElement>('.lens-customs-fold')!
      fold.open = true
      fold.dispatchEvent(new Event('toggle'))
      await customsOf()
    })
  }
  const row = (name: string) => [...box.querySelectorAll<HTMLButtonElement>('.lens-customs .lens-row')].find((r) => r.querySelector('b')!.textContent === name)!
  const tap = (name: string) => act(() => row(name).click())
  const button = (text: string) => [...box.querySelectorAll('button')].find((b) => b.textContent === text)
  const stored = () => JSON.parse(localStorage.getItem('bazi.customs.v1')!)

  it('shows a chosen tradition ticked and locked, and a tap only says why', async () => {
    show(<LensChoices lang="en" />, 'culture:thai')
    await open()
    const thai = row('Thai')
    expect([thai.getAttribute('aria-pressed'), thai.getAttribute('aria-disabled')]).toEqual(['true', 'true'])
    expect(document.getElementById(thai.getAttribute('aria-describedby')!)!.textContent).toBe('Comes with your Thai arts')
    const why = thai.parentElement!.querySelector('[role="status"]')!
    expect(why.textContent).toBe('')
    tap('Thai')
    expect(why.textContent).toContain('You chose Thai above')
    expect(getFollowed()).toEqual([])
    expect(row('Thai').getAttribute('aria-pressed')).toBe('true')
    // The others are ticked and unticked freely, with an art in the app or without.
    for (const name of ['Japanese', 'Turkish']) {
      expect(row(name).getAttribute('aria-disabled')).toBeNull()
      tap(name)
      expect(row(name).getAttribute('aria-pressed')).toBe('true')
      tap(name)
      expect(row(name).getAttribute('aria-pressed')).toBe('false')
    }
  })
  it('keeps a tick made by hand under the lock, and gives it back when the art goes', async () => {
    show(<LensChoices lang="en" />, 'mix:thai+art.ninestar', ['japanese', 'turkish'])
    await open()
    expect(row('Japanese').getAttribute('aria-disabled')).toBe('true')
    expect(box.querySelector('.lens-clear')!.textContent).toBe('You ticked 1Untick all')
    act(() => button('Untick all')!.click())
    expect(stored()).toEqual(['japanese'])
    expect(box.querySelector('.lens-clear')!.textContent).toBe('1 untickedUndo')
    expect(row('Thai').getAttribute('aria-pressed')).toBe('true')
    act(() => button('Undo')!.click())
    expect(stored()).toEqual(['japanese', 'turkish'])
    act(() => setLens(toggled('mix:thai+art.ninestar', 'art:ninestar')))
    expect(row('Japanese').getAttribute('aria-disabled')).toBeNull()
    expect(row('Japanese').getAttribute('aria-pressed')).toBe('true')
    // One that was never ticked by hand goes with its art.
    act(() => setLens('culture:korean'))
    expect(row('Thai').getAttribute('aria-pressed')).toBe('false')
    expect(stored()).toEqual(['japanese', 'turkish'])
  })
  it('locks all nine with Everything, and has nothing to untick', async () => {
    show(<LensChoices lang="en" />, 'world', ['japanese'])
    await open()
    const names = [...box.querySelectorAll('.lens-locked b')].map((b) => b.textContent)
    for (const g of GROUPS) expect(names).toContain(ORIGINS[g.id].name.en)
    expect(box.querySelector('.lens-clear')).toBeNull()
    tap('Thai')
    expect(row('Thai').parentElement!.textContent).toContain('You chose Everything above')
    expect(row('Turkish').getAttribute('aria-disabled')).toBeNull()
  })
})

describe('the pages under More', () => {
  const cards = () => [...box.querySelectorAll('.shelf-card')].filter((c) => !c.closest('.world-fold')).map((c) => c.querySelector('strong')!.textContent!)
  const press = (text: string) => act(() => [...box.querySelectorAll('button')].find((b) => b.textContent === text)!.click())
  const charm = (id: string, origins: OriginId[]) => ({ ...CHARMS[0], id, names: T(id), origins })

  it('“Show all” puts the person’s own first and keeps those of a later art out of the fold', () => {
    CHARMS_WORLD._set({ charms: [charm('Pretend owl', ['burmese']), charm('Pretend eye', ['turkish'])], stones: [{ ...STONES[0], id: 'pretend-stone', names: T('Pretend stone'), origins: ['burmese'] }] })
    show(<CharmsPage {...page} />, 'mix:korean+burmese')
    const own = cards()
    expect(own).toContain('Pretend owl')
    press('Show all')
    expect(cards().slice(0, own.length)).toEqual(own)
    expect(cards()).toHaveLength(CHARMS.length + 1)
    // Opened again, the page starts on the person's own.
    show(<CharmsPage {...page} />, 'mix:korean+burmese')
    expect(cards()).toEqual(own)
  })
  it('keeps a later culture’s entries in the list with Everything, and leaves a people without an art in the fold', () => {
    CHARMS_WORLD._set({ charms: [charm('Pretend owl', ['burmese']), charm('Pretend eye', ['turkish']), charm('Pretend lace', ['irish'])] })
    show(<CharmsPage {...page} />, 'world')
    expect(cards()).toHaveLength(CHARMS.length + 1)
    expect(cards()).toContain('Pretend owl')
    show(<CharmsPage {...page} />, 'all')
    expect(cards()).toHaveLength(CHARMS.length)
  })
  it('shows the one Korean tip to someone who chose Korean beside Thai', () => {
    const tip = TIPS.find((t) => t.tradition === 'korean')!.names.en
    show(<HousePage {...page} />, 'mix:thai+korean')
    expect(cards()).toContain(tip)
    show(<HousePage {...page} />, 'culture:korean')
    expect(cards()[0]).toBe(tip)
    expect(cards().length).toBeGreaterThan(3)
  })
  it('has a dream only a chosen people reads in the list', () => {
    const d: WorldDream = { id: 'pretend-kite', theme: 'nature', icon: '🪁', names: T('Pretend kite'), keywords: ['zzyzx'], calm: T('Pretend calm'), sources: [], readings: [{ tradition: 'burmese', says: T('Pretend wind'), sources: [] }] }
    DREAMS_WORLD._set({ dreams: [d] })
    show(<DreamsPage />, 'culture:burmese')
    expect(cards()).toHaveLength(DREAMS.length + 1)
    expect(cards()[0]).toContain('Pretend kite')
    expect(box.querySelector('.world-fold')).toBeNull()
  })
  it('has the prayers of every chosen people in the page with Everything, after the Thai ones', () => {
    show(<ChantsPage {...page} />, 'world')
    const groups = [...box.querySelectorAll('.chant-group h3')].map((h) => h.textContent)
    expect(groups.at(-1)).toBe('Prayers of the peoples you chose')
    show(<ChantsPage {...page} />, 'culture:japanese')
    expect(box.querySelector('.chant-group h3')!.textContent).toBe('Prayers of the peoples you chose')
  })
})

describe('the shared rules', () => {
  it('does not bring half of Europe along with Everything', () => {
    choose('world')
    expect(isOwn({ origins: ['irish'] }, 'culture:western')).toBe(true)
    expect(isOwn({ origins: ['irish'] }, 'world')).toBe(false)
    expect(isMine('irish', 'culture:western')).toBe(false)
  })
  it('names the choice without a people it already brings', () => {
    choose('culture:javabali', ['balinese', 'turkish'])
    expect(mineLabel('en')).toBe('Java and Bali + Turkish')
  })
  it('starts every page on a filter that holds each chosen tradition the page has', () => {
    for (const g of GROUPS) {
      const f = startFilter(CHARM_ORIGINS, `culture:${g.id}`)
      if (CHARM_ORIGINS.includes(g.id)) expect(inFilter(f, g.id, `culture:${g.id}`), g.id).toBe(true)
    }
  })
  it('sorts a list with no filter: followed first with everything chosen, else all of the person’s own', () => {
    type X = { id: string; of: OriginId[] }
    const x = (id: string, ...of: OriginId[]): X => ({ id, of })
    const main = [x('a', 'thai'), x('b', 'japanese')]
    const world = [x('c', 'burmese'), x('d', 'turkish'), x('e', 'irish')]
    const sorted = () => sortWorld(main, world, null, (l, f) => l.filter((y) => inFilter(f, y.of)), (y) => y.of)
    const ids = (l: X[]) => l.map((y) => y.id).join('')
    choose('mix:japanese+burmese')
    expect([ids(sorted().shown), ids(sorted().rest)]).toEqual(['bca', 'de'])
    choose('world', ['turkish'])
    expect([ids(sorted().shown), ids(sorted().rest)]).toEqual(['dabc', 'e'])
  })
})
