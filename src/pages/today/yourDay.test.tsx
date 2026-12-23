// @vitest-environment happy-dom
// Home's "Your day" card (ROADMAP J30): it answers in everyday words, agrees with Today and Good
// days, shows only the chosen arts, and on a day to be careful says what to do about it.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import '../../arts/everyArt.ts'
vi.hoisted(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-22T03:00:00Z'))
})
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { ORDER } from '../../arts/registry.ts'
import { findDays } from '../../calendar/gooddays/finder.ts'
import { gdPerson } from '../../calendar/gooddays/person.ts'
import type { DayCtx } from '../../calendar/gooddays/types.ts'
import { purposeById, PURPOSES } from '../../calendar/purposes.ts'
import { computeChart } from '../../chart/engine/chart.ts'
import { DEFAULT_FORM, formToInput } from '../../chart/formState.ts'
import { DAY_TOPICS } from '../../core/agree/index.ts'
import { addDays, BANGKOK, isoOf } from '../../core/time/index.ts'
import { _resetPeopleCache } from '../../people/people.ts'
import { lensView, _resetLensCache, type Lens } from '../../shared/lens/lens.ts'
import { peekGoodDaysAsk } from '../gooddays/handoff.ts'
import { dayAnswer } from './dayAnswer.ts'
import { dayActs, dayHours, dayLucky } from './dayCard.ts'
import type { Saved } from './dayParts.ts'
import { holyToday } from './holyToday.ts'
import { nextGoodDaySteps } from './nextGoodDay.ts'
import { nextGoodHoursSteps } from './nextGoodHours.ts'
import YourDay from './YourDay.tsx'
import { YOUR_DAY_WORDS } from './yourDayWords.ts'

const FORM = { ...DEFAULT_FORM, name: 'Ann', date: '1994-04-15', time: '09:31', gender: 'female' as const }
const person = gdPerson(computeChart(formToInput(FORM)))
const who = { person: { id: 'p', form: FORM, updated: '' }, index: 0, name: 'Ann', chart: person.chart, views: person, birthPlace: null } as unknown as Parameters<typeof dayAnswer>[0]['who']
const saved: Saved = { purpose: 'any', place: 'bangkok', waking: false, hidden: [] }
const ask = (lens: Lens, iso = '2026-12-22', combine = false, purpose = 'any') => dayAnswer({ iso, saved: { ...saved, purpose }, who, lens: lensView({ lens, combine, chosen: true }), own: null, lang: 'en' })
const days = (n: number) => Array.from({ length: n }, (_, i) => isoOf(addDays({ year: 2026, month: 12, day: 22 }, i)))
const all = <T,>(g: Generator<unknown, T>): T => {
  for (;;) {
    const r = g.next()
    if (r.done) return r.value
  }
}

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
async function show(lens: Lens, combine = false, lang = 'en', today = '2026-12-22', clock = '03:00') {
  vi.setSystemTime(new Date(`${today}T${clock}:00Z`))
  localStorage.setItem('bazi.lang.v1', lang)
  localStorage.setItem('bazi.lens.v1', JSON.stringify({ lens, combine, chosen: true }))
  localStorage.setItem('bazi.people.v1', JSON.stringify({ people: [{ id: 'p0', form: FORM, updated: '2026-12-01T00:00:00.000Z' }], activeId: 'p0', meId: 'p0' }))
  _resetLensCache()
  _resetPeopleCache()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(<YourDay />))
  const first = box.textContent!
  const wait = async (done: () => boolean) => {
    for (let i = 0; i < 600 && !done(); i++) await act(() => new Promise((r) => setTimeout(r, 5)))
  }
  await wait(() => !!box.querySelector('.your-day'))
  await wait(() => !/Looking for|กำลังหา/.test(box.textContent!))
  return first
}

describe('one thing to do, one to leave', () => {
  it('follows the arts’ topics, and never says to do and to leave the same thing', () => {
    for (const lens of ['art:thai', 'art:bazi', 'art:ninestar'] as Lens[])
      for (const iso of days(40)) {
        const a = ask(lens, iso)
        const acts = dayActs(a)!
        if (acts.doIt.kind === 'topic') {
          const v = a.ag!.topics[acts.doIt.topic]!.verdict
          expect(['good', 'veryGood']).toContain(v)
          expect(acts.leave?.kind === 'topic' && acts.leave.topic).not.toBe(acts.doIt.topic)
        }
        if (acts.leave?.kind === 'topic') expect(a.ag!.topics[acts.leave.topic]!.verdict).toBe('avoid')
        // A day to be careful always says what to leave, what is still fine, and looks for a better day.
        if (a.grade === 'Avoid') {
          expect(acts.leave).toBeTruthy()
          expect(acts.waitFor).toBeTruthy()
          expect(acts.doIt.kind).not.toBe('any')
        }
      }
  })
  it('a purpose chosen on Today leads: do it on a good day, leave it on a bad one', () => {
    const kinds = new Set<string>()
    for (const iso of days(40)) {
      const a = ask('art:thai', iso, false, 'contract')
      const acts = dayActs(a)!
      if (a.grade === 'Avoid') expect(acts.leave).toEqual({ kind: 'purpose' })
      if (a.grade === 'Good' || a.grade === 'Excellent') expect(acts.doIt).toEqual({ kind: 'purpose' })
      kinds.add(a.grade!)
    }
    expect(kinds.has('Avoid')).toBe(true)
  })
  it('an art with one mood a day (numerology) gives its own words', () => {
    const a = ask('art:numerology')
    const lucky = dayLucky(a, ['numerology'])
    expect(lucky.suits?.yes.en).toBeTruthy()
    expect(dayActs(a, lucky.suits)!.doIt.kind).toBe('suits')
  })
})

describe('the next good day', () => {
  const ctxFor = (purpose: string): DayCtx => ({ ...ask('art:thai', '2026-12-22', false, purpose).ctx })
  it.each([
    ['any', ['thai']],
    ['move', ['bazi']],
    ['contract', ORDER.info],
  ] as const)('%s for %j is the first day Good days calls good', (purpose, arts) => {
    const found = all(nextGoodDaySteps(ctxFor(purpose), arts, null))
    const list = findDays([...arts], { purpose: purposeById(purpose) ?? PURPOSES[0], from: { year: 2026, month: 12, day: 23 }, days: 30, person, place: BANGKOK, daytimeOnly: false, lang: 'en' })
    expect(found).toBe(list.find((d) => d.grade === 'Good' || d.grade === 'Excellent')?.iso ?? null)
  })
})

describe('colour, number and direction', () => {
  it('come only from the chosen arts, and are left out when an art has none', () => {
    expect(dayLucky(ask('art:thai'), ['thai'])).toMatchObject({ art: 'thai', dir: null })
    expect(dayLucky(ask('art:thai'), ['thai']).wear).toHaveLength(2)
    expect(dayLucky(ask('art:thai'), ['thai']).skip.length).toBeGreaterThan(0)
    expect(dayLucky(ask('art:ziwei'), ['ziwei'])).toMatchObject({ art: null, wear: [], skip: [], numbers: [], dir: null })
    expect(dayLucky(ask('art:bazi'), ['bazi']).dir?.dir.term).toBe('財神')
    expect(dayLucky(ask('art:flyingstars'), ['flyingstars']).art).toBeNull()
    // Western has no colours for a day, only the person's own.
    expect(dayLucky(ask('art:western'), ['western']).wear).toHaveLength(1)
  })
  it('the colour to wear is never one to skip', () => {
    for (const iso of days(14))
      for (const art of ORDER.lucky) {
        const l = dayLucky(ask(`art:${art}`, iso), [art])
        for (const r of l.wear) for (const c of r.colours) expect(l.skip.map((x) => x.hex)).not.toContain(c.hex)
      }
  })
})

describe('the hours', () => {
  it('are the good stretches still to come, two at most', () => {
    const a = ask('art:thai')
    const h = dayHours(a, null, 600)
    expect(h.read).toBe(true)
    expect(h.good.length).toBeLessThanOrEqual(2)
    for (const g of h.good) expect(g.slot.to).toBeGreaterThan(600)
    // Numerology reads the day as a whole and has no hours.
    expect(dayHours(ask('art:numerology'), null, 600).read).toBe(false)
  })
  it('tells a day with no good hour from one whose good hours are over (J69)', () => {
    const had = days(30).map((iso) => dayHours(ask('art:thai', iso), null, 1440))
    for (const h of had) expect(h.good).toEqual([])
    expect(new Set(had.map((h) => h.had))).toEqual(new Set([true, false]))
  })
  it('looks for the next ones from tomorrow, in waking hours and never on a day to avoid', () => {
    for (const iso of days(10)) {
      const next = all(nextGoodHoursSteps(ask('art:thai', iso).ctx, ['thai'], null))!
      expect(next.days).toBeGreaterThan(0)
      expect(next.from).toBeGreaterThanOrEqual(420)
      expect(next.to).toBeLessThanOrEqual(1260)
      const a = ask('art:thai', next.iso)
      expect(a.grade).not.toBe('Avoid')
      expect(dayHours(a, null, next.from).good[0].slot.from).toBeLessThanOrEqual(next.from)
    }
  })
})

describe('the card', () => {
  it('draws at once and reads the arts after', async () => {
    expect(await show('all', true)).toBe(`TodayTomorrow7 days${YOUR_DAY_WORDS.en.working}`)
    expect(box.querySelectorAll('.yd-row').length).toBeGreaterThan(4)
  })
  it('on a day to be careful: safer hours, what is still fine, and a better day to go to', async () => {
    const bad = days(60).find((iso) => ask('art:thai', iso).grade === 'Avoid')!
    await show('art:thai', false, 'en', bad)
    const text = box.textContent!
    for (const t of ['Safer hours', 'Still fine today', 'Leave for another day', 'Next good day:']) expect(text).toContain(t)
    expect(text).not.toContain('Best hours')
    const link = box.querySelector<HTMLAnchorElement>('.next-good-btn')!
    expect(link.getAttribute('href')).toBe('#gooddays')
    act(() => link.click())
    expect(peekGoodDaysAsk()).toEqual({ purpose: 'any', from: bad, days: 31 })
    expect(box.querySelector('a[href="#pray"]')).toBeTruthy()
  })
  it('at 09:20 on a day with no good hour says so, and gives the next ones (J69)', async () => {
    const plain = days(60).find((iso) => !dayHours(ask('art:thai', iso), null, 0).had)!
    await show('art:thai', false, 'en', plain, '02:20')
    expect(box.textContent).toContain('No hour stands out today.')
    expect(box.textContent).toMatch(/Next good hours: .+, \d\d:\d\d–\d\d:\d\d\./)
    act(() => root!.unmount())
    root = null
    const had = days(60).find((iso) => dayHours(ask('art:thai', iso), null, 0).had)!
    await show('art:thai', false, 'th', had, '16:59')
    expect(box.textContent).toMatch(/ช่วงดีของวันนี้ผ่านไปแล้วช่วงดีถัดไปคือ.+ \d\d:\d\d–\d\d:\d\d น\./)
  })
  it('opens every lucky colour in the card, with the table to share, and closes it again', async () => {
    await show('art:thai')
    const button = () => box.querySelector<HTMLButtonElement>('.yd-colours-btn')!
    expect(button().getAttribute('aria-expanded')).toBe('false')
    expect(box.querySelector('.luck-day')).toBeNull()
    act(() => button().click())
    expect(button().getAttribute('aria-expanded')).toBe('true')
    expect(box.querySelectorAll('.luck-day tbody tr')).toHaveLength(8)
    expect(box.textContent).toContain('Share the day’s colours')
    // The two on the card are the first two of the person's own in the table.
    const own = [...box.querySelectorAll('.luck-day tbody tr td:last-child')].map((x) => x.textContent!)
    for (const c of box.querySelectorAll('.yd-colour .luck-swatch')) expect(own.some((x) => x.startsWith(c.textContent!) && !x.includes('(avoid)'))).toBe(true)
    act(() => button().click())
    expect(box.querySelector('.luck-day')).toBeNull()
  })
  it('says when to set out next, only when the card reads Thai (J66)', async () => {
    const rows = () => [...box.querySelectorAll('.yd-row')].filter((r) => r.querySelector('dt')!.textContent!.includes('Set out'))
    await show('art:thai')
    expect(rows()).toHaveLength(1)
    expect(rows()[0].querySelector('a')!.getAttribute('href')).toBe('#today')
    act(() => root!.unmount())
    root = null
    await show('culture:chinese')
    expect(rows()).toHaveLength(0)
  })
  it('in Thai has no English letters and no art’s term on its own', async () => {
    await show('art:thai', false, 'th')
    // "AI" is always written so, on the button that copies the card.
    expect(box.textContent!.replace('ถาม AI', '')).not.toMatch(/[A-Za-z]/)
    expect(box.textContent).not.toMatch(/กาลกิณี|ทักษา/)
  })
})

describe('words', () => {
  it('has two things to do and one to leave for every topic, in both languages', () => {
    for (const w of [YOUR_DAY_WORDS.en, YOUR_DAY_WORDS.th])
      for (const t of DAY_TOPICS) {
        expect(new Set(w.act[t]).size).toBe(2)
        expect(w.wait[t]).toBeTruthy()
      }
  })
})

describe('what today is', () => {
  it('names a festival and a Buddhist holy day only for the cultures chosen', () => {
    const cny = { year: 2027, month: 2, day: 6 }
    expect(holyToday(cny, 'culture:chinese').festivals.length).toBeGreaterThan(0)
    expect(holyToday(cny, 'culture:western')).toEqual({ festivals: [], wanPhra: false })
    const phra = days(30).filter((iso) => holyToday({ year: +iso.slice(0, 4), month: +iso.slice(5, 7), day: +iso.slice(8) }, 'culture:thai').wanPhra)
    expect(phra.length).toBeGreaterThanOrEqual(4)
    expect(holyToday({ year: 2026, month: 12, day: 24 }, 'art:bazi').wanPhra).toBe(false)
  })
})
