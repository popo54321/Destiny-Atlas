// @vitest-environment happy-dom
// "Where I live now" (ROADMAP J93): one town for Today, the Indian calendar and Good days.
import { act } from 'react'
import { box, draw } from '../../testing/page.tsx'
import { beforeEach, describe, expect, it } from 'vitest'
import { placeOfSaved } from '../../pages/today/dayAnswer.ts'
import type { Saved } from '../../pages/today/dayParts.ts'
import { timesPlace } from '../../pages/gooddays/timesPlace.ts'
import type { PersonView } from '../../people/usePerson.ts'
import { BANGKOK } from '../../core/time/index.ts'
import { PlaceChoice } from './PlaceChoice.tsx'
import { homePlace, parseHome, savedHome, setHome, switchHome } from './homeTown.ts'
import { BUILT_IN_PLACES as TOWNS, placeNameIn, townName } from '../../chart/engine/places.ts'

const UBON = { name: 'Ubon Ratchathani', country: 'Thailand', latitude: 15.24, longitude: 104.85, timeZone: 'Asia/Bangkok' }
const LONDON = TOWNS.find((p) => p.name === 'London')!
const saved: Saved = { purpose: 'any', place: 'bangkok', waking: false, hidden: [] }

beforeEach(() => {
  localStorage.clear()
})

describe('the saved town', () => {
  it('changes nothing until one is picked', () => {
    expect(homePlace()).toBeNull()
    expect(placeOfSaved(saved, null)).toBe(BANGKOK)
    expect(placeOfSaved({ ...saved, place: 'birth' }, { birthPlace: LONDON } as unknown as PersonView)).toBe(LONDON)
  })
  it('is used until it is switched off, and then kept', () => {
    setHome(UBON)
    expect(placeOfSaved(saved, null)).toMatchObject(UBON)
    expect(timesPlace('home', null, null, homePlace())).toMatchObject(UBON)
    switchHome(false)
    expect(placeOfSaved(saved, null)).toBe(BANGKOK)
    expect(savedHome()).toMatchObject({ ...UBON, on: false })
    switchHome(true)
    expect(homePlace()).toMatchObject(UBON)
  })
  it('ignores what it cannot use', () => {
    for (const bad of ['', 'x', 'null', '{}', JSON.stringify({ ...UBON, latitude: 95 }), JSON.stringify({ ...UBON, timeZone: 'Nowhere/Here' })]) expect(parseHome(bad), bad).toBeNull()
    expect(timesPlace('home', null, null, null)).toBe(BANGKOK)
  })
  it('has a Thai name for every built-in town', () => {
    for (const p of TOWNS) expect(townName(p.name, 'th'), p.name).toMatch(/^[ก-๙ฯ]+$/)
    expect(placeNameIn(BANGKOK, 'th')).toBe('กรุงเทพฯ')
    expect(placeNameIn(UBON, 'th')).toBe('อุบลราชธานี')
  })
})

describe('the box on the page', () => {
  const pick = (el: Element, value: string) =>
    act(() => {
      ;(el as HTMLSelectElement).value = value
      el.dispatchEvent(new Event('change', { bubbles: true }))
    })
  it('picks a built-in town with no internet, and goes back to Bangkok', () => {
    let own = 'bangkok'
    draw(<PlaceChoice label="x" value={own} onChange={(v) => (own = v)} options={[{ value: 'bangkok', text: 'Bangkok' }]} />)
    const select = () => box.querySelector('select')!
    pick(select(), 'pick')
    pick(box.querySelectorAll('.home-town select')[0], String(TOWNS.indexOf(LONDON)))
    expect(homePlace()).toMatchObject({ name: 'London', timeZone: 'Europe/London' })
    expect(box.querySelector('.home-town')).toBeNull()
    expect(select().value).toBe('home')
    pick(select(), 'bangkok')
    expect(homePlace()).toBeNull()
    expect(select().value).toBe('bangkok')
    expect([...select().options].map((o) => o.value)).toEqual(['bangkok', 'home', 'pick'])
  })
})
