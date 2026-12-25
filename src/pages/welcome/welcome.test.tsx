// @vitest-environment happy-dom
// With nobody's birth date saved, the whole app is the welcome screen (Po, 23 December 2026, J123).
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import App from '../../App.tsx'
import { TABS } from '../../app/tabs.tsx'
import { APP_WORDS } from '../../app/words.ts'
import { DEFAULT_FORM, NEW_FORM } from '../../chart/formState.ts'
import { KEYS } from '../../core/store/index.ts'
import { _resetPeopleCache, activePerson, addPerson, exportPeople, getPeople, removePerson, startWith } from '../../people/people.ts'
import { PRIVACY_NOTE } from '../../people/privacyNote.ts'
import { EMPTY_VOW, addVow, vowsOf } from '../../people/vows.ts'
import { _resetLensCache, getLensState } from '../../shared/lens/lens.ts'

const native = vi.hoisted(() => ({ on: false, back: null as null | (() => void), exit: vi.fn() }))
vi.mock('../../install/native.ts', async (load) => ({ ...(await load<typeof import('../../install/native.ts')>()), isNative: () => native.on }))
vi.mock('@capacitor/app', () => ({ App: { addListener: async (_: string, fn: () => void) => ((native.back = fn), { remove: async () => {} }), exitApp: native.exit } }))

let root: Root | null = null
let box: HTMLDivElement
const forget = () => (_resetPeopleCache(), _resetLensCache())
beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true)
  vi.stubGlobal('scrollTo', () => {})
  localStorage.clear()
  forget()
})
afterEach(() => {
  act(() => root?.unmount())
  root = null
  box?.remove()
  native.on = false
  vi.unstubAllGlobals()
})
const until = async (ok: () => unknown) => {
  for (let i = 0; i < 200 && !ok(); i++) await act(() => new Promise((r) => setTimeout(r, 20)))
  expect(ok()).toBeTruthy()
}
async function open(hash = '', lang = 'en') {
  localStorage.setItem(KEYS.lang, lang)
  history.replaceState(null, '', `#${hash}`)
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  await act(async () => root!.render(<App />))
}
const welcome = () => box.querySelector('.welcome')
const save = (...people: object[]) => {
  localStorage.setItem(KEYS.people, JSON.stringify({ people: people.map((p, i) => ({ id: `p${i}`, updated: '2026-12-01T00:00:00.000Z', ...p })), activeId: 'p0', meId: 'p0' }))
  forget()
}
const set = (el: HTMLInputElement | HTMLSelectElement, v: string) =>
  act(() => {
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value')!.set!.call(el, v)
    el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }))
  })
const typeDate = (d: string, m: string, y: string) => {
  const [day, month] = box.querySelectorAll('select')
  set(day, d)
  set(month, m)
  set(box.querySelector<HTMLInputElement>('.date-field input')!, y)
}
const send = () => act(() => box.querySelector<HTMLButtonElement>('button[type=submit]')!.click())
const row = (text: string) => [...box.querySelectorAll<HTMLButtonElement>('.lens-row')].find((b) => b.querySelector('b')!.textContent === text)!
/** The birth date's button, then the question about traditions, answered with "Everything". */
const sendBoth = (tradition = 'Everything') => {
  send()
  act(() => row(tradition).click())
  send()
}
const button = (text: string) => [...box.querySelectorAll('button')].find((b) => b.textContent!.includes(text))!
const chooseFile = (text: string) =>
  act(async () => {
    const input = box.querySelector<HTMLInputElement>('input[type=file]')!
    Object.defineProperty(input, 'files', { value: [new File([text], 'mine.json')], configurable: true })
    input.dispatchEvent(new Event('change', { bubbles: true }))
    await new Promise((r) => setTimeout(r, 20))
  })
const file = (...people: object[]) => (save(...people), exportPeople())
const reset = () => (localStorage.clear(), forget())
const ANN = { form: { ...DEFAULT_FORM, name: 'Ann', date: '1994-04-15', time: '09:31', gender: 'female' } }

describe('with nobody saved', () => {
  it('stands in for every page, with no way past it', async () => {
    for (const { id } of [...TABS, { id: 'nonsense' }]) {
      await open(id, id === 'dreams' ? 'th' : 'en')
      await until(welcome)
      expect(box.querySelector('nav, .app-header, .side-bar, .lens-pill, .avatar-button, .lens-welcome, a[href]'), id).toBeNull()
      act(() => root!.unmount())
      box.remove()
    }
  }, 60_000)
  it('says what is missing when there is no date, or half of one, and goes to that box', async () => {
    await open()
    await until(welcome)
    send()
    const alert = () => box.querySelector('.date-field [role=alert]')
    expect(alert()!.textContent).toBe('Fill in the day, the month and the year.')
    const [day, month] = box.querySelectorAll('select')
    expect(document.activeElement).toBe(day)
    expect(day.getAttribute('aria-describedby')).toBe(alert()!.id)
    set(day, '14')
    send()
    expect(document.activeElement).toBe(month)
    typeDate('14', '02', '2097')
    send()
    expect(alert()!.textContent).toContain('hasn’t come yet')
    expect(welcome()).not.toBeNull()
  })
  it('keeps the app’s own title, not that of the page behind it', async () => {
    await open('dreams')
    await until(welcome)
    expect(document.title).toBe(APP_WORDS.en.homeTitle)
  })
  it('a date is enough: the page the link asked for opens, the rest is said to be assumed, and Back finds no welcome', async () => {
    await open('read')
    await until(welcome)
    const entries = history.length
    typeDate('14', '02', '1997')
    sendBoth()
    expect(welcome()).toBeNull()
    expect(location.hash).toBe('#read')
    expect(document.title).toBe('Readings · Holy Moo')
    expect(history.length).toBe(entries)
    expect(getLensState()).toMatchObject({ lens: 'world', chosen: true })
    expect(document.activeElement).toBe(box.querySelector('main'))
    // They have been asked which traditions to see, so no card asks again.
    expect(box.querySelector('.lens-welcome')).toBeNull()
    expect(getPeople().people).toHaveLength(1)
    expect(activePerson()).toMatchObject({ dateOnly: true, form: { date: '1997-02-14', time: '', timeUnknown: true } })
    await until(() => box.querySelector('.date-only'))
    expect(box.querySelector('.date-only')!.textContent).toContain('birth date alone (14 Feb 1997)')
  })
  it('without a link it opens Home', async () => {
    await open()
    await until(welcome)
    typeDate('14', '02', '1997')
    sendBoth('Thai') // with Everything, React's test queue leaves the loading cow up when the arts came in an earlier test; a browser doesn't
    await until(() => box.querySelector('.moo-home'))
  })
  it('keeps everything given, and a tap on Male is an answer', async () => {
    await open()
    await until(welcome)
    const sex = box.querySelectorAll<HTMLInputElement>('input[type=radio]')
    expect([...sex].map((r) => r.checked)).toEqual([false, false])
    act(() => sex[0].click())
    expect(sex[0].checked).toBe(true)
    typeDate('14', '02', '1997')
    set(box.querySelector<HTMLInputElement>('input[type=time]')!, '09:31')
    set(box.querySelector<HTMLInputElement>('input[placeholder="e.g. Po"]')!, 'Bee')
    sendBoth()
    expect(activePerson()).toMatchObject({ dateOnly: 'place', form: { name: 'Bee', time: '09:31', timeUnknown: false, gender: 'male' } })
  })
  it('says why a time zone typed by hand can’t be used, beside it', async () => {
    await open()
    await until(welcome)
    typeDate('14', '02', '1997')
    act(() => button('enter the time zone').click())
    send()
    const zone = box.querySelector<HTMLInputElement>('.place .row input')!
    expect(document.activeElement).toBe(zone)
    expect(document.getElementById(zone.getAttribute('aria-describedby')!)!.textContent).toContain('Enter a time zone')
    set(zone, 'Asia/Tokyo')
    sendBoth()
    expect(activePerson()).toMatchObject({ dateOnly: 'sex', form: { place: null, manualZone: 'Asia/Tokyo' } })
  })
  it('changes the language at once and keeps what is typed, with the year in the new count', async () => {
    await open('', 'th')
    await until(welcome)
    typeDate('14', '02', '2540')
    act(() => button('English').click())
    expect(box.querySelector('h1')!.textContent).toContain('welcome')
    expect(box.querySelector<HTMLInputElement>('.date-field input')!.value).toBe('1997')
    sendBoth()
    expect(activePerson().form.date).toBe('1997-02-14')
  })
  it('says beside the birth time that it can be left out and never leaves the phone', async () => {
    for (const lang of ['en', 'th'] as const) {
      await open('', lang)
      await until(welcome)
      const note = document.getElementById(box.querySelector('input[type=time]')!.getAttribute('aria-describedby')!)!
      expect(note.textContent).toContain(PRIVACY_NOTE[lang])
      act(() => root!.unmount())
      box.remove()
    }
  })
  it('Android’s back button closes the app', async () => {
    native.on = true
    await open('festivals')
    await until(() => native.back)
    act(() => native.back!())
    await until(() => native.exit.mock.calls.length)
  })
})

describe('which traditions to see (Po, 25 December 2026)', () => {
  const ask = async (lang: string, year: string) => {
    await open('read', lang)
    await until(welcome)
    typeDate('14', '02', year)
    send()
  }
  it('is asked after the birth date, and nobody gets in without an answer', async () => {
    await ask('en', '1997')
    expect(box.querySelector('h1')!.textContent).toBe('Which traditions do you want to see?')
    expect(document.activeElement).toBe(box.querySelector('h1'))
    expect([...box.querySelectorAll('.lens-row')]).toHaveLength(10)
    expect(box.querySelectorAll('.lens-row.on')).toHaveLength(0)
    send()
    expect(box.querySelector('[role=alert]')!.textContent).toContain('Tick at least one')
    expect(welcome()).not.toBeNull()
    expect(getLensState().chosen).toBe(false)
    act(() => row('Chinese').click())
    act(() => row('Japanese').click())
    expect(box.querySelector('[role=alert]')!.textContent).toBe('')
    send()
    expect(welcome()).toBeNull()
    // Japanese comes with its later art, as a tap in "What to see" gives it.
    expect(getLensState()).toMatchObject({ lens: 'mix:chinese+japanese+art.sukuyo', combine: false, chosen: true })
  })
  it('has Thai first and ticked for a Thai reader, who can take it off', async () => {
    await ask('th', '2540')
    const rows = () => [...box.querySelectorAll<HTMLButtonElement>('.lens-row')]
    expect(rows().map((r) => r.getAttribute('aria-pressed'))).toEqual(['false', 'true', ...Array(8).fill('false')])
    expect(rows()[1].textContent).toContain('ไทย')
    act(() => rows()[1].click())
    act(() => row('เกาหลี').click())
    send()
    expect(getLensState()).toMatchObject({ lens: 'culture:korean', chosen: true })
  })
  it('“Everything” and single traditions take each other’s place', async () => {
    await ask('en', '1997')
    act(() => row('Thai').click())
    act(() => row('Everything').click())
    expect(row('Thai').getAttribute('aria-pressed')).toBe('false')
    act(() => row('Thai').click())
    expect(row('Everything').getAttribute('aria-pressed')).toBe('false')
    send()
    expect(getLensState().lens).toBe('culture:thai')
  })
  it('goes back to the birth date with everything still there, by its own button and by Android’s', async () => {
    native.on = true
    native.exit.mockClear()
    await ask('en', '1997')
    act(() => button('Back to the birth date').click())
    const year = () => box.querySelector<HTMLInputElement>('.date-field input')!.value
    expect(year()).toBe('1997')
    expect(document.activeElement).toBe(box.querySelector('button[type=submit]'))
    send()
    await until(() => native.back)
    act(() => native.back!())
    expect(year()).toBe('1997')
    expect(native.exit).not.toHaveBeenCalled()
  })
})

describe('people from a file', () => {
  it('open the app, and what came of the file is said above the page', async () => {
    const text = file(ANN)
    reset()
    await open()
    await until(welcome)
    await chooseFile(text)
    expect(welcome()).toBeNull()
    expect(box.querySelector('.time-note[role=status]')!.textContent).toContain('Loaded 1 person from mine.json.')
    expect(activePerson().form.name).toBe('Ann')
  })
  it('a wrong file, or one with nobody’s date, leaves the screen with the reason', async () => {
    const text = file({ form: { ...NEW_FORM, name: 'Ann' } })
    reset()
    await open()
    await until(welcome)
    await chooseFile('hello')
    expect(box.querySelector('.time-note[role=status]')!.textContent).toContain('not a people file')
    await chooseFile(text)
    expect(welcome()!.textContent).toContain('Nobody in the file has a birth date')
    typeDate('15', '04', '1994')
    sendBoth()
    expect(box.querySelector('.time-note')).toBeNull()
    expect(activePerson().form).toMatchObject({ name: 'Ann', date: '1994-04-15' })
  })
})

describe('who meets it', () => {
  const EXAMPLE = { form: DEFAULT_FORM }
  it.each<[string, object[]]>([
    ['a whole person', [ANN]],
    ['a date only (J76)', [{ form: { ...NEW_FORM, date: '1997-02-14' }, dateOnly: true }]],
    ['a date only, as saved before J117', [{ form: { ...NEW_FORM, date: '1997-02-14', timeGuess: { time: '', dateOnly: true } } }]],
    ['1 January 1990, confirmed', [{ ...EXAMPLE, confirmed: true }]],
    ['1 January 1990 with a name', [{ form: { ...DEFAULT_FORM, name: 'Nan' } }]],
    ['a date with a place that can’t be read', [{ form: { ...ANN.form, place: { name: 5 } } }]],
    ['several, the empty one shown', [{ form: NEW_FORM }, ANN]],
    ['several, the old example shown', [EXAMPLE, EXAMPLE, ANN]],
  ])('not someone with %s', async (_, people) => {
    save(...people)
    await open()
    expect(welcome()).toBeNull()
    expect(box.querySelector('.bottom-bar, .side-bar')).not.toBeNull()
  })
  it('not someone whose birth details are still in the oldest form', async () => {
    localStorage.setItem(KEYS.oldChartForm, JSON.stringify({ name: 'Ann', date: '1994-04-15', time: '09:31', gender: 'female', timeUnknown: false }))
    await open()
    expect(box.querySelector('.bottom-bar, .side-bar')).not.toBeNull()
  })
  it('someone who used the app with nobody saved, once: their choices and what they wrote stay', async () => {
    save({ ...EXAMPLE, form: { ...DEFAULT_FORM } })
    localStorage.setItem(KEYS.lens, JSON.stringify({ lens: 'culture:chinese', combine: true, chosen: true }))
    const lens = localStorage.getItem(KEYS.lens)
    addVow('p0', { ...EMPTY_VOW, to: 'Erawan', asked: 'luck', promised: 'flowers', made: '2026-12-01' })
    await open('vows')
    await until(welcome)
    typeDate('14', '02', '1997')
    send()
    expect(welcome()).toBeNull()
    expect(activePerson().id).toBe('p0')
    expect(getPeople()).toMatchObject({ meId: 'p0', people: [{ id: 'p0' }] })
    expect(localStorage.getItem(KEYS.lens)).toBe(lens)
    expect(vowsOf('p0')).toHaveLength(1)
    expect(box.querySelector('.lens-welcome')).toBeNull()
  })
  it('it comes back when the last person is removed, and leads to Home', async () => {
    save(ANN)
    await open('people')
    vi.stubGlobal('confirm', () => true)
    await until(() => button('Remove Ann'))
    act(() => button('Remove Ann').click())
    await until(welcome)
    expect(location.hash).toBe('#home')
    typeDate('14', '02', '1997')
    sendBoth()
    await until(() => box.querySelector('.moo-home'))
  })
  it('an empty person beside a real one never locks the app; both empty does', async () => {
    save(ANN)
    await open()
    act(() => void addPerson())
    expect(welcome()).toBeNull()
    act(() => removePerson('p0'))
    await until(welcome)
  })
})

it('a person who is locked and has no date is left as they are', () => {
  save({ form: DEFAULT_FORM, locked: true })
  startWith({ ...NEW_FORM, date: '2001-05-02' })
  expect(getPeople().people).toHaveLength(2)
  expect(activePerson().form.date).toBe('2001-05-02')
})
