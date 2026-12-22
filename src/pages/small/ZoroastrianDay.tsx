// The name of today in the Zoroastrian calendar, and of any date someone looks up (ROADMAP J108).
// It names a day and gives no birth reading.
import { useId, useState } from 'react'
import { pick, useLang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import type { YMD } from '../../core/time/date.ts'
import { todayYmd } from '../../core/time/today.ts'
import DateField from '../../core/ui/DateField.tsx'
import type { Person } from '../../people/people.ts'
import { ZORO_CALENDARS, ZORO_DAYS, ZORO_SOURCES, zoroDay, type ZoroCalendar } from '../../sections/small/zoroastrian.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { Fold } from '../../shared/answer/Fold.tsx'
import { SmallAbout } from './SmallAbout.tsx'
import './small.css'

const NOBODY: readonly Person[] = []
const WORDS = {
  en: {
    title: 'Today’s name in the Zoroastrian calendar',
    named: (s: string) => `Named after: ${s.charAt(0).toLowerCase()}${s.slice(1)}`,
    creator: 'Named after God, the Creator',
    day: (name: string, n: number, m: number) => `${name}, day ${n} of month ${m}`,
    extra: 'One of the holy days at the end of the year',
    suits: 'What old guides say it suits',
    every: 'Zoroastrian teachers today say that every day is a good day.',
    which: 'Which calendar?',
    calendars: { fasli: 'Fasli (new year on 21 March)', shahanshahi: 'Shahanshahi', qadimi: 'Qadimi' },
    whichNote: 'Zoroastrian families use one of three. If you don’t know, leave it on Fasli.',
    look: 'Look up another date',
    lookNote: 'A birthday, for instance. This tells you the name of the day and says nothing about the person.',
    date: 'Date',
    about: [
      'Zoroastrians are followers of an ancient religion of Iran; those in India are called Parsis. In their calendar each of the thirty days of the month has a name in place of a number, and children learn what the names mean.',
      'What a day suits comes from two guides in Middle Persian, an older form of Persian. A Parsi historian wrote in 1884 that most people no longer followed them. Lines about medicine, wine and courts are left out.',
      'The Fasli calendar keeps in step with the seasons. The other two have no leap day, so they slip against our dates. The app doesn’t say which is right.',
      'In all three the day begins at dawn. Before sunrise, use the day before.',
      'No Zoroastrian reader has checked this card yet.',
    ],
  },
  th: {
    title: 'ชื่อของวันนี้ในปฏิทินโซโรอัสเตอร์',
    named: (s: string) => `ชื่อวันหมายถึง${s}`,
    creator: 'ชื่อวันมาจากพระผู้สร้าง',
    day: (name: string, n: number, m: number) => `วัน${name} วันที่ ${n} เดือนที่ ${m}`,
    extra: 'เป็นหนึ่งในวันศักดิ์สิทธิ์ช่วงสิ้นปี',
    suits: 'ตำราเก่าว่าเหมาะกับ',
    every: 'ครูชาวโซโรอัสเตอร์ในปัจจุบันสอนว่าทุกวันเป็นวันดี',
    which: 'ใช้ปฏิทินแบบไหน',
    calendars: { fasli: 'ฟัสลี (ปีใหม่ 21 มีนาคม)', shahanshahi: 'ชาฮันชาฮี', qadimi: 'กาดีมี' },
    whichNote: 'ครอบครัวชาวโซโรอัสเตอร์ใช้แบบใดแบบหนึ่งใน 3 แบบนี้ ถ้าไม่รู้ให้ใช้ฟัสลี',
    look: 'ดูวันอื่น',
    lookNote: 'เช่น วันเกิด ตรงนี้บอกแค่ชื่อของวัน ไม่ได้ทำนายตัวคน',
    date: 'วันที่',
    about: [
      'ชาวโซโรอัสเตอร์นับถือศาสนาเก่าแก่ของอิหร่าน กลุ่มที่อยู่ในอินเดียเรียกว่าชาวปาร์ซี ในปฏิทินนี้ 30 วันของเดือนมีชื่อแทนตัวเลข และเด็กๆ ได้เรียนความหมายของชื่อเหล่านี้',
      'เรื่องที่เหมาะกับแต่ละวันมาจากตำรา 2 เล่มในภาษาเปอร์เซียกลาง ซึ่งเก่ากว่าภาษาเปอร์เซียปัจจุบัน นักประวัติศาสตร์ชาวปาร์ซีเขียนไว้เมื่อ ค.ศ. 1884 ว่าคนส่วนใหญ่ไม่ได้ทำตามแล้ว เรื่องยา เหล้า และคดีความไม่ได้ใส่ไว้',
      'ปฏิทินฟัสลีตรงกับฤดูทุกปี อีก 2 แบบไม่มีวันที่ 29 กุมภาพันธ์เพิ่มให้ จึงค่อยๆ เลื่อนจากปฏิทินปกติ แอปไม่ได้บอกว่าแบบไหนถูก',
      'ทั้ง 3 แบบเริ่มวันใหม่ตอนฟ้าสาง ถ้าก่อนพระอาทิตย์ขึ้นให้ดูวันก่อนหน้า',
      'ยังไม่มีชาวโซโรอัสเตอร์มาช่วยตรวจหน้านี้',
    ],
  },
}

/** Kept while the app is open. */
let chosen: ZoroCalendar = 'fasli'

function Day({ date, calendar, small }: { date: YMD; calendar: ZoroCalendar; small?: boolean }) {
  const [lang] = useLang()
  const w = useWords(WORDS)
  const { month, day } = zoroDay(date, calendar)
  const Head = small ? 'b' : 'span'
  if (!month) return <p className={small ? undefined : 'small-head'}>{w.extra}</p>
  const it = ZORO_DAYS[day - 1]
  return (
    <>
      <p className={small ? undefined : 'small-head'}>
        <Head>{it.stands.en === ZORO_DAYS[0].stands.en ? w.creator : w.named(pick(it.stands, lang))}</Head>
      </p>
      <p className="small muted">{w.day(pick(it.name, lang), day, month)}</p>
      <h4>{w.suits}</h4>
      <p>{pick(it.suits, lang)}</p>
    </>
  )
}

export function ZoroastrianDay() {
  const w = useWords(WORDS)
  const id = useId()
  const [calendar, setCalendar] = useState(chosen)
  const [other, setOther] = useState('')
  const [year, month, day] = other.split('-').map(Number)
  return (
    <div className="small-art" data-ask>
      <Day date={todayYmd()} calendar={calendar} />
      <p>{w.every}</p>
      <div className="maya-pick" data-no-ask>
        <label htmlFor={id}>{w.which}</label>
        <select
          id={id}
          value={calendar}
          onChange={(e) => {
            chosen = e.target.value as ZoroCalendar
            setCalendar(chosen)
          }}
        >
          {ZORO_CALENDARS.map((c) => (
            <option key={c} value={c}>
              {w.calendars[c]}
            </option>
          ))}
        </select>
        <p className="small muted">{w.whichNote}</p>
      </div>
      <Fold title={w.look}>
        <DateField label={w.date} value={other} onChange={setOther} />
        <p className="small muted">{w.lookNote}</p>
        {other && (
          <div aria-live="polite">
            <Day date={{ year, month, day }} calendar={calendar} small />
          </div>
        )}
      </Fold>
      <SmallAbout lines={w.about} sources={ZORO_SOURCES} />
      <AskAi title={w.title} people={NOBODY} />
    </div>
  )
}
