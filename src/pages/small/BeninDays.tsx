// Today in the nine-day count of Bénin (ROADMAP J108).
import { pick, useLang } from '../../i18n/lang.ts'
import { shortDate } from '../../i18n/dates.ts'
import { useWords } from '../../core/text/t.ts'
import { addDays } from '../../core/time/date.ts'
import { todayYmd } from '../../core/time/today.ts'
import type { Person } from '../../people/people.ts'
import { BENIN_DAYS, BENIN_SOURCES, beninDay, beninGood } from '../../sections/small/benin.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { Fold } from '../../shared/answer/Fold.tsx'
import { SmallAbout } from './SmallAbout.tsx'
import './small.css'

const NOBODY: readonly Person[] = []
const WORDS = {
  en: {
    good: 'A good day',
    slow: 'A day to go slowly',
    day: (n: number, name: string) => `Today is day ${n} of nine, called ${name}.`,
    means: (m: string) => `In the story the nine days tell, ${m}.`,
    suits: 'What the day suits',
    own: 'This line is the app’s own. The old book gives only the meaning of the day.',
    next: 'The next nine days',
    row: (name: string, good: boolean) => `${name}, ${good ? 'a good day' : 'go slowly'}`,
    about: [
      'The Fon and their neighbours in southern Bénin call this count fêzan. It grew out of Vodun, a living religion, and was once kept by priests. Today it is printed for everyone and used to choose a day for a wedding, a journey or a new shop.',
      'Day 1 is the day of the new moon. After day 9 the count begins again, and every new moon sends it back to day 1. The app uses the calculated new moon in Bénin time and changes the day at midnight. A priest who watches the sky may be a day apart.',
      'The nine days tell a story: a person is born, dies and becomes a spirit, then meets life’s troubles, and at the end asks for guidance. Days 1, 3, 5, 7 and 9 are good signs and the others are obstacles. The names and meanings are from Bernard Maupoil’s work in Dahomey, now Bénin, in the 1930s.',
      'He was also told by a respected priest that nobody can say how a child will do from the day it was born, so this count has no birth reading.',
    ],
  },
  th: {
    good: 'วันดี',
    slow: 'วันที่ควรค่อยๆ ทำ',
    day: (n: number, name: string) => `วันนี้เป็นวันที่ ${n} ใน 9 วัน ชื่อวัน${name}`,
    means: (m: string) => `9 วันนี้เล่าเรื่องชีวิตคนต่อกัน วันนี้เป็นตอนที่${m}`,
    suits: 'วันแบบนี้เหมาะกับ',
    own: 'บรรทัดนี้แอปเขียนเอง หนังสือเก่าบอกไว้แค่ความหมายของวัน',
    next: '9 วันข้างหน้า',
    row: (name: string, good: boolean) => `วัน${name} ${good ? 'วันดี' : 'ค่อยๆ ทำ'}`,
    about: [
      'ชาวฟอนและคนใกล้เคียงทางใต้ของเบนินเรียกการนับแบบนี้ว่าเฟซาน มาจากโวดุน ซึ่งเป็นศาสนาที่ยังมีคนนับถืออยู่ เมื่อก่อนนักบวชเป็นคนเก็บไว้ ตอนนี้พิมพ์ให้ทุกคนใช้เลือกวันแต่งงาน เดินทาง หรือเปิดร้าน',
      'วันที่ 1 คือวันเดือนดับ นับครบ 9 วันแล้วเริ่มใหม่ และทุกครั้งที่ถึงวันเดือนดับก็กลับไปเริ่มวันที่ 1 แอปคำนวณวันเดือนดับตามเวลาเบนิน และเปลี่ยนวันตอนเที่ยงคืน นักบวชที่ดูท้องฟ้าเองอาจนับต่างไป 1 วัน',
      '9 วันนี้เล่าเรื่องคนคนหนึ่ง เกิดมา จากไป กลายเป็นวิญญาณศักดิ์สิทธิ์ เจอเรื่องยากในชีวิต แล้วตอนท้ายก็ขอคำแนะนำ วันที่ 1 3 5 7 และ 9 ถือว่าดี ส่วนวันอื่นคืออุปสรรค ชื่อและความหมายมาจากงานของแบร์นาร์ โมปัวล์ ที่เก็บข้อมูลในดาโฮเม ซึ่งตอนนี้คือเบนิน ช่วงทศวรรษ 1930',
      'นักบวชที่คนนับถือบอกเขาด้วยว่า ไม่มีใครบอกได้ว่าเด็กจะเป็นอย่างไรจากวันที่เกิด การนับแบบนี้จึงไม่มีคำทำนายวันเกิด',
    ],
  },
}

export function BeninDays() {
  const [lang] = useLang()
  const w = useWords(WORDS)
  const today = todayYmd()
  const n = beninDay(today)
  const day = BENIN_DAYS[n - 1]
  const title = w.day(n, pick(day.name, lang))
  return (
    <div className="small-art" data-ask>
      <p className="small-head">{beninGood(n) ? w.good : w.slow}</p>
      <p className="small muted">{title}</p>
      <h4>{w.suits}</h4>
      <p>{pick(day.suits, lang)}</p>
      {day.own && <p className="small muted">{w.own}</p>}
      <p>{w.means(pick(day.means, lang))}</p>
      <Fold title={w.next}>
        <ul className="small-days">
          {Array.from({ length: 9 }, (_, i) => addDays(today, i + 1)).map((d) => {
            const at = beninDay(d)
            return (
              <li key={d.day}>
                <b>{shortDate(d, lang)}</b> {w.row(pick(BENIN_DAYS[at - 1].name, lang), beninGood(at))}
              </li>
            )
          })}
        </ul>
      </Fold>
      <SmallAbout lines={w.about} sources={BENIN_SOURCES} />
      <AskAi title={title} people={NOBODY} />
    </div>
  )
}
