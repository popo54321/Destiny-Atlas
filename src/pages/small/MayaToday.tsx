// Today in the Maya day count (ROADMAP J63), on Short readings: what people do on the day, the next days
// they use for something, and the days everyone keeps. It needs no birth details, and says nothing
// about whether a day will go well for the reader: that is a daykeeper's work.
import { useId, useState } from 'react'
import { pick, useLang } from '../../i18n/lang.ts'
import { longDate } from '../../i18n/dates.ts'
import { useWords } from '../../core/text/t.ts'
import { todayYmd } from '../../core/time/index.ts'
import type { Person } from '../../people/people.ts'
import { daysFor, proposalDays, PURPOSES, specialDay, specialsAhead, zunilProposal, type Found } from '../../sections/small/mayaDays.ts'
import { MORE } from '../../sections/small/mayaText.ts'
import { mayaDay } from '../../sections/small/tzolkin.ts'
import { DAY_SIGNS, TZOLKIN_SOURCES } from '../../sections/small/tzolkinText.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { Sources } from '../shelf/Shelf.tsx'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { WhoseCount } from './MayaParts.tsx'
import { dayText, signName, useMayaWords } from './mayaWords.ts'
import { SMALL_WORDS } from './words.ts'
import './small.css'

const KAME = 5
const NOBODY: readonly Person[] = []

export function MayaToday() {
  const [lang] = useLang()
  const { todayTitle } = useWords(SMALL_WORDS).maya
  const w = useMayaWords()
  const id = useId()
  const [purpose, setPurpose] = useState(PURPOSES[0].id)
  const today = todayYmd()
  const now = mayaDay(today)
  const { suits } = MORE[now.sign]
  const special = specialDay(today)
  const chosen = PURPOSES.find((p) => p.id === purpose)
  const when = ({ date, day }: Found) => (
    <>
      <b>{longDate(date, lang)}</b> <span className="small muted">{dayText(day, lang)}</span>
    </>
  )
  return (
    <div className="small-art" data-ask>
      <p className="small-head">{w.todayHead(longDate(today, lang), pick(DAY_SIGNS[now.sign].sign, lang))}</p>
      <p className="small muted">{w.name(now.number, signName(now.sign, lang))}</p>
      {special && <p className="seven-line">{w.special[special]}</p>}
      <h4>{w.day}</h4>
      <p>
        {pick(DAY_SIGNS[now.sign].day, lang)} <span className="small muted">{w.fromZunil}</span>
      </p>
      {suits && (
        <>
          <h4>{w.suitsTitle}</h4>
          <p>
            {pick(suits, lang)} <span className="small muted">{w.fromStudies}</span>
          </p>
        </>
      )}
      <h4>{w.chooseTitle}</h4>
      <div className="maya-pick">
        <label htmlFor={id}>{w.chooseLabel}</label>
        <select id={id} value={purpose} onChange={(e) => setPurpose(e.target.value)}>
          {PURPOSES.map((p) => (
            <option key={p.id} value={p.id}>
              {pick(p.label, lang)}
            </option>
          ))}
          <option value="proposal">{w.proposal}</option>
        </select>
      </div>
      {/* The menu itself is no part of what "Ask AI" takes, so the subject goes on the list. */}
      <ul className="seven-lines maya-days" aria-live="polite" aria-label={chosen ? pick(chosen.label, lang) : w.proposal}>
        {chosen
          ? daysFor(chosen, today).map((f) => (
              <li key={f.date.month * 100 + f.date.day} className="seven-line" data-ask-as="line">
                {when(f)}
              </li>
            ))
          : proposalDays(today).map(({ propose, marry }) => (
              <li key={propose.date.month * 100 + propose.date.day} className="seven-line">
                <p>
                  {w.propose}: {when(propose)}
                </p>
                <p>
                  {w.marry}: {when(marry)}
                </p>
              </li>
            ))}
      </ul>
      {!chosen && <p>{w.zunil(longDate(zunilProposal(today).date, lang))}</p>}
      <p className="small muted">{chosen ? w.chooseNote : w.proposalNote}</p>
      <Fold title={w.aheadTitle}>
        <ul className="seven-lines">
          {specialsAhead(today).map((s) => (
            <li key={s.id} className="seven-line">
              <b>{longDate(s.date, lang)}</b>
              <p>{w.special[s.id]}</p>
            </li>
          ))}
        </ul>
      </Fold>
      <Fold title={w.allTitle}>
        <ul className="maya-names">
          {DAY_SIGNS.map((s, i) => (
            <li key={s.kiche}>
              <b>{signName(i, lang)}</b> {i === KAME ? w.kame : pick(s.sign, lang)}
            </li>
          ))}
        </ul>
      </Fold>
      <WhoseCount />
      <Fold title={w.detailsTitle} className="maya-details">
        <p>{w.count}</p>
        <p>{w.leftOut}</p>
        <p>{w.newer}</p>
        <Sources sources={TZOLKIN_SOURCES} />
      </Fold>
      <AskAi title={todayTitle} people={NOBODY} />
    </div>
  )
}
