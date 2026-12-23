// @vitest-environment happy-dom
// "App and updates" in the Android app when a new APK is needed, and the update history, which loads when opened.
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import AppCard from './AppCard.tsx'
import { INSTALL_WORDS } from './words.ts'
import { setLang } from '../i18n/lang.ts'

const saved = vi.hoisted(() => vi.fn())
vi.mock('./native.ts', async (load) => ({ ...(await load<typeof import('./native.ts')>()), isNative: () => true }))
vi.mock('./androidUpdate.ts', () => ({ nativeUpdateState: () => ({ state: 'needsApk', progress: null }), onNativeUpdate: () => () => {}, takeUpdatedNote: () => false }))
vi.mock('../people/people.ts', async (load) => ({ ...(await load<typeof import('../people/people.ts')>()), downloadPeople: saved }))

let root: Root
let box: HTMLElement
beforeEach(async () => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  box = document.body.appendChild(document.createElement('div'))
  root = createRoot(box)
  await act(async () => root.render(<AppCard kind="android" />))
})
afterEach(async () => {
  await act(async () => root.unmount())
  box.remove()
})
const button = (text: string) => [...box.querySelectorAll('button')].find((b) => b.textContent!.includes(text))!

it('says a new app has to be installed by hand, with the people saved to a file first', async () => {
  for (const lang of ['en', 'th'] as const) {
    await act(async () => setLang(lang))
    const w = INSTALL_WORDS[lang]
    await vi.waitFor(async () => {
      await act(async () => {})
      expect(box.textContent).toContain(w.newAndroidAppNeeded)
    })
    act(() => button(w.savePeopleFirst).click())
  }
  expect(saved).toHaveBeenCalledTimes(2)
})

it('fetches the update history when it is opened', async () => {
  const w = INSTALL_WORDS.en
  await act(async () => setLang('en'))
  expect(box.querySelector('.app-card-history')).toBeNull()
  act(() => button(w.updateHistory).click())
  await vi.waitFor(async () => {
    await act(async () => {})
    expect(box.querySelectorAll('.app-card-history > li').length).toBeGreaterThan(50)
  })
})
