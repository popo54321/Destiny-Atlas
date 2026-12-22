// The board's year and month: back and forward, and the chosen year in twelve lines (J84,
// ziwei-fengshui.md, rule 4). The lines read better than the board on a phone.
import { Lunar } from 'lunar-typescript'
import { pick, useLang } from '../../i18n/lang.ts'
import { shortDate, yearIn } from '../../i18n/dates.ts'
import type { ZiweiChart } from './chart.ts'
import { judgeFlow, monthPalace, monthStem, type Period } from './flow.ts'
import { judgeYear, wordTone, yearAreas, type AreaMark } from './layers.ts'
import { yearAreaFacts } from './reading.ts'
import { ZIWEI_WORDS } from './words.ts'
import { ZIWEI_VIEW_WORDS as W } from './viewWords.ts'

export interface YearMonth {
  year: number
  month: number
}

const FEEL: Record<AreaMark, 'good' | 'mixed' | 'hard'> = { good: 'good', fairly: 'good', mixed: 'mixed', quiet: 'mixed', slow: 'hard', care: 'hard' }

function Step({ label, back, next, onBack, onNext }: { label: string; back: string; next: string; onBack?: () => void; onNext?: () => void }) {
  return (
    <div className="zw-step">
      <button type="button" aria-label={back} disabled={!onBack} onClick={onBack}>‹</button>
      <b aria-live="polite">{label}</b>
      <button type="button" aria-label={next} disabled={!onNext} onClick={onNext}>›</button>
    </div>
  )
}

/** The choice of year and month above the board. */
export function YearSteps({ chart, at, now, onChange }: { chart: ZiweiChart; at: YearMonth; now: YearMonth; onChange: (at: YearMonth) => void }) {
  const [lang] = useLang()
  const w = pick(W, lang)
  const first = chart.input.lunarYear
  const last = first + 99
  const move = (n: number): (() => void) | undefined => {
    const m = at.year * 12 + at.month - 1 + n
    const to = { year: Math.floor(m / 12), month: (m % 12) + 1 }
    return to.year < first || to.year > last ? undefined : () => onChange(to)
  }
  const isNow = at.year === now.year && at.month === now.month
  return (
    <div className="zw-steps" data-no-ask>
      <Step label={w.yearLabel(yearIn(at.year, lang))} back={w.yearBack} next={w.yearNext} onBack={move(-12)} onNext={move(12)} />
      <Step label={w.monthLabel(at.month)} back={w.monthBack} next={w.monthNext} onBack={move(-1)} onNext={move(1)} />
      {!isNow && <button type="button" className="zw-now" onClick={() => onChange(now)}>{w.backToNow}</button>}
    </div>
  )
}

/** The chosen year as a list: the year as a whole, its month, then an area a line. */
export function YearList({ chart, per, month }: { chart: ZiweiChart; per: Period; month: number }) {
  const [lang] = useLang()
  const w = pick(ZIWEI_WORDS, lang)
  const v = pick(W, lang)
  const verdict = judgeYear(chart, per)
  const pos = monthPalace(chart, per.yearBranch, month)
  const p = chart.palaces[pos]
  const feel = judgeFlow(chart, pos, monthStem(per.yearStem, month)).feel
  const s = Lunar.fromYmd(per.lunarYear, month, 1).getSolar()
  const start = shortDate({ year: s.getYear(), month: s.getMonth(), day: s.getDay() }, lang)
  return (
    <details className="zw-year" data-ask-as="line">
      <summary>{v.yearList(yearIn(per.lunarYear, lang))}: <b>{w.layer.wordShort[verdict.word]}</b></summary>
      <dl>
        <div className={`zw-row is-${wordTone(verdict.word)}`}>
          <dt>{v.wholeYear} <span className="zw-cn">流年 {per.yearStem}{per.yearBranch}</span></dt>
          <dd>{w.layer.word[verdict.word]}</dd>
        </div>
        {yearAreas(chart, per).map((a) => (
          <div key={a.name} className={`zw-row is-${FEEL[a.mark]}`}>
            <dt>{w.plainArea[a.name].short} <span className="zw-cn">流年{a.name}</span></dt>
            <dd><b>{w.layer.mark[a.mark]}</b>{': '}{yearAreaFacts(a, w)}</dd>
          </div>
        ))}
        <div className={`zw-row is-${feel === 'good' ? 'good' : feel === 'caution' ? 'hard' : 'mixed'}`}>
          <dt>{v.monthLabel(month)} <span className="zw-cn">流月</span></dt>
          <dd><b>{v.monthFeel[feel]}</b>{': '}{v.monthText(start, w.plainArea[p.name].area)}</dd>
        </div>
      </dl>
    </details>
  )
}
