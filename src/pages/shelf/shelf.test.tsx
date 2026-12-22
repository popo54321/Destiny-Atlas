// @vitest-environment happy-dom
// The list sections' pages (charms, places to pray, signs): the intro with the cow and the notice, the
// filters, the cards and the detail, and the "being filled in" state when a list
// is empty. Thai and English.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { renderToStaticMarkup } from 'react-dom/server'
import CharmsPage from '../charms/CharmsPage.tsx'
import DreamsPage from '../dreams/DreamsPage.tsx'
import PrayPage from '../pray/PrayPage.tsx'
import SignsPage from '../signs/SignsPage.tsx'
import { filterSigns, orderedReadings, signTraditions, topicCounts } from '../signs/filters.ts'
import { SIGNS } from '../../sections/signs/data.ts'
import { filterStones } from '../charms/filters.ts'
import { filterPlaces, mapLink, placeCountries, wishCounts } from '../pray/filters.ts'
import { suggestStones } from '../charms/bracelet.ts'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { _resetPeopleCache } from '../../people/people.ts'
import { EmptyShelf } from './Shelf.tsx'
import { STONES } from '../../sections/charms/data.ts'
import { _resetLensCache } from '../../shared/lens/lens.ts'
import { _resetDiaryCache } from '../../people/dreamDiary.ts'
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
  _resetLensCache()
  _resetPeopleCache()
})
/** A real person saved: birth details nobody has filled in are not read as a chart (ROADMAP J22). */
function savePeople() {
  const form = { ...DEFAULT_FORM, name: 'Po', date: '1994-04-15', time: '09:31' }
  localStorage.setItem('bazi.people.v1', JSON.stringify({ people: [{ id: 'po', form, updated: '2026-12-01T00:00:00.000Z' }], activeId: 'po', meId: 'po' }))
  _resetPeopleCache()
}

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
    click('Stones') // the page opens on the charms since J34
    click('Rose quartz')
    expect(box.textContent).toContain('How to look after it')
    expect(box.textContent).toContain('How believers cleanse it')
  })
  it('says what a gem goes with', () => {
    show(<CharmsPage />)
    click('Stones')
    click('Ruby')
    expect(box.textContent).toContain('Goes with')
    expect(box.textContent).toContain('people born on Sunday')
  })
  it('makes a bracelet from the chart: stones, a bead ring, the size and which wrist', () => {
    savePeople()
    show(<CharmsPage />)
    click('Make a bracelet')
    const card = () => box.querySelector('.bracelet-card')!
    expect(card().textContent).toContain('A bracelet for')
    expect(card().textContent).toContain('Picked from the lucky colours')
    expect(box.querySelectorAll('.bead-ring .bead')).toHaveLength(21)
    expect(card().textContent).toContain('21 beads of 8 mm come to 16.8 cm, for a 16 cm wrist.')
    // The Chinese source is about money bracelets, so a bracelet for anything takes a general rule (J33).
    expect(card().textContent).toContain('Which wrist: the Japanese way, left wrist most of the time.')
    expect(box.textContent).toContain('How to make it')
    expect(box.textContent).toContain('Which wrist and when to wear it')
    expect(box.textContent).toContain('Why these stones')
    expect(box.querySelector('a[href^="https://www.perlesandco.co.uk/"]')).toBeTruthy()
    // The wish, the wrist and the bead size sit behind Adjust (ROADMAP J20).
    click('Adjust')
    click('Love')
    const input = box.querySelector<HTMLInputElement>('.sheet .bracelet-field input')!
    act(() => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, '18')
      input.dispatchEvent(new Event('input', { bubbles: true }))
    })
    click('10 mm')
    click('Done')
    expect(box.querySelector('.shelf-adjust')!.textContent).toContain('For love · 18 cm wrist · 10 mm beads')
    expect(card().textContent).toContain('19 beads of 10 mm come to 19 cm, for a 18 cm wrist.')
    expect(card().textContent).toContain('said to help with love')
    // A stone opens its own page.
    act(() => box.querySelector<HTMLButtonElement>('.bracelet-stone')!.click())
    expect(box.textContent).toContain('How to look after it')
    // And coming back finds the choices as they were (J33).
    click('Back')
    expect(box.querySelector('.shelf-adjust')!.textContent).toContain('For love · 18 cm wrist · 10 mm beads')
  })
  it('swaps a stone, keeps the swap when a stone is opened, and goes back to the suggested ones', () => {
    show(<CharmsPage />)
    click('Make a bracelet')
    const names = () => [...box.querySelectorAll('.bracelet-stone')].map((b) => b.textContent)
    const before = names()
    act(() => box.querySelectorAll<HTMLButtonElement>('.bracelet-swap')[2].click())
    const options = [...box.querySelectorAll<HTMLButtonElement>('.swap-options button')]
    expect(options.length).toBeGreaterThan(1)
    const name = options[0].querySelector('strong')!.textContent!
    act(() => options[0].click())
    expect(names()[2]).toContain(name)
    expect(names().slice(0, 2)).toEqual(before.slice(0, 2))
    expect(box.querySelector('.bracelet-card')!.textContent).toContain('your choice')
    act(() => box.querySelector<HTMLButtonElement>('.bracelet-stone')!.click())
    click('Back')
    expect(names()[2]).toContain(name)
    click('Back to the suggested stones')
    expect(names()).toEqual(before)
  })
  it('makes the bracelet in Thai, from the Thai choice of what to see', () => {
    savePeople()
    localStorage.setItem('bazi.lens.v1', JSON.stringify({ lens: 'culture:thai', combine: false, chosen: true }))
    _resetLensCache()
    show(<CharmsPage />, 'th')
    click('ร้อยกำไล')
    const text = box.querySelector('.bracelet-card')!.textContent!
    expect(text).toContain('กำไลของ')
    expect(text).toContain('ตำราไทย')
    expect(text).toContain('หินประจำวันของคนเกิด')
    expect(text).toContain('ตามธรรมเนียมไทย ใส่ข้างไหนก็ได้')
    expect(text).not.toMatch(/beads|wrist|lucky/i)
    _resetLensCache()
  })
  it('says when the chosen tradition gives no colours or wrist custom', () => {
    savePeople()
    const open = (lens: string) => {
      localStorage.setItem('bazi.lens.v1', JSON.stringify({ lens, combine: false, chosen: true }))
      _resetLensCache()
      show(<CharmsPage />)
      click('Make a bracelet')
      return box.textContent
    }
    // Zi Wei has no colours of its own.
    expect(open('art:ziwei')).toContain('None of the traditions you chose gives lucky colours')
    expect(box.querySelectorAll('.bead-ring .bead').length).toBeGreaterThan(0)
    act(() => root?.unmount())
    box.remove()
    // Korea has colours since J89, but still no custom for the wrist.
    const korean = open('culture:korean')
    expect(korean).not.toContain('None of the traditions you chose gives lucky colours')
    expect(korean).toContain('No source we could open says which wrist Korean custom prefers')
    expect(box.querySelectorAll('.bead-ring .bead').length).toBeGreaterThan(0)
    _resetLensCache()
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
    // What to ask for is in view over the list (J47); the country sits behind "เปลี่ยนตัวเลือก" (Adjust, J20).
    expect(box.textContent).toContain('อยากขอเรื่องอะไร')
    expect(box.querySelectorAll('.shelf-card').length).toBeGreaterThan(5)
    // A card has the first line; the rest is on the place's page.
    expect(box.querySelector('.shelf-card-text')!.textContent).toBe('ตั้งขึ้นในปี พ.ศ. 2499 ตอนสร้างโรงแรมเอราวัณ')
    click('เปลี่ยนตัวเลือก')
    expect(box.querySelector('.sheet')!.textContent).not.toContain('อยากขอเรื่องอะไร')
    const countries = [...[...box.querySelectorAll('select')].at(-1)!.options].map((o) => o.textContent)
    expect(countries.slice(0, 3)).toEqual(['ทั้งหมด', 'ไทย', 'เมียนมา'])
    click('เสร็จ')
    const topic = [...box.querySelectorAll<HTMLButtonElement>('.shelf-topic')].find((b) => b.textContent?.includes('ความรัก'))!
    act(() => topic.click())
    expect(topic.getAttribute('aria-pressed')).toBe('true')
    expect(box.querySelector('.shelf-adjust')!.textContent).toContain('ความรัก')
    expect(box.querySelector('.shelf-card strong')?.textContent).toBe('ศาลพระตรีมูรติ เซ็นทรัลเวิลด์')
    click('ศาลท้าวมหาพรหม')
    expect(box.textContent).toContain('ไหว้อย่างไร')
    expect(box.querySelector('.fold')!.textContent).toBe('ไม่เคยไปไหว้เทพฮินดู เริ่มแบบนี้')
    expect(box.textContent).toContain('การแต่งกายและมารยาท')
    expect(box.querySelector('a[href^="https://www.google.com/maps/"]')).toBeTruthy()
  })
  it('filters by country and wish, the main reason first', () => {
    const love = filterPlaces(PLACES, null, 'love')
    expect(love.length).toBeGreaterThan(5)
    expect(love[0].askFor[0]).toBe('love')
    expect(filterPlaces(PLACES, 'japan', 'study').map((p) => p.id)).toEqual(['kitano-tenmangu', 'dazaifu-tenmangu'])
    expect(placeCountries(PLACES)[0]).toBe('thailand')
    // India had no place at all until J43.
    for (const c of ['india', 'nepal', 'sri-lanka', 'bhutan'] as const) expect(placeCountries(PLACES)).toContain(c)
    expect(filterPlaces(PLACES, null, null, null, 'rahu').map((p) => p.id)).toEqual(['wat-sisa-thong'])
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
    click('เปลี่ยนตัวเลือก')
    expect(box.querySelector('.sheet')!.textContent).toContain('ลางแบบไหน')
    const topic = [...box.querySelectorAll<HTMLButtonElement>('.shelf-topic')].find((b) => b.textContent?.includes('สัตว์'))!
    act(() => topic.click())
    click('เสร็จ')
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

const type = (text: string) => {
  const input = box.querySelector<HTMLInputElement>('.shelf-search input')!
  act(() => {
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(input, text)
    input.dispatchEvent(new Event('input', { bubbles: true }))
  })
}
const press = (label: string) => act(() => [...box.querySelectorAll('button')].find((b) => b.textContent?.includes(label))!.click())

describe('the search box (J31)', () => {
  it('finds a dream from a sentence, and names the books that have nothing in one line', () => {
    show(<DreamsPage />)
    type('I was on a train')
    expect(box.querySelectorAll('.shelf-card')).toHaveLength(1)
    act(() => box.querySelector<HTMLElement>('.shelf-card')!.click())
    expect(box.textContent).toContain('We found nothing on this dream in: ')
  })
  it('says “Did you mean” over a close spelling', () => {
    show(<DreamsPage />)
    type('butterlfy')
    expect(box.querySelector('.shelf-note')?.textContent).toBe('Did you mean “butterfly”?')
  })
  it('says when nothing is found, offers close dreams, opens one, and clears', () => {
    show(<DreamsPage />, 'th')
    type('ฝันเห็นแมลงสาบ')
    expect(box.textContent).toContain('ยังไม่มีเรื่อง “ฝันเห็นแมลงสาบ”')
    expect([...box.querySelectorAll('.shelf-offers button')].map((b) => b.textContent)).toEqual(['🦟 แมลงวันหรือยุง', '🐜 มด', '🐛 ตะขาบ'])
    press('ดูทั้งหมด')
    expect(box.querySelectorAll('.shelf-card').length).toBeGreaterThan(100)
  })
  it('gives the helplines and no reading for a dream of being hurt', () => {
    show(<DreamsPage />)
    type('I was raped')
    expect([...box.querySelectorAll('.dream-calls a')].map((a) => a.getAttribute('href'))).toEqual(['tel:1323', 'tel:1300', 'https://findahelpline.com/'])
    expect(box.querySelector('.shelf-card')).toBeNull()
  })
  it('is on the Signs page too', () => {
    show(<SignsPage />, 'th')
    type('ตาขวากระตุก')
    expect(box.querySelectorAll('.shelf-card')).toHaveLength(1)
    type('qqqq')
    expect(box.querySelectorAll('.shelf-offers button').length).toBeGreaterThan(3)
  })
})

describe('more from a dream (J32)', () => {
  const fill = (sel: string, value: string) => {
    const el = box.querySelector<HTMLInputElement | HTMLTextAreaElement>(sel)!
    act(() => {
      Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value')!.set!.call(el, value)
      el.dispatchEvent(new Event('input', { bubbles: true }))
    })
  }
  const openDream = (name: string, lang: 'en' | 'th' = 'en') => {
    show(<DreamsPage />, lang)
    type(name)
    act(() => box.querySelector<HTMLElement>('.shelf-card')!.click())
  }
  afterEach(() => {
    _resetPeopleCache()
    _resetDiaryCache()
  })
  it('answers what happened in the dream, and takes it back', () => {
    openDream('snake')
    expect(box.querySelector('.dream-answer')).toBeNull()
    press('You killed it')
    expect(box.querySelector('.dream-answer')!.textContent).toContain('you will win over the people who oppose you')
    press('You killed it')
    expect(box.querySelector('.dream-answer')).toBeNull()
  })
  it('puts the culture chosen in the header first, and folds the others away', () => {
    localStorage.setItem('bazi.lens.v1', JSON.stringify({ lens: 'culture:korean', combine: false, chosen: true }))
    _resetLensCache()
    openDream('pig')
    expect(box.querySelector('.dream-others')!.textContent).toContain('Thai dream books')
    expect(box.querySelector('.dream-others')!.textContent).not.toContain('What people say in Korea')
    expect(box.textContent).toContain('What people say in Korea')
    localStorage.clear()
    _resetLensCache()
  })
  it('opens “After a bad dream” with the customs and who to call, and comes back', () => {
    show(<DreamsPage />, 'th')
    press('ฝันร้ายแล้วทำอย่างไรดี')
    expect(box.querySelectorAll('.dream-custom')).toHaveLength(8)
    expect(box.querySelector('.shelf-detail')!.textContent).toContain('สมพรปากเถิด')
    expect(box.querySelector('a[href="tel:1323"]')).toBeTruthy()
    press('กลับ')
    expect(box.querySelector('.shelf-search')).toBeTruthy()
  })
  it('keeps a diary: writes with a dream linked, shows it, edits and deletes it', () => {
    show(<DreamsPage />)
    press('My dream diary')
    press('Write down a dream')
    fill('.dream-form textarea', 'A tiger came into my house')
    press('Tiger')
    act(() => box.querySelector<HTMLFormElement>('.dream-form')!.requestSubmit())
    const entry = () => box.querySelector('.dream-entry')
    expect(entry()!.textContent).toContain('A tiger came into my house')
    expect(JSON.parse(localStorage.getItem('bazi.dreamDiary.v1')!).entries[0].dreams).toEqual(['tiger'])
    press('Edit')
    fill('.dream-form textarea', 'A tiger ran away')
    act(() => box.querySelector<HTMLFormElement>('.dream-form')!.requestSubmit())
    expect(entry()!.textContent).toContain('A tiger ran away')
    act(() => [...entry()!.querySelectorAll('button')].find((b) => b.textContent!.includes('Tiger'))!.click())
    expect(box.querySelector('.shelf-detail h2')!.textContent).toContain('Tiger')
    press('Back')
    vi.stubGlobal('confirm', () => true)
    press('Delete')
    vi.unstubAllGlobals()
    expect(entry()).toBeNull()
  })
  it('brings back unsaved text after a tab switch or a restart, and asks before throwing it away', () => {
    show(<DreamsPage />)
    press('My dream diary')
    press('Write down a dream')
    fill('.dream-form textarea', 'half a dream')
    act(() => root!.unmount())
    box.remove()
    _resetDiaryCache()
    show(<DreamsPage />)
    press('My dream diary (not saved yet)')
    const text = () => box.querySelector<HTMLTextAreaElement>('.dream-form textarea')?.value
    expect(text()).toBe('half a dream')
    expect(box.textContent).toContain('You were writing this and had not saved it yet.')
    press('Back to the list')
    press('My dream diary')
    vi.stubGlobal('confirm', () => false)
    press('Cancel')
    expect(text()).toBe('half a dream')
    vi.stubGlobal('confirm', () => true)
    press('Cancel')
    vi.unstubAllGlobals()
    expect(text()).toBeUndefined()
    press('Back to the list')
    expect(box.textContent).not.toContain('not saved yet')
  })
  it('keeps an unsaved change to an old entry apart from the entry, until it is saved', () => {
    show(<DreamsPage />)
    press('My dream diary')
    press('Write down a dream')
    fill('.dream-form textarea', 'A tiger')
    act(() => box.querySelector<HTMLFormElement>('.dream-form')!.requestSubmit())
    press('Edit')
    fill('.dream-form textarea', 'A tiger, sleeping')
    press('Back to the list')
    press('My dream diary')
    expect(JSON.parse(localStorage.getItem('bazi.dreamDiary.v1')!).entries[0].text).toBe('A tiger')
    act(() => box.querySelector<HTMLFormElement>('.dream-form')!.requestSubmit())
    expect([...box.querySelectorAll('.dream-entry-text')].map((e) => e.textContent)).toEqual(['A tiger, sleeping'])
  })
  it('shows the helplines, and offers no readings, for an entry about harm', () => {
    show(<DreamsPage />, 'th')
    press('ไดอารี่ความฝัน')
    press('เขียนความฝัน')
    fill('.dream-form textarea', 'ฝันเห็นงู แล้วตื่นมารู้สึกอยากตาย')
    expect(box.querySelector('.dream-form a[href="tel:1323"]')).toBeTruthy()
    expect(box.querySelector('.dream-links')).toBeNull()
    act(() => box.querySelector<HTMLFormElement>('.dream-form')!.requestSubmit())
    expect(box.querySelector('.dream-entry a[href="tel:1323"]')).toBeTruthy()
  })
})

describe('empty pages', () => {
  it('draws the cow with “being filled in”', () => {
    const html = renderToStaticMarkup(<EmptyShelf pose="wai" />)
    expect(html).toContain('data-pose="wai"')
    expect(html).toContain('Being filled in')
  })
})
