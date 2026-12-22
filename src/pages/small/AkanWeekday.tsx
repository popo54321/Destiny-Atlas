// The Akan birth weekday (ROADMAP J108): traits only, no names (Po's rule).
import { pick, useLang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import { AKAN_DAYS, AKAN_SOURCES } from '../../sections/small/akan.ts'
import type { SmallCardProps } from '../../sections/small/registry.ts'
import { weekdayOf } from '../../sections/small/weekday.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { SmallAbout } from './SmallAbout.tsx'
import './small.css'

const WORDS = {
  en: {
    days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    born: (d: string) => `You were born on a ${d}.`,
    test: 'Something to watch',
    nzema: 'Writers don’t agree on every day. The Nzema, who live nearby, say no birthday is luckier than another.',
    names: 'In Ghana many people are also given a name for the day they were born. It isn’t shown here.',
    about: [
      'The Akan are peoples of southern Ghana and Côte d’Ivoire, among them the Asante, Fante and Bono. In their belief, people born on the same day of the week share a nature and the same tests in life.',
      'The lines are in the app’s own words. Most follow the historian Kwasi Konadu; Tuesday’s friendliness comes from Kofi Agyekum and Samuel Gyasi Obeng. These writers draw on one another. An older, separate record exists only for calm Mondays and forceful Wednesdays.',
      'A few sharp words in the books are softened, on every day alike.',
    ],
  },
  th: {
    days: ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์'],
    born: (d: string) => `คุณเกิดวัน${d}`,
    test: 'ข้อที่ต้องระวัง',
    nzema: 'บางวันคนเขียนตำราพูดไม่ตรงกัน ส่วนชาวเอ็นเซมาที่อยู่ใกล้กันบอกว่าไม่มีวันเกิดไหนโชคดีกว่าวันไหน',
    names: 'ในกานา หลายคนยังได้ชื่อตามวันที่เกิดด้วย แอปไม่ได้แสดงชื่อไว้ตรงนี้',
    about: [
      'ชาวอาคันอยู่ทางใต้ของกานาและในโกตดิวัวร์ มีหลายกลุ่ม เช่น อาซันตี ฟันเต และโบโน เชื่อกันว่าคนที่เกิดวันเดียวกันในสัปดาห์มีนิสัยคล้ายกัน และเจอบททดสอบในชีวิตคล้ายกัน',
      'แอปเรียบเรียงคำทำนายเอง ส่วนใหญ่ตามควาซี โคนาดู นักประวัติศาสตร์ เรื่องความเป็นมิตรของคนเกิดวันอังคารมาจากโคฟี อาเจกุม และซามูเอล จาซี โอเบง ทั้งสามคนอ้างอิงงานกัน บันทึกเก่าที่แยกออกไปต่างหากมีแค่วันจันทร์ที่ใจเย็น และวันพุธที่แรง',
      'คำที่แรงในหนังสือแอปปรับให้เบาลงเท่ากันทุกวัน',
    ],
  },
}

export function AkanWeekday({ birth }: SmallCardProps) {
  const [lang] = useLang()
  const w = useWords(WORDS)
  const n = weekdayOf(birth)
  const day = AKAN_DAYS[n]
  return (
    <div className="small-art" data-ask>
      <p className="small-head">{pick(day.head, lang)}</p>
      <p className="small muted">{w.born(w.days[n])}</p>
      <p>{pick(day.kind, lang)}</p>
      <h4>{w.test}</h4>
      <p>{pick(day.test, lang)}</p>
      <p className="small muted">{w.nzema}</p>
      <p className="small muted">{w.names}</p>
      <SmallAbout lines={w.about} sources={AKAN_SOURCES} />
      <AskAi title={w.born(w.days[n])} />
    </div>
  )
}
