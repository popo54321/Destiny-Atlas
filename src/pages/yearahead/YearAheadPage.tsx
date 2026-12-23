// The Year ahead page: twelve months for the person chosen in the header, read by every
// art with a monthly cycle, with the dates in the window when something bigger turns over. Answer first (ROADMAP J18):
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
import { filterYear, yearAheadInSteps, yearArts, yearOnly } from '../../yearahead/yearAhead.ts'
import { repeats } from '../../yearahead/repeats.ts'
import { AdjustRow } from '../../shared/answer/AdjustRow.tsx'
import { ArtFilter } from '../../shared/answer/ArtFilter.tsx'
import { YA_WORDS } from '../../yearahead/words.ts'
import { pick, useLang, type Lang } from '../../i18n/lang.ts'
import { systemText } from '../../systems/systems.ts'
import { shiftMonth, todayYmd } from '../../core/time/index.ts'
import { KEYS, readJson, writeJson } from '../../core/store/index.ts'
import { Head } from '../../systems/PlainTerm.tsx'
import { YEARAHEAD_PAGE_WORDS as W } from './words.ts'
import { TraditionPicker } from '../../shared/agree/AgreeBlock.tsx'
import { Loading } from '../../shared/Loading.tsx'
import { useInSteps } from '../../shared/useInSteps.ts'
import { useTradition } from '../../shared/tradition.ts'
import { MonthCard, Said, ToneKey } from './MonthCard.tsx'
import PrintYear from './PrintYear.tsx'
import { YearCard } from './YearCard.tsx'
import { ArtYearFold } from './ArtYears.tsx'
import { SmallArtsBeside } from '../small/SmallArts.tsx'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { monthYear, shortDate } from '../../i18n/dates.ts'
import { yearsFor } from '../../i18n/yearText.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'

/** Arts switched off with the filter, kept between visits. */
function loadHidden(): ArtId[] {
  const hidden = readJson<{ hidden?: unknown } | null>(KEYS.yearAhead, null)?.hidden
  return Array.isArray(hidden) ? hidden.filter((a): a is ArtId => typeof a === 'string') : []
}
function saveHidden(hidden: ArtId[]) {
  writeJson(KEYS.yearAhead, { hidden }) // storage full or blocked: skipped
}
/** This month, and the twelve after it, as start choices. */
function startChoices(lang: Lang, now = new Date()) {
  return Array.from({ length: 13 }, (_, k) => {
    const { year, month } = shiftMonth(todayYmd(now), k)
    const name = monthYear(year, month, lang)
    return { year, month, key: `${year}-${month}`, name, label: `${name}${k === 0 ? pick(W, lang).thisMonth : ''}` }
  })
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
  const who = usePerson()
  const [lang] = useLang()
  const t = pick(W)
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
  const title = <Head l={[t.yearAhead, '流年']} />
  const [printing, setPrinting] = useState(false)

  if (!who || !person) {
    return (
      <div className="calendar year-ahead">
        <h2>{title}</h2>
        <div className="card">
          <p>{t.needsChart}</p>
          <a className="btn ya-link" href="#people">
            {t.enterBirthDetails}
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
      <AdjustRow
        title={t.adjustTitle}
        summary={
          <>
            {t.yearFor(personLabel(who.person, who.index, lang), start.name)}
            {hiddenCount > 0 && <span className="muted"> · {t.artsHidden(hiddenCount)}</span>}
          </>
        }
      >
        <div className="adjust-together">
          <label>
            {t.starting}
            <select value={startKey} onChange={(e) => setStartKey(e.target.value)}>
              {choices.map((c) => (
                <option key={c.key} value={c.key}>
                  {c.label}
                </option>
              ))}
            </select>
          </label>
          {lens.combined && <TraditionPicker lang={lang} compact />}
          {allArts.length > 1 && (
            <ArtFilter
              arts={allArts.map((id) => ({ id, label: artName(id) }))}
              hidden={hidden}
              onToggle={(a) => setHide(hidden.includes(a) ? hidden.filter((x) => x !== a) : [...hidden, a])}
              onAll={(shown) => setHide(shown ? [] : allArts)}
            />
          )}
        </div>
      </AdjustRow>
      {!ya ? (
        <Loading />
      ) : (
        <>
          {noneHas(lens.arts, 'yearAhead') ? <NoSlot arts={lens.arts} slot="yearAhead" lang={lang} /> : shownCount === 0 && silent.length === 0 && <p className="card small">{t.noArtIsChosen}</p>}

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
              <h3>{t.monthByMonth}</h3>
              <p className="small muted ya-tap" data-no-ask>{t.tapMonth}</p>
              <div className="ya-months" data-ask-in={t.yearAhead}>
                {ya.months.map((m, k) => (
                  <MonthCard key={m.label} m={m} months={ya.months} lang={lang} one={one} runs={runs[k]} />
                ))}
              </div>
            </>
          )}
          {silent.length > 0 && hasMonths && <Silent arts={silent} timeKnown={person.timeKnown} lang={lang} />}

          {ya.events.length > 0 && (
            <details className="card ya-dates" data-ask data-ask-in={t.yearAhead}>
              <summary>
                <b>{t.datesToNote}</b> <span className="small muted">({ya.events.length})</span>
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
              <AskAi title={t.datesToNote} />
            </details>
          )}
          {one && hasMonths && <ToneKey />}

          <details className="small muted ya-how">
            <summary>{t.howEachArtReads}</summary>
            <ul>
              {shown.map(([id, a]) => (
                <li key={id}>
                  <b>{a!.name}:</b> {a!.how}
                  {lang === 'th' ? '' : '.'}
                </li>
              ))}
              {lens.has('western') && !full?.years?.length && (
                <li>
                  <b>{artName('western')}</b> {t.yearNeedsTime}
                </li>
              )}
              {lens.has('flyingstars') && (
                <li>
                  <b>{t.fengShui}</b> {t.fengShuiParts}
                </li>
              )}
              {lens.has('ziwei') && !person.timeKnown && (
                <li>
                  <b>{t.ziWei}</b> {t.isLeftOutBecause}
                </li>
              )}
              {(lens.has('numerology') || lens.has('flyingstars')) && <li>{t.notRatedArts}</li>}
            </ul>
          </details>
        </>
      )}
    </div>
  )
}
