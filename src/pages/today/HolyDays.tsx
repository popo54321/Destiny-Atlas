// Today's and tomorrow's festivals and holy days on the Today tab (ROADMAP J39),
// for the traditions in the app-wide choice of what to see: the name, one easy thing
// to do, and a link that opens it in Festivals and offerings. On a day with none, the
// next festival of the week, so there is time to buy what it needs. Dates go by
// Thailand's day, like the rest of the page.
import { useLens, lensCultures } from '../../shared/lens/lens.ts'
import { BANGKOK, addDays, isoOf, type YMD } from '../../core/time/index.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { FIRST_TIME } from '../../sections/festivals/firstTime.ts'
import { CULTURES, type Culture } from '../../sections/festivals/types.ts'
import { daysBetween, holyDaysOn, nameOn, nextWithin, startingOn, type Coming } from '../../sections/festivals/upcoming.ts'
import { askFestival } from '../festivals/handoff.ts'
import { nowIn } from './today.ts'
import { useClock } from './useClock.ts'
import { TODAY_PAGE_WORDS as W } from './words.ts'

/** At most this many names: the rest are one tap away in the Festivals page. */
const MOST = 4

export default function HolyDays() {
  const [lang] = useLang()
  const lens = useLens()
  const clock = useClock()
  const today = nowIn(BANGKOK.timeZone, clock).date
  const w = pick(W, lang)
  const cultures = lensCultures(lens.lens).filter((c): c is Culture => (CULTURES as readonly string[]).includes(c))
  const tomorrow = addDays(today, 1)
  const now = holyDaysOn(today, cultures)
  const shown = new Set(now.map((x) => x.f.id))
  const rows: { x: Coming; on: YMD }[] = [...now.map((x) => ({ x, on: today })), ...startingOn(tomorrow, cultures).filter((x) => !shown.has(x.f.id)).map((x) => ({ x, on: tomorrow }))]
  if (!rows.length) {
    const next = nextWithin(today, 7, cultures)
    if (next) rows.push(next)
  }
  if (!rows.length) return null
  const when = (on: YMD) => {
    const n = daysBetween(today, on)
    return n === 0 ? w.festToday : n === 1 ? w.festTomorrow : w.festIn(n)
  }
  return (
    <section className="today-fests">
      <h3>{w.festTitle}</h3>
      <ul>
        {rows.slice(0, MOST).map(({ x, on }) => (
          <li key={x.f.id + isoOf(on)}>
            <a href="#festivals" onClick={() => askFestival({ id: x.f.id, year: x.date.start.year })}>
              <span className="today-fest-when small">{when(on)}</span> <b>{pick(nameOn(x.f, x.date, on), lang)}</b>
            </a>
            <span className="small">{pick(FIRST_TIME[x.f.id], lang)}</span>
          </li>
        ))}
      </ul>
      {rows.length > MOST && (
        <p className="small">
          <a href="#festivals">{w.festMore(rows.length - MOST)}</a>
        </p>
      )}
    </section>
  )
}
