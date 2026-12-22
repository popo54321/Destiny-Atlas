/// <reference lib="dom" />
// Readable colours check (Po, 16 December 2026: "Some text colour hard to read.
// Make sure this never happened again").
//
// Opens the app in Chromium, goes through every tab, every art on Readings and
// Calendar, both languages and both reading modes, opens every "Details" toggle,
// and measures each piece of visible text against the colour actually behind it
// (backgrounds of the parents, see-through colours and opacity blended in). Text
// must reach the WCAG 2.1 AA contrast ratio: 4.5:1, or 3:1 for large text (24 px,
// or 18.66 px bold). Any text below that is listed and the script fails.
//
//   npm run contrast              check, list what fails
//   npm run contrast -- --quick   Thai only, plain mode (a faster look)
//   npm run contrast -- --next    the test version (HANDOVER "Test version (next)")
//
// Needs Chromium for Playwright: `npx playwright install chromium` once.
// Text that is only decoration can opt out with a data-contrast-ignore attribute
// on it or a parent; disabled buttons are left out, as WCAG allows.
import { chromium, type Page } from 'playwright'
import { createServer } from 'vite'

const quick = process.argv.includes('--quick')
/** The test version: Vite's "next" mode. Its storage copies the live keys set below on first load. */
const next = process.argv.includes('--next')

/** Po and a second person (the golden fixtures' Po and London), so Compatibility has two. */
const PEOPLE = {
  people: [
    { id: 'po', updated: '2026-12-01T00:00:00.000Z', form: { name: 'Po', date: '1994-04-15', time: '09:31', timeUnknown: false, place: { name: 'Bangkok', country: 'Thailand', latitude: 13.75, longitude: 100.5, timeZone: 'Asia/Bangkok' }, manualZone: '', manualLongitude: '', manualLatitude: '', gender: 'male', useTrueSolarTime: false, ziHourRule: 'next-day' } },
    { id: 'london', updated: '2026-12-01T00:00:00.000Z', form: { name: 'London 1987', date: '1987-11-03', time: '22:10', timeUnknown: false, place: { name: 'London', country: 'United Kingdom', latitude: 51.5, longitude: -0.13, timeZone: 'Europe/London' }, manualZone: '', manualLongitude: '', manualLatitude: '', gender: 'female', useTrueSolarTime: false, ziHourRule: 'next-day' } },
  ],
  activeId: 'po',
  meId: 'po',
}

interface Offender {
  where: string
  selector: string
  text: string
  ratio: number
  need: number
  fg: string
  bg: string
  size: number
}

/** Runs inside the page: every visible text below the contrast it needs. */
function measure(where: string): Offender[] {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 1
  const ctx = canvas.getContext('2d', { willReadFrequently: true })!
  const cache = new Map<string, number[]>()
  /** Any CSS colour as [r, g, b, a], 0 to 1 (the canvas does the parsing). */
  const rgba = (c: string): number[] => {
    let v = cache.get(c)
    if (!v) {
      ctx.clearRect(0, 0, 1, 1)
      ctx.fillStyle = '#000'
      ctx.fillStyle = c
      ctx.fillRect(0, 0, 1, 1)
      const d = ctx.getImageData(0, 0, 1, 1).data
      v = [d[0] / 255, d[1] / 255, d[2] / 255, d[3] / 255]
      cache.set(c, v)
    }
    return v
  }
  type P = number[] // premultiplied r, g, b, a
  const pre = (c: number[]): P => [c[0] * c[3], c[1] * c[3], c[2] * c[3], c[3]]
  const over = (s: P, d: P): P => s.map((x, i) => x + d[i] * (1 - s[3]))
  const lum = (p: P) => {
    const ch = (x: number) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4)
    return 0.2126 * ch(p[0]) + 0.7152 * ch(p[1]) + 0.0722 * ch(p[2])
  }
  const hex = (p: P) => '#' + p.slice(0, 3).map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join('')
  const COLOUR = /(rgba?|color|oklab|oklch|lab|lch|hsla?)\([^()]*\)|#[0-9a-f]{3,8}\b|\btransparent\b/gi

  /** Splits a CSS list at its top-level commas. */
  const splitTop = (v: string) => {
    const parts: string[] = []
    let depth = 0
    let cur = ''
    for (const ch of v) {
      if (ch === '(') depth++
      if (ch === ')') depth--
      if (ch === ',' && !depth) {
        parts.push(cur.trim())
        cur = ''
      } else cur += ch
    }
    parts.push(cur.trim())
    return parts
  }

  interface Layer { bgs: number[][]; opacity: number; bright: number }
  const layerCache = new Map<Element, Layer>()
  const layer = (el: Element): Layer => {
    let l = layerCache.get(el)
    if (!l) {
      const s = getComputedStyle(el)
      const base = rgba(s.backgroundColor)
      // A gradient that fills the box: try each of its colours over the plain background, and
      // keep the worst. Patterns (a set size, or stops in px: dots, grid lines, an underline,
      // a corner mark) are texture, not the colour behind the words, and are left out.
      const sizes = splitTop(s.backgroundSize)
      const stops = splitTop(s.backgroundImage)
        .filter((g, i) => g.includes('gradient') && /^auto( auto)?$/.test(sizes[i % sizes.length] ?? 'auto') && !/\dpx/.test(g))
        .flatMap((g) => g.match(COLOUR) ?? [])
      const bgs = [base, ...stops.map((c) => rgba(c)).filter((c) => c[3] > 0).map((c) => {
        const p = over(pre(c), pre(base))
        return p[3] ? [p[0] / p[3], p[1] / p[3], p[2] / p[3], p[3]] : p
      })]
      const b = /brightness\(([\d.]+)\)/.exec(s.filter)
      l = { bgs, opacity: Number(s.opacity), bright: b ? Number(b[1]) : 1 }
      layerCache.set(el, l)
    }
    return l
  }
  /** The colour at one point: the parents' backgrounds, one choice per layer, then the text if given;
      a layer's opacity and filter: brightness() act on it and everything in it. */
  const flatten = (chain: Layer[], pick: number[], i: number, text: number[] | null): P => {
    let acc = pre(chain[i].bgs[pick[i]])
    acc = i + 1 < chain.length ? over(flatten(chain, pick, i + 1, text), acc) : text ? over(pre(text), acc) : acc
    const k = chain[i].bright
    if (k !== 1) acc = [...acc.slice(0, 3).map((x) => Math.min(x * k, acc[3])), acc[3]]
    return acc.map((x) => x * chain[i].opacity)
  }
  const describe = (el: Element) => {
    const parts: string[] = []
    for (let e: Element | null = el; e && parts.length < 4 && e !== document.body; e = e.parentElement) {
      const cls = [...e.classList].slice(0, 2).map((c) => '.' + c).join('')
      parts.unshift(e.tagName.toLowerCase() + cls)
    }
    const art = el.closest('[data-art]')?.getAttribute('data-art')
    return (art ? `[${art}] ` : '') + parts.join(' > ')
  }

  /** In a drawing, the topmost plain-coloured shape drawn before the text, under its middle. */
  const shapeUnder = (text: Element, box: DOMRect): number[] | null => {
    const svg = text.closest('svg')
    if (!svg) return null
    const x = box.left + box.width / 2
    const y = box.top + box.height / 2
    let found: number[] | null = null
    for (const shape of svg.querySelectorAll<SVGGeometryElement>('rect, circle, ellipse, polygon, path')) {
      if (!(shape.compareDocumentPosition(text) & Node.DOCUMENT_POSITION_FOLLOWING)) continue
      const st = getComputedStyle(shape)
      if (!/^(rgb|color)/.test(st.fill) || st.display === 'none' || st.visibility === 'hidden') continue
      const m = shape.getScreenCTM()
      if (!m) continue
      const p = new DOMPoint(x, y).matrixTransform(m.inverse())
      if (!shape.isPointInFill(p)) continue
      const c = rgba(st.fill)
      found = [c[0], c[1], c[2], c[3] * Number(st.fillOpacity) * Number(st.opacity)]
    }
    return found
  }

  const out = new Map<string, Offender>()
  const check = (el: Element, text: string, box: DOMRect) => {
    if (el.closest('[data-contrast-ignore], :disabled, [inert]')) return
    if (!el.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return
    const s = getComputedStyle(el)
    const size = parseFloat(s.fontSize)
    const large = size >= 24 || (size >= 18.66 && Number(s.fontWeight) >= 700)
    const need = large ? 3 : 4.5
    // Text in a drawing (SVG) is painted with fill; the shapes drawn behind it are not counted,
    // only the page behind the drawing.
    const svg = el instanceof SVGElement
    if (svg && !s.fill.startsWith('rgb') && !s.fill.startsWith('color')) return
    const fill = svg ? s.fill : s.webkitTextFillColor && s.webkitTextFillColor !== s.color ? s.webkitTextFillColor : s.color
    const fg = rgba(fill)
    if (svg) fg[3] *= Number(s.fillOpacity)
    const chain: Layer[] = []
    for (let e: Element | null = el; e; e = e.parentElement) chain.unshift(layer(e))
    if (svg) {
      const under = shapeUnder(el, box)
      if (under) chain.splice(chain.length - 1, 0, { bgs: [under], opacity: 1, bright: 1 })
    }
    // Every mix of gradient colours, up to a limit (most layers have one plain colour).
    let picks: number[][] = [[]]
    for (const l of chain) {
      picks = picks.flatMap((p) => l.bgs.map((_, j) => [...p, j]))
      if (picks.length > 64) picks = picks.slice(0, 64)
    }
    let worst = Infinity
    let wf: P = [0, 0, 0, 1]
    let wb: P = [1, 1, 1, 1]
    const white: P = [1, 1, 1, 1]
    for (const pick of picks) {
      const f = over(flatten(chain, pick, 0, fg), white)
      const b = over(flatten(chain, pick, 0, null), white)
      const [hi, lo] = [lum(f), lum(b)].sort((x, y) => y - x)
      const r = (hi + 0.05) / (lo + 0.05)
      if (r < worst) [worst, wf, wb] = [r, f, b]
    }
    if (worst >= need - 0.005) return
    const selector = describe(el)
    const key = `${selector}|${hex(wf)}|${hex(wb)}`
    if (!out.has(key)) out.set(key, { where, selector, text: text.trim().replace(/\s+/g, ' ').slice(0, 60), ratio: Math.round(worst * 100) / 100, need, fg: hex(wf), bg: hex(wb), size })
  }

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
  const range = document.createRange()
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    if (!n.textContent?.trim() || !n.parentElement) continue
    const tag = n.parentElement.tagName
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'OPTION') continue
    range.selectNodeContents(n)
    const r = range.getBoundingClientRect()
    if (r.width < 1 || r.height < 1) continue
    check(n.parentElement, n.textContent, r)
  }
  // Text typed into boxes and the chosen option of a list.
  for (const el of document.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=color]), select, textarea')) {
    const v = el instanceof HTMLSelectElement ? el.selectedOptions[0]?.textContent ?? '' : (el as HTMLInputElement).value
    const r = el.getBoundingClientRect()
    if (v.trim() && r.width >= 1 && r.height >= 1) check(el, v, r)
  }
  return [...out.values()]
}

async function settle(page: Page) {
  await page.waitForLoadState('networkidle')
  await page.waitForTimeout(150)
}

/** Opens every closed toggle: <details>, closed art sections, "Details for … readers" buttons (not the buttons that open a panel over the page). */
async function openAll(page: Page) {
  for (let round = 0; round < 3; round++) {
    const n = await page.evaluate(() => {
      let opened = 0
      for (const d of document.querySelectorAll('details:not([open])')) {
        d.setAttribute('open', '')
        opened++
      }
      for (const b of document.querySelectorAll<HTMLButtonElement>('.art-section.closed .art-toggle, button[aria-expanded="false"]:not(.lens-pill):not(.avatar-button):not([aria-haspopup="dialog"])')) {
        b.click()
        opened++
      }
      return opened
    })
    if (!n) break
    await settle(page)
  }
}

async function main() {
  const server = await createServer({ ...(next ? { mode: 'next' } : {}), server: { port: 0, host: '127.0.0.1' }, logLevel: 'error' })
  await server.listen()
  const addr = server.httpServer!.address()
  const url = `http://127.0.0.1:${typeof addr === 'object' && addr ? addr.port : 5173}/`
  const browser = await chromium.launch()
  const found: Offender[] = []
  const errors: string[] = []
  let pages = 0
  try {
    const langs = quick ? ['th'] : ['th', 'en']
    for (const lang of langs) {
      for (const mode of quick ? ['plain'] : ['plain', 'detail']) {
        const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: lang === 'th' ? 'th-TH' : 'en-GB', timezoneId: 'Asia/Bangkok' })
        const page = await ctx.newPage()
        page.on('pageerror', (e) => errors.push(`${lang}: ${e.message}`))
        await page.clock.setFixedTime(new Date('2026-12-15T05:00:00Z'))
        await page.addInitScript(([people, lang, mode]) => {
          if (sessionStorage.getItem('contrast-set')) return
          sessionStorage.setItem('contrast-set', '1')
          localStorage.clear()
          localStorage.setItem('bazi.people.v1', people)
          localStorage.setItem('bazi.lang.v1', lang)
          localStorage.setItem('bazi.readingMode.v1', mode)
          // Everything, combined, so every art and every combined verdict is checked (ROADMAP J16).
          localStorage.setItem('bazi.lens.v1', JSON.stringify({ lens: 'all', combine: true, chosen: true }))
        }, [JSON.stringify(PEOPLE), lang, mode])
        const audit = async (where: string) => {
          await openAll(page)
          found.push(...(await page.evaluate(measure, `${lang}/${mode} ${where}`)))
          pages++
        }
        /** Clicks each button that `selector` finds, one after another, and runs `then` after each. */
        const each = async (selector: string, then: (label: string) => Promise<void>) => {
          const count = await page.locator(selector).count()
          for (let i = 0; i < count; i++) {
            if (i >= (await page.locator(selector).count())) break
            const b = page.locator(selector).nth(i)
            const label = ((await b.textContent()) ?? '').trim().replace(/\s+/g, ' ')
            await b.click()
            await settle(page)
            await then(label)
          }
        }
        const go = async (tab: string) => {
          await page.goto(url + '#' + tab)
          await settle(page)
        }
        /** Opens the page's Adjust panel (ROADMAP J20), if it has one; true when it opened. */
        const adjust = async () => {
          const b = page.locator('.adjust-btn').first()
          if (!(await b.count())) return false
          await b.click()
          await settle(page)
          return true
        }
        const closePanel = async () => {
          await page.keyboard.press('Escape')
          await settle(page)
        }
        if (mode === 'plain') {
          // Readings is the only page that changes with the reading mode; the rest are checked once.
          for (const tab of ['home', 'today', 'year', 'match', 'people', 'export', 'signs', 'more', 'settings']) {
            await go(tab)
            await audit(tab)
          }
          // Compatibility's Adjust panel: the second person and what the match is for (ROADMAP J20).
          await go('match')
          if (await adjust()) {
            await audit('match, Adjust panel')
            await closePanel()
          }
          // The header's "What to see" panel, open (ROADMAP J16).
          await page.locator('.lens-pill').click()
          await settle(page)
          await audit('what to see panel')
          await page.keyboard.press('Escape')
          await settle(page)
          // The header's avatar and its panel to switch person (ROADMAP J17).
          await page.locator('.avatar-button').click()
          await settle(page)
          await audit('person panel')
          await page.keyboard.press('Escape')
          await settle(page)
          // The list sections: the list, each switch (Make a bracelet), and the first entry opened.
          // The filters sit in the Adjust panel (ROADMAP J20): open it, measure it, and make one choice there.
          const oneChoice = async (where: string) => {
            if (!(await adjust())) return
            await audit(`${where}, Adjust panel`)
            const pill = page.locator('.sheet .system-pills button:not(.active), .sheet .shelf-topic:not(.active):not([disabled])').first()
            if (await pill.count()) {
              await pill.click()
              await settle(page)
              await audit(`${where}, one choice`)
            }
            await closePanel()
          }
          for (const tab of ['charms', 'pray', 'dreams', 'signs', 'house']) {
            await go(tab)
            await audit(tab)
            await oneChoice(tab)
            await go(tab)
            await each('.shelf-switch button.secondary', async (l) => {
              await audit(`${tab} ${l}`)
              await oneChoice(`${tab} ${l}`)
            })
            await go(tab)
            const card = page.locator('.shelf-card').first()
            if (await card.count()) {
              await card.click()
              await settle(page)
              await audit(`${tab}, first entry`)
            }
          }
          // The clash year (J28) and Your birthday (J29), with their folds open.
          for (const tab of ['chong', 'birthday']) {
            await go(tab)
            await audit(tab)
          }
          // The chants (J35): the list, one short chant and one long one; then the vows page and its form.
          await go('chants')
          await audit('chants')
          for (const name of ['namo', 'pahung']) {
            // Opened by the page's own list; Back returns to it (the address stays #chants).
            await page.locator('.shelf-card', { hasText: name === 'namo' ? /นะโม|Namo/ : /พาหุงมหากา|Pahung/ }).first().click()
            await settle(page)
            await audit(`chants, ${name}`)
            await page.locator('.chants-page button').first().click()
            await settle(page)
          }
          await go('vows')
          await audit('vows')
          await page.locator('.vows-page .btn').first().click()
          await settle(page)
          await audit('vows, a new vow')
          await page.locator('.vow-form input').first().fill('พระพิฆเนศ')
          await page.locator('.vow-form input[type=date]').last().fill('2026-12-18')
          await page.locator('.vow-form button[type=submit]').click()
          await settle(page)
          await audit('vows, one vow')
          await go('today')
          await audit('today, a vow')
          // The feng shui compass (J9): the find card, the typing panel (a browser here has no compass),
          // the Adjust panel, then the answer with "Why?" opened (openAll opens the folds).
          await go('compass')
          await audit('compass')
          if (await adjust()) {
            await audit('compass, Adjust panel')
            await closePanel()
          }
          const typeIt = page.locator('.compass-card .compass-actions button.secondary').last()
          if (await typeIt.count()) {
            await typeIt.click()
            await settle(page)
            await audit('compass, typing the direction in')
          }
          const useIt = page.locator('.compass-typed .compass-actions button').first()
          if (await useIt.count()) {
            await useIt.click()
            await settle(page)
            await audit('compass, the house reading')
          }
          // Festivals and offerings: the list, one tradition, and the first festival with its Good days links.
          await go('festivals')
          await audit('festivals')
          await oneChoice('festivals')
          await page.locator('.festival-next').click()
          await settle(page)
          await audit('festivals, next festival')
          // Lucky names and numbers: each part with something typed in, so its results show.
          await go('names')
          // The birth day sits in the Adjust panel (ROADMAP J20).
          if (await adjust()) {
            await page.selectOption('.sheet .names-field select', '1')
            await settle(page)
            await audit('names, Adjust panel')
            await closePanel()
          }
          for (const [i, text] of [[1, 'สมศักดิ์ ใจดี'], [2, '081-234-5678'], [3, '1กข 4567'], [4, '122/19'], [5, '123-4-56789-0']] as const) {
            // The name finder sits between the name and the phone number.
            await page.locator('.shelf-switch button').nth(i === 1 ? 0 : i).click()
            await page.fill('.names-field input', text)
            // The list to compare, opened and filled; a bank account has none.
            const list = i === 1 ? 'พิพัฒน์\nกมล' : i === 2 ? '081 465 6545\n083 713 7071' : i === 3 ? '9กด 9999\nฮฮ 1335' : i === 4 ? '122/19\n7\n4' : ''
            if (list) {
              await page.locator('.names-compare-box').evaluate((d) => ((d as HTMLDetailsElement).open = true))
              await page.fill('.names-compare textarea', list)
            }
            await settle(page)
            await audit(`names, part ${i}`)
          }
          // The name finder (ROADMAP J41): a wish, a surname with bad-luck letters, and one name saved.
          await page.locator('.shelf-switch button').nth(1).click()
          await page.selectOption('.names-choices select', 'money')
          await page.fill('.names-field input', 'ศรีสุข')
          await openAll(page)
          await page.locator('.names-found-do button').first().click()
          await settle(page)
          await audit('names, finder')
          // How the traditions agree (core/agree): an opened topic row, and the split states. A split
          // depends on the day, so a copy of the first row is drawn split (two-colour badge and border).
          await go('today')
          // The topic rows sit under Today's "Why?" (ROADMAP J18): open it first.
          await openAll(page)
          await page.evaluate(() => {
            const row = document.querySelector('.agree-rows li.agree-row')
            if (!row) return
            const copy = row.cloneNode(true) as HTMLElement
            copy.className = 'agree-row v-split was-split'
            const badge = copy.querySelector('.agree-badge')
            if (badge) badge.className = 'agree-badge split'
            row.parentElement!.append(copy)
            document.querySelector('.agree-head-line .agree-badge')?.classList.replace(document.querySelector('.agree-head-line .agree-badge')!.classList[1], 'split')
            document.querySelector('.gd-slot-list li')?.classList.add('split')
          })
          const head = page.locator('.agree-rows .agree-row-head').first()
          if (await head.count()) {
            await head.click()
            await settle(page)
          }
          found.push(...(await page.evaluate(measure, `${lang}/${mode} today, an opened topic row and a split badge`)))
          pages++
          // An art switched off in the Today and Year ahead filters, which sit in the Adjust panel (ROADMAP J18).
          for (const [tab, chips, adjust] of [['today', '.today-filter', '.today-adjust'], ['year', '.ya-filter', '.ya-adjust']]) {
            await go(tab)
            if (await page.locator(adjust).count()) {
              await page.locator(adjust).first().click()
              await settle(page)
              await audit(`${tab}, Adjust panel`)
            }
            const chip = page.locator(`${chips} button.person-chip.active`).first()
            if (await chip.count()) {
              await chip.click()
              await settle(page)
              await audit(`${tab}, one art switched off`)
              await chip.click()
            }
          }
          // Reminders with every switch on, and the lucky wallpaper (ROADMAP J40).
          await go('reminders')
          await audit('reminders')
          for (const row of await page.locator('.reminders-page .rem-row').all()) await row.click()
          await settle(page)
          await audit('reminders, all on')
          await go('wallpaper')
          await audit('wallpaper')
          // Good days: the best days and, opened, every day; then each art choice, which sits in the Adjust panel (ROADMAP J20).
          await go('gooddays')
          await audit('gooddays')
          if (await adjust()) {
            await audit('gooddays, Adjust panel')
            await each('.sheet .gd-arts button.person-chip, .sheet .gd-cultures button.person-chip', async (l) => {
              await audit(`gooddays ${l}`)
            })
            await closePanel()
          }
          await go('learn')
          await audit('learn')
          await each('.learn-pills > button', async (l) => {
            await audit(`learn ${l}`)
          })
          await go('calendar')
          // The month grid (ROADMAP J19), and the panel a tapped day opens over it.
          await audit('calendar month')
          const cell = page.locator('.mg-day').nth(19)
          if (await cell.count()) {
            await cell.click()
            await settle(page)
            await audit('calendar month, day 20')
            await page.keyboard.press('Escape')
            await settle(page)
          }
          await each('.cal-groups button.person-chip', async (g) => {
            await audit(`calendar ${g}`)
            await each('.cal-arts button.person-chip', async (a) => {
              await audit(`calendar ${g} / ${a}`)
              // Tap the 20th so the day's own notes and the "Your day" reading are measured too.
              const day = page.locator('.grid button.day').nth(19)
              if (await day.count()) {
                await day.click()
                await settle(page)
                await audit(`calendar ${g} / ${a}, day 20`)
              }
            })
          })
        }
        if (mode === 'plain') {
          // The window above is 1280 px wide, so everything so far is the computer layout (ROADMAP
          // J21): the sidebar, Today beside its hours, the day panel beside the month. The phone
          // layout gets its own look here: the slim header and the bottom bar, Today, the month and
          // the day panel over it, More and Compatibility. A tablet draws the same as a phone.
          await page.setViewportSize({ width: 390, height: 844 })
          for (const tab of ['today', 'match', 'more']) {
            await go(tab)
            await audit(`phone ${tab}`)
          }
          await go('calendar')
          await audit('phone calendar month')
          const phoneDay = page.locator('.mg-day').nth(19)
          if (await phoneDay.count()) {
            await phoneDay.click()
            await settle(page)
            await audit('phone calendar month, day 20')
            await page.keyboard.press('Escape')
            await settle(page)
          }
          await page.setViewportSize({ width: 1280, height: 900 })
        }
        // Readings, answer first (ROADMAP J20): everything at a glance with every art and fold opened,
        // then each family chosen in the Adjust panel.
        const readings = async (where: string) => {
          await go('read')
          await audit(where)
          if (await adjust()) {
            await audit(`${where}, Adjust panel`)
            await each('.sheet .adjust-choices button.person-chip', (l) => audit(`${where} ${l}`))
            await closePanel()
          }
        }
        await readings('read')
        if (mode === 'plain') {
          // Readings again on a phone, where tables and grids take another shape.
          await page.setViewportSize({ width: 390, height: 844 })
          await readings('phone read')
        }
        await ctx.close()
      }
    }
  } finally {
    await browser.close()
    await server.close()
  }
  // One line per kind of failure (same place, same colours); the pages it was seen on are counted.
  const byKind = new Map<string, Offender & { seen: number }>()
  for (const o of found) {
    const key = `${o.selector.replace(/^\[[^\]]+\] /, '')}|${o.fg}|${o.bg}`
    const k = byKind.get(key)
    if (k) k.seen++
    else byKind.set(key, { ...o, seen: 1 })
  }
  const list = [...byKind.values()].sort((a, b) => a.ratio - b.ratio)
  console.log(`Checked ${pages} page views.`)
  if (errors.length) console.log(`Page errors:\n  ${[...new Set(errors)].join('\n  ')}`)
  if (!list.length) {
    console.log('Every text reaches its contrast ratio (4.5:1, or 3:1 for large text).')
    return
  }
  console.log(`${list.length} kinds of text are too faint to read:\n`)
  for (const o of list) console.log(`${o.ratio.toFixed(2)} < ${o.need}  ${o.fg} on ${o.bg}  ${o.size}px  ${o.selector}\n      "${o.text}"  (${o.where}${o.seen > 1 ? `, and ${o.seen - 1} more` : ''})`)
  process.exitCode = 1
}

await main()
