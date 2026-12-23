import { useMemo, useState } from 'react'
import MonthStep from '../../calendar/MonthStep.tsx'
import { todayIso } from '../../core/time/index.ts'
import { KEYS, read, useMonthState, write } from '../../core/store/index.ts'
import NumberInput from '../../shared/NumberInput.tsx'
import { personLabel } from '../../people/people.ts'
import { usePerson } from '../../people/usePerson.ts'
import { BANGKOK, LUNAR_MONTHS, panchangMonth, personalMark, personalParts, type PanchangDay } from './panchang.ts'
import { vedicFromChart } from './reading.ts'
import { LUNAR_MONTH_TH, SPECIAL_NAME_TH, tithiNameTh } from './texts.th.ts'
import { NAKSHATRA_TH } from 'suriyayatra'
import { useLang, getLang, pick } from '../../i18n/lang.ts'
import { yearIn, MONTHS_EN, MONTHS_TH, SHORT_DAYS_EN } from '../../i18n/dates.ts'
import { DayDetail } from './DayDetail.tsx'
import { VD_CAL } from './plainCalendar.ts'
import { MonthSpecials } from './SpecialDays.tsx'
import { usableRuns } from './specialDays.ts'
import { SPECIAL_DAYS } from './specialDaysWords.ts'
import { generalOf, monthGrades } from './dayHours.ts'
import { useHomeTown } from '../../shared/homeTown/homeTown.ts'
import { PlaceChoice } from '../../shared/homeTown/PlaceChoice.tsx'
import { placeNameIn } from '../../chart/engine/places.ts'
import { CAL_WORDS } from '../../calendar/plainDay.ts'
import { NAKSHATRAS, tithiName } from './vedic.ts'
import '../../calendar/calendar.css'
import './vedic.css'
import type { CalendarDayHook } from '../types.ts'

const WEEK_TH = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส']

function useMe() {
  const who = usePerson()
  return useMemo(() => {
    if (!who) return null
    const { person: p, index, chart } = who
    const v = vedicFromChart(chart)
    const moon = v.grahas[1]
    return { name: personLabel(p, index, getLang()), nak: moon.nak, moonSign: moon.sign, place: who.birthPlace }
  }, [who])
}

export default function VedicCalendar({ day: hook }: { day?: CalendarDayHook }) {
  const [ym, setYm] = useMonthState(KEYS.vedicCalendar)
  const [usePersonPlace, setUsePersonPlace] = useState(() => read(KEYS.vedicCalendarPlace) !== 'bangkok')
  const [selected, setSelected] = useState<string>()
  const me = useMe()
  const set = (p: Partial<typeof ym>) => {
    setYm(p)
    setSelected(undefined)
  }
  const home = useHomeTown()
  const place = home?.on ? home : usePersonPlace && me?.place ? me.place : BANGKOK
  const ok = ym.year >= 1800 && ym.year <= 2200 && Math.abs(place.latitude) < 64
  const days = useMemo(() => (ok ? panchangMonth(ym.year, ym.month, place) : []), [ym, ok, place])
  const grades = useMemo(() => monthGrades(days, place), [days, place])
  const [today] = useState(() => todayIso())
  const sel = days.find((d) => d.iso === selected)
  const first = days[0]?.weekday ?? 0
  const [lang] = useLang()
  const th = lang === 'th'
  const vc = VD_CAL[lang]
  const months = [...new Set(days.map((d) => (th ? `${d.amanta.adhika ? 'อธิก' : ''}${LUNAR_MONTH_TH[d.amanta.month]}` : `${d.amanta.adhika ? 'Adhika ' : ''}${LUNAR_MONTHS[d.amanta.month]}`)))]

  return (
    <div className="calendar vd-cal">
      <h2>{pick(VD_CAL).hinduCalendarPanchang}</h2>
      <MonthStep year={ym.year} month={ym.month} onChange={set} />
      <div className="controls">
        <label>
          {pick(VD_CAL).year} <NumberInput value={yearIn(ym.year, lang)} min={yearIn(1800, lang)} max={yearIn(2200, lang)} size={6} onValue={(y) => set({ year: y - yearIn(0, lang) })} />
        </label>
        <label>
          {pick(VD_CAL).month}
          <select value={ym.month} onChange={(e) => set({ month: Number(e.target.value) })}>
            {MONTHS_EN.map((m, k) => (
              <option key={m} value={k + 1}>{th ? MONTHS_TH[k] : m}</option>
            ))}
          </select>
        </label>
        <PlaceChoice
          label={pick(VD_CAL).place}
          value={usePersonPlace && me?.place ? 'person' : 'bangkok'}
          onChange={(v) => {
            setUsePersonPlace(v === 'person')
            write(KEYS.vedicCalendarPlace, v)
          }}
          options={[
            ...(me?.place ? [{ value: 'person', text: th ? `${placeNameIn(me.place, 'th')} (สถานที่เกิดของ ${me.name})` : `${me.place.name} (${me.name}’s birth place)` }] : []),
            { value: 'bangkok', text: pick(VD_CAL).bangkok },
          ]}
        />
      </div>
      {!ok && <p className="error">{pick(VD_CAL).yearRange}</p>}
      <p className="small muted">
        {th
          ? `เวลาทั้งหมดเป็นเวลาของ${placeNameIn(place, 'th')} (${place.timeZone}) วันแบบอินเดียนับจากพระอาทิตย์ขึ้นถึงพระอาทิตย์ขึ้นวันถัดไป แต่ละช่องจึงบอกวันทางจันทรคติ (ดิถี) และกลุ่มดาวที่ดวงจันทร์อยู่ (นักษัตร) ตอนพระอาทิตย์ขึ้น เดือนจันทรคติ (แบบอมานตะ นับจากวันดับถึงวันดับ): ${months.join(' ')}`
          : `Times are for ${place.name} (${place.timeZone}). Each Indian day runs from sunrise to sunrise, so each square shows the tithi (lunar day) and nakshatra (Moon’s mansion) at sunrise. Lunar month${months.length > 1 ? 's' : ''} (amanta, new moon to new moon): ${months.join(', ')}.`}
      </p>
      <div className="vd-legend">
        <span><i className="vd-key today" /> {pick(VD_CAL).today}</span>
        <span><i className="vd-key gen-good" /> {pick(VD_CAL).generallyGoodForNew}</span>
        <span><i className="vd-key gen-bad" /> {pick(VD_CAL).avoidNewStartsEmpty}</span>
        {me && (
          <>
            <span><i className="vd-key good" /> {th ? `วันดีของ ${me.name} (ตาราพละและจันทรพละดีทั้งคู่)` : `good for ${me.name} (Tara Bala and Chandra Bala both strong)`}</span>
            <span><i className="vd-key bad" /> {th ? `วันที่ ${me.name} ต้องระวัง (กลุ่มดาวไม่ดีกับดวง หรือดวงจันทร์อยู่ราศีที่ 8)` : `difficult for ${me.name} (bad star or Moon 8th)`}</span>
          </>
        )}
        <span><b className="vd-mark holy">{pick(VD_CAL).ekadashi}</b> {pick(VD_CAL).fastingDayAndOther}</span>
        <span><b className="vd-mark gold">{SPECIAL_DAYS[lang].cell}</b> {SPECIAL_DAYS[lang].legend}</span>
      </div>
      <div className="grid">
        {(th ? WEEK_TH : SHORT_DAYS_EN).map((w) => (
          <div key={w} className="wd">{w}</div>
        ))}
        {Array.from({ length: first }, (_, k) => <div key={`x${k}`} />)}
        {days.map((d) => {
          const pd = me ? personalMark(personalParts(me.nak, me.moonSign, d), d) : null
          const t = d.tithis[0].index
          const general = generalOf(grades.get(d.iso))
          return (
            <button
              key={d.iso}
              className={`day ${d.iso === today ? 'today' : ''} ${d.iso === selected ? 'selected' : ''} feel-${pd?.feel ?? 'neutral'} ${general === 'good' ? 'v-favourable' : general === 'avoid' ? 'v-challenging' : ''}${hook?.mark?.(d.iso) ? ` ${hook.mark(d.iso)}` : ''}`}
              onClick={() => { setSelected(d.iso); hook?.onPick(d.iso) }}
            >
              <span className="date">{d.date.day}</span>
              {general !== 'neutral' && <span className={`plain-word ${general === 'good' ? 'good' : 'bad'}`}>{general === 'good' ? vc.cell.good : vc.cell.avoid}</span>}
              {pd && pd.feel !== 'neutral' && !pd.eighth && <span className={`plain-word ${pd.feel}`}>{pd.feel === 'good' ? CAL_WORDS[lang].cellYou.good : CAL_WORDS[lang].cellYou.bad}</span>}
              {d.special.map((s) => (
                <span key={s} className="vd-mark holy">{th ? SPECIAL_NAME_TH[s] : s}</span>
              ))}
              {goldDay(d) && <span className="vd-mark gold">{SPECIAL_DAYS[lang].cell}</span>}
              {pd?.eighth && <span className="vd-mark bad" title={pick(VD_CAL).moon8thChandrashtama}>{vc.cell.moon8}</span>}
              <span className="vd-tithi" title={th ? `${tithiNameTh(t)} · ${NAKSHATRA_TH[d.nakshatras[0].index]}` : `${tithiName(t)} · ${NAKSHATRAS[d.nakshatras[0].index]}`}>{vc.lunarShort(t <= 15, ((t - 1) % 15) + 1)}</span>
            </button>
          )
        })}
      </div>
      {sel && <DayDetail d={sel} place={place} me={me} grade={grades.get(sel.iso)} lang={lang} />}
      {sel && hook?.panel(sel.iso)}
      {ok && <MonthSpecials days={days} tz={place.timeZone} lang={lang} />}
      {th ? (
        <section>
          <h3>วิธีอ่านปฏิทินนี้</h3>
          <ul className="small">
            <li>ดิถี: วันทางจันทรคติ คือช่วงที่ดวงจันทร์เดินห่างจากดวงอาทิตย์เพิ่มขึ้น 12° ข้างขึ้นเรียกศุกลปักษ์ ข้างแรมเรียกกฤษณปักษ์ ในช่องเขียนแบบไทยว่าขึ้นหรือแรมกี่ค่ำ</li>
            <li>ราหูกาล: ช่วงไม่ดีที่ปฏิทินอินเดียทุกฉบับระบุไว้ ยาวหนึ่งในแปดของช่วงกลางวัน ตำแหน่งเปลี่ยนไปตามวันในสัปดาห์ ทางอินเดียใต้เลี่ยงการเริ่มเรื่องสำคัญในช่วงนี้</li>
            <li>ตาราพละ: นับกลุ่มดาวที่ดวงจันทร์อยู่วันนั้นจากกลุ่มดาวตอนคุณเกิด ส่วนจันทรพละ: นับราศีของดวงจันทร์วันนั้นจากราศีดวงจันทร์ตอนเกิด โหรอินเดียดูทั้งสองอย่างก่อนหาฤกษ์ (มุหูรตะ)</li>
            <li>ระหว่างวันดวงจันทร์อาจย้ายที่ได้ สีในแต่ละช่องดูจากช่วงกลางวันส่วนใหญ่ กดเลือกวันเพื่อดูว่าดวงเปลี่ยนตอนกี่โมง</li>
            <li>เอกาทศีนับตามดิถีตอนพระอาทิตย์ขึ้น (แบบสมารตะ) ตำแหน่งดาวใช้อยนางศ์ลาหิรี วันที่จึงตรงกับปัญจางค์อินเดียส่วนใหญ่ แต่ปฏิทินบางท้องถิ่นอาจกำหนดวันเทศกาลต่างไปหนึ่งวัน</li>
          </ul>
        </section>
      ) : (
      <section>
        <h3>How to read this calendar</h3>
        <ul className="small">
          <li>Tithi: the lunar day, 12° of the Moon’s gain on the Sun. Shukla (Shu) is the waxing half, Krishna (Kri) the waning half.</li>
          <li>Rahu Kalam: an eighth of the daylight, by weekday, avoided for new ventures across South India.</li>
          <li>Tara Bala: the day’s nakshatra counted from your birth nakshatra; Chandra Bala: the day’s Moon sign counted from your Moon sign. Indian astrologers check both before choosing a day (muhurta).</li>
          <li>The Moon can move on during the day. Each square is marked by how most of the daylight looks for you; pick a day to see the time things change.</li>
          <li>Ekadashi is marked by the sunrise (Smarta) rule. Positions use the Lahiri ayanamsa, so dates match most Indian panchangs; regional calendars can differ by a day for festivals.</li>
        </ul>
      </section>
      )}
    </div>
  )
}

/** A day whose hours for gold and savings (Pushya) reach into daylight: the only special days marked in the squares. */
const goldDay = (d: PanchangDay) => usableRuns(d).some((r) => (r.kind === 'guruPushya' || r.kind === 'raviPushya') && r.from < d.sunset)
