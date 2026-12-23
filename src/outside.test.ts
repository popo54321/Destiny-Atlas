// The app asks for nothing outside itself (Po, 23 December 2026: it works completely offline). The one
// exception is the online birth-town search, which sends the letters typed. Links a person taps are fine.
import { describe, expect, it } from 'vitest'
import page from '../index.html?raw'
import worker from '../public/sw.js?raw'
import oldTest from '../public/next/index.html?raw'

const code = import.meta.glob<string>('./**/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true })
const styles = import.meta.glob<string>('./**/*.css', { query: '?raw', import: 'default', eager: true })
const own = Object.entries(code).filter(([f]) => !/\.test\.tsx?$/.test(f))

const TOWN_SEARCH = 'https://geocoding-api.open-meteo.com/v1'
/** Every way a page or a worker asks for an address. */
const ASKS = /\bfetch(?:Fn)?\(|\bsendBeacon\b|\bWebSocket\b|\bEventSource\b|\bXMLHttpRequest\b|\bWebTransport\b|\bRTCPeerConnection\b|\bimportScripts\b|\bimport\(\s*[`'"]https?:|\bdownloadFile\(|\bCapacitorHttp\b|\bnew FontFace\b/g
/** An address elsewhere used for a picture, a font, a frame, a script or a sound. */
const LOADS = /(?:\bsrc|\bsrcSet|\bposter|\bxlinkHref)\s*=\s*\{?\s*["'`]https?:|url\(\s*["']?https?:|@import/g

describe('addresses outside the app', () => {
  it('are asked for in three places only: the town search, and the app’s own updates', () => {
    const asking = own.flatMap(([f, text]) => [...text.matchAll(ASKS)].map((m) => `${f}: ${m[0]}`))
    expect([...new Set(asking)].sort()).toEqual(['./chart/engine/places.ts: fetch(', './install/androidUpdate.ts: downloadFile(', './install/androidUpdate.ts: fetch(', './install/updates.ts: fetchFn('])
    const asks = (f: string) => [...code[f].matchAll(/(?:fetch(?:Fn)?\(|url: )(`[^`]*`)/g)].map((m) => m[1])
    expect(code['./chart/engine/places.ts']).toContain(`const SERVICE = '${TOWN_SEARCH}'`)
    expect(asks('./chart/engine/places.ts').map((a) => a.slice(0, 12))).toEqual(['`${SERVICE}/'])
    // LIVE_WEB_APP is the app's own address (install/android.ts); './' is the same.
    expect(asks('./install/androidUpdate.ts').every((a) => a.startsWith('`${LIVE_WEB_APP}'))).toBe(true)
    expect(asks('./install/androidUpdate.ts')).toHaveLength(2)
    expect(asks('./install/updates.ts').every((a) => a.startsWith('`./'))).toBe(true)
  })

  it('are never loaded as a picture, a font, a style or a script', () => {
    expect([...own, ...Object.entries(styles)].flatMap(([f, text]) => [...text.matchAll(LOADS)].map((m) => `${f}: ${m[0]}`))).toEqual([])
    // index.html names the app's own address, for search results and shared links.
    for (const html of [page, oldTest]) for (const [url] of html.matchAll(/https?:[^"' )]+/g)) expect(url).toMatch(/^https:\/\/popo54321\.github\.io\/Destiny-Atlas\//)
    expect(worker).not.toMatch(/https?:/)
  })
})
