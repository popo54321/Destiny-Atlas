import { useMemo } from 'react'
import { MonthControls, MonthGrid } from '../../calendar/MonthCalendar.tsx'
import { useCalendarMonth } from '../../calendar/useCalendarMonth.ts'
import { MONTHS_EN, MONTHS_TH, monthYear } from '../../i18n/dates.ts'
import { KEYS } from '../../core/store/index.ts'
import { usePerson } from '../../people/usePerson.ts'
import Board from './Board.tsx'
import { ziweiChart, type ZiweiChart } from './chart.ts'
import { flowMonth, periodFor, type FlowDay } from './flow.ts'
import { pick, useLang, type Lang } from '../../i18n/lang.ts'
import { thaiList } from '../../i18n/thai.ts'
import { ZIWEI_WORDS } from './words.ts'
import Tech from '../../calendar/Tech.tsx'
import './ziwei.css'
import type { CalendarDayHook } from '../types.ts'
import { isoOf } from '../../core/time/index.ts'
import { ZIWEI_CALENDAR_WORDS as W } from './calendarWords.ts'

/** The person this calendar is for: the one marked as "me", or else the active person. */
function useWho() {
  const who = usePerson()
  return useMemo(() => {
    if (!who) return null
    const z = ziweiChart(who.chart)
    return { name: who.person.form.name.trim() || pick(W).thisPerson, isMe: who.isMe, chart: z }
  }, [who])
}

export default function ZiweiCalendar({ day: hook }: { day?: CalendarDayHook }) {
  const { ym, setMonth, selected, select } = useCalendarMonth(KEYS.ziweiCalendar)
  const who = useWho()
  const [lang] = useLang()
  const w = pick(ZIWEI_WORDS, lang)
  const words = W[lang]
  const ok = ym.year >= 1901 && ym.year <= 2099
  const c = who?.chart ?? null
  const days = useMemo(() => (ok && c ? flowMonth(c, ym.year, ym.month) : []), [ym, ok, c])
  const sel = days.find((d) => isoOf(d.date) === selected)

  return (
    <div className="calendar zw-cal">
      <h2>{pick(W).calendarTitle}</h2>
      <MonthControls {...ym} onChange={setMonth} />
      {!ok && <p className="error">{pick(W).yearRange}</p>}
      {!c && (
        <p className="error">
          {pick(W).needsBirthTime}
        </p>
      )}
      {c && who && (
        <p className="small muted">
          {lang === 'th'
            ? `ปฏิทินของ ${who.name}${who.isMe ? '' : ' (คนที่เปิดอยู่ในหน้าคำทำนาย ถ้าตั้งใครเป็น "ฉัน" ไว้ ปฏิทินจะใช้ดวงของคนนั้น)'} แต่ละวันตกอยู่ในตำหนักหนึ่งของดวง (流日) นับจากตำหนักของเดือน (流月) ก้านฟ้าของวันเปลี่ยนดาวสี่ดวงให้เป็นดาวแปร คือ 化祿 (ลาภ) 化權 (อำนาจ) 化科 (ชื่อเสียง) และ 化忌 (อุปสรรค) ขอบสีเขียวคือวันดี เพราะลาภมาถึงตำหนักของวันและไม่มีอุปสรรค ขอบสีแดงคือวันที่ต้องระวัง ส่วนใหญ่เพราะอุปสรรคตกที่ตำหนักของวัน ปฏิทินนี้เป็นแนวทางง่ายๆ ตามตำรา`
            : `For ${who.name}${who.isMe ? '' : ' (the person on the reading page; mark someone as "me" to fix the calendar to them)'}. Each day falls in one palace of the chart (流日), counted from the month's palace (流月). The day's heavenly stem turns four stars into 化祿 (gain), 化權 (authority), 化科 (recognition) and 化忌 (obstacle). A green edge marks a good day, where gain reaches the day's palace and no obstacle sits on it; a red edge marks a day to take care, mainly where the obstacle lands on the day's palace. This is a simple guide built on the classical method.`}
        </p>
      )}
      <MonthGrid
        days={days}
        iso={(d) => isoOf(d.date)}
        selected={selected}
        onSelect={select}
        hook={hook}
        cell={(d) => {
          const palace = c!.palaces[d.dayPos].name
          const monthStart = d.lunar.day === 1
          return {
            classes: [`feel-${d.feel === 'caution' ? 'bad' : d.feel}`],
            children: (
              <>
                {d.feel !== 'neutral' && <span className={`plain-word ${d.feel === 'good' ? 'good' : 'bad'}`}>{words.feel[d.feel]}</span>}
                <span className="zw-day-palace plain-word" title={palace}>{w.palace[palace].en}</span>
                <span className="zw-day-gz cal-term" title={monthStart ? words.newMonth : undefined}>
                  {palace} {d.dayStem}
                  {d.dayBranch}
                  {monthStart && <span className="zw-newmonth"> 初一</span>}
                </span>
              </>
            ),
          }
        }}
      />
      {c && (
        <p className="small">
          <span className="zw-key good">{pick(W).goodDay}</span> <span className="zw-key bad">{pick(W).takeCare}</span> ·{' '}
          {pick(W).squareHelp}
        </p>
      )}
      {sel && c && <DayDetail d={sel} c={c} lang={lang} />}
      {sel && hook?.panel(isoOf(sel.date))}
    </div>
  )
}

export function DayDetail({ d, c, lang }: { d: FlowDay; c: ZiweiChart; lang: Lang }) {
  const per = periodFor(c, d.lunar.year)
  const w = pick(ZIWEI_WORDS, lang)
  const words = W[lang]
  const dayPalace = c.palaces[d.dayPos].name
  const th = lang === 'th'
  const feel = words.feel[d.feel]
  const name = th
    ? (pos: number) => `${c.palaces[pos].name} ตำหนัก${w.palace[c.palaces[pos].name].en} (${c.palaces[pos].branch})`
    : (pos: number) => `${c.palaces[pos].name} ${w.palace[c.palaces[pos].name].en} palace (${c.palaces[pos].branch})`
  return (
    <section className="detail">
      <h3>
        {d.date.day} {monthYear(d.date.year, d.date.month, lang)}
      </h3>
      <p className={d.feel === 'good' ? 'good-text' : d.feel === 'caution' ? 'bad-text' : ''}>
        <b>{th ? feel : `${feel}.`}</b> {words.focus(w.palace[dayPalace].theme)}
      </p>
      <p className="small">
        {words.why} {d.why.length ? (th ? thaiList(d.why.map(w.dayReason)) : `${d.why.map(w.dayReason).join('; ')}.`) : th ? 'ไม่มีทั้งลาภและอุปสรรคที่ตำหนักของวัน' : 'neither gain nor obstacle touches the day\'s palace.'}
      </p>
      <Tech art={words.art}>
        {th ? (
          <>
            <p>
              {d.dayStem}
              {d.dayBranch}日 · จันทรคติ{d.lunar.isLeap ? 'เดือนแทรก' : ''} {d.lunar.month}/{d.lunar.day} ปี {d.lunar.yearStem}
              {d.lunar.yearBranch}
            </p>
            <p>
              ปี (流年): {name(d.yearPos)} เดือน (流月): {name(d.monthPos)} วัน (流日): {name(d.dayPos)} {w.palace[dayPalace].period}
            </p>
            <p>
              ก้านฟ้าของวัน {d.dayStem} เปลี่ยนดาวดังนี้: {d.hua.map((h) => `${h.star} 化${h.hua} (${w.hua[h.hua].short}) ในตำหนัก${w.palace[c.palaces[h.pos].name].en}`).join(' ')}
            </p>
          </>
        ) : (
          <>
            <p>
              {d.dayStem}
              {d.dayBranch}日 · lunar {d.lunar.isLeap ? 'leap ' : ''}
              {d.lunar.month}/{d.lunar.day}, {d.lunar.yearStem}
              {d.lunar.yearBranch} year
            </p>
            <p>
              Year (流年): {name(d.yearPos)}. Month (流月): {name(d.monthPos)}. Day (流日): {name(d.dayPos)}, which {w.palace[dayPalace].period}.
            </p>
            <p>
              The day stem {d.dayStem} transforms:{' '}
              {d.hua.map((h, i) => (
                <span key={h.hua}>
                  {i > 0 && '; '}
                  {h.star} 化{h.hua} ({w.hua[h.hua].short}) in your {c.palaces[h.pos].name} palace
                </span>
              ))}
              .
            </p>
          </>
        )}
        <DayBoard d={d} c={c} decade={per.decade?.pos} title={`${d.date.day} ${(th ? MONTHS_TH : MONTHS_EN)[d.date.month - 1]}`} />
      </Tech>
    </section>
  )
}

function DayBoard({ d, c, decade, title }: { d: FlowDay; c: ZiweiChart; decade?: number; title: string }) {
  return (
    <Board
      chart={c}
      marks={{ decade, year: d.yearPos, month: d.monthPos, day: d.dayPos }}
      centre={
        <>
          <div className="zw-c-title">{title}</div>
          <div>流月 {c.palaces[d.monthPos].name}</div>
          <div>流日 {c.palaces[d.dayPos].name}</div>
        </>
      }
    />
  )
}
