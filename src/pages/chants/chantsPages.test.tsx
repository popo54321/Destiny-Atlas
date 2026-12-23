// @vitest-environment happy-dom
// The chants page, the vows page, the vows card on Today and the links between them (ROADMAP J35).
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, type ReactElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { setLang } from '../../i18n/lang.ts'
import { _resetPeopleCache, activePerson, addPerson, setActive } from '../../people/people.ts'
import { EMPTY_VOW, _resetVowsCache, addVow, getVows } from '../../people/vows.ts'
import { CHANTS } from '../../sections/chants/data.ts'
import { CHANTS_WORLD } from '../../sections/chants/handle.ts'
import { OTHER_CHANTS, OTHER_VOWS } from '../../sections/chants/others.ts'
import { _resetFollowed } from '../../shared/lens/customs.ts'
import { _resetLensCache, isOwn } from '../../shared/lens/lens.ts'
import BirthdayPage from '../birth/BirthdayPage.tsx'
import { clearGoodDaysAsk, peekGoodDaysAsk } from '../gooddays/handoff.ts'
import PrayPage from '../pray/PrayPage.tsx'
import { askPlace } from '../pray/handoff.ts'
import ChantsPage from './ChantsPage.tsx'
import { VowsDue } from './VowsDue.tsx'
import VowsPage from './VowsPage.tsx'
import { clearChantAsk, clearVowAsk, openChant } from './handoff.ts'
import { VOW_WORDS } from './words.ts'

let root: Root | null = null
let box: HTMLDivElement
const go = vi.fn()
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  window.scrollTo = () => {}
})
beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'], now: new Date(2026, 11, 22, 12) })
  localStorage.clear()
  _resetPeopleCache()
  _resetVowsCache()
  clearChantAsk()
  clearVowAsk()
  clearGoodDaysAsk()
  go.mockClear()
  setLang('en')
})
afterEach(() => {
  act(() => root?.unmount())
  root = null
  box?.remove()
  vi.useRealTimers()
  vi.restoreAllMocks()
  setLang('en')
})
function show(el: ReactElement) {
  act(() => root?.unmount())
  box?.remove()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(el))
}
const tap = (label: string) => {
  const b = [...box.querySelectorAll('button')].find((x) => x.textContent!.trim() === label)
  expect(b, label).toBeTruthy()
  act(() => b!.click())
}
const card = (text: string) => act(() => [...box.querySelectorAll<HTMLButtonElement>('.shelf-card')].find((b) => b.textContent!.includes(text))!.click())
const chantsPage = () => show(<ChantsPage go={go} tabs={[]} />)
const vowsPage = () => show(<VowsPage go={go} tabs={[]} />)

describe('the chants page', () => {
  it('lists every chant, and links the birthday prayer and the promises', () => {
    chantsPage()
    // With everything chosen, the prayers of the other peoples with an art are in the page too (J124).
    const own = OTHER_CHANTS.filter((c) => isOwn({ origins: c.origins ?? [] }))
    expect(own.length).toBeGreaterThan(0)
    expect(box.querySelectorAll('.shelf-card')).toHaveLength(CHANTS.length + own.length + 1)
    card('The prayer of your birth day')
    expect(go).toHaveBeenLastCalledWith('birthday')
    tap('My promises and thanks')
    expect(go).toHaveBeenLastCalledWith('vows')
    for (const a of box.querySelectorAll<HTMLAnchorElement>('a.chant-link')) expect(a.target).toBe('_blank')
  })
  it('opens one: the Namo first, the words with their sound, the meaning, and where to say it', () => {
    chantsPage()
    card('Ganesha')
    expect(box.querySelector('h2')!.textContent).toContain('Ganesha')
    expect(box.textContent).toContain('3, 5, 7 or 9 times')
    expect(box.textContent).not.toContain('First, three times')
    expect(box.textContent).toContain('Om Sri Ganeshaya Namaha')
    tap('← Back to the list')
    card('Itipiso')
    expect(box.textContent).toContain('First, three times')
    expect(box.querySelector('.chant-thai')!.textContent).toBe('นะโม ตัสสะ ภะคะวะโต อะระหะโต สัมมาสัมพุทธัสสะ')
    expect(box.querySelector('.chant-sound')!.textContent).toBe('na-mo tat-sa pha-kha-wa-to a-ra-ha-to sam-ma-sam-phut-that-sa')
  })
  it('shows Thai readers no English letters in the chant', () => {
    setLang('th')
    for (const c of CHANTS) {
      openChant(go, c.id)
      chantsPage()
      expect(box.querySelector('.chant-sound'), c.id).toBeNull()
      for (const part of box.querySelectorAll('.shelf-part:not(:last-child)')) expect(part.textContent!.replace(/Holy Moo/g, ''), c.id).not.toMatch(/[A-Za-z]/)
    }
  })
  it('keeps the size of the letters, on the birthday page too', () => {
    openChant(go, 'namo')
    chantsPage()
    const size = () => box.querySelector<HTMLElement>('.chant')!.style.getPropertyValue('--chant-size')
    expect(size()).toBe('1.4rem')
    tap('Largest')
    expect(size()).toBe('2.3rem')
    expect(localStorage.getItem('bazi.chantSize.v1')).toBe('largest')
    setActive(addPerson({ ...DEFAULT_FORM, name: 'Nid', date: '1990-02-02' }))
    show(<BirthdayPage go={go} tabs={[]} />)
    expect(size()).toBe('2.3rem')
    tap('The whole Itipiso chant')
    expect(go).toHaveBeenLastCalledWith('chants')
    chantsPage()
    expect(box.querySelector('h2')!.textContent).toContain('Itipiso')
  })
})

describe('prayers and promises of other peoples (J106)', () => {
  const loaded = () => act(async () => void (await CHANTS_WORLD.load()))
  const follow = (ids: string[], lens: string) => {
    localStorage.setItem('bazi.customs.v1', JSON.stringify(ids))
    localStorage.setItem('bazi.lens.v1', JSON.stringify({ lens, combine: true, chosen: true }))
    _resetFollowed()
    _resetLensCache()
  }
  afterEach(() => follow([], 'culture:thai'))
  it('waits in the closed line for a Thai reader, and opens from there', async () => {
    follow([], 'culture:thai')
    chantsPage()
    await loaded()
    expect(box.querySelectorAll('.shelf-card')).toHaveLength(CHANTS.length + 1)
    expect(box.querySelector('.world-fold')!.textContent).toBe('From the rest of the world (7)')
    act(() => void openChant(go, 'om-mani'))
    chantsPage()
    expect(box.querySelector('.chant-original')!.getAttribute('lang')).toBe('bo')
    expect(box.textContent).toContain('May anyone say it?')
    expect(box.textContent).not.toContain('First, three times')
    expect(box.textContent).toContain('Always show Tibetan customs')
  })
  it('come first for the people chosen or followed', async () => {
    follow(['tibetan'], 'culture:indian')
    chantsPage()
    await loaded()
    expect(box.querySelector('.chant-group')!.textContent).toContain('Navkar')
    expect(box.querySelector('.chant-group')!.textContent).toContain('Om mani padme hum')
    expect(box.querySelector('.world-fold')!.textContent).toBe('From the rest of the world (4)')
  })
  it('tells how others say thank you, a followed people’s first', async () => {
    follow(['yoruba'], 'culture:thai')
    vowsPage()
    const fold = [...box.querySelectorAll('details')].find((d) => d.textContent!.includes('How other peoples say thank you'))!
    act(() => fold.querySelector('summary')!.click())
    await loaded()
    const rows = [...fold.querySelectorAll('.custom-fold > summary')].map((s) => s.textContent)
    expect(rows[0]).toContain('Nigeria')
    expect(rows).toHaveLength(OTHER_VOWS.length + CHANTS_WORLD.now().vows.length)
  })
})

describe('Places to pray', () => {
  it('links the chants said there, and begins a promise made there', () => {
    askPlace('wat-chulamani')
    show(<PrayPage go={go} />)
    const link = box.querySelector<HTMLButtonElement>('.chant-link')!
    expect(link.textContent).toContain('Thao Wessuwan')
    act(() => link.click())
    expect(go).toHaveBeenLastCalledWith('chants')
    tap('Write down a promise made here')
    expect(go).toHaveBeenLastCalledWith('vows')
    vowsPage()
    expect(box.querySelectorAll<HTMLInputElement>('.vow-form input')[1].value).toContain('Chulamani')
  })
})

describe('the vows page', () => {
  const fill = (n: number, value: string) => {
    const el = box.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('.vow-form input, .vow-form textarea')[n]
    const set = Object.getOwnPropertyDescriptor(el instanceof HTMLTextAreaElement ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype, 'value')!.set!
    act(() => {
      set.call(el, value)
      el.dispatchEvent(new Event('input', { bubbles: true }))
    })
  }
  const choose = (n: number, value: string) => {
    const el = box.querySelectorAll<HTMLSelectElement>('.vow-form select')[n]
    act(() => {
      el.value = value
      el.dispatchEvent(new Event('change', { bubbles: true }))
    })
  }
  const submit = () => act(() => box.querySelector('form')!.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })))
  it('writes one down, asks for a day to give thanks, marks it kept and undoes that', () => {
    vowsPage()
    expect(box.textContent).toContain('No promises written down yet.')
    tap('+ Write down a promise')
    submit()
    expect(box.querySelector('[role=alert]')).not.toBeNull()
    fill(0, 'Ganesha')
    fill(3, '9 garlands')
    choose(2, '01')
    choose(3, '01')
    fill(5, '2027')
    submit()
    expect(getVows()).toMatchObject([{ personId: activePerson().id, to: 'Ganesha', promised: '9 garlands', made: '2026-12-22', due: '2027-01-01' }])
    expect(box.querySelector('.vow-due')!.textContent).toBe('Give thanks by 1 Jan 2027 (in 10 days)')
    tap('Find a good day to go')
    expect(peekGoodDaysAsk()).toEqual({ purpose: 'vowthanks', from: '2026-12-22', days: 11 })
    tap('I have given thanks')
    expect(getVows()[0].done).toBe('2026-12-22')
    act(() => box.querySelector<HTMLElement>('.vows-page details summary')!.click())
    tap('Not done after all')
    expect(getVows()[0].done).toBeNull()
  })
  it('keeps a half-written promise when the page is left, and never saves one with half a date (J117)', () => {
    vowsPage()
    tap('+ Write down a promise')
    fill(0, 'Ganesha')
    vowsPage()
    expect(box.querySelector<HTMLInputElement>('.vow-form input')!.value).toBe('Ganesha')
    choose(2, '15')
    choose(3, '01')
    fill(5, '70')
    act(() => box.querySelector<HTMLButtonElement>('.vow-form [type=submit]')!.click())
    expect(getVows()).toEqual([])
    expect(box.querySelector('.vow-form [role=alert]')!.textContent).toContain('all four figures')
    tap('Cancel')
    vowsPage()
    expect(box.querySelector('.vow-form')).toBeNull()
  })
  it('shows only the chosen person’s promises, and deletes after asking', () => {
    addVow(activePerson().id, { ...EMPTY_VOW, to: 'Brahma' })
    setActive(addPerson({ ...DEFAULT_FORM, name: 'Nid' }))
    vowsPage()
    expect(box.textContent).toContain('Promises made by Nid')
    expect(box.querySelector('.vow-card')).toBeNull()
    addVow(activePerson().id, { ...EMPTY_VOW, to: 'Rahu' })
    vowsPage()
    const ask = vi.fn(() => false)
    vi.stubGlobal('confirm', ask)
    tap('Delete')
    expect(getVows()).toHaveLength(2)
    ask.mockReturnValue(true)
    tap('Delete')
    expect(getVows().map((v) => v.to)).toEqual(['Brahma'])
    vi.unstubAllGlobals()
  })
  it('never threatens anyone about a late promise', () => {
    for (const w of [VOW_WORDS.en, VOW_WORDS.th]) {
      const all = Object.values(w).flatMap((x) => (typeof x === 'function' ? (x as (...a: unknown[]) => string)('2026-12-01', 3) : x)).join(' ')
      expect(all).not.toMatch(/bad luck|punish|curse|must|ซวย|โชคร้าย|อาถรรพ์|ลงโทษ|เคราะห์|ภัย|ต้องรีบ/)
    }
  })
})

describe('the promises on Today', () => {
  it('is empty until a day is near, then says it calmly', () => {
    const me = activePerson().id
    show(<VowsDue go={go} />)
    expect(box.innerHTML).toBe('')
    act(() => void addVow(me, { ...EMPTY_VOW, to: 'Brahma', due: '2027-03-01' }))
    expect(box.innerHTML).toBe('')
    act(() => void addVow(me, { ...EMPTY_VOW, to: 'Rahu', promised: '8 black foods', due: '2026-12-20' }))
    expect(box.textContent).toContain('Rahu · 8 black foods')
    expect(box.textContent).toContain('You can still go, whenever you are ready.')
    tap('My promises and thanks')
    expect(go).toHaveBeenLastCalledWith('vows')
  })
})
