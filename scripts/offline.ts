/// <reference lib="dom" />
// The whole app must work with no internet after one visit (Po, 23 December 2026). This opens the built
// app once in Chromium, waits until everything is stored, takes the server and the connection away, and
// then opens the welcome screen and every page in both languages, and every art's reading, calendar, Good days and Today.
// A page that shows an error or next to nothing, and anything asked of another site, fails.
//
//   npm run offline     builds the app first; about two minutes. Run it by hand before a release.
//
// Needs Chromium for Playwright: `npx playwright install chromium` once.
import { chromium } from 'playwright'
import { createServer, preview } from 'vite'

/** The app's own lists, so a new page or art is opened too. */
async function lists() {
  const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
  const { TABS } = (await vite.ssrLoadModule('/src/app/tabs.tsx')) as { TABS: { id: string }[] }
  const { ART_IDS } = (await vite.ssrLoadModule('/src/arts/base.ts')) as { ART_IDS: string[] }
  await vite.close()
  return { pages: TABS.map((t) => t.id), arts: ART_IDS }
}

const person = (id: string, name: string, date: string, time: string) => ({
  id, updated: '2026-12-01T00:00:00.000Z', confirmed: true,
  form: { name, date, time, timeUnknown: false, place: { name: 'Bangkok', country: 'Thailand', latitude: 13.75, longitude: 100.5, timeZone: 'Asia/Bangkok' }, manualZone: '', manualLongitude: '', manualLatitude: '', gender: 'female' },
})
const PEOPLE = JSON.stringify({ people: [person('a', 'Fah', '1994-04-15', '09:31'), person('b', 'Nid', '1996-08-02', '20:15')], activeId: 'a', meId: 'a' })

async function main() {
  const { pages, arts } = await lists()
  const server = await preview({ preview: { port: 0, host: '127.0.0.1' }, logLevel: 'error' })
  const url = server.resolvedUrls!.local[0]
  const browser = await chromium.launch()
  const problems: string[] = []
  let opened = 0
  try {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 }, timezoneId: 'Asia/Bangkok' })
    const page = await context.newPage()
    page.on('pageerror', (e) => problems.push(`error: ${e.message}`))
    page.on('request', (r) => {
      if (!r.url().startsWith(url) && !/^(blob|data|about):/.test(r.url())) problems.push(`asked another site: ${r.url()}`)
    })
    await page.addInitScript((people) => {
      if (!localStorage.getItem('bazi.people.v1')) localStorage.setItem('bazi.people.v1', people)
    }, PEOPLE)

    await page.goto(url)
    const stored = () =>
      page.evaluate(async () => {
        const note = await caches.match('./stored.json')
        return !!note && ((await note.json()) as { all: boolean }).all
      })
    for (let i = 0; !(await stored()); i++) {
      if (i === 240) throw new Error('Not everything was stored within two minutes.')
      await page.waitForTimeout(500)
    }
    await context.setOffline(true)
    ;(server.httpServer as import('node:http').Server).closeAllConnections()
    await server.close()

    const start = async (lang: string, lens: object) => {
      await page.evaluate(([lang, lens]) => {
        localStorage.setItem('bazi.lang.v1', lang)
        localStorage.setItem('bazi.lens.v1', lens)
      }, [lang, JSON.stringify({ combine: false, chosen: true, ...lens })])
      await page.goto(`${url}?${opened}#home`) // another address each time, so the app starts anew
    }
    const look = async (tab: string, what: string) => {
      await page.evaluate((h) => void (location.hash = h), tab)
      await page.waitForTimeout(300)
      await page
        .waitForFunction((t) => {
          const main = document.querySelector<HTMLElement>(`main.page-${t}`)
          return !!main && !main.querySelector('.moo-loading') && main.innerText.trim().length > 40
        }, tab, { timeout: 15_000 })
        .catch(() => problems.push(`${what}: nothing to read`))
      if (await page.locator('.page-guard').count()) problems.push(`${what}: ${await page.locator('.page-guard').innerText()}`)
      opened++
    }
    for (const lang of ['th', 'en']) {
      // With nobody saved there is only the welcome screen (J123).
      const save = (people: string) => page.evaluate((p) => localStorage.setItem('bazi.people.v1', p), people)
      await save('{"people":[]}')
      await start(lang, {})
      await page.waitForSelector('.welcome form', { timeout: 15_000 }).catch(() => problems.push(`${lang} welcome screen: not there`))
      opened++
      await save(PEOPLE)
      await start(lang, { lens: 'world', combine: true })
      for (const tab of pages) await look(tab, `${lang} ${tab}`)
      for (const art of arts) {
        await start(lang, { lens: `art:${art}` })
        for (const tab of ['read', 'calendar', 'gooddays', 'today']) await look(tab, `${lang} ${art} ${tab}`)
      }
    }
  } finally {
    await browser.close()
  }
  console.log(`${opened} views opened with no internet, ${problems.length} problems`)
  for (const p of problems) console.log(`  ${p}`)
  process.exit(problems.length ? 1 : 0)
}

await main()
