// The Year ahead page: twelve months for the person marked "me", read by every art with a monthly
// cycle, with the dates in the window when something bigger turns over. Answer first (ROADMAP J18):
// the year in one card, then twelve months closed to a line each, to tap open; the choices sit
// behind "Adjust".
import { personLabel } from '../../people/people.ts'
import { isWide, lensCultures, useLens } from '../../shared/lens/lens.ts'
import { EachOnItsOwn } from '../../shared/lens/LensSwitch.tsx'
import NoSlot from '../../shared/lens/NoSlot.tsx'
import { ARTS, hasSlot, noneHas } from '../../arts/registry.ts'
import { useMemo, useState } from 'react'
import type { ArtId } from '../../arts/types.ts'
import '../../calendar/calendar.css'
import './yearahead.css'
import DateOnlyNote from '../../people/DateOnlyNote.tsx'
import { usePerson } from '../../people/usePerson.ts'
import type { TabProps } from '../../sections/types.ts'
import { BIRTH_WORDS } from '../birth/words.ts'
import { usePageArt } from '../../systems/pageTheme.ts'
import { filterYear, yearAheadInSteps, yearArts, type YaMonth } from '../../yearahead/yearAhead.ts'
import { repeats, type Repeat } from '../../yearahead/repeats.ts'
import type { YearAhead } from '../../yearahead/types.ts'
import { Sheet } from '../../shared/sheet/Sheet.tsx'
import { YA_WORDS } from '../../yearahead/words.ts'
import { pick, tr, useLang, type Lang } from '../../i18n/lang.ts'
import { thaiList } from '../../i18n/thai.ts'
import { systemText } from '../../systems/systems.ts'
import { todayYmd } from '../../core/time/index.ts'
import { KEYS, readJson, writeJson } from '../../core/store/index.ts'
import { YEAR_TONE_WORD, type Tone } from '../../core/tone/index.ts'
import { Head } from '../../systems/PlainTerm.tsx'
import { YEARAHEAD_PAGE_WORDS as W } from './words.ts'
import { AGREE_WORDS, allAgree, DAY_TOPICS, type DayTopic } from '../../core/agree/index.ts'
import { AgreeHeadline, AgreeRows, TraditionPicker, type FindNearest } from '../../shared/agree/AgreeBlock.tsx'
import { monthRows, overallSentence } from '../../shared/agree/rows.ts'
import { Loading } from '../../shared/Loading.tsx'
import { useInSteps } from '../../shared/useInSteps.ts'
import { useTradition } from '../../shared/tradition.ts'
import { monthWord } from './monthWord.ts'
import PrintYear from './PrintYear.tsx'
import { ArtYearFold } from './ArtYears.tsx'
import { PLANNER_WORDS } from '../../planner/words.ts'
import { SmallArtsBeside } from '../small/SmallArts.tsx'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { monthYear, shortDate } from '../../i18n/dates.ts'
import { yearsFor } from '../../i18n/yearText.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'

const toneWord = (t: Tone) => tr(YEAR_TONE_WORD[t])

/** Arts switched off with the filter, kept between visits. */
function loadHidden(): ArtId[] {
  try {
    const v = readJson<{ hidden?: unknown }>(KEYS.yearAhead, {})
    return Array.isArray(v.hidden) ? v.hidden.filter((a): a is ArtId => typeof a === 'string') : []
  } catch {
    return []
  }
}
function saveHidden(hidden: ArtId[]) {
  writeJson(KEYS.yearAhead, { hidden }) // storage full or blocked: skipped
}
/** Short month names for the strip. */
const STRIP: Record<Lang, string[]> = {
  en: YA_WORDS.en.months.map((m) => m.slice(0, 3)),
  th: ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'],
}

/** An art that reads its own years whole and has no word on single months (Mahabote). Thai's months are read in yearAhead.ts. */
const yearOnly = (a: ArtId) => a !== 'thai' && !ARTS[a].yearAhead?.month

/** This month, and the twelve after it, as start choices. */
function startChoices(lang: Lang, now = new Date()) {
  const { year: y, month: m } = todayYmd(now)
  return Array.from({ length: 13 }, (_, k) => {
    const year = y + Math.floor((m - 1 + k) / 12)
    const month = ((m - 1 + k) % 12) + 1
    const name = monthYear(year, month, lang)
    return { year, month, key: `${year}-${month}`, name, label: `${name}${k === 0 ? pick(W, lang).thisMonth : ''}` }
  })
}

/** What an art says: the everyday words first, the art's own term after them in small grey type. */
function Said({ title, text, term, lang, run }: { title: string; text: string; term: string; lang: Lang; run?: Repeat }) {
  const w = pick(W, lang)
  // Said in an earlier month already (ROADMAP J47): one line that points back, with the words a tap away.
  if (run?.since)
    return (
      <div className="small ya-said">
        <b>{title}</b>
        <details className="ya-same">
          <summary>{w.sameSince(run.since.label)}</summary>
          {text}
          {term ? <span className="muted ya-term">{term}</span> : null}
        </details>
      </div>
    )
  return (
    <span className="small">
      <b>
        {title}
        {lang === 'th' ? '' : '.'}
      </b>
      {text ? ` ${text}` : ''}
      {run?.until ? ` ${w.sameUntil(run.until.label)}` : ''}
      {term ? <span className="muted ya-term">{term}</span> : null}
    </span>
  )
}

/** The first later month in view where every tradition agrees on a topic (or on the month as a whole). */
function nearestMonth(months: YaMonth[], from: YaMonth, lang: Lang): FindNearest {
  return (key) => {
    const w = pick(AGREE_WORDS, lang)
    const after = months.slice(months.indexOf(from) + 1)
    const found = after.find((m) => {
      const r = DAY_TOPICS.includes(key as DayTopic) ? m.together.topics[key as DayTopic] : m.together.overall.result
      return !!r && allAgree(r)
    })
    return found ? w.nearestMonth(found.label) : w.noNearestMonth
  }
}

/** Each split topic of a month, unless the user's tradition settled it: which side sees a good month and which a hard one. */
function SplitSides({ m, lang }: { m: YaMonth; lang: Lang }) {
  const w = pick(AGREE_WORDS, lang)
  const lines = DAY_TOPICS.flatMap((t) => {
    const r = m.together.topics[t]
    if (!r || r.verdict !== 'split' || !r.sides) return []
    const names = (vs: typeof r.sides.yes) => vs.map((v) => w.tradition[v.tradition])
    return [w.monthSides(w.topic[t], names(r.sides.yes), names(r.sides.no))]
  })
  if (!lines.length) return null
  return (
    <ul className="agree-sides small">
      {lines.map((l) => (
        <li key={l}>{l}</li>
      ))}
    </ul>
  )
}

/** Today as a UTC midnight time, to compare with the dates to note. */
function todayAsUtc() {
  const d = todayYmd()
  return Date.UTC(d.year, d.month - 1, d.day)
}

/** Short month names ("Mar", "มี.ค.") for a list of months. */
const shortMonths = (ms: YaMonth[], lang: Lang) => ms.map((m) => STRIP[lang][m.month - 1]).join(lang === 'th' ? ' ' : ', ')

/**
 * One month, closed to a line (ROADMAP J18): its name and, when there is one answer, its mark and
 * what it holds for each topic. Tapped open: the combined headline and topics (when combined), and
 * what each art says.
 */
function MonthCard({ m, months, lang, one, runs }: { m: YaMonth; months: YaMonth[]; lang: Lang; one: boolean; runs: Partial<Record<ArtId, Repeat>> }) {
  const w = pick(YA_WORDS, lang)
  const rated = m.arts.filter((a) => a.tone !== 'neutral').length
  const nearest = nearestMonth(months, m, lang)
  /** The month's mark in a word: with several arts, the same word as the badge inside. */
  const mark = monthWord(m, lang)
  const line = !one ? null : m.arts.length > 1 ? overallSentence(m.together.overall, lang) : m.arts[0]?.title
  return (
    <details className={`card ya-month ya-${one ? m.tone : 'neutral'}`} data-ask>
      <summary className="ya-month-head">
        <span className="ya-month-name">
          <b>{m.label}</b> {one && m.arts.length > 0 && <span className={`ya-tone ${m.tone}`}>{mark}</span>}
        </span>
        {!m.arts.length && <span className="ya-month-line small muted">{pick(W, lang).quietMonth}</span>}
        {line && <span className="ya-month-line small">{line}</span>}
        {!one && m.arts.length > 0 && (
          <span className="ya-dots" title={m.arts.map((a) => `${w.art[a.art]?.name ?? a.art}: ${toneWord(a.tone)}`).join(', ')}>
            {m.arts.map((a) => (
              <span key={a.art} className={`ya-dot ${a.tone}`} aria-hidden="true" />
            ))}
            <span className="ya-sr">{m.arts.map((a) => `${w.art[a.art]?.name ?? a.art}: ${toneWord(a.tone)}`).join(', ')}</span>
          </span>
        )}
      </summary>
      {one && m.tone !== 'neutral' && m.arts.length > 1 && (
        <p className="small muted ya-count">{pick(W, lang).ofSayGood(m.good, rated, m.hard ? `, ${m.hard} ${m.hard === 1 ? 'says' : 'say'} it needs care` : '', m.hard ? ` ต้องระวัง ${m.hard}` : '')}</p>
      )}
      {one && m.arts.length > 1 && (
        <>
          <AgreeHeadline r={m.together.overall.result} sentence={overallSentence(m.together.overall, lang)} lang={lang} nearest={nearest} rowKey="overall" />
          <SplitSides m={m} lang={lang} />
          <AgreeRows rows={monthRows(m.together.topics, lang)} lang={lang} nearest={nearest} />
        </>
      )}
      <ul className="ya-arts">
        {m.arts.map((a) => (
          <li key={a.art}>
            <span className="ya-art-name">{w.art[a.art]?.name ?? a.art}</span>
            <span className={`ya-tone ${a.tone}`}>{toneWord(a.tone)}</span>
            <Said title={a.title} text={a.text} term={a.term} lang={lang} run={runs[a.art]} />
          </li>
        ))}
      </ul>
      {m.arts.length > 0 && <AskAi title={m.label} />}
    </details>
  )
}

/** What the four marks mean, folded under the months. */
function ToneKey() {
  return (
    <details className="card ya-key small">
      <summary>
        <b>{pick(W).howToReadMarks}</b>
      </summary>
      <p>{pick(W).eachArtGivesIts}</p>
      <ul>
        <li>
          <span className="ya-tone good">{toneWord('good')}</span> {pick(W).favourMeaning}
        </li>
        <li>
          <span className="ya-tone mixed">{toneWord('mixed')}</span> {pick(W).theArtSeesHelp}
        </li>
        <li>
          <span className="ya-tone hard">{toneWord('hard')}</span> {pick(W).warnMeaning}
        </li>
        <li>
          <span className="ya-tone neutral">{toneWord('neutral')}</span> {pick(W).theArtSaysWhat}
        </li>
      </ul>
      <p>{pick(W).marksHelp}</p>
    </details>
  )
}

/** Arts chosen but with no months to show: the true reason, and the page that does have something. */
function Silent({ arts, timeKnown, lang }: { arts: ArtId[]; timeKnown: boolean; lang: Lang }) {
  const p = pick(W, lang)
  const needsTime = (a: ArtId) => !timeKnown && !!ARTS[a].yearAhead?.needsTime
  const name = (a: ArtId) => systemText(a, lang).name
  return (
    <section className="card ya-silent">
      <h3>{p.notHereYet}</h3>
      <ul>
        {arts.map((a) => (
          <li key={a}>
            {needsTime(a) ? p.why.needsTime(name(a)) : p.why.other(name(a))}{' '}
            <a className="ya-link-in" href={needsTime(a) ? '#people' : '#read'}>
              {needsTime(a) ? p.enterBirthDetails : p.toReading}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** The year in one card: the best and hardest months (one answer) or each art's own (several), the next date and Print my year. */
function YearCard({ ya, one, arts, lang, onPrint }: { ya: YearAhead; one: boolean; arts: ArtId[]; lang: Lang; onPrint: () => void }) {
  const w = pick(YA_WORDS, lang)
  const p = pick(W, lang)
  const [todayKey] = useState(todayAsUtc)
  const lens = useLens()
  /** Some month has a mark. Numerology and feng shui say what each month is about without rating it. */
  const rated = ya.months.some((m) => m.tone !== 'neutral')
  /** Only arts that name the year: their own card, above this one, is the answer. */
  const whole = arts.every(yearOnly)
  const next = ya.events.find((e) => Date.UTC(e.date.year, e.date.month - 1, e.date.day) >= todayKey)
  return (
    <div className="card ya-year">
      {one ? (
        <>
          {!rated && !whole && <p>{p.notRated}</p>}
          {rated && !ya.best.length && !ya.hardest.length && <p>{p.noneStandsOut}</p>}
          {ya.best.length > 0 && <p>
            <b>{p.bestMonths}</b>{' '}
            {tr(
              {
                en: `${ya.best.map((m) => m.label).join(', ')}.`,
                th: thaiList(ya.best.map((m) => m.label)),
              },
              lang,
            )}
          </p>}
          {ya.hardest.length > 0 && <p>
            <b>{p.hardestMonths}</b>{' '}
            {tr(
              {
                en: `${ya.hardest.map((m) => m.label).join(', ')}.`,
                th: thaiList(ya.hardest.map((m) => m.label)),
              },
              lang,
            )}
          </p>}
          {rated && <div className="ya-strip" aria-label={p.monthByMonth}>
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

/** The way to the clash-year page (ปีชง, ROADMAP J28), shown with or without a birth chart. */
function ClashYearLink({ go }: { go?: (tab: string) => void }) {
  const w = pick(BIRTH_WORDS).fromYearAhead
  if (!go) return null
  return (
    <div className="card ya-chong" data-no-ask>
      <span>{w.text}</span>{' '}
      <button type="button" className="btn secondary" onClick={() => go('chong')}>
        {w.button}
      </button>
    </div>
  )
}

/** The small arts of the year (ROADMAP J45, J98), such as 토정비결 with Korea in the choice of what to see; already open when Korea is all of it. */
function SmallArtsOfTheYear({ chart }: { chart: ChartResult }) {
  const { lens } = useLens()
  return <SmallArtsBeside question="year" cultures={lensCultures(lens)} everything={isWide(lens)} me={{ birth: chart.input.date, chart }} prefix="ya" openAlone />
}

export default function YearAheadPage({ go }: Partial<TabProps>) {
  usePageArt(null)
  const who = usePerson()
  const [lang] = useLang()
  const w = pick(YA_WORDS, lang)
  const choices = useMemo(() => startChoices(lang), [lang])
  const [startKey, setStartKey] = useState(choices[0].key)
  const start = choices.find((c) => c.key === startKey) ?? choices[0]
  const person = who?.views ?? null
  const [own] = useTradition()
  const lens = useLens()
  const chosen = lens.arts
  // About half a second of sums on a computer, so in steps, and only when the person, the start month, the arts or the tradition changes.
  const work = useMemo(
    () =>
      person
        ? function* () {
            return yearsFor(yield* yearAheadInSteps(person, { year: start.year, month: start.month }, 12, lang, own, chosen), lang)
          }
        : null,
    [person, start.year, start.month, lang, own, chosen],
  )
  const full = useInSteps(work, true) ?? null
  const [hidden, setHidden] = useState<ArtId[]>(loadHidden)
  const setHide = (next: ArtId[]) => {
    setHidden(next)
    saveHidden(next)
  }
  // Only the arts in the app-wide choice of what to see (ROADMAP J16), then the page's own filter.
  const everyArt = useMemo(() => (full ? yearArts(full) : []), [full])
  const allArts = everyArt.filter(lens.has)
  const outKey = [...hidden, ...everyArt.filter((a) => !lens.has(a))].join(',')
  const ya = useMemo(() => (full ? filterYear(full, outKey ? (outKey.split(',') as ArtId[]) : []) : null), [full, outKey])
  /** Chosen arts with no months to show, and why (ROADMAP J22): with J36 every art has months, so this is a missing birth time. */
  const silent = lens.arts.filter((a) => hasSlot(a, 'yearAhead') && !hidden.includes(a) && !yearOnly(a) && !full?.months.some((m) => m.arts.some((x) => x.art === a)))
  const runs = useMemo(() => repeats(ya?.months ?? []), [ya])
  const hasMonths = !!ya?.months.some((m) => m.arts.length)
  const shownArts = allArts.filter((a) => !hidden.includes(a))
  const shownCount = shownArts.length
  const hiddenCount = allArts.length - shownCount
  // One answer per month when the person combines the arts, or when one art answers alone.
  const one = lens.combined || shownCount === 1
  const artName = (a: ArtId) => w.art[a]?.name ?? a
  const title = <Head l={[pick(W).yearAhead, '流年']} />
  const [printing, setPrinting] = useState(false)
  const [adjusting, setAdjusting] = useState(false)

  if (!who || !person) {
    return (
      <div className="calendar year-ahead">
        <h2>{title}</h2>
        <div className="card">
          <p>{pick(W).needsChart}</p>
          <a className="btn ya-link" href="#people">
            {pick(W).enterBirthDetails}
          </a>
        </div>
        <ClashYearLink go={go} />
      </div>
    )
  }

  if (printing && ya) return <PrintYear who={who} ya={ya} lang={lang} onBack={() => setPrinting(false)} />

  const artYears = ya && <ArtYearFold ya={ya} alone={lensCultures(lens.lens).length === 1} thai={shownArts.includes('thai')} lang={lang} />
  const shown = Object.entries(w.art).filter(([id]) => lens.has(id as ArtId)).filter(([id]) => id !== 'ziwei' || (person.timeKnown && person.ziwei))
  return (
    <div className="calendar year-ahead" data-ask>
      <h2>{title}</h2>
      <DateOnlyNote />
      {/* Answer first (ROADMAP J18): the choices behind one button. */}
      <div className="ya-adjust-row">
        <span className="small">
          {pick(W).yearFor(personLabel(who.person, who.index, lang), start.name)}
          {hiddenCount > 0 && <span className="muted"> · {pick(W).artsHidden(hiddenCount)}</span>}
        </span>
        <button type="button" className="btn secondary ya-adjust" aria-haspopup="dialog" aria-expanded={adjusting} onClick={() => setAdjusting(true)}>
          {pick(W).adjust}
        </button>
      </div>
      <Sheet open={adjusting} onClose={() => setAdjusting(false)} title={pick(W).adjustTitle} done={pick(W).done} className="ya-sheet">
        <div className="ya-choices">
          <label>
            {pick(W).starting}
            <select value={startKey} onChange={(e) => setStartKey(e.target.value)}>
              {choices.map((c) => (
                <option key={c.key} value={c.key}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>
          {lens.combined && <TraditionPicker lang={lang} compact />}
        </div>
        {allArts.length > 1 && (
          <div className="ya-filter" role="group" aria-label={pick(W).artsToShow}>
            <span className="small muted">{pick(W).show}</span>
            {allArts.map((a) => (
              <button key={a} type="button" className={`person-chip${hidden.includes(a) ? '' : ' active'}`} aria-pressed={!hidden.includes(a)} onClick={() => setHide(hidden.includes(a) ? hidden.filter((x) => x !== a) : [...hidden, a])}>
                {artName(a)}
              </button>
            ))}
            {hidden.some((a) => allArts.includes(a)) ? (
              <button type="button" className="link-btn small" onClick={() => setHide([])}>
                {pick(W).showAll}
              </button>
            ) : (
              <button type="button" className="link-btn small" onClick={() => setHide([...allArts])}>
                {pick(W).clearAll}
              </button>
            )}
          </div>
        )}
      </Sheet>
      {!ya ? <Loading /> : (
        <>
      {noneHas(lens.arts, 'yearAhead') ? <NoSlot arts={lens.arts} slot="yearAhead" lang={lang} /> : shownCount === 0 && silent.length === 0 && <p className="card small">{pick(W).noArtIsChosen}</p>}

      {!one && shownCount > 1 && <EachOnItsOwn lang={lang} />}
      {/* An art that names the year whole and marks no month: its card is the answer, so it comes first. */}
      {shownCount > 0 && shownArts.every(yearOnly) && artYears}
      {shownCount > 0 && <YearCard ya={ya} one={one} arts={shownArts} lang={lang} onPrint={() => setPrinting(true)} />}
      {!shownArts.every(yearOnly) && artYears}
      <SmallArtsOfTheYear chart={who.chart} />
      <ClashYearLink go={go} />

      {silent.length > 0 && !hasMonths && <Silent arts={silent} timeKnown={person.timeKnown} lang={lang} />}

      {hasMonths && (
        <>
      <h3>{pick(W).monthByMonth}</h3>
      <p className="small muted ya-tap" data-no-ask>{pick(W).tapMonth}</p>
      <div className="ya-months" data-ask-in={pick(W).yearAhead}>
        {ya.months.map((m, k) => (
          <MonthCard key={m.label} m={m} months={ya.months} lang={lang} one={one} runs={runs[k]} />
        ))}
      </div>
        </>
      )}
      {silent.length > 0 && hasMonths && <Silent arts={silent} timeKnown={person.timeKnown} lang={lang} />}

      {ya.events.length > 0 && (
        <details className="card ya-dates" data-ask data-ask-in={pick(W).yearAhead}>
          <summary>
            <b>{pick(W).datesToNote}</b> <span className="small muted">({ya.events.length})</span>
          </summary>
          <ul className="ya-events">
            {ya.events.map((e, k) => (
              <li key={k}>
                <span className="ya-date">{shortDate(e.date, lang)}</span>
                <span className="ya-art-name">{w.art[e.art]?.name ?? e.art}</span>
                <Said title={e.title} text={e.text} term={e.term} lang={lang} />
              </li>
            ))}
          </ul>
          <AskAi title={pick(W).datesToNote} />
        </details>
      )}
      {one && hasMonths && <ToneKey />}

      <details className="small muted ya-how">
        <summary>{pick(W).howEachArtReads}</summary>
        <ul>
          {shown.map(([id, a]) => (
            <li key={id}>
              <b>{a!.name}:</b> {a!.how}
              {lang === 'th' ? '' : '.'}
            </li>
          ))}
          {lens.has('western') && !full?.years?.length && (
            <li>
              <b>{artName('western')}</b> {pick(W).yearNeedsTime}
            </li>
          )}
          {lens.has('flyingstars') && (
            <li>
              <b>{pick(W).fengShui}</b> {pick(W).fengShuiParts}
            </li>
          )}
          {lens.has('ziwei') && !person.timeKnown && (
            <li>
              <b>{pick(W).ziWei}</b> {pick(W).isLeftOutBecause}
            </li>
          )}
          {(lens.has('numerology') || lens.has('flyingstars')) && <li>{pick(W).notRatedArts}</li>}
        </ul>
      </details>
        </>
      )}
    </div>
  )
}
