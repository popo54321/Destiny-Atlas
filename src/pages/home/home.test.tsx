// @vitest-environment happy-dom
import { act } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import HomePage, { type HomeSection } from './HomePage.tsx'
import { lensCultures } from '../../shared/lens/lens.ts'
import { TABS } from '../../app/tabs.tsx'
import SettingsPage from '../../app/SettingsPage.tsx'
import { box, draw } from '../../testing/page.tsx'
import { groupInfo } from '../../systems/groups.ts'

const SECTIONS: HomeSection[] = [
  { id: 'charts', name: 'Destiny', note: 'Your birth chart', links: [{ id: 'today', label: 'Today', note: 'Good times', icon: '☀️' }] },
  { id: 'charms', name: 'Charms', note: 'Stones', links: [{ id: 'charms', label: 'Charms', note: 'x', icon: '📿' }] },
  { id: 'pray', name: 'Places to pray', note: 'Temples', links: [{ id: 'pray', label: 'Places to pray', note: 'x', icon: '🙏' }] },
  { id: 'chants', name: 'Chants and vows', note: 'Prayers', links: [{ id: 'chants', label: 'Chants', note: 'x', icon: '📿' }, { id: 'vows', label: 'My vows', note: 'x', icon: '📝' }] },
]

describe('Home page', () => {
  const html = renderToStaticMarkup(<HomePage sections={SECTIONS} more={[{ id: 'learn', label: 'About the arts', note: 'x', icon: '📚' }]} onGo={() => {}} />)
  it('has the cow saying hello, with today’s luck and the entertainment notice', () => {
    expect(html).toContain('The Holy Moo cow, with a gold halo, waving hello')
    expect(html).toContain('Today’s luck')
    expect(html).toContain('For entertainment only')
  })
  it('draws the charts wide, a section with one page as one card, and one with more as a tile', () => {
    expect(html.match(/class="moo-tile /g)).toHaveLength(2)
    expect(html.match(/class="moo-single /g)).toHaveLength(2)
    // One card says its name once: no link inside repeating it.
    expect(html.match(/Places to pray/g)).toHaveLength(1)
    for (const s of SECTIONS) expect(html).toContain(s.name)
    // Drawn on a server, the choice is the first nine arts, so their six cultures.
    expect(html.match(/class="moo-culture"/g)).toHaveLength(6)
    for (const g of lensCultures('all')) expect(html).toContain(`${groupInfo(g).name} readings`)
    expect(html).toContain('About the arts')
  })
  it('opens a real page for each thing people come with', () => {
    const went: string[] = []
    draw(<HomePage sections={SECTIONS} more={[]} onGo={(t) => void went.push(t)} />)
    const needs = [...box.querySelectorAll<HTMLButtonElement>('.moo-need')]
    act(() => needs.forEach((b) => b.click()))
    expect(went).toEqual(['gooddays', 'pray', 'dreams', 'match', 'year'])
    for (const id of went) expect(TABS.some((t) => t.id === id)).toBe(true)
  })
  it('its line about the app opens Settings at the app and updates card, once', async () => {
    const went: string[] = []
    draw(<HomePage sections={[]} more={[]} onGo={(t) => void went.push(t)} />)
    act(() => box.querySelector<HTMLButtonElement>('.moo-app .btn.secondary')!.click())
    expect(went).toEqual(['settings'])
    const settle = () => act(() => new Promise((r) => setTimeout(r, 20)))
    draw(<SettingsPage />)
    await settle()
    expect(box.querySelector('#app-and-updates')!.contains(document.activeElement)).toBe(true)
    draw(<SettingsPage />)
    await settle()
    expect(box.querySelector('#app-and-updates')!.contains(document.activeElement)).toBe(false)
  })
  it('gives the charms and prayer tiles their cow', () => {
    for (const pose of ['bracelet', 'wai']) expect(html).toContain(`data-pose="${pose}"`)
  })
})
