import { useMemo, useState } from 'react'
import MonthStep from '../../calendar/MonthStep.tsx'
import { KEYS, useMonthState } from '../../core/store/index.ts'
import NumberInput from '../../shared/NumberInput.tsx'
import { usePerson } from '../../people/usePerson.ts'
import { POINT_GLYPH, SIGN_GLYPH, phaseAt, placePoint, BODIES, type Point } from '../../astro/ephemeris.ts'
import { pick, useLang, type Lang } from '../../i18n/lang.ts'
import { yearIn, MONTHS_TH, SHORT_MONTHS_EN } from '../../i18n/dates.ts'
import { BANGKOK, fmtTime, hhmm } from '../../core/time/index.ts'
import { planetHours, sunDay } from '../../calendar/gooddays/sun.ts'
import { placeNameIn, useHomeTown } from '../../shared/homeTown/homeTown.ts'
import { transits, westernFromChart } from './western.ts'
import { retroPeriods, westernMonth, type WDay, type WEvent } from './westernDays.ts'
import { WESTERN_WORDS, type Key } from './words.ts'
import { WESTERN_CAL } from './plainCalendar.ts'
import Tech from '../../calendar/Tech.tsx'
import '../../calendar/calendar.css'
import '../../chart/chart.css'
import type { CalendarDayHook } from '../types.ts'

const hm = (d: Date) => hhmm(d.getHours() * 60 + d.getMinutes())
const dmy = (d: Date, lang: Lang) => `${d.getDate()} ${lang === 'th' ? MONTHS_TH[d.getMonth()] : SHORT_MONTHS_EN[d.getMonth()]} ${yearIn(d.getFullYear())}`

function useMe() {
  const who = usePerson()
  return useMemo(() => {
    if (!who) return null
    const { person: me, chart } = who
    const { latitude, longitude, timeZone } = chart.input
    const natal = westernFromChart(chart)
    return { name: me.form.name.trim() || 'you', natal, birthPlace: latitude != null && longitude != null ? { name: '', latitude, longitude, timeZone } : null }
  }, [who])
}

const GLYPH = ['●', '◐', '○', '◑']
const ECLIPSE_TH: Record<string, string> = { total: 'เต็มดวง', partial: 'บางส่วน', annular: 'วงแหวน', penumbral: 'เงามัว', hybrid: 'ผสม' }

function eventText(e: WEvent, lang: Lang): string {
  const en = lang === 'en'
  const w = WESTERN_WORDS[lang]
  if (e.kind === 'ingress') return en ? `${POINT_GLYPH[e.body]} ${e.body} enters ${SIGN_GLYPH[e.to]} ${e.to}` : `${POINT_GLYPH[e.body]} ${w.label[e.body]}ย้ายเข้า ${SIGN_GLYPH[e.to]} ${w.sign[e.to]}`
  if (e.kind === 'station') return en ? `${POINT_GLYPH[e.body]} ${e.body} turns ${e.direct ? 'direct' : 'retrograde'}` : `${POINT_GLYPH[e.body]} ${w.label[e.body]}${e.direct ? 'เดินหน้า' : 'เดินถอยหลัง'}`
  if (e.kind === 'phase') return `${GLYPH[e.quarter]} ${w.quarter[e.quarter].name}`
  return en ? `${e.solar ? 'Solar' : 'Lunar'} eclipse (${e.type})` : `${e.solar ? 'สุริยุปราคา' : 'จันทรุปราคา'} (${ECLIPSE_TH[e.type] ?? e.type})`
}

export default function WesternCalendar({ day: hook }: { day?: CalendarDayHook }) {
  const [ym, setYm] = useMonthState(KEYS.westernCalendar)
  const [selected, setSelected] = useState<string>()
  const me = useMe()
  const [lang] = useLang()
  const w = pick(WESTERN_WORDS, lang)
  const pc = WESTERN_CAL[lang]
  const set = (p: Partial<typeof ym>) => {
    setYm(p)
  }
  const ok = ym.year >= 1700 && ym.year <= 2200
  const days = useMemo(() => (ok ? westernMonth(ym.year, ym.month) : []), [ym, ok])
  const retro = useMemo(() => (ok ? retroPeriods(ym.year) : []), [ym.year, ok])
  const sel = days.find((d) => d.iso === selected)
  const sunSign = me?.natal.planets[0].sign
  const ascSign = me?.natal.asc?.sign

  return (
    <div className="calendar">
      <h2>{pick(WESTERN_CAL).westernAstrologyCalendar}</h2>
      <MonthStep year={ym.year} month={ym.month} onChange={set} />
      <div className="controls">
        <label>
          {pick(WESTERN_CAL).year} <NumberInput value={yearIn(ym.year, lang)} min={yearIn(1800, lang)} max={yearIn(2200, lang)} size={6} onValue={(y) => set({ year: y - yearIn(0, lang) })} />
        </label>
        <label>
          {pick(WESTERN_CAL).month}
          <select value={ym.month} onChange={(e) => set({ month: Number(e.target.value) })}>
            {w.months.map((m, k) => (
              <option key={m} value={k + 1}>{m}</option>
            ))}
          </select>
        </label>
      </div>
      {!ok && <p className="error">{pick(WESTERN_CAL).yearRange}</p>}
      <p className="small muted">
        {pick(WESTERN_CAL).timesHelp}
        {me && sunSign && (
          <>
            {' '}
            {lang === 'th'
              ? `วันที่ดาวจันทร์อยู่ราศีอาทิตย์ของคุณ (${w.sign[sunSign]})${ascSign ? ` หรือราศีลัคนา (${w.sign[ascSign]})` : ''} จะขีดเส้นใต้ไว้ วันแบบนี้คุณมักเป็นตัวของตัวเอง และคนสังเกตเห็นคุณมากขึ้น`
              : `Days when the Moon is in your Sun sign (${sunSign})${ascSign ? ` or rising sign (${ascSign})` : ''} are underlined: you tend to feel more yourself and noticed.`}
          </>
        )}
      </p>
      <div className="grid">
        {w.weekdays.map((d) => (
          <div key={d} className="wd">{d}</div>
        ))}
        {Array.from({ length: days[0]?.date.getDay() ?? 0 }, (_, k) => <div key={`x${k}`} />)}
        {days.map((d) => {
          const mine = me && (d.moonSign === sunSign || d.moonSign === ascSign)
          return (
            <button key={d.iso} className={`day ${mine ? 'v-favourable' : ''} ${d.iso === selected ? 'selected' : ''}${hook?.mark?.(d.iso) ? ` ${hook.mark(d.iso)}` : ''}`} onClick={() => { setSelected(d.iso); hook?.onPick(d.iso) }}>
              <span className="date">{d.date.getDate()}</span>
              <span className="plain-word" title={pc.moodLine(pc.mood[d.moonSign].text)}>{pc.mood[d.moonSign].short}</span>
              {d.events
                .filter((e) => e.kind !== 'ingress' || e.body !== 'Moon')
                .map((e, i) => (
                  <span key={i} className={`term ${e.kind === 'phase' || e.kind === 'eclipse' ? 'jie' : ''}`} title={eventText(e, lang)}>
                    {e.kind === 'station' ? `${POINT_GLYPH[e.body]} ${w.label[e.body]} ${e.direct ? pc.forwards : pc.backwards}` : lang === 'th' ? eventText(e, lang) : eventText(e, lang).split(' ').slice(0, e.kind === 'phase' ? 3 : 4).join(' ')}
                  </span>
                ))}
              <span className="cal-term" title={w.sign[d.moonSign]}>☽ {SIGN_GLYPH[d.moonSign]} {lang === 'th' ? w.sign[d.moonSign].replace('ราศี', '') : d.moonSign.slice(0, 3)}</span>
            </button>
          )
        })}
      </div>
      {sel && <WesternDayDetail d={sel} me={me} lang={lang} />}
      {sel && hook?.panel(sel.iso)}
      <section>
        <h3>{pick(WESTERN_CAL).retrogradesIn(ym.year)}</h3>
        <p className="small muted">
          {pick(WESTERN_CAL).whenAPlanetSeems}
        </p>
        <ul className="small">
          {retro.map((r, i) => (
            <li key={i}>
              {POINT_GLYPH[r.body]} {w.label[r.body]}: {dmy(r.from, lang)} {pick(WESTERN_CAL).to} {dmy(r.to, lang)}
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export function WesternDayDetail({ d, me, lang }: { d: WDay; me: ReturnType<typeof useMe>; lang: Lang }) {
  const en = lang === 'en'
  const w = WESTERN_WORDS[lang]
  const pc = WESTERN_CAL[lang]
  const noon = new Date(d.date.getFullYear(), d.date.getMonth(), d.date.getDate(), 12)
  // The same place as the Indian calendar and Good days: where the person lives now, or their birth place, or Bangkok.
  const home = useHomeTown()
  const atBirthPlace = !home?.on && me?.birthPlace
  const place = home?.on ? home : (me?.birthPlace ?? BANGKOK)
  const where = atBirthPlace ? pick(WESTERN_CAL).birthPlace : placeNameIn(place, lang)
  const clock = (ms: number) => fmtTime(ms, place.timeZone)
  const sun = sunDay({ year: d.date.getFullYear(), month: d.date.getMonth() + 1, day: d.date.getDate() }, place)
  const hours = sun.seen ? planetHours(sun, d.date.getDay()) : null
  const trs = me ? transits(me.natal, noon) : []
  const phase = phaseAt(d.phase)
  const [now] = useState(() => Date.now())
  const nowHour = hours?.find((h) => h.from <= now && now < h.to)
  return (
    <section className="detail">
      <h3>
        {d.date.getDate()} {w.months[d.date.getMonth()]} {yearIn(d.date.getFullYear())} ({w.weekdays[d.date.getDay()]})
      </h3>
      <p>
        {pick(WESTERN_CAL).moonIn} <b>{SIGN_GLYPH[d.moonSign]} {w.sign[d.moonSign]}</b> {pick(WESTERN_CAL).atNoon} · {w.phaseName[phase.name]}, {pick(WESTERN_CAL).text}
        {phase.illumination}%{en ? ' lit' : ''}
      </p>
      <p>
        <b>{pc.mood[d.moonSign].short}:</b> {pc.moodLine(pc.mood[d.moonSign].text)}
      </p>
      {d.events.length > 0 && (
        <ul>
          {d.events.map((e, i) => (
            <li key={i}>
              {hm(e.at)}: {eventText(e, lang)}
              {e.kind === 'phase' ? (en ? `, ${w.quarter[e.quarter].text}.` : ` ${w.quarter[e.quarter].text}`) : ''}
              {e.kind === 'ingress' && e.body !== 'Moon' ? (en ? `: ${w.pointText[e.body].role} takes on the style of ${e.to}.` : ` ช่วงนี้เรื่อง${w.pointText[e.body].role}จะเป็นแบบ${w.sign[e.to]}`) : ''}
              {e.kind === 'station'
                ? en
                  ? e.direct
                    ? ': its matters start moving forward again.'
                    : ': its matters slow down and come back for review.'
                  : e.direct
                    ? ' เรื่องที่ดาวนี้ดูแลเริ่มเดินหน้าอีกครั้ง'
                    : ' เรื่องที่ดาวนี้ดูแลจะช้าลง และต้องกลับมาทบทวน'
                : ''}
            </li>
          ))}
        </ul>
      )}
      {me && (
        <>
          <h4>{en ? `Slow planets touching ${me.name === 'you' ? 'your' : `${me.name}'s`} chart` : `ดาวเคลื่อนช้าที่ทำมุมกับดวงของ${me.name === 'you' ? 'คุณ' : ` ${me.name}`}`}</h4>
          {trs.length ? (
            <ul className="small">
              {trs.map((a, i) => (
                <li key={i} className={a.nature === 'tension' ? 'tension' : a.nature === 'harmony' ? 'harmony' : ''}>
                  {en
                    ? `${w.label[a.a as Key]} ${a.glyph} your ${w.label[a.b as Key]} (${a.name.toLowerCase()}, ${a.orb}°): ${w.aspectText[a.name]}.`
                    : `${w.label[a.a as Key]}จร ${a.glyph} ${w.label[a.b as Key]}ของคุณ (${w.aspectName[a.name]} ${a.orb}°) ทั้งสองเรื่อง${w.aspectText[a.name]}`}
                </li>
              ))}
            </ul>
          ) : (
            <p className="small">{pick(WESTERN_CAL).noExactSlowPlanet}</p>
          )}
        </>
      )}
      {hours && (
        <>
          <h4>{pick(WESTERN_CAL).planetaryHours}</h4>
          <p className="small muted">
            {en
              ? `An old European and Arabic tradition: each daylight and night-time hour (a twelfth of the time from sunrise to sunset, or sunset to sunrise) is ruled by a planet. Worked out for ${where}, in local time there.`
              : `ตำราเก่าของยุโรปและอาหรับ แบ่งกลางวัน (พระอาทิตย์ขึ้นถึงตก) และกลางคืน (ตกถึงขึ้น) เป็นอย่างละ 12 ช่วงเท่าๆ กัน แต่ละช่วงมีดาวประจำ คำนวณตาม${where} และบอกเป็นเวลาของที่นั่น`}
          </p>
          <div className="hours">
            {hours.map((h) => (
              <span key={`${h.night}${h.index}`} className={nowHour === h ? 'now-hour' : ''} title={w.hourUse[h.ruler]}>
                {clock(h.from)}–{clock(h.to)} <b>{POINT_GLYPH[h.ruler as Point]} {w.label[h.ruler]}</b>
              </span>
            ))}
          </div>
          <ul className="small">
            {Object.entries(w.hourLine).map(([k, v]) => (
              <li key={k}>
                {POINT_GLYPH[k as Point]} {v}
              </li>
            ))}
          </ul>
        </>
      )}
      <Tech art={pc.art}>
        <p>{pick(WESTERN_CAL).planetsAtNoon}</p>
        <div className="hours">
          {BODIES.map((b) => {
            const p = placePoint(b, noon)
            return (
              <span key={b}>
                {POINT_GLYPH[b]} {w.label[b]} <b>{w.deg(p)}</b>
                {p.retrograde ? ' ℞' : ''}
              </span>
            )
          })}
        </div>
      </Tech>
    </section>
  )
}
