/// <reference lib="dom" />
// Finds years shown in the wrong count (HANDOVER "Years and dates"). Opens every page on a phone-sized
// screen with everything unfolded, in the four combinations of language and years, and lists each
// text that shows the other count: 2026 under พ.ศ./BE, or 2569 under ค.ศ./AD.
//
//   node scripts/years.ts            all four
//   node scripts/years.ts th ad      one of them
//
// Read the list by eye. Some hits are right: the line under a date box that gives the other count,
// a person called "London 1987", the numerology working (it adds the digits of the ค.ศ. year).
// Needs Chromium for Playwright: `npx playwright install chromium` once.
import { chromium } from 'playwright'
import { createServer } from 'vite'

const TABS = 'home today read year calendar gooddays match charms pray chants vows chong birthday dreams signs house compass festivals names learn people export settings'.split(' ')
const TEST_PERSON = { id: 'test', updated: '2026-12-01T00:00:00.000Z', form: { name: 'Test', date: '1994-04-15', time: '09:31', timeUnknown: false, place: { name: 'Bangkok', country: 'Thailand', latitude: 13.75, longitude: 100.5, timeZone: 'Asia/Bangkok' }, manualZone: '', manualLongitude: '', manualLatitude: '', gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' } }
const [askedLang, askedYears] = process.argv.slice(2)

function wrongYears(years: string): string[] {
  const wrong = years === 'be' ? /(?<![\d./-])(1[89]\d\d|20\d\d)(?![\d°%])/ : /(?<![\d./-])(2[4-6]\d\d)(?![\d°%])/
  const seen = new Set<string>()
  const walk = document.createTreeWalker(document.querySelector('main')!, NodeFilter.SHOW_TEXT)
  while (walk.nextNode()) {
    const text = walk.currentNode.nodeValue ?? ''
    const at = text.search(wrong)
    if (at < 0 || !walk.currentNode.parentElement?.getClientRects().length) continue
    seen.add(text.slice(Math.max(0, at - 40), at + 30).trim())
  }
  return [...seen]
}

const server = await createServer({ server: { port: 0 }, logLevel: 'error' })
await server.listen()
const url = server.resolvedUrls!.local[0]
const browser = await chromium.launch()
// All four at once, each in a browser context of its own, so one's choices don't reach another.
const combinations = ['th', 'en'].flatMap((lang) => ['be', 'ad'].map((years) => ({ lang, years }))).filter((c) => (!askedLang || askedLang === c.lang) && (!askedYears || askedYears === c.years))
const reports = await Promise.all(
  combinations.map(async ({ lang, years }) => {
    let out = ''
    const page = await browser.newPage({ viewport: { width: 360, height: 740 } })
    await page.addInitScript(
      ([l, y, people]) => {
        localStorage.setItem('bazi.lang.v1', l)
        localStorage.setItem('bazi.years.v1', y)
        localStorage.setItem('bazi.people.v1', people)
        localStorage.setItem('bazi.lens.v1', JSON.stringify({ lens: 'all', combine: true, chosen: true }))
      },
      [lang, years, JSON.stringify({ people: [TEST_PERSON], activeId: 'test', meId: 'test' })],
    )
    for (const tab of TABS) {
      await page.goto(`${url}#${tab}`)
      await page.waitForFunction(() => document.querySelector('main') && !document.querySelector('.moo-loading'))
      await page.evaluate(() => {
        document.querySelectorAll<HTMLElement>('.art-section.closed .art-toggle').forEach((b) => b.click())
        document.querySelectorAll('main details').forEach((d) => d.setAttribute('open', ''))
      })
      await page.waitForTimeout(400)
      const found = await page.evaluate(wrongYears, years)
      if (found.length) out += `\n${lang} ${years} #${tab}: ${found.length}\n  ${found.slice(0, askedLang ? 200 : 12).join('\n  ')}\n`
    }
    await page.close()
    return out
  }),
)
console.log(reports.join(''))
await browser.close()
await server.close()
