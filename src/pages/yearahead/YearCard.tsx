// The answer of the Year ahead page: the whole year in one card.
import { useState } from 'react'
import type { ArtId } from '../../arts/types.ts'
import { isoOf, todayIso } from '../../core/time/index.ts'
import { SHORT_MONTHS_EN, SHORT_MONTHS_TH, shortDate } from '../../i18n/dates.ts'
import { pick, type Lang } from '../../i18n/lang.ts'
import { thaiList } from '../../i18n/thai.ts'
import { PLANNER_WORDS } from '../../planner/words.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { useLens } from '../../shared/lens/lens.ts'
import type { YaMonth, YearAhead } from '../../yearahead/types.ts'
import { YA_WORDS } from '../../yearahead/words.ts'
import { yearOnly } from '../../yearahead/yearAhead.ts'
import { monthWord } from './monthWord.ts'
import { YEARAHEAD_PAGE_WORDS as W } from './words.ts'

/** Short month names for the strip. */
const STRIP = { en: SHORT_MONTHS_EN, th: SHORT_MONTHS_TH }

/** Short month names ("Mar", "มี.ค.") for a list of months. */
const shortMonths = (ms: YaMonth[], lang: Lang) => ms.map((m) => STRIP[lang][m.month - 1]).join(lang === 'th' ? ' ' : ', ')

/** The year in one card: the best and hardest months (one answer) or each art's own (several), the next date and Print my year. */
export function YearCard({ ya, one, arts, lang, onPrint }: { ya: YearAhead; one: boolean; arts: ArtId[]; lang: Lang; onPrint: () => void }) {
  const w = pick(YA_WORDS, lang)
  const p = pick(W, lang)
  const [today] = useState(() => todayIso())
  const lens = useLens()
  /** Some month has a mark. Numerology and feng shui say what each month is about without rating it. */
  const rated = ya.months.some((m) => m.tone !== 'neutral')
  /** Only arts that name the year: their own card, above this one, is the answer. */
  const whole = arts.every(yearOnly)
  const next = ya.events.find((e) => isoOf(e.date) >= today)
  const names = (ms: YaMonth[]) => {
    const labels = ms.map((m) => m.label)
    return lang === 'th' ? thaiList(labels) : `${labels.join(', ')}.`
  }
  return (
    <div className="card ya-year">
      {one ? (
        <>
          {!rated && !whole && <p>{p.notRated}</p>}
          {rated && !ya.best.length && !ya.hardest.length && <p>{p.noneStandsOut}</p>}
          {ya.best.length > 0 && <p>
            <b>{p.bestMonths}</b>{' '}
            {names(ya.best)}
          </p>}
          {ya.hardest.length > 0 && <p>
            <b>{p.hardestMonths}</b>{' '}
            {names(ya.hardest)}
          </p>}
          {rated && <div className="ya-strip" role="img" aria-label={`${p.monthByMonth}: ${ya.months.map((m) => `${m.label}: ${monthWord(m, lang)}`).join(', ')}`}>
            {ya.months.map((m) => (
              <span key={m.label} className={`ya-cell ${m.tone}`} data-ask-as="line" data-ask-say={`${m.label}: ${monthWord(m, lang)}`} title={`${m.label}: ${monthWord(m, lang)}`}>
                {STRIP[lang][m.month - 1]}
              </span>
            ))}
          </div>}
        </>
      ) : (
        <>
          <h3>{p.eachArtsYear}</h3>
          <ul className="ya-art-year">
            {arts.map((art) => {
              const own = ya.months.map((m) => ({ m, a: m.arts.find((x) => x.art === art) })).filter((x) => x.a)
              const good = own.filter((x) => x.a!.tone === 'good').map((x) => x.m)
              const hard = own.filter((x) => x.a!.tone === 'hard').map((x) => x.m)
              const rated = own.some((x) => x.a!.tone !== 'neutral')
              return (
                <li key={art}>
                  <b>{w.art[art]?.name ?? art}</b>{' '}
                  <span className="small">
                    {yearOnly(art) ? (
                      p.wholeYear
                    ) : !rated ? (
                      p.notRated
                    ) : good.length || hard.length ? (
                      <>
                        {good.length > 0 && (
                          <span className="ya-tone good">
                            {p.goodIn} {shortMonths(good, lang)}
                          </span>
                        )}
                        {good.length > 0 && hard.length > 0 && ' · '}
                        {hard.length > 0 && (
                          <span className="ya-tone hard">
                            {p.hardIn} {shortMonths(hard, lang)}
                          </span>
                        )}
                      </>
                    ) : (
                      p.noneStandsOut
                    )}
                  </span>
                </li>
              )
            })}
          </ul>
        </>
      )}
      {next && (
        <p className="ya-next">
          <b>{p.nextDate}</b> {shortDate(next.date, lang)} · {w.art[next.art]?.name ?? next.art}: {next.title}
        </p>
      )}
      <div className="print-offer" data-no-ask>
        <button type="button" className="btn ya-print" onClick={onPrint}>
          {pick(PLANNER_WORDS, lang).printButton}
        </button>
        <span className="small muted">{lens.has('bazi') ? pick(PLANNER_WORDS, lang).printHelp : pick(PLANNER_WORDS, lang).printHelpShort}</span>
      </div>
      {/* The whole page: the year, its months and its dates. */}
      <AskAi whole="page" title={p.yearAhead} />
    </div>
  )
}
