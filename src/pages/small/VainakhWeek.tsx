// Whose day today is in the older belief of the Chechens and Ingush (ROADMAP J108).
import { pick, useLang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import { todayYmd } from '../../core/time/today.ts'
import type { Person } from '../../people/people.ts'
import { weekdayOf } from '../../sections/small/weekday.ts'
import { VAINAKH_DAYS, VAINAKH_SOURCES } from '../../sections/small/vainakh.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { Fold } from '../../shared/answer/Fold.tsx'
import { SmallAbout } from './SmallAbout.tsx'
import './small.css'

const NOBODY: readonly Person[] = []
const WEEK = [1, 2, 3, 4, 5, 6, 0]
const WORDS = {
  en: {
    days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    title: (d: string) => `${d} in the older Chechen and Ingush week`,
    today: (d: string) => `Today is ${d}.`,
    none: 'No old line for today',
    next: (d: string, line: string) => `The next is ${d}: ${line}.`,
    noCustom: 'The book doesn’t say what people did on it.',
    all: 'The whole week',
    lower: (s: string) => s.charAt(0).toLowerCase() + s.slice(1),
    about: [
      'The Chechens and Ingush are neighbours in the mountains of the North Caucasus. This is their older belief, as the researcher B. Dalgat wrote it down and Z. A. Madaeva told it again in 1980 in her study of the years around 1900. It doesn’t speak for what people there believe today.',
      'It rests on this one record. Two days have no line here, and nothing was put in to fill them.',
      'As in Thailand, a day of the week belongs to someone or something.',
    ],
  },
  th: {
    days: ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์'],
    title: (d: string) => `วัน${d}ในความเชื่อเก่าของชาวเชเชนและอินกุช`,
    today: (d: string) => `วันนี้วัน${d}`,
    none: 'วันนี้ไม่มีเรื่องเล่าเก่า',
    next: (d: string, line: string) => `วันถัดไปที่มีคือวัน${d} ${line}`,
    noCustom: 'หนังสือไม่ได้บอกว่าคนทำอะไรกันในวันนี้',
    all: 'ดูทั้งสัปดาห์',
    lower: (s: string) => s,
    about: [
      'ชาวเชเชนและชาวอินกุชเป็นเพื่อนบ้านกันในเทือกเขาคอเคซัสเหนือ นี่เป็นความเชื่อเก่าที่นักวิจัยชื่อ บ. ดัลกัต จดไว้ และ ซ. อา. มาดาเยวา เล่าต่อเมื่อ ค.ศ. 1980 ในงานศึกษาช่วงราว ค.ศ. 1900 ไม่ได้บอกว่าคนที่นั่นตอนนี้เชื่ออะไร',
      'ข้อมูลมาจากบันทึกนี้ที่เดียว มี 2 วันที่ไม่มีเรื่องเล่า และแอปไม่ได้แต่งเติมให้',
      'คล้ายกับไทยตรงที่วันในสัปดาห์มีเจ้าของประจำวัน',
    ],
  },
}

export function VainakhWeek() {
  const [lang] = useLang()
  const w = useWords(WORDS)
  const n = weekdayOf(todayYmd())
  const now = VAINAKH_DAYS[n]
  let next = (n + 1) % 7
  while (!VAINAKH_DAYS[next]) next = (next + 1) % 7
  return (
    <div className="small-art" data-ask>
      <p className="small-head">{now ? pick(now.whose, lang) : w.none}</p>
      <p className="small muted">{w.today(w.days[n])}</p>
      <p>{now ? (now.custom ? pick(now.custom, lang) : w.noCustom) : w.next(w.days[next], w.lower(pick(VAINAKH_DAYS[next]!.whose, lang)))}</p>
      <Fold title={w.all}>
        <ul className="small-days">
          {WEEK.filter((d) => VAINAKH_DAYS[d]).map((d) => (
            <li key={d}>
              <b>{w.days[d]}</b> {pick(VAINAKH_DAYS[d]!.whose, lang)}
            </li>
          ))}
        </ul>
      </Fold>
      <SmallAbout lines={w.about} sources={VAINAKH_SOURCES} />
      <AskAi title={w.title(w.days[n])} people={NOBODY} />
    </div>
  )
}
