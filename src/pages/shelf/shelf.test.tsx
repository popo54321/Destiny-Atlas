// @vitest-environment happy-dom
// The list sections' pages (charms, places to pray, signs): the intro with the cow and the notice, the
// filters, the cards and the detail, and the "being filled in" state when a list
// is empty. Thai and English.
import { afterEach, beforeAll, describe, expect, it } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { renderToStaticMarkup } from 'react-dom/server'
import CharmsPage from '../charms/CharmsPage.tsx'
import PrayPage from '../pray/PrayPage.tsx'
import PlannedPage from '../planned/PlannedPage.tsx'
import SignsPage from '../signs/SignsPage.tsx'
import { filterSigns, orderedReadings, signTraditions, topicCounts } from '../signs/filters.ts'
import { SIGNS } from '../../sections/signs/data.ts'
import { filterStones } from '../charms/filters.ts'
import { filterPlaces, mapLink, placeCountries, wishCounts } from '../pray/filters.ts'
import { suggestStones } from '../charms/bracelet.ts'
import { EmptyShelf } from './Shelf.tsx'
import { STONES } from '../../sections/charms/data.ts'
import { PLACES } from '../../sections/pray/data.ts'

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
function show(el: React.ReactElement, lang: 'en' | 'th' = 'en') {
  localStorage.setItem('bazi.lang.v1', lang)
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(el))
}
const click = (text: string) => {
  const b = [...box.querySelectorAll('button')].find((x) => x.textContent?.includes(text))
  if (!b) throw new Error(`no button “${text}”`)
  act(() => b.click())
}

describe('Charms', () => {
  it('lists the stones and opens one', () => {
    show(<CharmsPage />)
    expect(box.querySelector('[data-pose="bracelet"]')).toBeTruthy()
    click('Rose quartz')
    expect(box.textContent).toContain('How to look after it')
    expect(box.textContent).toContain('How believers cleanse it')
  })
  it('says what a gem goes with', () => {
    show(<CharmsPage />)
    click('Ruby')
    expect(box.textContent).toContain('Goes with')
    expect(box.textContent).toContain('people born on Sunday')
  })
  it('suggests stones in the bracelet maker', () => {
    show(<CharmsPage />)
    click('Make a bracelet')
    expect(box.textContent).toContain('Choose a wish or a colour')
    click('Love')
    expect(box.textContent).toContain('Stones that fit')
    expect(box.textContent).toContain('Rose quartz')
  })
  it('filters and suggests by wish and colour', () => {
    expect(filterStones(STONES, 'love', 'pink').map((s) => s.id)).toEqual(['rose-quartz'])
    expect(filterStones(STONES, 'money', 'green').map((s) => s.id)).toEqual(['emerald', 'jade', 'green-aventurine', 'peridot'])
    expect(suggestStones(STONES, { wish: null, colours: [] })).toEqual([])
    expect(suggestStones(STONES, { wish: null, colours: ['pink'] }).map((s) => s.id)).toEqual(['rose-quartz'])
  })
})

describe('Places to pray', () => {
  it('lists the places by topic first, opens one with how to pray and a map link', () => {
    show(<PrayPage />, 'th')
    expect(box.querySelector('[data-pose="wai"]')).toBeTruthy()
    expect(box.textContent).toContain('อยากขอเรื่องอะไร')
    const countries = [...box.querySelectorAll('select option')].map((o) => o.textContent)
    expect(countries.slice(0, 3)).toEqual(['ทั้งหมด', 'ไทย', 'เมียนมา'])
    const topic = [...box.querySelectorAll<HTMLButtonElement>('.shelf-topic')].find((b) => b.textContent?.includes('ความรัก'))!
    act(() => topic.click())
    expect(topic.getAttribute('aria-pressed')).toBe('true')
    expect(box.querySelector('.shelf-card strong')?.textContent).toBe('ศาลพระตรีมูรติ เซ็นทรัลเวิลด์')
    click('ศาลท้าวมหาพรหม')
    expect(box.textContent).toContain('ไหว้อย่างไร')
    expect(box.textContent).toContain('การแต่งกายและมารยาท')
    expect(box.querySelector('a[href^="https://www.google.com/maps/"]')).toBeTruthy()
  })
  it('filters by country and wish, the main reason first', () => {
    const love = filterPlaces(PLACES, null, 'love')
    expect(love.length).toBeGreaterThan(5)
    expect(love[0].askFor[0]).toBe('love')
    expect(filterPlaces(PLACES, 'japan', 'study').map((p) => p.id)).toEqual(['kitano-tenmangu'])
    expect(placeCountries(PLACES)[0]).toBe('thailand')
    expect(placeCountries(PLACES)).not.toContain('india')
    expect(wishCounts(PLACES, null).court).toBeGreaterThanOrEqual(3)
    expect(mapLink(PLACES[0])).toBe('https://www.google.com/maps/search/?api=1&query=13.7443,100.5404')
    // With a street address, the search uses it; without one, the name and region.
    expect(mapLink(PLACES.find((p) => p.id === 'wat-pho')!)).toBe(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent('Wat Pho, 2 Sanam Chai Rd, Phra Borom Maha Ratchawang, Phra Nakhon, Bangkok')}`)
    expect(mapLink(PLACES.find((p) => p.id === 'wat-rai-khing')!)).toBe('https://www.google.com/maps/search/?api=1&query=Wat%20Rai%20Khing%2C%20Sam%20Phran%2C%20Nakhon%20Pathom')
  })
})

describe('Signs and everyday beliefs', () => {
  it('lists the signs by topic, opens one with each tradition side by side, and shows the ways to undo bad luck', () => {
    show(<SignsPage />, 'th')
    expect(box.querySelector('[data-pose="lizard"]')).toBeTruthy()
    expect(box.textContent).toContain('ลางแบบไหน')
    const topic = [...box.querySelectorAll<HTMLButtonElement>('.shelf-topic')].find((b) => b.textContent?.includes('สัตว์'))!
    act(() => topic.click())
    expect(box.querySelector('.shelf-card strong')?.textContent).toBe('จิ้งจกทัก')
    click('จิ้งจกทัก')
    expect(box.textContent).toContain('แต่ละความเชื่อว่าอย่างไร')
    expect(box.querySelectorAll('.sign-reading').length).toBeGreaterThan(2)
    click('กลับไปที่รายการ')
    click('วิธีแก้เคล็ด')
    expect(box.textContent).toContain('ปล่อยปลา ปล่อยนก')
  })
  it('shows the eye-twitch tables in English', () => {
    show(<SignsPage />)
    click('Your eye twitches')
    expect(box.querySelectorAll('.sign-table').length).toBe(2)
    expect(box.textContent).toContain('What we know')
  })
  it('filters by topic and tradition, the chosen tradition first', () => {
    expect(filterSigns(SIGNS, 'body', null).every((s) => s.topic === 'body')).toBe(true)
    expect(filterSigns(SIGNS, null, 'korean').every((s) => s.readings.some((r) => r.tradition === 'korean'))).toBe(true)
    expect(signTraditions(SIGNS)[0]).toBe('thai')
    expect(Object.values(topicCounts(SIGNS, null)).reduce((a, b) => a + b, 0)).toBe(SIGNS.length)
    const sneeze = SIGNS.find((s) => s.id === 'sneeze')!
    expect(orderedReadings(sneeze, 'japanese')[0].tradition).toBe('japanese')
    expect(orderedReadings(sneeze, null)[0].tradition).toBe('thai')
  })
})

describe('empty and planned pages', () => {
  it('draws the cow with “being filled in”', () => {
    const html = renderToStaticMarkup(<EmptyShelf pose="wai" />)
    expect(html).toContain('data-pose="wai"')
    expect(html).toContain('Being filled in')
  })
  it('says a planned section is not started, and what it will hold', () => {
    for (const lang of ['en', 'th'] as const) {
      show(<PlannedPage id="house" />, lang)
      expect(box.textContent).toContain(lang === 'en' ? 'Planned, not started yet' : 'ยังไม่ได้เริ่มทำ')
      expect(box.textContent).toContain(lang === 'en' ? 'feng shui compass' : 'เข็มทิศฮวงจุ้ย')
      act(() => root?.unmount())
      root = null
      box.remove()
    }
  })
})
