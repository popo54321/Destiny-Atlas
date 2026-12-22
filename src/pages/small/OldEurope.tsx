// The cards of the old European beliefs (ROADMAP J62): the medieval moon book for a birth and for today,
// the moon of birth in Lithuania and Latvia, Hesiod's days, and the 24 unlucky dates. Each stands alone.
// A birth card never says whether the day is good or quiet, and never mentions the unlucky dates.
import { Fragment, useState } from 'react'
import { pick, useLang } from '../../i18n/lang.ts'
import { longDate, MONTHS_EN, MONTHS_TH } from '../../i18n/dates.ts'
import { useWords } from '../../core/text/t.ts'
import { addDays } from '../../core/time/date.ts'
import { todayYmd } from '../../core/time/today.ts'
import { birthMoonDay, birthPhases, hesiodDay, isUnluckyDate, moonDay, UNLUCKY_DATES } from '../../sections/small/moonBook.ts'
import { BOOKS, DREAMS, MOON_BOOK, MOON_BOOK_SOURCES, MOON_TABLE_SOURCE, PROGNOSTICS } from '../../sections/small/moonBookText.ts'
import { BALTIC, BALTIC_FARM, BALTIC_SOURCES, GROWING_BESIDE, HESIOD_BORN, HESIOD_SOURCES, HESIOD_WORK } from '../../sections/small/oldEuropeText.ts'
import type { SmallCardProps } from '../../sections/small/registry.ts'
import type { Source } from '../../sections/content.types.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { Fold } from '../../shared/answer/Fold.tsx'
import { Sources } from '../shelf/Shelf.tsx'
import { OLD_EUROPE_WORDS } from './oldEuropeWords.ts'
import './small.css'

function About({ lines, sources }: { lines: readonly string[]; sources: readonly Source[] }) {
  const w = useWords(OLD_EUROPE_WORDS)
  return (
    <Fold title={w.sources}>
      {lines.map((l) => (
        <p key={l}>{l}</p>
      ))}
      <Sources sources={sources} />
    </Fold>
  )
}

export function MoonBookBirth({ chart }: SmallCardProps) {
  const [lang] = useLang()
  const words = useWords(OLD_EUROPE_WORDS)
  const w = words.book
  const me = birthMoonDay(chart.input)
  const [swapped, setSwapped] = useState(false)
  // The two are never mixed: a tap puts one in the other's place.
  const other = me.other !== null && swapped
  const day = other ? me.other! : me.day
  const read = MOON_BOOK[day - 1]
  const greek = HESIOD_BORN[day]
  return (
    <div className="small-art" data-ask>
      <p className="small-head">{pick(read.born, lang)}</p>
      <p className="small muted">
        {w.born(day)}
        {me.afterSunset && !other && ` ${w.afterSunset}`}
      </p>
      <h4>{w.suits}</h4>
      <p>{pick(read.suits, lang)}</p>
      {me.other !== null && (
        <button type="button" className="btn secondary" data-no-ask onClick={() => setSwapped(!swapped)}>
          {w.other(other ? me.day : me.other, me.otherIsLater !== other)}
        </button>
      )}
      {greek && (
        <>
          <h4>{w.greek}</h4>
          <p>{pick(greek, lang)}</p>
        </>
      )}
      <p className="small muted">{w.metham}</p>
      <Fold title={words.how}>
        <p>{w.count}</p>
        <p>{w.evening}</p>
        <p>{w.found}</p>
        <ul className="small">
          {read.found.map((b) => (
            <li key={b}>{pick(BOOKS[b], lang)}</li>
          ))}
        </ul>
      </Fold>
      <About lines={w.about} sources={[...MOON_BOOK_SOURCES, MOON_TABLE_SOURCE, HESIOD_SOURCES[0]]} />
      <AskAi title={w.born(day)} />
    </div>
  )
}

export function MoonBookToday() {
  const [lang] = useLang()
  const words = useWords(OLD_EUROPE_WORDS)
  const w = words.today
  const today = todayYmd()
  const day = moonDay(today)
  const read = MOON_BOOK[day - 1]
  const next = moonDay(addDays(today, 1))
  return (
    <div className="small-art" data-ask>
      <p className="small-head">{w.kind[read.kind]}</p>
      <p className="small muted">{w.day(day)}</p>
      <h4>{words.book.suits}</h4>
      <p>{pick(read.suits, lang)}</p>
      <p className="small muted">{w.tonight(next, pick(MOON_BOOK[next - 1].suits, lang))}</p>
      <h4>{w.dream}</h4>
      <p>{pick(DREAMS[read.dream], lang)}</p>
      <p className="small muted">{w.badDream}</p>
      <Fold title={words.how}>
        <p>{words.book.count}</p>
        <p>{words.book.evening}</p>
        <p>{w.labels}</p>
      </Fold>
      <About lines={[...words.book.about.slice(0, 3), words.book.metham]} sources={[...MOON_BOOK_SOURCES, MOON_TABLE_SOURCE]} />
      <AskAi title={w.day(day)} />
    </div>
  )
}

export function BalticMoon({ chart }: SmallCardProps) {
  const [lang] = useLang()
  const words = useWords(OLD_EUROPE_WORDS)
  const w = words.baltic
  const phases = birthPhases(chart.input)
  return (
    <div className="small-art" data-ask>
      {phases.length > 1 && <p>{w.two}</p>}
      {phases.map((p) => (
        <Fragment key={p}>
          <p className="small-head">{pick(p === 'growing' && phases.includes('shrinking') ? GROWING_BESIDE : BALTIC[p].born, lang)}</p>
          <p className="small muted">{pick(BALTIC[p].moon, lang)}</p>
        </Fragment>
      ))}
      <p>{w.fixed}</p>
      <Fold title={w.farm}>
        <dl className="moon-farm">
          {BALTIC_FARM.map((f) => (
            <div key={f.moon.en}>
              <dt>{pick(f.moon, lang)}</dt>
              <dd>{pick(f.work, lang)}</dd>
            </div>
          ))}
        </dl>
      </Fold>
      <About lines={w.about} sources={BALTIC_SOURCES} />
      <AskAi title={pick(BALTIC[phases[0]].moon, lang)} />
    </div>
  )
}

export function GreekDays() {
  const [lang] = useLang()
  const words = useWords(OLD_EUROPE_WORDS)
  const w = words.greek
  const today = todayYmd()
  const day = hesiodDay(today)
  const line = HESIOD_WORK[day]
  let next = addDays(today, 1)
  while (!HESIOD_WORK[hesiodDay(next)]) next = addDays(next, 1)
  return (
    <div className="small-art" data-ask>
      <p className="small-head">{line ? pick(line, lang) : w.none}</p>
      <p className="small muted">{w.day(day)}</p>
      {!line && <p>{w.next(longDate(next, lang), pick(HESIOD_WORK[hesiodDay(next)], lang))}</p>}
      <p className="small muted">{w.praise}</p>
      <Fold title={words.how}>
        <p>{words.book.count}</p>
      </Fold>
      <About lines={w.about} sources={[...HESIOD_SOURCES, MOON_TABLE_SOURCE]} />
      <AskAi title={w.day(day)} />
    </div>
  )
}

export function UnluckyDates() {
  const [lang] = useLang()
  const w = useWords(OLD_EUROPE_WORDS).unlucky
  const on = isUnluckyDate(todayYmd())
  const months = lang === 'th' ? MONTHS_TH : MONTHS_EN
  return (
    <div className="small-art" data-ask>
      <p className="small-head">{on ? w.yes : w.no}</p>
      {on && <p>{w.marked}</p>}
      {on && <p>{w.argued}</p>}
      <p>{w.plans}</p>
      <Fold title={w.all}>
        <ul>
          {UNLUCKY_DATES.map((d, i) => (
            <li key={months[i]}>{w.date(months[i], d)}</li>
          ))}
        </ul>
        {!on && <p>{w.argued}</p>}
      </Fold>
      <p className="small muted">{w.meaning}</p>
      <About lines={w.about} sources={[PROGNOSTICS]} />
      <AskAi title={on ? w.yes : w.no} />
    </div>
  )
}
