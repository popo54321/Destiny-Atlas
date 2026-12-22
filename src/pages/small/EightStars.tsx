// The direction to keep behind you today, by the Eight Stars (ROADMAP J109).
import { pick, useLang } from '../../i18n/lang.ts'
import { shortDate } from '../../i18n/dates.ts'
import { useWords } from '../../core/text/t.ts'
import { addDays } from '../../core/time/date.ts'
import { todayYmd } from '../../core/time/today.ts'
import type { Person } from '../../people/people.ts'
import { DIRECTIONS, opposite, STAR_SOURCES, starPlace, turkicMoonDay, type StarPlace } from '../../sections/small/eightStars.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { Fold } from '../../shared/answer/Fold.tsx'
import { SmallAbout } from './SmallAbout.tsx'
import './small.css'

const NOBODY: readonly Person[] = []
const WORDS = {
  en: {
    head: (d: string) => `Keep the ${d} behind you today`,
    free: 'No direction to avoid today',
    behind: (d: string) => `If you can, set off towards the ${d}. The star is then at your back.`,
    turn: (d: string) => `Going ${d} anyway? Set off another way first, then turn.`,
    under: 'The star is under the earth. The old books leave digging, planting and laying foundations for another day.',
    over: 'The star is straight overhead. The old books leave building and climbing up high for another day.',
    day: (n: number) => `Today is day ${n} of the moon’s month, counted from the new moon.`,
    what: 'It was used for journeys, for moving, and for the start of anything important.',
    next: 'The next seven days',
    row: (p: StarPlace) => (p === 'under' || p === 'over' ? 'no direction to avoid' : `keep the ${DIRECTIONS[p].en} behind you`),
    about: [
      'Turkic astrologers taught that an unlucky star, shaped like an angry camel, stands in a new direction every day. It goes round the eight directions, then below the earth, then overhead, and begins again: three rounds in a month. Persian and Ottoman almanacs copied the table. No such star is in the sky; it was always imagined.',
      'The same table is in a work under the name of the astronomer Tusi (13th century), in Ottoman and Arabic manuscripts of the 15th and 16th centuries, and in the sailing book of the admiral Seydi Ali Reis. A French traveller printed another order in the 17th century. The app follows the older table.',
      'The month begins on the day of the new moon if that comes before midday, and otherwise on the next day. The app uses your device’s clock.',
      'Babur, who founded the Mughal Empire, once hurried to have the star on his side. It went badly, and he wrote: “I now understand that these considerations are worth nothing.”',
    ],
  },
  th: {
    head: (d: string) => `วันนี้ให้หันหลังให้ทิศ${d}`,
    free: 'วันนี้ไม่มีทิศที่ต้องเลี่ยง',
    behind: (d: string) => `ถ้าเลือกได้ ให้ออกเดินทางไปทางทิศ${d}ก่อน ดาวจะได้อยู่ข้างหลัง`,
    turn: (d: string) => `ถ้าต้องไปทางทิศ${d} ให้ออกจากบ้านไปทางอื่นก่อน แล้วค่อยเลี้ยว`,
    under: 'วันนี้ดาวอยู่ใต้ดิน ตำราเก่าให้เก็บงานขุดดิน ปลูกต้นไม้ และลงฐานรากไว้ทำวันอื่น',
    over: 'วันนี้ดาวอยู่กลางฟ้าพอดี ตำราเก่าให้เก็บงานก่อสร้างและการขึ้นที่สูงไว้ทำวันอื่น',
    day: (n: number) => `วันนี้เป็นวันที่ ${n} ของรอบดวงจันทร์ นับจากเดือนดับ`,
    what: 'ใช้ดูเวลาเดินทาง ย้ายบ้าน หรือเริ่มเรื่องสำคัญ',
    next: '7 วันข้างหน้า',
    row: (p: StarPlace) => (p === 'under' || p === 'over' ? 'ไม่มีทิศที่ต้องเลี่ยง' : `หันหลังให้ทิศ${DIRECTIONS[p].th}`),
    about: [
      'โหรชาวเติร์กสอนว่ามีดาวไม่เป็นมงคลดวงหนึ่ง รูปร่างเหมือนอูฐกำลังโกรธ ย้ายทิศทุกวัน วนครบ 8 ทิศแล้วลงไปใต้ดิน จากนั้นขึ้นไปอยู่กลางฟ้า แล้วเริ่มใหม่ เดือนหนึ่งวน 3 รอบ ปฏิทินเปอร์เซียและออตโตมันคัดลอกตารางนี้ไปใช้ บนฟ้าไม่มีดาวดวงนี้จริง เป็นดาวในจินตนาการมาตั้งแต่ต้น',
      'ตารางเดียวกันนี้อยู่ในงานที่ใช้ชื่อนักดาราศาสตร์ตูซี (คริสต์ศตวรรษที่ 13) ในต้นฉบับออตโตมันและอาหรับสมัยคริสต์ศตวรรษที่ 15 และ 16 และในตำราเดินเรือของแม่ทัพเรือเซย์ดี อาลี เรอิส ส่วนนักเดินทางชาวฝรั่งเศสในคริสต์ศตวรรษที่ 17 พิมพ์ไว้อีกลำดับหนึ่ง แอปใช้ตารางที่เก่ากว่า',
      'ถ้าเดือนดับก่อนเที่ยงวัน ให้นับวันนั้นเป็นวันที่ 1 ถ้าหลังเที่ยงให้เริ่มนับวันถัดไป แอปใช้เวลาตามเครื่องของคุณ',
      'บาบูร์ ผู้ก่อตั้งจักรวรรดิโมกุล เคยรีบร้อนเพื่อให้ดาวอยู่ฝั่งตัวเอง แต่ผลออกมาไม่ดี เขาเขียนไว้ว่า “ตอนนี้ข้าพเจ้าเข้าใจแล้วว่าเรื่องพวกนี้ไม่มีค่าอะไรเลย”',
    ],
  },
}

export function EightStars() {
  const [lang] = useLang()
  const w = useWords(WORDS)
  const today = todayYmd()
  const n = turkicMoonDay(today)
  const at = starPlace(n)
  const flat = at === 'under' || at === 'over' ? null : at
  const title = flat ? w.head(pick(DIRECTIONS[flat], lang)) : w.free
  return (
    <div className="small-art" data-ask>
      <p className="small-head">{title}</p>
      <p className="small muted">{w.day(n)}</p>
      {flat ? (
        <>
          <p>{w.behind(pick(DIRECTIONS[opposite(flat)], lang))}</p>
          <p>{w.turn(pick(DIRECTIONS[flat], lang))}</p>
        </>
      ) : (
        <p>{at === 'under' ? w.under : w.over}</p>
      )}
      <p>{w.what}</p>
      <Fold title={w.next}>
        <ul className="small-days">
          {Array.from({ length: 7 }, (_, i) => addDays(today, i + 1)).map((d) => (
            <li key={d.day}>
              <b>{shortDate(d, lang)}</b> {w.row(starPlace(turkicMoonDay(d)))}
            </li>
          ))}
        </ul>
      </Fold>
      <SmallAbout lines={w.about} sources={STAR_SOURCES} />
      <AskAi title={title} people={NOBODY} />
    </div>
  )
}
