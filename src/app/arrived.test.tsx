// @vitest-environment happy-dom
// What someone who can't see the page learns when it changes (J118): the tab's title, and the focus on
// the page's heading, on an opened entry's heading, and back on the card it was opened from.
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { act } from 'react'
import App from '../App.tsx'
import html from '../../index.html?raw'
import { TEST_PERSON, box, choose, drawLoaded, reset, savePeople } from '../testing/page.tsx'
import { TABS } from './tabs.tsx'
import { APP_WORDS } from './words.ts'

describe('a new page', () => {
  beforeAll(() => {
    window.scrollTo = () => {}
  })
  afterEach(reset)
  const until = (check: () => void) => vi.waitFor(async () => {
    await act(async () => {})
    check()
  }, { timeout: 20000 })
  async function open(hash: string, lang: 'en' | 'th' = 'en') {
    choose('culture:thai', lang)
    savePeople(TEST_PERSON)
    history.replaceState(null, '', hash)
    await drawLoaded(<App />)
    await until(() => expect(box.querySelector('main h2')).not.toBeNull())
  }
  const press = (el: Element | null | undefined) => act(async () => {
    const b = el as HTMLElement
    b.focus()
    b.click()
  })
  const button = (text: string) => [...box.querySelectorAll('button')].find((b) => b.textContent!.includes(text))
  const at = () => document.activeElement?.textContent ?? ''

  it('takes the focus to its heading, from More and from the bottom bar, and names the tab', async () => {
    await open('#more')
    expect(document.title).toBe('More · Holy Moo')
    // Nobody has gone anywhere yet: the first page leaves the focus alone.
    expect(document.activeElement).toBe(document.body)
    await press(box.querySelectorAll('.more-row')[2])
    await until(() => expect(document.activeElement?.tagName).toBe('H2'))
    const label = TABS.find((t) => `#${t.id}` === location.hash)!.label.en
    expect(document.title).toBe(`${label} · Holy Moo`)
    await press(box.querySelector('.bottom-bar button'))
    await until(() => expect(document.activeElement!.matches('.page-today h2')).toBe(true))
    expect(document.title).toBe('Today · Holy Moo')
  }, 60000)

  it('keeps its place when the language changes, and says so in that language', async () => {
    await open('#settings')
    await press(button('ไทย'))
    await until(() => expect(at()).toBe(APP_WORDS.th.settings))
    expect(document.title).toBe(`${APP_WORDS.th.settings} · Holy Moo`)
  }, 60000)

  it('on Home has the title search engines read, in Thai', async () => {
    await open('#home', 'th')
    expect(html).toContain(`<title>${document.title}</title>`)
  }, 60000)

  it.each(['read', 'people', 'calendar'])('has a heading on #%s, which shows none', async (id) => {
    await open(`#${id}`)
    expect(box.querySelector('main h2')!.textContent).toBe(TABS.find((t) => t.id === id)!.label.en)
  }, 60000)

  it('opens an entry on its heading and goes back to its card', async () => {
    await open('#charms')
    const card = box.querySelectorAll('.shelf-card')[3]
    const title = card.querySelector('strong')!.textContent!
    await press(card)
    expect(at()).toBe(title)
    expect(document.activeElement!.tagName).toBe('H2')
    await press(button('←'))
    expect(document.activeElement!.className).toContain('shelf-card')
    expect(document.activeElement!.querySelector('strong')!.textContent).toBe(title)
  }, 60000)
})
