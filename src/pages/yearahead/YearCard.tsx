// The answer of the Year ahead page: the whole year in one card.
import { useState } from 'react'
import { ART_BASE } from '../../arts/base.ts'
import type { ArtId } from '../../arts/types.ts'
import { isoOf, todayIso } from '../../core/time/index.ts'
import { YEAR_TONE_WORD } from '../../core/tone/index.ts'
import { SHORT_MONTHS_EN, SHORT_MONTHS_TH, shortDate } from '../../i18n/dates.ts'
import { pick, tr, type Lang } from '../../i18n/lang.ts'
import { thaiList } from '../../i18n/thai.ts'
import { PLANNER_WORDS } from '../../planner/words.ts'
import { Chips } from '../../shared/answer/Chips.tsx'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { useLens } from '../../shared/lens/lens.ts'
import { useTradition } from '../../shared/tradition.ts'
import type { YaMonth, YearAhead } from '../../yearahead/types.ts'
import { YA_WORDS } from '../../yearahead/words.ts'
import { yearOnly } from '../../yearahead/yearAhead.ts'
import { monthWord } from './monthWord.ts'
import { YEARAHEAD_PAGE_WORDS as W } from './words.ts'
import { YearGraph } from './YearGraph.tsx'

/** "Best months: April 2027, August 2027." Nothing when no month is that. `short`: "Apr, Aug", for a list that can be long. */
function MonthsLine({ head, months, short, lang }: { head: string; months: YaMonth[]; short?: boolean; lang: Lang }) {
  if (!months.length) return null
  const labels = months.map((m) => (short ? (lang === 'th' ? SHORT_MONTHS_TH : SHORT_MONTHS_EN)[m.month - 1] : m.label))
  return (
    <p>
      <b>{head}</b> {lang === 'th' ? (short ? labels.join(' ') : thaiList(labels)) : `${labels.join(', ')}.`}
    </p>
  )
}

/** Several arts, each on its own: one art's graph at a time, the reader's own tradition first. Arts that don't rate months say so in a line. */
function EachArt({ ya, arts, lang }: { ya: YearAhead; arts: ArtId[]; lang: Lang }) {
  const w = pick(YA_WORDS, lang)
  const p = pick(W, lang)
  const [own] = useTradition()
  const [picked, setPicked] = useState<ArtId | null>(null)
  const name = (art: ArtId) => w.art[art]?.name ?? art
  const toneOf = (m: YaMonth, art: ArtId) => m.arts.find((x) => x.art === art)?.tone ?? 'neutral'
  const rated = arts.filter((art) => ya.months.some((m) => toneOf(m, art) !== 'neutral'))
  const art = picked && rated.includes(picked) ? picked : (rated.find((a) => ART_BASE[a].tradition === own) ?? rated[0])
  const of = (tone: 'good' | 'hard') => ya.months.filter((m) => toneOf(m, art) === tone)
  const rest = arts.filter((a) => !rated.includes(a))
  return (
    <>
      <h3>{p.eachArtsYear}</h3>
      {art && (
        <>
          {rated.length > 1 && (
            <div className="adjust-options ya-graph-arts" role="group" aria-label={p.graphOf}>
              <Chips options={rated.map((id) => ({ id, label: name(id) }))} value={art} onChange={setPicked} />
            </div>
          )}
          <p className="small muted ya-graph-tap">
            <b>{name(art)}</b> · {p.tapGraph}
          </p>
          <YearGraph months={ya.months.map((m) => ({ month: m, tone: toneOf(m, art), word: tr(YEAR_TONE_WORD[toneOf(m, art)], lang) }))} lang={lang} />
          {!of('good').length && !of('hard').length && <p>{p.noneStandsOut}</p>}
          <MonthsLine head={p.goodIn} months={of('good')} short lang={lang} />
          <MonthsLine head={p.hardIn} months={of('hard')} short lang={lang} />
        </>
      )}
      {rest.length > 0 && (
        <ul className="ya-art-year">
          {rest.map((a) => (
            <li key={a}>
              <b>{name(a)}</b> <span className="small">{yearOnly(a) ? p.wholeYear : p.notRated}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

/** The year in one card: the twelve months as a graph (one answer, or one art at a time), the best and hardest months, the next date and Print my year. */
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
  return (
    <div className="card ya-year">
      {one ? (
        <>
          {!rated && !whole && <p>{p.notRated}</p>}
          {rated && (
            <>
              <h3>{p.yearGraph}</h3>
              <p className="small muted ya-graph-tap">{p.tapGraph}</p>
              <YearGraph months={ya.months.map((m) => ({ month: m, tone: m.tone, word: monthWord(m, lang) }))} lang={lang} />
            </>
          )}
          {rated && !ya.best.length && !ya.hardest.length && <p>{p.noneStandsOut}</p>}
          <MonthsLine head={p.bestMonths} months={ya.best} lang={lang} />
          <MonthsLine head={p.hardestMonths} months={ya.hardest} lang={lang} />
        </>
      ) : (
        <EachArt ya={ya} arts={arts} lang={lang} />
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
