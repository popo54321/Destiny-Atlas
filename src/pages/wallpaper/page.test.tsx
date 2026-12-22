// @vitest-environment happy-dom
// The wallpaper page without a birth date (ROADMAP J107): festival colours and days of the week still work.
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { setLang } from '../../i18n/lang.ts'
import { _resetPeopleCache } from '../../people/people.ts'
import WallpaperPage from './WallpaperPage.tsx'
import { WALLPAPER_WORDS } from './words.ts'

vi.mock('../../shared/picture/PictureBox.tsx', () => ({ PictureBox: ({ alt }: { alt: string }) => <img alt={alt} /> }))

let root: Root
let host: HTMLElement
beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  localStorage.clear()
  _resetPeopleCache()
  host = document.body.appendChild(document.createElement('div'))
  root = createRoot(host)
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  setLang('en')
})
const choose = (select: HTMLSelectElement, value: string) =>
  act(async () => {
    select.value = value
    select.dispatchEvent(new Event('change', { bubbles: true }))
  })

it('starts on the festivals, shows a picture, and lets a day be picked', async () => {
  for (const lang of ['en', 'th'] as const) {
    setLang(lang)
    await act(async () => root.render(<WallpaperPage key={lang} />))
    expect(host.querySelector('img')).not.toBeNull()
    expect([...host.querySelectorAll('optgroup')].map((g) => g.label)).toEqual([WALLPAPER_WORDS[lang].festivals, WALLPAPER_WORDS[lang].week])
    await choose(host.querySelector('select')!, 'khmer-week')
    await choose(host.querySelectorAll('select')[1], '5')
    expect(host.querySelector('.wall-swatches')!.textContent).toContain(lang === 'en' ? 'blue' : 'น้ำเงิน')
    // Their own colours need the birth date, and there is no picture until then.
    await act(async () => host.querySelector<HTMLButtonElement>('.person-chip')!.click())
    expect(host.textContent).toContain(WALLPAPER_WORDS[lang].needsDetails)
    expect(host.querySelector('img')).toBeNull()
  }
})
