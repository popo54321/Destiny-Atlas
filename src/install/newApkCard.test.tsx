// @vitest-environment happy-dom
// The card at the top of Home and of the welcome screen when a new APK is needed: a 2.1.0 app meets a site that asks for 2.2.0.
import { act } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { setLang } from '../i18n/lang.ts'
import { ANDROID_APK_URL } from './android.ts'
import { INSTALL_WORDS } from './words.ts'

const phone = vi.hoisted(() => ({ native: true, version: '2.1.0', saved: 0, asked: 0 }))
vi.mock('./native.ts', async (load) => ({ ...(await load<typeof import('./native.ts')>()), isNative: () => phone.native }))
vi.mock('./updates.ts', async (load) => ({ ...(await load<typeof import('./updates.ts')>()), BUILD: { time: '', commit: '', build: '20261220T000000-aaaaaaa' } }))
vi.mock('../people/people.ts', async (load) => ({ ...(await load<typeof import('../people/people.ts')>()), downloadPeople: () => void phone.saved++ }))
vi.mock('@capacitor/app', () => ({ App: { getInfo: async () => ({ version: phone.version }), addListener: () => {} } }))
vi.mock('@capacitor/filesystem', () => ({ Directory: {}, Encoding: {}, Filesystem: { readdir: async () => ({ files: [] }) } }))
vi.mock('@capacitor/core', async (load) => ({ ...(await load<object>()), WebView: { getServerBasePath: async () => ({ path: 'public' }) } }))

let root: Root | null = null
let box: HTMLElement
/** Opens the app afresh, with the card drawn and the check for a new version done. */
async function open(welcome = false) {
  await act(async () => root?.unmount())
  vi.resetModules()
  const { default: NewApkCard } = await import('./NewApkCard.tsx')
  const { default: WelcomePage } = await import('../pages/welcome/WelcomePage.tsx')
  root = createRoot(box)
  await act(async () => root!.render(welcome ? <WelcomePage answer={null} onAnswer={() => {}} /> : <NewApkCard />))
  if (phone.native) {
    const m = await import('./androidUpdate.ts')
    await act(async () => {
      await m.startNativeUpdates()
      await vi.waitFor(() => expect(m.nativeUpdateState().state).toBe(phone.version === '2.1.0' ? 'needsApk' : 'none'))
    })
  }
  await act(async () => {})
}
const button = (text: string) => [...box.querySelectorAll('button')].find((b) => b.textContent === text)!
const w = INSTALL_WORDS.en

beforeEach(() => {
  localStorage.clear()
  setLang('en')
  Object.assign(phone, { native: true, version: '2.1.0', saved: 0, asked: 0 })
  box = document.body.appendChild(document.createElement('div'))
  vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-12-24T03:00:00Z') })
  // The site's version for whoever has 2.2.0 is the one they already run.
  vi.stubGlobal('fetch', async () => (phone.asked++, new Response(JSON.stringify({ build: phone.version === '2.1.0' ? '20261224T000000-bbbbbbb' : '20261220T000000-aaaaaaa', minNative: '2.2.0', files: [] }))))
})
afterEach(async () => {
  await act(async () => root?.unmount())
  root = null
  box.remove()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('a new Android app to install by hand', () => {
  it('is told in plain words, in both languages, with the people saved to a file and the new app a tap away', async () => {
    await open()
    expect(box.textContent).toContain(w.newApkText)
    expect(box.querySelector('a')!.href).toBe(ANDROID_APK_URL)
    act(() => button(w.savePeopleFirst).click())
    expect(phone.saved).toBe(1)
    setLang('th')
    await open()
    expect(box.textContent).toContain(INSTALL_WORDS.th.newApkText)
  })

  it('is told first on the welcome screen too, with nobody saved (J123)', async () => {
    await open(true)
    expect(box.querySelector('.welcome')!.firstElementChild!.textContent).toContain(w.newApkTitle)
    expect(box.querySelector('form')).not.toBeNull()
  })

  it('is told at every start, also when the last check was a moment ago', async () => {
    await open()
    await open()
    expect(phone.asked).toBe(2)
    expect(box.textContent).toContain(w.newApkTitle)
  })

  it('is put off for three days, not for good', async () => {
    await open()
    act(() => button(w.newApkLater).click())
    expect(box.innerHTML).toBe('')
    vi.setSystemTime(new Date('2026-12-27T02:59:00Z'))
    await open()
    expect(box.innerHTML).toBe('')
    vi.setSystemTime(new Date('2026-12-27T03:01:00Z'))
    await open()
    expect(box.textContent).toContain(w.newApkTitle)
  })

  it('never shows in the web app, nor once the new app is in', async () => {
    phone.native = false
    await open()
    expect(box.innerHTML).toBe('')
    expect(phone.asked).toBe(0)
    Object.assign(phone, { native: true, version: '2.2.0' })
    await open()
    expect(box.innerHTML).toBe('')
  })
})
