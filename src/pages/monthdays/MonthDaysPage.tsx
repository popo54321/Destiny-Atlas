// The month's good days by Thai rules (ROADMAP J80), as people search for them every month: ฤกษ์ออกรถ,
// ฤกษ์แต่งงาน, ฤกษ์ขึ้นบ้านใหม่. One purpose, one month, five days at most, each with its lunar day, the
// reason and the time. The person's own days are one tap away in Good days.
import { useMemo, useState } from 'react'
import { useWords } from '../../core/text/index.ts'
import { useLang } from '../../i18n/lang.ts'
import { longDate, monthYear } from '../../i18n/dates.ts'
import { thatDay } from '../../i18n/thatDay.ts'
import MonthStep from '../../calendar/MonthStep.tsx'
import { thisMonth, todayIso, type YearMonth } from '../../core/time/index.ts'
import { tradMonth } from '../../calendar/month/dates.ts'
import type { DayResult } from '../../calendar/gooddays/finder.ts'
import { purposeById } from '../../calendar/purposes.ts'
import { REGION_PURPOSES } from '../../arts/thaiRules.ts'
import { useThaiRegion } from '../../shared/thaiRegion/thaiRegion.ts'
import { RegionFold } from '../../shared/thaiRegion/RegionChoice.tsx'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { SharePicture } from '../../shared/picture/SharePicture.tsx'
import { Fold } from '../../shared/answer/Fold.tsx'
import type { TabProps } from '../../sections/types.ts'
import { DayNotes } from '../gooddays/DayNotes.tsx'
import TermText from '../gooddays/TermText.tsx'
import { gradeWord } from '../../calendar/gooddays/choices.ts'
import { askGoodDays } from '../gooddays/handoff.ts'
import { goodDaysCard } from '../gooddays/shareCard.ts'
import { KALA, MONTH_PURPOSES, kalaDates, monthList, monthSearch, type MonthPurpose } from './monthList.ts'
import { MONTHDAYS_WORDS } from './words.ts'
import '../gooddays/gooddays.css'
import '../../people/people.css'
import './monthdays.css'

function Days({ days, today }: { days: readonly DayResult[]; today: string }) {
  const [lang] = useLang()
  const w = useWords(MONTHDAYS_WORDS)
  return (
    <ul className="gd-best-list">
      {days.map((d) => {
        const { reasons, best, anyTime, notes } = d.iso === today ? d.arts[0] : thatDay({ reasons: d.arts[0].reasons, best: d.arts[0].best, anyTime: d.arts[0].anyTime, notes: d.arts[0].notes })
        const moon = tradMonth('thai', d.date.year, d.date.month, lang).find((x) => x.iso === d.iso)?.full
        return (
          <li key={d.iso} className={`grade-${d.grade.toLowerCase()}`}>
            <span className="gd-best-head">
              <b>{longDate(d.iso, lang)}</b> <span className={`grade ${d.grade.toLowerCase()}`}>{gradeWord(d.grade, lang)}</span>
            </span>
            {moon && <span className="small muted">{moon.text}</span>}
            {reasons[0] && (
              <span className="small">
                <TermText s={reasons[0]} />
              </span>
            )}
            {best && (
              <span className="small gd-best-time">
                {w.time}
                <TermText s={best} />
              </span>
            )}
            {anyTime && <span className="small gd-best-time">{anyTime}</span>}
            {/* When to leave home comes from another table, and a second time would crowd the list: Good days has it. */}
            <DayNotes notes={notes?.filter((n) => n.kind !== 'setout')} />
          </li>
        )
      })}
    </ul>
  )
}

export default function MonthDaysPage({ go }: Pick<TabProps, 'go'>) {
  const [lang] = useLang()
  const w = useWords(MONTHDAYS_WORDS)
  const [ym, setYm] = useState<YearMonth>(thisMonth)
  const [purpose, setPurpose] = useState<MonthPurpose>('car')
  const [region] = useThaiRegion()
  const today = todayIso()
  const list = useMemo(() => {
    void region // the Thai rules read the setting themselves
    return monthList(purpose, ym, today, lang)
  }, [purpose, ym, today, lang, region])
  const { dates, clash } = useMemo(() => kalaDates(ym), [ym])
  const month = monthYear(ym.year, ym.month, lang)
  const title = w.listTitle(purpose, month)
  const card = goodDaysCard(list.good, purposeById(purpose)!, lang, 5)
  const search = monthSearch(purpose, ym, today)
  return (
    <div className="good-days monthdays" data-ask-in={w.title}>
      <h2>{w.title}</h2>
      <p className="small muted">{w.forEveryone}</p>
      <div className="gd-arts" role="group" aria-label={w.pickPurpose}>
        {MONTH_PURPOSES.map((p) => (
          <button key={p} type="button" className={`person-chip${p === purpose ? ' active' : ''}`} aria-pressed={p === purpose} onClick={() => setPurpose(p)}>
            {w.purpose[p]}
          </button>
        ))}
      </div>
      <MonthStep {...ym} onChange={setYm} />
      <section className="card gd-best" aria-labelledby="md-title" data-ask>
        <h3 id="md-title">{title}</h3>
        {search.from === today && today.slice(8) !== '01' && <p className="small muted">{w.restOfMonth}</p>}
        <Days days={list.good} today={today} />
        {list.fair.length > 0 && (
          <>
            <p className="small">{list.good.length ? w.few : w.noGood}</p>
            <Days days={list.fair} today={today} />
          </>
        )}
        {!list.good.length && !list.fair.length && <p className="small">{w.none}</p>}
        <AskAi title={title} people={[]} />
      </section>
      {card && <SharePicture name="holy-moo-month-days" card={() => card} people={[]} />}
      <button
        type="button"
        className="btn md-mine"
        onClick={() => {
          askGoodDays(search)
          go('gooddays')
        }}
      >
        {w.mine}
      </button>
      <p className="small muted">{w.mineNote}</p>
      <Fold title={w.yearDays(month)}>
        <p className="small muted">{w.yearDaysNote}</p>
        <dl className="md-year">
          {KALA.map((k) => (
            <div key={k}>
              <dt>
                {w.kala[k].what} <span className="gd-term">{w.kala[k].name}</span>
              </dt>
              <dd>{dates[k].join(' · ') || w.noDates}</dd>
            </div>
          ))}
        </dl>
        {clash && <p className="small">{w.clash}</p>}
        <p>
          <a href="#short">{w.wholeYear}</a>
        </p>
      </Fold>
      {REGION_PURPOSES.includes(purpose) && <RegionFold lang={lang} />}
    </div>
  )
}
