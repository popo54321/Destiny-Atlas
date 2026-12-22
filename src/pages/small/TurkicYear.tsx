// The Turkic animal year of a birth (ROADMAP J108).
import { pick, useLang } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import type { SmallCardProps } from '../../sections/small/registry.ts'
import { TURKIC_ANIMALS, TURKIC_SOURCES, turkicYear } from '../../sections/small/turkic.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { SmallAbout } from './SmallAbout.tsx'
import './small.css'

const WORDS = {
  en: {
    year: (a: string) => `You were born in the year of the ${a}.`,
    before: 'This year begins on about 21 March, when day and night are equally long. You were born before that, so you belong to the year before, and your animal here may not be the one you know from the Chinese or Thai count.',
    next: (a: string) => `Some of the old books start the year on 1 March. By those you are a ${a}.`,
    about: [
      'Turkic peoples of Central Asia have counted years by twelve animals for well over a thousand years, and Ottoman writers copied and loved these books. The order is the same as in China. The new year is in spring.',
      'The birth lines come from two old handwritten texts, one of them from the 17th century. They speak of everyone born in that year, boys and girls alike.',
      'Some old lines are harsh. Those are left out, and the app takes the kinder text for that animal. The forecasts of war and sickness are left out too.',
    ],
  },
  th: {
    year: (a: string) => `คุณเกิดปี${a}`,
    before: 'ปีของชาวเติร์กเริ่มราววันที่ 21 มีนาคม วันที่กลางวันกับกลางคืนยาวเท่ากัน คุณเกิดก่อนหน้านั้นจึงนับเป็นปีก่อน สัตว์ประจำปีตรงนี้อาจไม่ตรงกับปีนักษัตรไทยหรือจีนที่คุณรู้จัก',
    next: (a: string) => `ตำราเก่าบางเล่มขึ้นปีใหม่ตั้งแต่ 1 มีนาคม ถ้านับแบบนั้นคุณเกิดปี${a}`,
    about: [
      'ชาวเติร์กในเอเชียกลางนับปีด้วยสัตว์ 12 ตัวมานานกว่าพันปี คนเขียนหนังสือสมัยออตโตมันก็ชอบและคัดลอกตำราแบบนี้ไว้หลายเล่ม ลำดับสัตว์เหมือนของจีน แต่ปีใหม่อยู่ในฤดูใบไม้ผลิ',
      'คำทำนายวันเกิดมาจากหนังสือเขียนมือเก่า 2 เล่ม เล่มหนึ่งเขียนในคริสต์ศตวรรษที่ 17 พูดถึงทุกคนที่เกิดปีนั้น ไม่แยกชายหญิง',
      'บางปีตำราเก่าพูดแรง แอปตัดออกและใช้คำจากเล่มที่พูดถึงปีนั้นในทางดี คำทำนายเรื่องสงครามและโรคภัยก็ไม่ได้ใส่ไว้',
    ],
  },
}

export function TurkicYear({ chart }: SmallCardProps) {
  const [lang] = useLang()
  const w = useWords(WORDS)
  const { animal, before, next } = turkicYear(chart.input)
  const me = TURKIC_ANIMALS[animal]
  const called = (i: number) => (lang === 'th' ? TURKIC_ANIMALS[i].name.th : TURKIC_ANIMALS[i].name.en.toLowerCase())
  return (
    <div className="small-art" data-ask>
      <p className="small-head">{pick(me.born, lang)}</p>
      <p className="small muted">{w.year(called(animal))}</p>
      {me.mind && <p>{pick(me.mind, lang)}</p>}
      {before && <p>{w.before}</p>}
      {next !== null && <p>{w.next(called(next))}</p>}
      <SmallAbout lines={w.about} sources={TURKIC_SOURCES} />
      <AskAi title={w.year(called(animal))} />
    </div>
  )
}
