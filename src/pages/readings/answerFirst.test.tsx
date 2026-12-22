// @vitest-environment happy-dom
// The other pages, answer first (ROADMAP J20): Readings, Compatibility and Good days each open on one
// card that answers, keep their choices in the panel behind "Adjust", and fold the rest behind a tap.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
vi.hoisted(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-15T05:00:00Z'))
})
import { act, type ReactElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import ReadPage from './ReadPage.tsx'
import MatchPage from '../match/MatchPage.tsx'
import GoodDaysView from '../gooddays/GoodDaysView.tsx'
import { _resetPeopleCache } from '../../people/people.ts'
import { _resetLensCache } from '../../shared/lens/lens.ts'
import { KEYS } from '../../core/store/keys.ts'

const place = { name: 'Bangkok', country: 'Thailand', latitude: 13.75, longitude: 100.5, timeZone: 'Asia/Bangkok' }
const form = (name: string, date: string, time: string, gender: string) => ({ name, date, time, timeUnknown: false, place, manualZone: '', manualLongitude: '', manualLatitude: '', gender, useTrueSolarTime: false, ziHourRule: 'next-day' })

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
  _resetLensCache()
})

function show(el: ReactElement, lang: 'en' | 'th', lens: object) {
  localStorage.setItem('bazi.lang.v1', lang)
  localStorage.setItem('bazi.lens.v1', JSON.stringify(lens))
  localStorage.setItem(
    'bazi.people.v1',
    JSON.stringify({ people: [{ id: 'po', form: form('Po', '1994-04-15', '09:31', 'male'), updated: '2026-12-01T00:00:00.000Z' }, { id: 'qi', form: form('Qi', '1996-08-20', '14:00', 'female'), updated: '2026-12-01T00:00:00.000Z' }], activeId: 'po', meId: 'po' }),
  )
  _resetPeopleCache()
  _resetLensCache()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(el))
}
const button = (text: string) => {
  const b = [...box.querySelectorAll('button')].find((x) => x.textContent?.trim() === text) ?? [...box.querySelectorAll('button')].find((x) => x.textContent?.includes(text))
  if (!b) throw new Error(`no button “${text}”`)
  return b
}
const click = (text: string) => act(() => button(text).click())
const sheet = () => box.querySelector('.sheet')
const openFold = (d: HTMLDetailsElement) =>
  act(() => {
    d.open = true
    d.dispatchEvent(new Event('toggle'))
  })

describe('Readings, answer first', () => {
  it('opens a Thai reader on one card of main results, with each art closed and no choice to make', () => {
    show(<ReadPage onEdit={() => {}} />, 'th', { lens: 'culture:thai', combine: false, chosen: true })
    expect(box.querySelector('.adjust-btn')).toBeNull()
    const card = box.querySelector('.together')!
    expect(card).not.toBeNull()
    // Thai and numerology (เลขศาสตร์) side by side on the one card.
    expect(card.querySelectorAll('.together-art')).toHaveLength(2)
    expect(box.querySelectorAll('.art-section.closed')).toHaveLength(2)
    expect(box.querySelector('.art-body')).toBeNull()
    // The card comes before the arts, and the arts before the folds under "More about you".
    const html = box.innerHTML
    expect(html.indexOf('together-thai')).toBeLessThan(html.indexOf('id="art-thai"'))
    expect(html.indexOf('id="art-numerology"')).toBeLessThan(html.indexOf('read-lucky'))
    // One tap opens an art's full reading.
    act(() => box.querySelector<HTMLButtonElement>('#art-thai .art-toggle')!.click())
    expect(box.querySelector('#art-body-thai')).not.toBeNull()
    expect(box.querySelector('#art-thai .art-toggle')!.textContent).toBe('ซ่อน')
  })

  it('folds lucky colours, the element guide and life periods, drawn only when opened', () => {
    show(<ReadPage onEdit={() => {}} />, 'en', { lens: 'art:bazi', combine: false, chosen: true })
    const lucky = box.querySelector<HTMLDetailsElement>('details.read-lucky')!
    expect(lucky.open).toBe(false)
    expect(lucky.querySelector('.lucky-page')).toBeNull()
    openFold(lucky)
    expect(lucky.querySelector('.lucky-page')).not.toBeNull()
    expect(box.querySelector('details.read-periods')!.textContent).toContain('Life periods')
  })

  it('jumps to each culture, and puts the element guide under the card that names the elements (J47)', () => {
    show(<ReadPage onEdit={() => {}} />, 'en', { lens: 'all', combine: true, chosen: true })
    const links = [...box.querySelectorAll<HTMLButtonElement>('.read-jump button')]
    expect(links.map((b) => b.textContent)).toEqual(['Chinese', 'Japanese', 'Korean', 'Thai', 'Indian', 'Western', 'More about you'])
    act(() => links[4].click())
    expect(document.activeElement).toBe(box.querySelector('#group-indian'))
    expect(box.querySelector('#together-chinese')!.nextElementSibling!.className).toContain('read-elements')
    expect(box.querySelectorAll('.read-elements')).toHaveLength(1)
  })

  it('has no jump links with one culture, and puts the reading before the chart (J47)', () => {
    show(<ReadPage onEdit={() => {}} />, 'en', { lens: 'art:bazi', combine: false, chosen: true })
    expect(box.querySelector('.read-jump')).toBeNull()
    act(() => box.querySelector<HTMLButtonElement>('#art-bazi .art-toggle')!.click())
    const html = box.querySelector('#art-body-bazi')!.innerHTML
    expect(html.indexOf('reading-head')).toBeLessThan(html.indexOf('id="chart-bazi"'))
    expect(html.indexOf('id="chart-bazi"')).toBeLessThan(html.indexOf('Four pillars'))
  })

  it('shows everything at a glance and narrows to a family or culture from the Adjust panel', () => {
    show(<ReadPage onEdit={() => {}} />, 'en', { lens: 'all', combine: true, chosen: true })
    expect(box.querySelector('.read-adjust')!.textContent).toContain('Showing: Everything')
    expect(box.querySelectorAll('.family-page')).toHaveLength(3)
    expect(box.querySelectorAll('.together')).toHaveLength(6)
    expect(box.querySelector('.art-body')).toBeNull()
    // The catalogue of the arts sits in a fold at the foot.
    expect(box.querySelector<HTMLDetailsElement>('details.read-systems')!.open).toBe(false)
    click('Adjust')
    expect(sheet()!.textContent).toContain('Which readings to show')
    act(() => [...sheet()!.querySelectorAll('button')].find((b) => b.textContent === 'East Asian')!.click())
    expect(box.querySelectorAll('.family-page')).toHaveLength(1)
    act(() => [...sheet()!.querySelectorAll('button')].find((b) => b.textContent === 'Korean')!.click())
    click('Done')
    expect(sheet()).toBeNull()
    expect(box.querySelector('.read-adjust')!.textContent).toContain('Showing: Korean')
    expect(box.querySelectorAll('.group-page')).toHaveLength(1)
    expect(box.querySelector('#art-saju')).not.toBeNull()
  })
})

describe('Compatibility, answer first', () => {
  it('opens on one card, with the people behind Adjust and the detail under Why?', () => {
    show(<MatchPage />, 'en', { lens: 'all', combine: true, chosen: true })
    expect(box.querySelector('.mt-adjust')!.textContent).toContain('Po and Qi · Partner or marriage')
    expect([...box.querySelectorAll('select')]).toEqual([])
    const cards = [...box.querySelectorAll('.match-page > .card, .match-page > [data-ask] > .card')]
    expect(cards).toHaveLength(1)
    expect(cards[0].querySelector('.mt-bars')).not.toBeNull()
    const why = box.querySelector<HTMLDetailsElement>('details.mt-why')!
    expect(why.open).toBe(false)
    expect(why.querySelectorAll('.mt-art')).toHaveLength(9)
    click('Adjust')
    const [, purpose] = sheet()!.querySelectorAll('select')
    act(() => {
      purpose.value = 'business'
      purpose.dispatchEvent(new Event('change', { bubbles: true }))
    })
    expect(JSON.parse(localStorage.getItem(KEYS.match)!).purpose).toBe('business')
    click('Done')
    expect(box.querySelector('.mt-adjust')!.textContent).toContain('Business partners')
  })

  it('gives no overall verdict when the arts are not combined', () => {
    show(<MatchPage />, 'th', { lens: 'culture:chinese', combine: false, chosen: true })
    const card = box.querySelector('.mt-summary')!
    expect(card.querySelector('.mt-tone')).toBeNull()
    expect(card.querySelectorAll('.mt-bar-row').length).toBeGreaterThan(1)
    expect(box.querySelector('.mt-adjust')!.textContent).toContain('Po กับ Qi')
  })
})

describe('Good days, answer first', () => {
  it('opens on the best days, with the search behind Adjust and every day folded', () => {
    show(<GoodDaysView />, 'en', { lens: 'art:thai', combine: false, chosen: true })
    expect(box.querySelector('.gd-adjust')!.textContent).toContain('What for: Signing a contract or deal · 30 days from 15 Dec 2026')
    expect(box.querySelectorAll('select')).toHaveLength(0)
    const best = box.querySelector('.gd-best')!
    expect(best.textContent).toContain('The best days')
    expect(best.querySelectorAll('li').length).toBeGreaterThan(0)
    expect(best.querySelectorAll('li').length).toBeLessThanOrEqual(3)
    const every = box.querySelector<HTMLDetailsElement>('details.gd-every')!
    expect(every.querySelector('.good-day')).toBeNull()
    openFold(every)
    expect(every.querySelectorAll('.good-day').length).toBeGreaterThan(0)
    click('Adjust')
    expect(sheet()!.textContent).toContain('What to search for')
    expect(sheet()!.querySelectorAll('select').length).toBeGreaterThan(2)
  })
})
