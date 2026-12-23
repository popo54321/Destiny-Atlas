// @vitest-environment happy-dom
// The wallpaper page without a birth date (ROADMAP J107): festival colours and days of the week still work.
import { act } from 'react'
import { box, drawLoaded } from '../../testing/page.tsx'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { setLang } from '../../i18n/lang.ts'
import { _resetPeopleCache } from '../../people/people.ts'
import WallpaperPage from './WallpaperPage.tsx'
import { WALLPAPER_WORDS } from './words.ts'

vi.mock('../../shared/picture/PictureBox.tsx', () => ({ PictureBox: ({ alt }: { alt: string }) => <img alt={alt} /> }))

beforeEach(() => {
  localStorage.clear()
  _resetPeopleCache()
})
afterEach(() => {
  setLang('en')
})
const pick = (select: HTMLSelectElement, value: string) =>
  act(async () => {
    select.value = value
    select.dispatchEvent(new Event('change', { bubbles: true }))
  })

it('starts on the festivals, shows a picture, and lets a day be picked', async () => {
  for (const lang of ['en', 'th'] as const) {
    setLang(lang)
    await drawLoaded(<WallpaperPage key={lang} />)
    expect(box.querySelector('img')).not.toBeNull()
    expect([...box.querySelectorAll('optgroup')].map((g) => g.label)).toEqual([WALLPAPER_WORDS[lang].festivals, WALLPAPER_WORDS[lang].week])
    await pick(box.querySelector('select')!, 'khmer-week')
    await pick(box.querySelectorAll('select')[1], '5')
    expect(box.querySelector('.wall-swatches')!.textContent).toContain(lang === 'en' ? 'blue' : 'น้ำเงิน')
    // Their own colours need the birth date, and there is no picture until then.
    await act(async () => box.querySelector<HTMLButtonElement>('.person-chip')!.click())
    expect(box.textContent).toContain(WALLPAPER_WORDS[lang].needsDetails)
    expect(box.querySelector('img')).toBeNull()
  }
})
