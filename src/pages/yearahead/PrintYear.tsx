// "Print my year" (ROADMAP J15): the twelve months of Year ahead as one page to print or save as a
// PDF, like a printed personal planner. The year at a glance (all traditions, month by month), how to
// use your elements, then each month as a page: the month's all-traditions outlook and the plain
// day-by-day grid. The browser's own print window makes the PDF, so nothing leaves the device.
// The day grids use the Chinese reading only: the all-traditions verdict for every day of a year
// takes minutes (about 9 seconds a month), so each month gets its all-traditions outlook instead.
import { personLabel } from '../../people/people.ts'
import { useEffect, useState } from 'react'
import { shortDate } from '../../i18n/dates.ts'
import type { PersonView } from '../../people/usePerson.ts'
import { useLens } from '../../shared/lens/lens.ts'
import { pick, type Lang } from '../../i18n/lang.ts'
import type { YaMonth, YearAhead } from '../../yearahead/types.ts'
import { YEAR_TONE_WORD } from '../../core/tone/index.ts'
import { tr } from '../../i18n/lang.ts'
import { officerTone } from '../../calendar/plainDay.ts'
import { overallSentence } from '../../shared/agree/rows.ts'
import { bestDays, monthPlan, type PlanDay } from '../../planner/month.ts'
import { BestDays, MonthGrid } from '../../planner/MonthGrid.tsx'
import { ElementGuideCard } from '../../planner/ElementGuide.tsx'
import { PLANNER_WORDS } from '../../planner/words.ts'
import { APP_WORDS } from '../../app/words.ts'
import { YEARAHEAD_PAGE_WORDS as W } from './words.ts'
import { PrintArtYears } from './ArtYears.tsx'

/** What a month holds in a line: the combined sentence, or with one art that art's own words. */
const monthLine = (m: YaMonth, lang: Lang): string => (m.arts.length > 1 ? overallSentence(m.together.overall, lang) : m.arts.length ? `${m.arts[0].title}${m.arts[0].text ? `: ${m.arts[0].text}` : ''}` : pick(W, lang).quietMonth)

export default function PrintYear({ who, ya, lang, onBack }: { who: PersonView; ya: YearAhead; lang: Lang; onBack: () => void }) {
  const w = pick(PLANNER_WORDS, lang)
  const [plans, setPlans] = useState<PlanDay[][]>([])
  const person = who.views
  // The day-by-day months and the element guide come from the Chinese almanac and chart, so they are
  // printed only when that art is in the choice of what to see (ROADMAP J22).
  const chinese = useLens().has('bazi')

  // Hide the app's header and footer on paper while this page is open.
  useEffect(() => {
    document.body.classList.add('printing-year')
    window.scrollTo(0, 0)
    return () => document.body.classList.remove('printing-year')
  }, [])

  // About a third of a second a month, so one month at a time: the page stays responsive and shows progress.
  useEffect(() => {
    if (!chinese) return
    let stop = false
    const out: PlanDay[][] = []
    const step = () => {
      if (stop) return
      const m = ya.months[out.length]
      out.push(monthPlan(m.year, m.month, person))
      setPlans([...out])
      if (out.length < ya.months.length) setTimeout(step, 0)
    }
    const t = setTimeout(step, 30)
    return () => {
      stop = true
      clearTimeout(t)
    }
  }, [ya, person, chinese])

  const ready = !chinese || plans.length === ya.months.length
  const first = ya.months[0]
  const last = ya.months[ya.months.length - 1]
  return (
    <div className="print-year">
      <div className="print-actions no-print">
        <button className="btn" onClick={() => window.print()} disabled={!ready}>
          {w.printNow}
        </button>
        <button className="btn secondary" onClick={onBack}>
          {w.back}
        </button>
        <span className="small muted" role="status" aria-live="polite">
          {ready ? w.printHowTo : w.preparing(plans.length, ya.months.length)}
        </span>
      </div>

      <section className="print-section print-cover">
        <h2>{w.printTitle(personLabel(who.person, who.index, lang))}</h2>
        <p className="muted">{w.printFor(first.label, last.label, `${shortDate(who.person.form.date, lang)}${!who.person.form.timeUnknown ? ` ${who.person.form.time}` : ''}`)}</p>
        <p className="small">
          <b>{pick(APP_WORDS, lang).entertainmentOnly}</b>
        </p>
      </section>

      <section className="print-section card">
        <h3>{w.yearAtAGlance}</h3>
        {ya.best.length > 0 && (
          <p>
            <b>{pick(W, lang).bestMonths}</b> {ya.best.map((m) => m.label).join(lang === 'th' ? ' ' : ', ')}
          </p>
        )}
        {ya.hardest.length > 0 && (
          <p>
            <b>{pick(W, lang).hardestMonths}</b> {ya.hardest.map((m) => m.label).join(lang === 'th' ? ' ' : ', ')}
          </p>
        )}
        <ul className="print-glance">
          {ya.months.filter((m) => m.arts.length).map((m) => (
            <li key={m.label}>
              <b>{m.label}</b> <span className={`ya-tone ${m.tone}`}>{tr(YEAR_TONE_WORD[m.tone], lang)}</span> {monthLine(m, lang)}
            </li>
          ))}
        </ul>
      </section>

      <PrintArtYears ya={ya} thai={ya.months.some((m) => m.arts.some((a) => a.art === 'thai'))} lang={lang} />

      {chinese && (
        <div className="print-section">
          <ElementGuideCard person={person} lang={lang} />
        </div>
      )}

      {chinese && ya.months.map((m, k) => {
        const days = plans[k]
        return (
          <section key={m.label} className="print-section print-month">
            <h3>
              {m.label} <span className={`ya-tone ${m.tone}`}>{tr(YEAR_TONE_WORD[m.tone], lang)}</span>
            </h3>
            <p className="print-month-out small">
              {m.arts.length > 1 ? `${w.monthOutlook} ` : ''}
              {monthLine(m, lang)}
            </p>
            {days ? (
              <>
                <MonthGrid days={days} lang={lang} />
                <BestDays days={bestDays(days, (o) => officerTone(o) !== 'bad')} lang={lang} monthName={w.months[m.month - 1]} />
              </>
            ) : (
              <p className="small muted">{w.preparing(plans.length, ya.months.length)}</p>
            )}
          </section>
        )
      })}

      <section className={`print-section small${chinese ? ' print-month' : ''}`}>
        {chinese && (
          <>
            <h3>{w.howTitle}</h3>
            <ul>
              {w.how.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
            <p>{w.key}</p>
          </>
        )}
        <p>
          <b>{pick(APP_WORDS, lang).entertainmentOnly}</b>
        </p>
      </section>
    </div>
  )
}
