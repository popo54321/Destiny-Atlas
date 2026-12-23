// @vitest-environment happy-dom
// One choice, one answer (ROADMAP J22): with one art chosen, every page gives that art's own answer,
// Home says what Today says, nothing counts "1 of 1 arts", and no other art shows.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import '../../arts/everyArt.ts'
vi.hoisted(() => {
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-22T03:00:00Z'))
})
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { DEFAULT_FORM } from '../../chart/formState.ts'
import { STONES } from '../../sections/charms/data.ts'
import { STONE_ORIGINS, STONE_TRADITIONS } from '../../sections/charms/traditions.ts'
import { PLACES } from '../../sections/pray/data.ts'
import { ORDER, hasSlot } from '../../arts/registry.ts'
import { _resetPeopleCache, addPerson, confirmPerson, isUnfilled } from '../../people/people.ts'
import { longDate, monthYear, shortDate } from '../../i18n/dates.ts'
import { filterPlaces } from '../../pages/pray/filters.ts'
import { filterStones } from '../../pages/charms/filters.ts'
import CharmsPage from '../../pages/charms/CharmsPage.tsx'
import { CHARMS } from '../../sections/charms/charmList.ts'
import MatchPage from '../../pages/match/MatchPage.tsx'
import ReadPage from '../../pages/readings/ReadPage.tsx'
import PurposeNote from '../../pages/gooddays/PurposeNote.tsx'
import { PURPOSES } from '../../calendar/purposes.ts'
import YourDay from '../../pages/today/YourDay.tsx'
import TodayPage from '../../pages/today/TodayPage.tsx'
import YearAheadPage from '../../pages/yearahead/YearAheadPage.tsx'
import { _resetLensCache, setLens, type Lens } from './lens.ts'

vi.mock('../useInSteps.ts', () => import('../atOnce.ts'))

let root: Root | null = null
let box: HTMLDivElement
beforeAll(() => {
  ;(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  window.scrollTo = () => {}
})
const clear = () => {
  act(() => root?.unmount())
  root = null
  box?.remove()
}
afterEach(() => {
  clear()
  localStorage.clear()
  _resetLensCache()
  _resetPeopleCache()
})

const A = { ...DEFAULT_FORM, name: 'Ann', date: '1994-04-15', time: '09:31', gender: 'female' as const }
const B = { ...DEFAULT_FORM, name: 'Bob', date: '1987-11-03', time: '22:10' }
function save(lens: Lens, combine = false, people = [A, B]) {
  localStorage.setItem('bazi.lang.v1', 'en')
  localStorage.setItem('bazi.lens.v1', JSON.stringify({ lens, combine, chosen: true }))
  if (people.length)
    localStorage.setItem('bazi.people.v1', JSON.stringify({ people: people.map((form, i) => ({ id: `p${i}`, form, updated: '2026-12-01T00:00:00.000Z' })), activeId: 'p0', meId: 'p0' }))
  _resetLensCache()
  _resetPeopleCache()
}
function show(el: React.ReactElement) {
  clear()
  box = document.createElement('div')
  document.body.append(box)
  root = createRoot(box)
  act(() => root!.render(el))
  return box.textContent!
}

/** Home's card reads the arts in small steps after it has drawn: wait for it. */
async function showHome() {
  show(<YourDay />)
  for (let i = 0; i < 400 && !box.querySelector('.your-day'); i++) await act(() => new Promise((r) => setTimeout(r, 5)))
  return box.textContent!
}

describe('any mix of traditions (J49)', () => {
  const MIXED: Lens[] = ['mix:thai+western', 'mix:korean+art.bazi+indian', 'mix:art.numerology+japanese+thai']
  it.each(MIXED.flatMap((lens) => [[lens, false], [lens, true]] as const))('every page opens on %s (combined: %s)', async (lens, combine) => {
    save(lens, combine)
    expect((await showHome()).length).toBeGreaterThan(20)
    const pages = { today: <TodayPage />, year: <YearAheadPage />, match: <MatchPage />, read: <ReadPage onEdit={() => {}} />, charms: <CharmsPage /> }
    for (const [name, page] of Object.entries(pages)) expect(show(page).length, name).toBeGreaterThan(20)
  })
  it('Readings has a card for each tradition ticked, and numerology once', () => {
    save('mix:thai+western')
    const text = show(<ReadPage onEdit={() => {}} />)
    expect(text).toContain('Thai')
    expect(text).toContain('Western')
    expect(text).not.toContain('Zi Wei')
    const heads = [...box.querySelectorAll('.art-section .art-toggle')].filter((b) => b.textContent?.includes('Numerology'))
    expect(heads.length).toBeLessThanOrEqual(1)
  })
})

describe('Home says what Today says', () => {
  it.each(ORDER.culture)('%s on its own: the same grade, and no count of arts', async (art) => {
    save(`art:${art}`)
    await showHome()
    const home = box.querySelector('.moo-grade')?.textContent
    const text = show(<TodayPage />)
    const today = box.querySelector('.agree-head-line .agree-badge')?.textContent
    expect(home).toBeTruthy()
    expect(today).toBe(home)
    expect(text).not.toMatch(/\b\d+ of 1\b|arts together|Only one tradition/)
  })
  it('combined, both show the same verdict', async () => {
    save('all', true)
    await showHome()
    const home = box.querySelector('.moo-grade')?.textContent
    show(<TodayPage />)
    expect(box.querySelector('.agree-head-line .agree-badge')?.textContent).toBe(home)
  })
  it('several arts not combined: the card names whose answer it shows, and lists every art', async () => {
    save('mix:chinese+korean+japanese')
    await showHome()
    const said = [...box.querySelectorAll('.moo-luck-arts li')].map((x) => x.textContent).join(' ')
    for (const a of ['Japanese', 'Zi Wei', 'Korean', 'Feng shui']) expect(said).toContain(a)
    // One art's answer at a time, never an unlabelled verdict for all of them.
    const pick = box.querySelector<HTMLSelectElement>('.yd-by select')!
    expect(pick).toBeTruthy()
    const line = [...box.querySelectorAll('.moo-luck-arts li')].find((x) => x.textContent!.includes(pick.selectedOptions[0].textContent!))!
    expect(line.querySelector('.moo-grade')!.textContent).toBe(box.querySelector('.yd-head .moo-grade')!.textContent)
    act(() => {
      pick.value = 'ninestar'
      pick.dispatchEvent(new Event('change', { bubbles: true }))
    })
    expect(localStorage.getItem('bazi.homeArt.v1')).toBe('"ninestar"')
    const home = box.querySelector('.yd-head .moo-grade')!.textContent
    save('art:ninestar')
    show(<TodayPage />)
    expect(box.querySelector('.agree-head-line .agree-badge')?.textContent).toBe(home)
  })
})

describe('Compatibility with one art', () => {
  it.each(ORDER.culture)('%s: the headline is the card’s, with no average of one art', (art) => {
    save(`art:${art}`)
    const text = show(<MatchPage />)
    const head = box.querySelector('.mt-summary .mt-tone')?.textContent
    // Mahabote, the Tibetan art and Java give a sentence and no mark (ArtMatch.noMark): no badge on the answer or on its card.
    if (art === 'mahabote' || art === 'tibetan' || art === 'javabali') {
      expect(head).toBeUndefined()
      expect(box.querySelector('.mt-art .mt-tone')).toBeNull()
      expect(text).toMatch(/names the kind of tie you have and gives no score|in four parts of life and gives no score/)
    } else expect(head).toBeTruthy()
    act(() => box.querySelectorAll('details').forEach((d) => (d.open = true)))
    const card = box.querySelector('.mt-art .mt-tone')?.textContent
    if (card) expect(card).toBe(head)
    expect(text).not.toMatch(/of 1 arts|the arts are split|average score/i)
  })
})

describe('Year ahead with one art', () => {
  it.each(ORDER.culture)('%s: never "No art is chosen", and no empty best or hardest line', (art) => {
    save(`art:${art}`)
    const text = show(<YearAheadPage />)
    expect(text).not.toMatch(/No art is chosen|switched off|no month stands out/)
    expect(text).not.toMatch(/of 1 (arts|traditions)/)
    // Something useful always shows: months, or the reason there are none (Sukuyō doesn't read the year; Mahabote names the year and leaves the months).
    expect(!!box.querySelector('.ya-month') || !!box.querySelector('.ya-silent') || ((art === 'mahabote' || art === 'tibetan') && !!box.querySelector('.ya-art-years') && /no marks? on single months/.test(text)) || (!hasSlot(art, 'yearAhead') && !!box.querySelector('.no-slot'))).toBe(true)
  })
  it('asks for the birth time when that is what is missing', () => {
    save('art:ziwei', false, [{ ...A, timeUnknown: true }])
    expect(show(<YearAheadPage />)).toContain('needs your birth time')
    expect(box.querySelector('.ya-silent a')!.getAttribute('href')).toBe('#people')
  })
})

describe('other arts stay out', () => {
  it('Today’s colours are only the chosen art’s, and say so when it has none', () => {
    save('art:ziwei')
    const text = show(<TodayPage />)
    expect(text).toContain('Zi Wei has no lucky colours here yet')
    expect(text).not.toContain('ทักษา')
  })
  it.each(ORDER.culture)('%s: Today promises a good time only when it shows one', (art) => {
    save(`art:${art}`)
    const text = show(<TodayPage />)
    const shown = /Right now (Good|Excellent)|Next good stretch|Add today’s/.test(text)
    if (/good times? below/.test(text)) expect(shown).toBe(true)
  })
  it('Readings shows no element guide or other art’s colours for a Hindu choice', () => {
    save('art:vedic')
    const text = show(<ReadPage onEdit={() => {}} />)
    expect(text).not.toContain('Using your elements')
    save('art:bazi')
    expect(show(<ReadPage onEdit={() => {}} />)).toContain('Using your elements')
  })
  it('the Chinese almanac’s words show on Good days only when it is read', () => {
    const purpose = PURPOSES.find((p) => p.terms.length)!
    save('art:thai')
    expect(show(<PurposeNote purpose={purpose} lang="en" arts={['thai']} />)).not.toContain('Chinese almanac')
    expect(show(<PurposeNote purpose={purpose} lang="en" arts={['bazi', 'thai']} />)).toContain('Chinese almanac')
  })
  it('stones follow the choice, with a way to show all, and change with it', () => {
    save('culture:indian')
    show(<CharmsPage />)
    // The page opens on the charms since J34; they keep to the choice too (finder.test.tsx).
    const charms = CHARMS.filter((c) => c.origins.includes('indian')).length
    expect(box.querySelectorAll('.shelf-card').length).toBe(charms)
    act(() => [...box.querySelectorAll('button')].find((b) => b.textContent!.includes('Stones'))!.click())
    const text = box.textContent
    const n = filterStones(STONES, null, null, 'indian').length
    expect(box.querySelectorAll('.shelf-card').length).toBe(n)
    expect(text).toContain('Show all')
    act(() => [...box.querySelectorAll('button')].find((b) => b.textContent === 'Show all')!.click())
    expect(box.querySelectorAll('.shelf-card').length).toBe(STONES.length)
    act(() => setLens('culture:chinese'))
    expect(box.querySelectorAll('.shelf-card').length).toBe(filterStones(STONES, null, null, 'chinese').length)
    act(() => setLens('culture:korean'))
    expect(box.querySelectorAll('.shelf-card').length).toBe(STONES.length)
    expect(box.textContent).toContain('nothing here from the Korean tradition yet')
  })
  it('every stone has a tradition, and its own text backs the Indian and Chinese ones', () => {
    expect(Object.keys(STONE_TRADITIONS).sort()).toEqual(STONES.map((s) => s.id).sort())
    for (const s of STONES) {
      const t = STONE_TRADITIONS[s.id]
      expect(t.length, s.id).toBeGreaterThan(0)
      for (const c of t) expect(STONE_ORIGINS as readonly string[]).toContain(c)
      if (t.includes('chinese')) expect(s.saidToHelp.en, s.id).toContain('Chinese')
      if (t.includes('indian')) expect(s.sources.some((x) => /navaratna/i.test(x.title + (x.url ?? ''))), s.id).toBe(true)
      expect(t.includes('thai'), s.id).toBe(/Thai/.test(s.saidToHelp.en))
    }
  })
  it('places follow the tradition, wherever they stand', () => {
    const ids = (c: 'indian' | 'chinese' | 'thai' | 'japanese') => filterPlaces(PLACES, null, null, c).map((p) => p.id)
    expect(ids('indian')).toEqual(expect.arrayContaining(['erawan-shrine', 'wat-khaek-silom', 'wat-saman-rattanaram', 'batu-caves']))
    expect(ids('chinese')).toEqual(expect.arrayContaining(['wat-leng-noei-yi', 'thian-hock-keng', 'wong-tai-sin-temple']))
    expect(ids('chinese')).not.toContain('wat-pho')
    expect(ids('japanese')).toContain('sriracha-shinto-shrine')
    expect(ids('thai')).toContain('erawan-shrine')
    expect(ids('thai')).not.toContain('sriracha-shinto-shrine')
  })
})

describe('before any birth details', () => {
  it('no page reads the example person as real', () => {
    save('art:bazi', false, [])
    expect(show(<ReadPage onEdit={() => {}} />)).toContain('Add them first')
    expect(box.querySelector('.life-periods')).toBeNull()
    expect(show(<YearAheadPage />)).toContain('needs your birth details first')
    expect(show(<TodayPage />)).toContain('a general reading')
  })
  it('someone born on the example day can say so', () => {
    const id = addPerson()
    const p = { id, form: { ...DEFAULT_FORM, name: '' }, updated: '' }
    expect(isUnfilled(p)).toBe(true)
    expect(isUnfilled({ ...p, confirmed: true })).toBe(false)
    expect(isUnfilled({ ...p, form: { ...p.form, date: '1990-01-02' } })).toBe(false)
    confirmPerson(id)
    _resetPeopleCache()
    expect(JSON.parse(localStorage.getItem('bazi.people.v1')!).people.find((x: { id: string }) => x.id === id).confirmed).toBe(true)
  })
})

describe('dates, one way in each language', () => {
  it('Thai is always พ.ศ.', () => {
    expect(longDate('2026-12-22', 'th')).toBe('วันอังคารที่ 22 ธันวาคม 2569')
    expect(shortDate('2026-12-22', 'th')).toBe('22 ธ.ค. 2569')
    expect(monthYear(2026, 12, 'th')).toBe('ธันวาคม 2569')
    expect(longDate('2026-12-22', 'en')).toBe('Tuesday 22 December 2026')
    expect(shortDate('', 'th')).toBe('')
  })
})
