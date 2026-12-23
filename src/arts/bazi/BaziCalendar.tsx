import { useMemo, useState } from 'react'
import MonthStep from '../../calendar/MonthStep.tsx'
import { MONTHS_TH, SHORT_MONTHS_TH, yearIn } from '../../i18n/dates.ts'
import NumberInput from '../../shared/NumberInput.tsx'
import '../../calendar/calendar.css'
import {
  MAX_YEAR,
  MIN_YEAR,
  type CalendarDay,
  type NatalChart,
  getCalendar,
  getSolarTerms,
  interact,
  parseChart,
  pillarText,
  stemElement,
  type Stem,
  toCsv,
  toMarkdown,
} from '../../core/almanac/index.ts'
import { atDefaults, defaultSettings, resetCalendar, resetLoses, type Settings } from './calendarSettings.ts'
import { analyseMyChart, myChartText, useMyChart } from './myChart.ts'
import type { Verdict } from './flow.ts'
import { personDay } from './dayPage.ts'
import type { Personal } from './rateDay.ts'
import { DayDetail } from './DayPage.tsx'
import { tr, useLang, type Lang, pick } from '../../i18n/lang.ts'
import { TH as BAZI_TH } from './words.th.ts'
import { SOLAR_TERM_TH, WEEKDAY_TH } from '../../calendar/words.th.ts'
import { copyText, download } from '../../core/text/index.ts'
import { KEYS, readJson, savedMonth, writeJson } from '../../core/store/index.ts'
import { CAL_WORDS, officerTone, officerWord } from '../../calendar/plainDay.ts'
import { PLAIN_LUCK } from './plainLuck.ts'
import { chineseDay, chineseMonth } from '../../core/lunisolar/chineseDate.ts'
import type { CalendarDayHook } from '../types.ts'
import { BAZI_CALENDAR_WORDS as W } from './calendarWords.ts'
import { BAZI_VIEW_WORDS } from './viewWords.ts'

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function loadSettings(): Settings {
  const d = defaultSettings()
  const v = readJson<Partial<Settings> | null>(KEYS.calendarSettings, null)
  return {
    ...savedMonth(KEYS.calendarSettings),
    utcOffset: typeof v?.utcOffset === 'number' && Math.abs(v.utcOffset) <= 14 ? v.utcOffset : d.utcOffset,
    chart: typeof v?.chart === 'string' ? v.chart : d.chart,
  }
}

function parseChartText(text: string, lang: Lang): { chart?: NatalChart; error?: string } {
  const parts = text.trim().split(/\s+/).filter(Boolean)
  if (!parts.length) return {}
  if (parts.length < 3) return { error: pick(W, lang).enterAtLeastYear }
  try {
    const [year, month, day, hour] = parts
    return { chart: parseChart({ year, month, day, hour }) }
  } catch (e) {
    return { error: tr({ en: (e as Error).message, th: `ดวงที่ใส่มาไม่ถูกต้อง ลองตรวจตัวอักษรจีนอีกครั้ง (${(e as Error).message})` }, lang) }
  }
}

const el = (s: Stem) => `el-${stemElement(s).toLowerCase()}`

function DayCell({ d, chart, personal, selected, onSelect, lang, mark }: { d: CalendarDay; chart?: NatalChart; personal?: Personal; selected: boolean; onSelect: () => void; lang: Lang; mark?: string }) {
  const i = chart ? interact(d.day, chart) : undefined
  const v: Verdict | undefined = personal ? personDay(d.day, personal).verdict : undefined
  const tension = i?.relations.some((r) => r.tone === 'tension')
  const harmony = i?.relations.some((r) => r.tone === 'harmony')
  const tone = officerTone(d.officer)
  const you = CAL_WORDS[lang].cellYou
  // Month.day in numbers (11.23), as on the month grid; the Chinese is in the tooltip and the day's details.
  const lunar = `${d.lunar.leap ? `${pick(W, lang).leapShort} ` : ''}${chineseMonth(d.lunar.month)}.${chineseDay(d.lunar.day)}`
  const lunarZh = `${d.lunar.leap ? '闰' : ''}${d.lunar.month}月${d.lunar.day}`
  return (
    <button className={`day ${selected ? 'selected' : ''} ${v ? `v-${v}` : ''}${mark ? ` ${mark}` : ''}`} onClick={onSelect} title={v ? pick(W, lang).forYou(v, BAZI_TH.verdict[v]) : undefined}>
      <span className="date">{Number(d.date.slice(8))}</span>
      <span className={`plain-word ${tone ?? ''}`} title={`建除 ${d.officer}`}>{officerWord(d.officer, lang)}</span>
      {v && v !== 'mixed' && <span className={`plain-word ${v === 'favourable' ? 'good' : 'bad'}`}>{v === 'favourable' ? you.good : you.bad}</span>}
      {d.terms.map((t) => (
        <span key={t.zh} className={`term ${t.kind}`} title={t.zh}>{lang === 'th' ? (SOLAR_TERM_TH[t.zh] ?? t.en) : t.en}</span>
      ))}
      {i && (
        <span className="marks">
          <span className="plain-word" title={`十神 ${i.stemTenGod}`}>{PLAIN_LUCK[lang].godShort[i.stemTenGod]}</span>
          {harmony && <span className="dot harmony" title={pick(W, lang).harmony} />}
          {tension && <span className="dot tension" title={pick(W, lang).tension} />}
        </span>
      )}
      <span className="cal-term" title={pick(W, lang).lunarDayDayPillar(lunarZh, pillarText(d.day))}>
        {lunar} <span className={el(d.day.stem)}>{pillarText(d.day)}</span>
      </span>
    </button>
  )
}

export function CalendarView({ day: hook }: { day?: CalendarDayHook }) {
  const [s, setS] = useState<Settings>(loadSettings)
  const [selected, setSelected] = useState<string>()
  const [note, setNote] = useState('')
  const [undo, setUndo] = useState<Settings | null>(null)
  const [resetNote, setResetNote] = useState('')
  const [lang] = useLang()
  const th = lang === 'th'
  const monthName = (k: number) => (th ? MONTHS_TH[k] : MONTHS[k])
  const update = (patch: Partial<Settings>) => {
    const next = { ...s, ...patch }
    setS(next)
    writeJson(KEYS.calendarSettings, next)
    setUndo(null)
    setResetNote('')
  }
  const reset = () => {
    setS(resetCalendar())
    setUndo(resetLoses(s) ? s : null)
    setResetNote(
      s.chart.trim()
        ? pick(W, lang).defaultsChartCleared(s.chart.trim())
        : pick(W, lang).defaultsRestored,
    )
  }
  const undoReset = () => {
    if (!undo) return
    setS(undo)
    writeJson(KEYS.calendarSettings, undo)
    setUndo(null)
    setResetNote('')
  }

  const my = useMyChart()
  const mine = useMemo(() => (my ? analyseMyChart(my) : null), [my])
  // An empty box means "use my chart" when one is saved.
  const chartText = s.chart.trim() || (my ? myChartText(my) : '')
  const usingMine = !!my && chartText === myChartText(my)
  const personal: Personal | undefined = usingMine && mine ? { pillars: mine.pillars, strength: mine.analysis.help } : undefined
  const { chart, error: chartError } = parseChartText(chartText, lang)
  const yearOk = Number.isInteger(s.year) && s.year >= MIN_YEAR && s.year <= MAX_YEAR
  const days = useMemo(() => (yearOk ? getCalendar(s.year, { utcOffset: s.utcOffset, month: s.month }) : []), [s.year, s.month, s.utcOffset, yearOk])
  const terms = useMemo(() => (yearOk ? getSolarTerms(s.year, s.utcOffset) : []), [s.year, s.utcOffset, yearOk])
  const lead = days.length ? WEEK.indexOf(days[0].weekday) : 0
  const sel = days.find((d) => d.date === selected)

  const exportInput = (whole: boolean) => {
    const ds = whole ? getCalendar(s.year, { utcOffset: s.utcOffset }) : days
    const ts = whole ? terms : terms.filter((t) => t.at.month === s.month)
    return { year: s.year, utcOffset: s.utcOffset, days: ds, terms: ts, chart }
  }
  const copy = async (whole: boolean) => {
    try {
      await copyText(toMarkdown(exportInput(whole)))
    } catch {
      return setNote(pick(BAZI_VIEW_WORDS, lang).copyFailed)
    }
    setNote(
      pick(W, lang).copiedAsMarkdownPaste(whole ? 'the whole year' : MONTHS[s.month - 1], whole ? 'ทั้งปี' : `เดือน${MONTHS_TH[s.month - 1]}`),
    )
  }

  return (
    <div className="calendar">
      <h2>{pick(W, lang).baziCalendar}</h2>
      <MonthStep year={s.year} month={s.month} onChange={(ym) => update(ym)} />
      <div className="controls">
        <label>
          {pick(W, lang).year} <NumberInput value={yearIn(s.year, lang)} min={yearIn(MIN_YEAR, lang)} max={yearIn(MAX_YEAR, lang)} size={6} onValue={(y) => update({ year: y - yearIn(0, lang) })} />
        </label>
        <label>
          {pick(W, lang).month}
          <select value={s.month} onChange={(e) => update({ month: Number(e.target.value) })}>
            {MONTHS.map((m, k) => (
              <option key={m} value={k + 1}>{monthName(k)}</option>
            ))}
          </select>
        </label>
        <label>
          {pick(W, lang).timeZoneUtcHours} <NumberInput value={s.utcOffset} min={-12} max={14} step={0.5} size={5} onValue={(utcOffset) => update({ utcOffset })} />
        </label>
        <label className="wide">
          {pick(W, lang).chartToCompareYear} <input placeholder={my ? myChartText(my) : '庚午 戊寅 甲子 丙寅'} value={s.chart} onChange={(e) => update({ chart: e.target.value })} />
        </label>
        {my && !usingMine && <button className="btn" onClick={() => update({ chart: '' })}>{pick(W, lang).useMyChart}</button>}
        <button
          type="button"
          className="btn secondary cal-reset"
          onClick={reset}
          disabled={atDefaults(s)}
          aria-describedby="cal-reset-help"
        >
          {pick(W, lang).resetToDefaults}
        </button>
      </div>
      <p id="cal-reset-help" className="small muted cal-reset-help">
        {tr(
          {
            en: "Reset goes back to this month, your device's time zone, 23:00 as the next day, and your own chart.",
            th: 'ปุ่มนี้พากลับไปเดือนนี้ ใช้เขตเวลาของเครื่อง นับ 23:00 เป็นวันถัดไป และใช้ดวงของคุณเอง',
          },
          lang,
        )}
      </p>
      <p className="small cal-reset-note" role="status" aria-live="polite">
        {resetNote}
        {undo && (
          <>
            {' '}
            <button type="button" className="link-btn" onClick={undoReset}>
              {pick(W, lang).undo}
            </button>
          </>
        )}
      </p>
      {!yearOk && <p className="error">{pick(W, lang).yearOutOfRange(MIN_YEAR, MAX_YEAR)}</p>}
      {chartError && <p className="error">{chartError}</p>}
      {usingMine && (
        <p className="small muted">
          {tr(
            {
              en: `Using your chart ${myChartText(my!)}. Green days suit you, red days are harder; tap a day for the almanac and why.`,
              th: `ใช้ดวงของคุณ ${myChartText(my!)} วันสีเขียวเข้ากับคุณ วันสีแดงต้องระวัง กดที่วันเพื่อดูปฏิทินจีนและเหตุผล`,
            },
            lang,
          )}
        </p>
      )}

      <div className="grid">
        {WEEK.map((w) => (
          <div key={w} className="wd">{th ? WEEKDAY_TH[w] : w}</div>
        ))}
        {Array.from({ length: lead }, (_, k) => <div key={`x${k}`} />)}
        {days.map((d) => (
          <DayCell key={d.date} d={d} chart={chart} personal={personal} selected={d.date === selected} onSelect={() => { setSelected(d.date); hook?.onPick(d.date); }} lang={lang} mark={hook?.mark?.(d.date)} />
        ))}
      </div>
      {sel && <DayDetail d={sel} chart={chart} personal={personal} lang={lang} utcOffset={s.utcOffset} />}
      {sel && hook?.panel(sel.date)}

      <div className="export">
        <button onClick={() => copy(false)}>{pick(W, lang).copyMonthForClaude}</button>
        <button onClick={() => copy(true)}>{pick(W, lang).copyYearForClaude}</button>
        <button onClick={() => download(`bazi-calendar-${s.year}.csv`, toCsv(exportInput(true)), 'text/csv')}>{pick(W, lang).downloadYearAsCsv}</button>
        {note && <span className="note">{note}</span>}
      </div>

      <section>
        <h2>{pick(W, lang).solarTerms(s.year)}</h2>
        <table>
          <tbody>
            {terms.map((t) => (
              <tr key={t.zh} className={t.kind}>
                <td>{t.zh}</td>
                <td>{th ? (SOLAR_TERM_TH[t.zh] ?? t.en) : t.en}</td>
                <td>{t.kind === 'jie' ? pick(W, lang).startsMonth(t.monthBranch) : ''}</td>
                <td>{`${String(t.at.day).padStart(2, '0')} ${th ? SHORT_MONTHS_TH[t.at.month - 1] : MONTHS[t.at.month - 1].slice(0, 3)} ${String(t.at.hour).padStart(2, '0')}:${String(t.at.minute).padStart(2, '0')}`}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  )
}
