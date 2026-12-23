// The eight Mongolian seats (ROADMAP J60), on Short readings and, with the Tibetan art chosen, on Year ahead.
import { useState } from 'react'
import type { Count } from '../../core/tibetan/seat.ts'
import { useWords } from '../../core/text/t.ts'
import { shortDate } from '../../i18n/dates.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { MONGOLIAN_SEATS, MONGOLIAN_SOURCES, mongolianYear } from '../../sections/small/mongolianSeat.ts'
import type { SmallCardProps } from '../../sections/small/registry.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { CountButtons } from '../../shared/seat/CountButtons.tsx'
import { COUNT_WORDS, SEAT_NAMES } from '../../shared/seat/countWords.ts'
import { SmallAbout } from './SmallAbout.tsx'
import './small.css'

const WORDS = {
  en: {
    head: (s: string) => `Your seat this year: ${s}`,
    from: (count: string, age: number, a: string, b: string) => `${count} · you are ${age} with the birth year counted as 1 · ${a} to ${b}`,
    shared: 'Six of the eight seats share this advice.',
    custom: 'Around Tsagaan Sar, the Mongolian New Year, some Mongolians look up which of eight seats they sit in for the year. The custom is Mongolian Buddhist and uses the same eight signs as Tibet. No seat is lucky or unlucky.',
    differs: 'The Tibetan art may give you another sign, because the two New Years can fall on different days.',
    outside: 'The Mongolian dates here cover births from 1900 to 2049.',
    about: [
      'We have put the advice in our own gentle words. The original asks for Buddhist prayers, which we leave to Mongolian temples.',
      'Families also look up which way to take the first steps of the new year (мөр гаргах). Our source prints the way for one seat only, so the card leaves it out.',
      'The seat goes round by age, counted as in Tibet. Changing it on the day of Tsagaan Sar is the app’s own choice. The government of Mongolia confirms that date each year, and it can move by a day.',
      'No Mongolian reader has checked this card.',
    ],
  },
  th: {
    head: (s: string) => `ที่นั่งของคุณปีนี้: ${s}`,
    from: (count: string, age: number, a: string, b: string) => `${count} · อายุ ${age} โดยนับปีเกิดเป็น 1 · ${a} ถึง ${b}`,
    shared: 'ที่นั่งหกในแปดที่ใช้คำแนะนำเดียวกัน',
    custom: 'ช่วงปีใหม่มองโกเลีย คนมองโกเลียบางส่วนจะดูว่าปีนี้ตัวเองอยู่ที่นั่งไหนในแปดที่ เป็นธรรมเนียมของชาวพุทธในมองโกเลีย ใช้สัญลักษณ์แปดอย่างชุดเดียวกับทิเบต ไม่มีที่นั่งไหนโชคดีหรือโชคร้ายกว่ากัน',
    differs: 'ศาสตร์ทิเบตอาจให้สัญลักษณ์อื่นกับคุณ เพราะวันปีใหม่ของสองที่ไม่ตรงกันทุกปี',
    outside: 'วันที่แบบมองโกเลียในแอปมีเฉพาะคนที่เกิด ค.ศ. 1900 ถึง 2049',
    about: [
      'คำแนะนำแอปเขียนใหม่ให้อ่านสบายขึ้น ต้นฉบับมีบทสวดด้วย ซึ่งเป็นเรื่องของวัดในมองโกเลีย แอปจึงไม่ได้ใส่ไว้',
      'แต่ละบ้านยังดูด้วยว่าก้าวแรกของปีควรเดินไปทางไหน แหล่งที่แอปใช้บอกทิศไว้แค่ที่นั่งเดียว จึงไม่ได้ใส่ไว้ตรงนี้',
      'ที่นั่งวนไปตามอายุ นับแบบเดียวกับทิเบต แอปเลือกให้เปลี่ยนในวันปีใหม่มองโกเลียเอง รัฐบาลมองโกเลียยืนยันวันนั้นทุกปี อาจเลื่อนได้ 1 วัน',
      'ยังไม่มีคนมองโกเลียตรวจทานหน้านี้',
    ],
  },
}

export function MongolianSeat({ chart }: SmallCardProps) {
  const [lang] = useLang()
  const w = useWords(WORDS)
  const names = pick(SEAT_NAMES, lang)
  const [count, setCount] = useState<Count>(chart.input.gender === 'female' ? 'woman' : 'man')
  const y = mongolianYear(chart)
  if (!y) return <p>{w.outside}</p>
  const seat = y.seat[count]
  const s = MONGOLIAN_SEATS[seat]
  return (
    <div className="small-art" data-ask>
      <p className="small-head">{w.head(names[seat])}</p>
      <p className="small muted">
        {s.local} · {w.from(pick(COUNT_WORDS, lang)[count], y.age, shortDate(y.from, lang), shortDate(y.to, lang))}
      </p>
      <p>
        {pick(s.advice, lang)} {s.shared && <span className="small muted">{w.shared}</span>}
      </p>
      <CountButtons count={count} onChange={setCount} />
      <p>{w.custom}</p>
      {y.tibetanDiffers && <p className="small">{w.differs}</p>}
      <SmallAbout lines={w.about} sources={MONGOLIAN_SOURCES} />
      <AskAi title={w.head(names[seat])} />
    </div>
  )
}
