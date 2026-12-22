// The person's own day in a few lines (ROADMAP J75): the day in a sentence and why, then money, work
// and love, and what the day is best used for, with the reasons one tap away. On Home's card, Today
// and each day of the week. The facts are in daily.ts.
import type { ReactNode } from 'react'
import type { ArtId } from '../../arts/types.ts'
import { hm } from '../../calendar/gooddays/types.ts'
import { useWords } from '../../core/text/t.ts'
import { sayOn, type When } from '../../i18n/thatDay.ts'
import { tr, type Lang } from '../../i18n/lang.ts'
import { lineAt, type Daily, type DailyRow } from './daily.ts'
import { DAILY_WORDS } from './dailyWords.ts'
import { artName } from './dayParts.ts'
import './dayown.css'

const ICON = { money: '💰', work: '💼', love: '❤️' }

/** `named` puts the art's name to its sentence, where several arts answer together. */
export default function DayOwn({ daily, iso, when, lang, named = false, best = true }: { daily: Daily; iso: string; when: When; lang: Lang; named?: boolean; best?: boolean }) {
  const w = useWords(DAILY_WORDS)
  const { own, rows, art, careful } = daily
  if (!rows.length && !own) return null
  const say = (s: string) => sayOn(when, s)
  const from = (a: ArtId | null) => named && a && <span className="own-from"> ({artName(a)})</span>
  const later = own?.later
  return (
    <div className="day-own">
      {own?.lead && (
        <p className="own-lead">
          {tr(own.lead.text, lang)} <span className="own-because">{tr(own.lead.why, lang)}{from(art)}</span>
        </p>
      )}
      {rows.length > 0 && (
        <ul className="own-rows">
          {rows.map((r) => (
            <li key={r.area} className={`own-row own-${r.level}`}>
              <span className="own-area">
                <span aria-hidden="true">{ICON[r.area]}</span> {w.area[r.area]}
              </span>
              <span className="own-level">{w.level[r.level]}</span>
              <span className="own-line">{lineAt(iso, r.area, w.line[r.area][r.level])}</span>
            </li>
          ))}
        </ul>
      )}
      {best && own?.best && (
        <p className="own-best">
          <b>⭐ {careful ? say(w.bestCareful) : w.best}</b> <span>{tr(careful ? own.best.small : own.best.text, lang)}{from(art)}</span>
        </p>
      )}
      {later && (
        <p className="small own-later">
          {w.from(hm(later.from))} {tr(later.why, lang)} {tr(later.text, lang)}
        </p>
      )}
      {own?.needsTime && (
        <p className="small own-more" data-no-ask>
          {w.addTime} <a href="#people">{w.addTimeLink}</a>
        </p>
      )}
      {own && (
        <details className="own-why small">
          <summary>{w.why}</summary>
          <Reasons rows={rows} w={w} lang={lang} say={say} careful={careful} />
          {own.best && !named && <p><b>{w.best}</b> {tr(own.best.why, lang)}</p>}
          <p className="own-how"><b>{w.how}</b> {[tr(own.term, lang), ...(named ? [w.together] : own.how.map((h) => tr(h, lang)))].join(' ')}</p>
        </details>
      )}
    </div>
  )
}

type W = (typeof DAILY_WORDS)['en']
/** Each row's reasons: the day's own rules, then the signs of the person's chart. */
function Reasons({ rows, w, lang, say, careful }: { rows: DailyRow[]; w: W; lang: Lang; say: (s: string) => string; careful: boolean }): ReactNode {
  if (!rows.some((r) => r.signs)) return null
  return (
    <ul>
      {rows.map((r) => {
        const why = [r.rule === 'good' ? w.dayGood[r.area] : r.rule === 'avoid' && !careful ? w.dayBad[r.area] : '', ...(r.signs?.why.map((x) => tr(x, lang)) ?? []), r.level === 'small' ? w.dayCareful : ''].filter(Boolean)
        return (
          <li key={r.area}>
            <b>{w.area[r.area]}</b> {why.length ? why.map((x) => <span key={x}>{say(x)}</span>) : w.nothing}
          </li>
        )
      })}
    </ul>
  )
}
