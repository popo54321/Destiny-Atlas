import { useMemo, useState } from 'react'
import MonthStep from '../../calendar/MonthStep.tsx'
import { KEYS, useMonthState } from '../../core/store/index.ts'
import NumberInput from '../../shared/NumberInput.tsx'
import { usePerson } from '../../people/usePerson.ts'
import Board from './Board.tsx'
import { LuckyDays } from './LuckyDays.tsx'
import { STARS, board, dayDirections, monthPeriod, nineStarChart, nineStarMonth, relation, boardsOn, type DayInfo, type NineStarChart } from './ninestar.ts'
import { starName } from './reading.ts'
import { CHOKU_TEXT, MARK_TEXT, ROKUYO_TEXT, SPELL_TEXT } from './texts.ts'
import { NINESTAR_WORDS, type NineStarWords } from './words.ts'
import { yearIn } from '../../i18n/dates.ts'
import { pick, tr, useLang, type Lang } from '../../i18n/lang.ts'
import { CHOKU_TH, MARK_SHORT, MARK_TH, NS_CAL, ROKUYO_SHORT, ROKUYO_TH, SPELL_SHORT, SPELL_TH, cellWord } from './plainCalendar.ts'
import Tech from '../../calendar/Tech.tsx'
import '../../calendar/calendar.css'
import './ninestar.css'
import type { CalendarDayHook } from '../types.ts'
import { isoOf } from '../../core/time/index.ts'
import { NINESTAR_CALENDAR_WORDS as W } from './calendarWords.ts'

const MONTHS: Record<Lang, string[]> = {
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  th: ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'],
}
const WEEK: Record<Lang, string[]> = { en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], th: ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'] }
const ROK_CLASS: Record<string, string> = { 大安: 'rok-taian', 仏滅: 'rok-butsumetsu' }

/** The most special days a cell shows; the rest are in the day's panel. */
const CELL_MARKS = 3

function useMe() {
  const who = usePerson()
  return useMemo(() => {
    if (!who) return null
    return { name: who.person.form.name.trim() || pick(W).you, chart: nineStarChart(who.chart) }
  }, [who])
}

const feelOf = (me: NineStarChart, d: DayInfo) => {
  const r = relation(me.honmei, d.star)
  return r === 'supports-you' || r === 'same' ? 'good' : r === 'controls-you' ? 'bad' : 'neutral'
}

export default function NineStarCalendar({ day: hook }: { day?: CalendarDayHook }) {
  const [lang] = useLang()
  const w = pick(NINESTAR_WORDS, lang)
  const th = lang === 'th'
  const [ym, setYm] = useMonthState(KEYS.ninestarCalendar)
  const [selected, setSelected] = useState<number>()
  const me = useMe()
  const set = (p: Partial<typeof ym>) => {
    setYm(p)
    setSelected(undefined)
  }
  const ok = ym.year >= 1901 && ym.year <= 2099
  const days = useMemo(() => (ok ? nineStarMonth(ym.year, ym.month) : []), [ym, ok])
  const first = new Date(Date.UTC(ym.year, ym.month - 1, 1)).getUTCDay()
  const sel = selected ? days[selected - 1] : undefined
  const solar = useMemo(() => {
    if (!ok || !me) return []
    const a = boardsOn({ ...ym, day: 1 })
    const b = boardsOn({ ...ym, day: 28 })
    const ps = [monthPeriod(me.chart, a.year, a.month)]
    if (b.month !== a.month) ps.push(monthPeriod(me.chart, b.year, b.month))
    return ps
  }, [ym, ok, me])

  return (
    <div className="calendar ns-cal">
      <h2>{pick(W, lang).japaneseCalendar} 暦 · 九星 {pick(W, lang).and} 六曜</h2>
      <MonthStep year={ym.year} month={ym.month} onChange={set} />
      <div className="controls">
        <label>
          {pick(W, lang).year} <NumberInput value={yearIn(ym.year, lang)} min={yearIn(1800, lang)} max={yearIn(2200, lang)} size={6} onValue={(y) => set({ year: y - yearIn(0, lang) })} />
        </label>
        <label>
          {pick(W, lang).month}
          <select value={ym.month} onChange={(e) => set({ month: Number(e.target.value) })}>
            {MONTHS[lang].map((m, k) => (
              <option key={m} value={k + 1}>{m}</option>
            ))}
          </select>
        </label>
      </div>
      {!ok && <p className="error">{pick(W, lang).yearRange}</p>}
      <p className="small muted">
        {th ? (
          <>
            แต่ละวันบอกดาวประจำวัน (日家九星) 六曜 (รอบโชคหกวันที่คนญี่ปุ่นยังดูกันก่อนจัดงานแต่งและงานศพ) และวันพิเศษที่ดีหรือไม่ดี
            {me && <> สำหรับ {me.name} ({STARS[me.chart.honmei].ja}) ขอบสีเขียวคือวันที่ดาวประจำวันหนุนดาวของคุณ ขอบสีแดงคือวันที่ดาวประจำวันกดดาวของคุณ</>}
          </>
        ) : (
          <>
            Each day shows its day star (日家九星), its 六曜 (the six-day luck cycle that Japanese people still check for weddings and funerals), and special lucky or unlucky days.
            {me && <> For {me.name} ({STARS[me.chart.honmei].ja}), a green edge marks days whose star supports yours and a red edge days whose star presses on yours.</>}
          </>
        )}
      </p>
      <LuckyDays />
      <div className="grid">
        {WEEK[lang].map((d) => (
          <div key={d} className="wd">{d}</div>
        ))}
        {Array.from({ length: first }, (_, k) => <div key={`x${k}`} />)}
        {days.map((d) => {
          const feel = me ? feelOf(me.chart, d) : 'neutral'
          return (
            <button key={d.date.day} className={`day ${ROK_CLASS[d.rokuyo] ?? ''} feel-${feel} ${selected === d.date.day ? 'selected' : ''}${hook?.mark?.(isoOf(d.date)) ? ` ${hook.mark(isoOf(d.date))}` : ''}`} onClick={() => { setSelected(d.date.day); hook?.onPick(isoOf(d.date)) }}>
              <span className="date">{d.date.day}</span>
              <span className={`plain-word ${ROKUYO_SHORT[d.rokuyo]?.tone ?? ''}`} title={d.rokuyo}>{tr(ROKUYO_SHORT[d.rokuyo]?.word ?? { en: d.rokuyo }, lang)}</span>
              {d.marks.slice(0, CELL_MARKS).map((m) => (
                <span key={m} className={`ns-mark ${MARK_TEXT[m].good ? 'good' : 'bad'}`} title={`${tr(MARK_SHORT[m], lang)} ${m}`}>{tr(cellWord(m), lang)}</span>
              ))}
              {d.marks.length > CELL_MARKS && <span className="ns-mark more">{NS_CAL[lang].more(d.marks.length - CELL_MARKS)}</span>}
              <span className="cal-term" title={starName(d.star, w)}>
                <span style={{ color: STARS[d.star].hex }}>{STARS[d.star].ja.slice(0, 2)}</span> {d.rokuyo}
              </span>
            </button>
          )
        })}
      </div>
      {sel && <DayDetail d={sel} me={me?.chart} w={w} lang={lang} />}
      {sel && hook?.panel(isoOf(sel.date))}
      {solar.length > 0 && me && (
        <section>
          <h3>{pick(W, lang).yourDirectionsThisMonth}</h3>
          {solar.map((p) => {
            const best = p.dirs.filter((d) => d.status === 'best').map((d) => w.palace[d.palace])
            const bad = p.dirs.filter((d) => d.status === 'bad').map((d) => w.palace[d.palace])
            const mild = p.dirs.filter((d) => d.status === 'mild').map((d) => w.palace[d.palace])
            return (
              <div key={`${p.solarYear}-${p.solarMonth}`} className="ns-month">
                <Board board={p.board} title={th ? `เดือน ${p.branch} ${STARS[p.center].ja} อยู่กลาง` : `${p.branch} month, ${STARS[p.center].ja} centre`} mine={me.chart.honmei} dirs={p.dirs} />
                <p className="small">
                  {th
                    ? `ดาวของคุณอยู่ช่อง${w.palaceTheme[p.mine].name}: ${w.palaceTheme[p.mine].text} ทิศดีที่สุด: ${best.length ? w.list(best) : 'ไม่มี'} ควรเลี่ยง: ${w.list(bad)}${mild.length ? ` ไม่ค่อยดี: ${w.list(mild)}` : ''}`
                    : `Your star is in the ${w.palaceTheme[p.mine].name}: ${w.palaceTheme[p.mine].text}. Best directions: ${best.join(', ') || 'none'}. Avoid: ${bad.join(', ')}.${mild.length ? ` Not so good: ${mild.join(', ')}.` : ''}`}
                </p>
              </div>
            )
          })}
        </section>
      )}
    </div>
  )
}

export function DayDetail({ d, me, w, lang }: { d: DayInfo; me?: NineStarChart; w: NineStarWords; lang: Lang }) {
  const th = lang === 'th'
  const pc = NS_CAL[lang]
  const r = (th ? ROKUYO_TH : ROKUYO_TEXT)[d.rokuyo]
  const dirs = me ? dayDirections(me, d) : undefined
  const dot = th ? '' : '.'
  const rs = ROKUYO_SHORT[d.rokuyo]
  return (
    <section className="detail">
      <h3>
        {d.date.day} {MONTHS[lang][d.date.month - 1]} {yearIn(d.date.year, lang)}
      </h3>
      <p className={rs?.tone === 'good' ? 'good-text' : rs?.tone === 'bad' ? 'bad-text' : ''}>
        <b>{tr(rs?.word ?? { en: d.rokuyo }, lang)}:</b> {r.text}{dot} <span className="cal-term">{pc.sixDay} {d.rokuyo} ({r.en})</span>
      </p>
      {d.marks.map((m) => (
        <p key={m} className={MARK_TEXT[m].good ? 'good-text' : 'bad-text'}>
          <b>{tr(MARK_SHORT[m] ?? { en: m }, lang)}:</b> {(th ? MARK_TH : MARK_TEXT)[m].text}{dot} <span className="cal-term">{m} ({(th ? MARK_TH : MARK_TEXT)[m].en})</span>
        </p>
      ))}
      {d.spells.map((s) => (
        <p key={s} className={SPELL_TEXT[s].good ? 'good-text' : 'bad-text'}>
          <b>{tr(SPELL_SHORT[s], lang)}:</b> {(th ? SPELL_TH : SPELL_TEXT)[s].text}{dot} <span className="cal-term">{s} ({(th ? SPELL_TH : SPELL_TEXT)[s].en})</span>
        </p>
      ))}
      <p>
        <b>{pc.building}:</b> {(th ? CHOKU_TH : CHOKU_TEXT)[d.choku].text}{dot} <span className="cal-term">十二直 {d.choku} ({(th ? CHOKU_TH : CHOKU_TEXT)[d.choku].en})</span>
      </p>
      {me && (
        <p className="personal">
          <b>{pick(W, lang).forYou}</b> {pc.you[feelOf(me, d)]}
        </p>
      )}
      <Board board={board(d.star)} title={pick(W, lang).dayBoardForShort} mine={me?.honmei} dirs={dirs} plain lang={lang} />
      <Tech art={pc.art}>
        <p>
          {pc.dayStar}: <b style={{ color: STARS[d.star].hex }}>{starName(d.star, w)}</b> · {d.ganzhi}日 · {pick(W, lang).lunar} {d.lunar.leap ? pc.leap : ''}{d.lunar.month}/{d.lunar.day}
        </p>
        {me && <p>{th ? `ดาวประจำวันกับ ${STARS[me.honmei].ja} ของคุณ: ${w.relation[relation(me.honmei, d.star)]}` : `The day star and your ${STARS[me.honmei].ja} meet as ${w.relation[relation(me.honmei, d.star)]}.`}</p>}
      </Tech>
    </section>
  )
}
