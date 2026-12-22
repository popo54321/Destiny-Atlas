// Tonight in the Hawaiian nights of the moon (ROADMAP J108).
import { pick, useLang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import { todayYmd } from '../../core/time/today.ts'
import type { Person } from '../../people/people.ts'
import { HAWAII_SOURCES, HAWAIIAN_NIGHTS, hawaiianNight, prayerNight } from '../../sections/small/hawaii.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { SmallAbout } from './SmallAbout.tsx'
import './small.css'

const NOBODY: readonly Person[] = []
const WORDS = {
  en: {
    night: (n: number, name: string) => `Tonight in Hawaiʻi is ${name}, night ${n} of the moon.`,
    edge: 'The moon’s month is just changing, so this may be a day out.',
    none: 'The old books say nothing about planting on this day',
    shore: 'By the sea',
    safe: 'Old notes on the tide aren’t a sea forecast. Check the conditions where you are before you go in or out.',
    prayer: (god: string) => `In old Hawaiʻi this was a night of prayer to ${god}.`,
    where: 'These are notes for gardens and shores in Hawaiʻi. Elsewhere the seasons and tides differ.',
    about: [
      'Hawaiians give every night of the moon a name, and still teach them. A month begins on the evening the first thin moon shows in the west.',
      'Three Hawaiian writers of the 19th century are followed: S. N. Haleʻole and Kepelino on planting, Kepelino on the sea, and David Malo on the names and the nights of prayer. The names are those of Hawaiʻi island; other islands have their own. Where Haleʻole and Kepelino differ on the 18th to 20th nights, the card gives one of them.',
      'The app works out the first night from the moon over Honolulu. Of 38 months in printed Hawaiian calendars, it agrees on 36 and is a day out on two. In a month of 29 nights, the name Mauli is left out, as those calendars do.',
    ],
  },
  th: {
    night: (n: number, name: string) => `คืนนี้ที่ฮาวายคือคืน${name} คืนที่ ${n} ของรอบดวงจันทร์`,
    edge: 'ช่วงนี้กำลังเปลี่ยนรอบเดือนพอดี อาจคลาดไป 1 วัน',
    none: 'ตำราเก่าไม่ได้พูดถึงการปลูกพืชในวันนี้',
    shore: 'เรื่องทะเล',
    safe: 'บันทึกเก่าเรื่องน้ำขึ้นน้ำลงใช้แทนพยากรณ์ทะเลไม่ได้ ก่อนลงน้ำหรือออกเรือให้เช็กสภาพทะเลที่นั่นก่อน',
    prayer: (god: string) => `ในฮาวายสมัยก่อน คืนนี้เป็นคืนสวดบูชาเทพ${god}`,
    where: 'เป็นบันทึกสำหรับสวนและชายทะเลในฮาวาย ที่อื่นฤดูและน้ำขึ้นน้ำลงไม่เหมือนกัน',
    about: [
      'ชาวฮาวายตั้งชื่อให้ทุกคืนของรอบดวงจันทร์ และยังสอนกันอยู่ รอบเดือนเริ่มในเย็นที่เห็นจันทร์เสี้ยวบางๆ ทางทิศตะวันตก',
      'แอปใช้งานของนักเขียนชาวฮาวาย 3 คนในคริสต์ศตวรรษที่ 19 เรื่องปลูกพืชจากฮาเลโอเลและเคเปลีโน เรื่องทะเลจากเคเปลีโน ชื่อคืนและคืนสวดบูชาจากเดวิด มาโล ชื่อเหล่านี้เป็นของเกาะฮาวาย เกาะอื่นมีชุดของตัวเอง คืนที่ 18 ถึง 20 ฮาเลโอเลกับเคเปลีโนพูดไม่ตรงกัน แอปจึงเลือกมาคนเดียว',
      'แอปหาคืนแรกจากดวงจันทร์เหนือเมืองโฮโนลูลู เทียบกับปฏิทินฮาวายที่พิมพ์ไว้ 38 เดือน ตรงกัน 36 เดือน อีก 2 เดือนต่างไป 1 วัน เดือนที่มี 29 คืนจะไม่มีคืนเมาลี ตามปฏิทินเหล่านั้น',
    ],
  },
}

export function HawaiianNight() {
  const [lang] = useLang()
  const w = useWords(WORDS)
  const { n, edge } = hawaiianNight(todayYmd())
  const night = HAWAIIAN_NIGHTS[n - 1]
  const god = prayerNight(n)
  const title = w.night(n, lang === 'th' ? night.th : night.name)
  return (
    <div className="small-art" data-ask>
      <p className="small-head">{night.plant ? pick(night.plant, lang) : w.none}</p>
      <p className="small muted">
        {title}
        {edge && ` ${w.edge}`}
      </p>
      {night.shore && (
        <>
          <h4>{w.shore}</h4>
          <p>{pick(night.shore, lang)}</p>
          <p className="small muted">{w.safe}</p>
        </>
      )}
      {god && <p>{w.prayer(pick(god, lang))}</p>}
      <p className="small muted">{w.where}</p>
      <SmallAbout lines={w.about} sources={HAWAII_SOURCES} />
      <AskAi title={title} people={NOBODY} />
    </div>
  )
}
