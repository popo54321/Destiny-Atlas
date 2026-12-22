// @vitest-environment happy-dom
// The first minute (ROADMAP J76): Home's short way in, what it says it rests on, and the season card.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
vi.hoisted(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-22T03:00:00Z'))
})
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { addDays, isoOf, type YMD } from '../../core/time/index.ts'
import { dayLuck } from '../../lucky/forPerson.ts'
import { _resetPeopleCache, activePerson, exportPeople, getPeople, importPeople, isUnfilled, startWithDate, updatePerson, confirmPerson } from '../../people/people.ts'
import { personFor } from '../../people/usePerson.ts'
import ProfilePage from '../../people/ProfilePage.tsx'
import { chineseNewYear, startYear } from '../../sections/birth/chong.ts'
import { FESTIVAL_YEARS } from '../../sections/festivals/dates.ts'
import { birthLine } from '../../shared/askai/askText.ts'
import { _resetLensCache, type Lens } from '../../shared/lens/lens.ts'
import { exportPerson } from '../export/options.ts'
import { peekFestivalAsk } from '../festivals/handoff.ts'
import HomePage from './HomePage.tsx'
import { movesBetween } from '../../arts/planetMoves.ts'
import { daysBetween } from '../../sections/festivals/upcoming.ts'
import { seasonOn } from './season.ts'
import { weekdayColours } from './weekdayRows.ts'

const ANN = { id: 'p0', form: { ...DEFAULT_FORM, name: 'Ann', date: '1994-04-15', time: '09:31', gender: 'female' as const }, updated: '2026-12-01T00:00:00.000Z' }
let root: Root | null = null
let box: HTMLDivElement
const went: string[] = []
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
})
afterEach(() => {
  act(() => root?.unmount())
  root = null
  box?.remove()
  localStorage.clear()
  went.length = 0
  _resetLensCache()
  _resetPeopleCache()
})
const wait = async (done: () => boolean) => {
  for (let i = 0; i < 600 && !done(); i++) await act(() => new Promise((r) => setTimeout(r, 5)))
  expect(done()).toBe(true)
}
function draw(what: 'home' | 'profile', { lens = 'culture:thai' as Lens, lang = 'en', today = '2026-12-22', people = [] as unknown[] } = {}) {
  vi.setSystemTime(new Date(`${today}T03:00:00Z`))
  localStorage.setItem('bazi.lang.v1', lang)
  localStorage.setItem('bazi.lens.v1', JSON.stringify({ lens, combine: false, chosen: true }))
  if (people.length) localStorage.setItem('bazi.people.v1', JSON.stringify({ people, activeId: 'p0', meId: 'p0' }))
  _resetLensCache()
  _resetPeopleCache()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(what === 'home' ? <HomePage sections={[]} more={[]} onGo={(t) => void went.push(t)} /> : <ProfilePage onRead={() => {}} />))
}
const set = (el: HTMLInputElement | HTMLSelectElement, v: string) =>
  act(() => {
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value')!.set!.call(el, v)
    el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }))
  })
const button = (text: string) => [...box.querySelectorAll('button')].find((b) => b.textContent!.includes(text))!

describe('the short way in', () => {
  it('a date and one button give the person’s own day, and it says it rests on the date alone', async () => {
    draw('home')
    expect(button('See my luck today').disabled).toBe(true)
    const [day, month] = box.querySelectorAll('select')
    set(day, '14')
    set(month, '02')
    set(box.querySelector<HTMLInputElement>('.quick input')!, '1997')
    act(() => button('See my luck today').click())
    await wait(() => !!box.querySelector('.your-day'))
    expect(box.querySelector('.quick')).toBeNull()
    expect(box.querySelector('.date-only')!.textContent).toContain('birth date alone (14 Feb 1997)')
    expect(document.activeElement).toBe(box.querySelector('.moo-hero h2'))
    const p = activePerson()
    expect(getPeople().people).toHaveLength(1)
    expect(p).toMatchObject({ dateOnly: true, form: { date: '1997-02-14', timeUnknown: true, time: '' } })
    expect(personFor(getPeople(), p).chart!.input.time).toBeNull()
  })
  it('takes no birth date after today', () => {
    draw('home')
    const [day, month] = box.querySelectorAll('select')
    set(day, '25')
    set(month, '12')
    set(box.querySelector<HTMLInputElement>('.quick input')!, '2026')
    expect(button('See my luck today').disabled).toBe(true)
  })
  it('a weekday gives that weekday’s colours, says so, and is kept for next time', async () => {
    draw('home', { lang: 'th' })
    act(() => button('วันพุธกลางคืน').click())
    await wait(() => !!box.querySelector('.quick-colours'))
    expect(box.querySelector('.quick-colours')!.textContent).toContain('ดูจากวันในสัปดาห์ที่เกิดอย่างเดียว')
    // The reading for everyone has colours of its own, so it folds away.
    expect(box.querySelector<HTMLDetailsElement>('.quick-general')!.open).toBe(false)
    expect(localStorage.getItem('bazi.birthWeekday.v1')).toBe('8')
    // It saves nobody: Home still asks for the birth date.
    expect(isUnfilled(activePerson())).toBe(true)
  })
  it('the weekday buttons are Thai, so they go when Thai is not among what is shown', () => {
    draw('home', { lens: 'culture:chinese' })
    expect(box.querySelector('.quick-date')).toBeTruthy()
    expect(box.querySelector('.quick-week')).toBeNull()
  })
  it('gives the same colours as the card of someone born on that weekday', () => {
    // 1997-02-14, 1975-08-05 and 1962-11-30: Friday, Tuesday, Friday.
    for (const [date, day] of [['1997-02-14', 6], ['1975-08-05', 3], ['1962-11-30', 6]] as const) {
      _resetPeopleCache()
      localStorage.clear()
      startWithDate(date)
      const views = personFor(getPeople(), activePerson()).view!.views
      expect(views.thaiPlanet).toBe(day)
      for (let i = 0; i < 7; i++) {
        const d = addDays({ year: 2026, month: 12, day: 22 }, i)
        const weekday = (2 + i) % 7
        const mine = dayLuck(d, weekday, views, ['thai'])[0]
        const quick = weekdayColours(d, weekday, day)
        expect(quick.wear).toEqual(mine.rows.filter((r) => !r.avoid))
        expect(quick.skip).toEqual(mine.rows.filter((r) => r.avoid).at(-1)!.colours)
      }
    }
  })
})

describe('people already saved', () => {
  it('see their own day as before, with no form and no note', async () => {
    draw('home', { people: [ANN] })
    const before = localStorage.getItem('bazi.people.v1')
    await wait(() => !!box.querySelector('.your-day'))
    expect(box.querySelector('.quick, .date-only')).toBeNull()
    expect(localStorage.getItem('bazi.people.v1')).toBe(before)
  })
  it('are never written over: a new date is added beside them, or beside a locked example', () => {
    for (const p of [ANN, { ...ANN, form: DEFAULT_FORM, locked: true }]) {
      localStorage.setItem('bazi.people.v1', JSON.stringify({ people: [p], activeId: 'p0', meId: 'p0' }))
      _resetPeopleCache()
      startWithDate('2001-05-02')
      const s = getPeople()
      expect(s.people[0].form).toEqual(p.form)
      expect(s.people).toHaveLength(2)
      expect(activePerson().form.date).toBe('2001-05-02')
    }
  })
})

describe('what a date alone rests on', () => {
  it('is said until the time, place or sex is given, and survives a saved file', () => {
    startWithDate('1997-02-14')
    const id = activePerson().id
    updatePerson(id, { ...activePerson().form, name: 'Bee' })
    expect(activePerson().dateOnly).toBe(true)
    const file = exportPeople()
    expect(exportPerson(personFor(getPeople(), activePerson()), { birth: '', current: '' } as never).person!.dateOnly).toBe(true)
    expect(birthLine(activePerson(), 0, 'en')).toContain('not given')
    updatePerson(id, { ...activePerson().form, gender: 'female' })
    expect(activePerson().dateOnly).toBeFalsy()
    importPeople(file, 'replace')
    expect(activePerson().dateOnly).toBe(true)
    confirmPerson(id)
    expect(activePerson().dateOnly).toBeFalsy()
    expect(birthLine(activePerson(), 0, 'en')).toContain('male')
  })
  it('on Birth details the example’s noon never passes for a real time, and typing one unticks “I don’t know”', () => {
    draw('profile')
    const time = () => box.querySelector<HTMLInputElement>('input[type=time]')!
    const unknown = () => box.querySelector<HTMLInputElement>('.time-field input[type=checkbox]')!
    expect(time().value).toBe('')
    expect(unknown().checked).toBe(true)
    set(box.querySelector<HTMLInputElement>('.date-field input')!, '1994')
    expect(activePerson().form).toMatchObject({ date: '1994-01-01', timeUnknown: true })
    set(time(), '09:31')
    expect(unknown().checked).toBe(false)
    expect(activePerson().form).toMatchObject({ time: '09:31', timeUnknown: false })
  })
  it('someone really born at the example’s date and time is read once they type the time', () => {
    draw('profile')
    set(box.querySelector<HTMLInputElement>('input[type=time]')!, '12:00')
    expect(isUnfilled(activePerson())).toBe(false)
    expect(activePerson().form).toMatchObject({ date: '1990-01-01', time: '12:00', timeUnknown: false })
  })
})

describe('the season', () => {
  const on = (iso: string, cultures: Parameters<typeof seasonOn>[1] = ['thai']) => {
    const [year, month, day] = iso.split('-').map(Number)
    const s = seasonOn({ year, month, day }, cultures)
    return s && `${s.id} ${s.year}`
  }
  it('goes by the date, the nearer one first, and is quiet in between', () => {
    expect(on('2026-11-30')).toBeNull()
    expect(on('2026-12-01')).toBe('newyear 2027')
    expect(on('2027-01-01')).toBe('newyear 2027')
    expect(on('2027-01-07')).toBe('newyear 2027')
    // Chinese New Year 2027 is 6 February.
    expect(on('2027-01-08')).toBe('chinese 2027')
    expect(on('2027-02-21')).toBe('chinese 2027')
    expect(on('2027-02-22')).toBeNull()
    expect(on('2027-03-31')).toBeNull()
    expect(on('2027-04-01')).toBe('songkran 2027')
    expect(on('2027-04-15')).toBe('songkran 2027')
    expect(on('2027-04-16')).toBeNull()
  })
  it('keeps to the cultures chosen; the New Year is everyone’s', () => {
    expect(on('2027-02-01', ['western', 'korean'])).toBeNull()
    expect(on('2027-02-01', ['chinese'])).toBe('chinese 2027')
    expect(on('2027-04-10', ['chinese'])).toBeNull()
    expect(on('2026-12-25', ['korean'])).toBe('newyear 2027')
  })
  it('works for every year the calendars cover', () => {
    const days: YMD[] = []
    for (let y = FESTIVAL_YEARS.from + 1; y < FESTIVAL_YEARS.to; y++) {
      const cny = chineseNewYear(y)
      const at = seasonOn(cny, ['thai'])!
      expect(`${at.id} ${at.year} ${isoOf(at.day)}`).toBe(`chinese ${y} ${isoOf(cny)}`)
      // While the card speaks of the clash year, the page it opens is on the same year.
      expect(startYear(at.from)).toBe(y)
      // From December to the end of the clash-year card no day is left out.
      for (let d: YMD = { year: y - 1, month: 12, day: 1 }; isoOf(d) <= isoOf(at.to); d = addDays(d, 1)) if (!seasonOn(d, ['thai'])) days.push(d)
      expect(seasonOn({ year: y, month: 4, day: 13 }, ['thai'])).toMatchObject({ id: 'songkran', year: y })
      // Quiet between the festivals, but for a planet that changes sign within the days Home speaks of it (J77).
      const august = { year: y, month: 8, day: 1 }
      expect(seasonOn(august, ['chinese'])).toBeNull()
      const moves = movesBetween(addDays(august, -7), addDays(august, 14))
      expect(seasonOn(august, ['thai', 'chinese'])?.move?.ms ?? null).toBe(moves.length ? moves.sort((a, b) => Math.abs(daysBetween(august, a.date)) - Math.abs(daysBetween(august, b.date)))[0].ms : null)
    }
    expect(days).toEqual([])
  })
  it('answers for the person, and opens the festival it speaks of', async () => {
    draw('home', { people: [ANN], today: '2027-02-05' })
    await wait(() => !!box.querySelector('.season'))
    const text = box.querySelector('.season')!.textContent!
    // Born April 1994, the Dog; 2027 is the Goat, a quarter turn away.
    expect(text).toContain('2027 is a part clash year for the Dog')
    expect(text).toContain('tomorrow')
    expect(box.querySelector('.season-days .now')!.textContent).toContain('offerings')
    act(() => button('What to offer and do').click())
    expect(went).toEqual(['festivals'])
    expect(peekFestivalAsk()).toEqual({ id: 'chinese-new-year', year: 2027 })
  })
  it('with no birth date it lists the animals, in the reader’s years', async () => {
    draw('home', { lang: 'th' })
    await wait(() => !!box.querySelector('.season'))
    const text = box.querySelector('.season')!.textContent!
    expect(text).toContain('ปีใหม่ 2570')
    expect(text).toContain('อีก 10 วัน')
    for (const a of ['มะแม', 'ฉลู', 'มะโรง', 'จอ']) expect(text).toContain(a)
    expect(text).not.toContain('2027')
  })
})
