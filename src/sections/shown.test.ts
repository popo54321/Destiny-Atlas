// A reader loses nothing when a topic's lists change (J99, docs/world-2026/sections/fit.md, test 1):
// the ids each look-things-up topic shows for each choice of what to see, in order. The saved lists
// in __snapshots__/shown.txt were made before the topics began to read one table of peoples. A line may
// change only for a new entry; an entry from a new people never joins the lists of someone who follows Thai.
import { createHash } from 'node:crypto'
import { createElement, Fragment } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { afterAll, describe, expect, it } from 'vitest'
import { festivalCultures, monthFestivals } from '../calendar/month/festivals.ts'
import { addDays, isoOf } from '../core/time/index.ts'
import { filterStones } from '../pages/charms/filters.ts'
import { filterCharms } from '../pages/charms/finder.ts'
import { BOOK_ORDER, sortBooks } from '../pages/dreams/books.tsx'
import { festivalsOf } from '../pages/festivals/list.ts'
import { filterTips, shownTraditions, startTraditions, thinFirst } from '../pages/house/filters.ts'
import { filterPlaces } from '../pages/pray/filters.ts'
import { filterSigns, orderedReadings, signTraditions } from '../pages/signs/filters.ts'
import { holyToday } from '../pages/today/holyToday.ts'
import { _resetLensCache, inFilter, isWide, lensCultures, setLens, startFilter, type Lens } from '../shared/lens/lens.ts'
import { CHARMS, CHARM_ORIGINS } from './charms/charmList.ts'
import { STONES } from './charms/data.ts'
import { STONE_ORIGINS } from './charms/traditions.ts'
import { FESTIVALS, FESTIVAL_ORIGINS } from './festivals/data.ts'
import { TIPS } from './house/data.ts'
import { PLACES } from './pray/data.ts'
import { PRAY_ORIGINS } from './pray/traditions.ts'
import { SIGNS, UNDO_WAYS } from './signs/data.ts'

/** The rows of the table in fit.md, part 1, and two more mixes. */
const LENSES: Lens[] = ['culture:thai', 'mix:thai+chinese', 'culture:chinese', 'culture:japanese', 'culture:korean', 'culture:indian', 'culture:western', 'mix:indian+thai', 'mix:korean+western', 'all']
const ids = (xs: readonly { id: string }[]) => xs.map((x) => x.id).join(' ')

/** What each topic lists when its page opens with this choice. */
function shown(lens: Lens): string[] {
  setLens(lens)
  const signFilter = startFilter(signTraditions(SIGNS))
  const house = shownTraditions(lensCultures(lens))
  const signs = filterSigns(SIGNS, null, signFilter)
  const books = sortBooks(BOOK_ORDER.map((id) => ({ id, key: id, node: createElement('i', null, id) })), 'en')
  return [
    `places: ${ids(filterPlaces(PLACES, null, null, startFilter(PRAY_ORIGINS)))}`,
    `charms: ${ids(filterCharms(CHARMS, { use: null, kept: null }, startFilter(CHARM_ORIGINS)))}`,
    `stones: ${ids(filterStones(STONES, null, null, startFilter(STONE_ORIGINS)))}`,
    `signs: ${signs.map((s) => `${s.id}(${orderedReadings(s, signFilter).map((r) => r.tradition).join(',')})`).join(' ')}`,
    `undo: ${ids(UNDO_WAYS.filter((u) => inFilter(signFilter, u.tradition)))}`,
    `house: ${ids(filterTips(thinFirst(TIPS.filter((t) => house.includes(t.tradition)), isWide(lens) ? [] : lensCultures(lens)), startFilter(startTraditions(house)), null))}`,
    `festivals: ${ids(festivalsOf(FESTIVALS, 2027, { culture: startFilter(FESTIVAL_ORIGINS) }).map((x) => x.f))}`,
    `dream books: ${renderToStaticMarkup(createElement(Fragment, null, books)).replace(/<details.*?<\/summary>/, ' [folded:').replace('</details>', ']').replace(/<\/i>/g, ' ').replace(/<i>/g, '')}`,
  ]
}

/** Every day of 2027 on Today, Home and the Calendar, as one short code. */
function year2027(lens: Lens): string {
  const cultures = lensCultures(lens)
  const lines: string[] = []
  for (let d = { year: 2027, month: 1, day: 1 }; d.year === 2027; d = addDays(d, 1)) {
    const h = holyToday(d, lens)
    lines.push(`${isoOf(d)} ${ids(h.festivals)} ${h.wanPhra}`)
  }
  for (let m = 1; m <= 12; m++) for (const [day, fs] of monthFestivals(2027, m, festivalCultures(cultures[0], cultures))) lines.push(`${day} ${fs.map((f) => f.festival.id).join(' ')}`)
  return createHash('sha256').update(lines.join('\n')).digest('hex').slice(0, 16)
}

afterAll(_resetLensCache)

describe('what each topic shows for a choice of what to see', () => {
  it('is what it was before the topics read one table of peoples', async () => {
    const text = LENSES.map((l) => [`== ${l}`, ...shown(l)].join('\n')).join('\n\n')
    await expect(`${text}\n`).toMatchFileSnapshot('./__snapshots__/shown.txt')
  })
  it('names the same festivals on every day of 2027', { timeout: 60_000 }, () => {
    expect(Object.fromEntries((['culture:thai', 'all'] as Lens[]).map((l) => [l, year2027(l)]))).toMatchInlineSnapshot(`
      {
        "all": "adf88128f20cd585",
        "culture:thai": "eefbd7e76cfe63a5",
      }
    `)
  })
})
