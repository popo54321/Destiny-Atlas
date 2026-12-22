// Today in the ancient Egyptian book of days (ROADMAP J109).
import { pick, useLang } from '../../i18n/lang.ts'
import { shortDate } from '../../i18n/dates.ts'
import { useWords } from '../../core/text/t.ts'
import { addDays } from '../../core/time/date.ts'
import { todayYmd } from '../../core/time/today.ts'
import type { Person } from '../../people/people.ts'
import { EGYPT_SOURCES, egyptianDay, egyptianLine, nextGood, type EgyptianDay } from '../../sections/small/egypt.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { Fold } from '../../shared/answer/Fold.tsx'
import { SmallAbout } from './SmallAbout.tsx'
import './small.css'

const NOBODY: readonly Person[] = []
const WORDS = {
  en: {
    head: { GGG: 'Good all day', SSS: 'A day to take slowly', GGS: 'Good until the evening', GSS: 'Good in the morning', SGG: 'Good from midday on', SSG: 'Good in the evening', GSG: 'Good in the morning and evening', SGS: 'Good at midday' },
    disagree: 'The two old books disagree',
    disagreeNote: 'One says today is good all day, the other says the opposite.',
    lost: 'The papyrus is damaged here',
    lostNote: 'What it said about today can’t be read any more.',
    none: 'One of the days that close the year',
    noneNote: 'The old Egyptian year ends with five or six extra days, and the book says nothing about them.',
    seasons: ['flood season', 'growing season', 'harvest season'],
    day: (d: number, m: number, season: string) => `Today is day ${d} of month ${m} of the ${season} in the old Egyptian year.`,
    says: 'What the old book says',
    slow: 'On such days the book mostly says to stay at home and leave new work for later.',
    next: (date: string) => `The next day that is good all day is ${date}.`,
    nearly: 'A second papyrus differs about part of this day.',
    second: 'The main papyrus is damaged here, so this comes from a second one.',
    week: 'The next seven days',
    about: [
      'Scribes in ancient Egypt wrote down which days of the year were good and which were not, each in three parts: morning, midday and evening. The marks here come from a papyrus in Cairo that is more than 3,000 years old. A second one, in the British Museum, fills some of its gaps. Nobody follows this calendar today, so this card is rebuilt from the two books.',
      'The lines are shortened from a French translation of 1870, and parts of it were uncertain even then. Lines about birth, death, illness and war between the gods are left out.',
      'No old book says which day of today’s calendar to use, so this is the app’s choice. We start the old Egyptian year on 11 September, or on 12 September when the next year is a leap year. That follows the calendar as it was fixed under the emperor Augustus, about 2,000 years ago. In the time of the papyrus the year had no leap day and slid slowly through the seasons, so another way of counting would give other days.',
      'The Egyptian day began at dawn. Before sunrise, look at the day before.',
    ],
  },
  th: {
    head: { GGG: 'ดีทั้งวัน', SSS: 'วันที่ควรค่อยๆ ทำ', GGS: 'ดีจนถึงก่อนเย็น', GSS: 'ดีตอนเช้า', SGG: 'ดีตั้งแต่กลางวันไป', SSG: 'ดีตอนเย็น', GSG: 'ดีตอนเช้าและตอนเย็น', SGS: 'ดีตอนกลางวัน' },
    disagree: 'ตำราเก่า 2 เล่มพูดไม่ตรงกัน',
    disagreeNote: 'เล่มหนึ่งว่าวันนี้ดีทั้งวัน อีกเล่มว่าไม่ดีทั้งวัน',
    lost: 'ตำราตรงนี้ชำรุด',
    lostNote: 'ข้อความของวันนี้อ่านไม่ออกแล้ว',
    none: 'วันปิดท้ายปี',
    noneNote: 'ปีของอียิปต์โบราณมีวันเพิ่มตอนท้ายปี 5 หรือ 6 วัน ตำราไม่ได้พูดถึงวันเหล่านี้',
    seasons: ['ฤดูน้ำหลาก', 'ฤดูเพาะปลูก', 'ฤดูเก็บเกี่ยว'],
    day: (d: number, m: number, season: string) => `วันนี้เป็นวันที่ ${d} เดือนที่ ${m} ของ${season} ตามปีของอียิปต์โบราณ`,
    says: 'ตำราเก่าพูดถึงวันนี้ว่า',
    slow: 'วันแบบนี้ ตำรามักบอกให้อยู่บ้าน และเก็บงานใหม่ไว้ทำวันอื่น',
    next: (date: string) => `วันที่ดีทั้งวันครั้งต่อไปคือ ${date}`,
    nearly: 'ตำราอีกเล่มให้บางช่วงของวันนี้ต่างไป',
    second: 'ตำราเล่มหลักชำรุดตรงนี้ จึงใช้อีกเล่มแทน',
    week: '7 วันข้างหน้า',
    about: [
      'อาลักษณ์ในอียิปต์โบราณจดไว้ว่าวันไหนของปีดีหรือไม่ดี แบ่งวันละ 3 ช่วง คือเช้า กลางวัน และเย็น ข้อมูลหลักมาจากม้วนปาปิรุสที่กรุงไคโร อายุกว่า 3,000 ปี ส่วนที่ขาดบางวันใช้อีกม้วนในบริติชมิวเซียม ตอนนี้ไม่มีใครใช้ปฏิทินนี้แล้ว แอปทำขึ้นใหม่จากตำรา 2 เล่มนี้',
      'ข้อความย่อมาจากฉบับแปลภาษาฝรั่งเศสเมื่อ ค.ศ. 1870 ซึ่งมีบางตอนที่คนแปลเองก็ไม่แน่ใจ เรื่องการเกิด ความเจ็บป่วย การจากไป และสงครามของเหล่าเทพไม่ได้ใส่ไว้',
      'ไม่มีตำราไหนบอกว่าวันเหล่านี้ตรงกับวันไหนในปฏิทินปัจจุบัน แอปจึงเลือกเอง โดยเริ่มปีอียิปต์โบราณวันที่ 11 กันยายน หรือ 12 กันยายนถ้าปีถัดไปมีวันที่ 29 กุมภาพันธ์ ตามปฏิทินที่ปรับไว้สมัยจักรพรรดิเอากุสตุสเมื่อราว 2,000 ปีก่อน ส่วนในสมัยที่เขียนตำรา หนึ่งปีมี 365 วันเสมอ วันจึงค่อยๆ เลื่อนจากฤดู ถ้านับแบบอื่นก็จะได้วันอื่น',
      'วันของอียิปต์โบราณเริ่มตอนฟ้าสาง ถ้าก่อนพระอาทิตย์ขึ้นให้ดูวันก่อนหน้า',
    ],
  },
}

export function EgyptDays() {
  const [lang] = useLang()
  const w = useWords(WORDS)
  const today = todayYmd()
  const now = egyptianDay(today)
  const head = (d: EgyptianDay) => (d.marks ? w.head[d.marks] : d.from === 'disagree' ? w.disagree : d.from === 'none' ? w.none : w.lost)
  const title = now.month ? w.day(now.day, ((now.month - 1) % 4) + 1, w.seasons[Math.floor((now.month - 1) / 4)]) : w.noneNote
  const line = egyptianLine(now)
  return (
    <div className="small-art" data-ask>
      <p className="small-head">{head(now)}</p>
      <p className="small muted">{title}</p>
      {now.from === 'disagree' && <p>{w.disagreeNote}</p>}
      {now.from === 'lost' && <p>{w.lostNote}</p>}
      {line && (
        <>
          <h4>{w.says}</h4>
          <p>{pick(line, lang)}</p>
        </>
      )}
      {now.marks === 'SSS' && !line && <p>{w.slow}</p>}
      {now.marks !== 'GGG' && <p>{w.next(shortDate(nextGood(today), lang))}</p>}
      {now.nearly && <p className="small muted">{w.nearly}</p>}
      {now.from === 'sallier' && <p className="small muted">{w.second}</p>}
      <Fold title={w.week}>
        <ul className="small-days">
          {Array.from({ length: 7 }, (_, i) => addDays(today, i + 1)).map((d) => (
            <li key={d.day}>
              <b>{shortDate(d, lang)}</b> {head(egyptianDay(d))}
            </li>
          ))}
        </ul>
      </Fold>
      <SmallAbout lines={w.about} sources={EGYPT_SOURCES} />
      <AskAi title={title} people={NOBODY} />
    </div>
  )
}
