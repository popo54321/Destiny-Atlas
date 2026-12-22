// Someone's birth day in the Aztec day count (ROADMAP J109), and the better day families waited for.
import { pick, useLang, type Lang } from '../../i18n/lang.ts'
import { shortDate } from '../../i18n/dates.ts'
import { useWords } from '../../core/text/t.ts'
import { todayYmd } from '../../core/time/today.ts'
import { AZTEC_SIGNS, AZTEC_SOURCES, aztecDay, aztecReading, MIQUIZTLI, type AztecDay as Day } from '../../sections/small/aztec.ts'
import type { SmallCardProps } from '../../sections/small/registry.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { SmallAbout } from './SmallAbout.tsx'
import './small.css'

const WORDS = {
  en: {
    head: { good: 'A lucky day to be born', wait: 'A day families put right by waiting', mixed: 'A day that can go either way', disputed: 'The old book doesn’t agree about this day', silent: 'The old book doesn’t say if this day is lucky' },
    day: (name: string) => `You were born on ${name} in the Aztec day count.`,
    better: (n: number, name: string, date: string) => `Families would wait ${n === 1 ? 'one day' : `${n} days`} and bathe and name the child on ${name}, a lucky day. That was thought to put things right. For you it was ${date}.`,
    none: 'There is no better day left in this group. The book’s own answer is that a careful, hard-working person does well anyway.',
    group: 'What the book says of your group of days',
    name: 'Miquiztli means “death”. It is only a name in the count, like the name of a month, and not a forecast.',
    today: (name: string) => `Today is ${name}.`,
    living: 'The Nahua, the people of this count, live in Mexico today. Some groups keep another count, so their day for you may differ.',
    about: [
      'The Aztecs of central Mexico and other Nahua peoples counted days in a round of 260. A number from 1 to 13 goes with one of twenty names, so the days fall into twenty groups of thirteen.',
      'The rules come from a book that Nahua authors wrote with the Spaniard Bernardino de Sahagún and finished in about 1577. It has a Nahuatl text and a Spanish one, and they don’t always agree. An older account from the town of Tepepulco gives each group of thirteen one verdict. It agrees on most groups and differs on a few.',
      'How the count lines up with our calendar is not settled. The app uses the match most historians use, by Alfonso Caso: the day the Aztec capital fell, 13 August 1521, was 1 Coatl. A note in the Tepepulco account, dated September 1560, doesn’t fit it, and other scholars have proposed other matches.',
      'The book doesn’t say when a day began. The app changes the day at midnight.',
      'The book is harsh about some days. Its lines on early death, illness, theft and sorcery are left out. No Nahua reader has checked this card yet.',
    ],
  },
  th: {
    head: { good: 'เกิดในวันดี', wait: 'วันที่พ่อแม่รอวันดีให้ลูก', mixed: 'วันที่เป็นได้ทั้งสองทาง', disputed: 'ตำราเก่าพูดถึงวันนี้ไม่ตรงกัน', silent: 'ตำราเก่าไม่ได้บอกว่าวันนี้ดีหรือไม่' },
    day: (name: string) => `ตามการนับวันของชาวแอซเท็ก คุณเกิดวัน ${name}`,
    better: (n: number, name: string, date: string) => `พ่อแม่จะรอ ${n} วัน แล้วอาบน้ำและตั้งชื่อให้ลูกในวัน ${name} ซึ่งเป็นวันดี เชื่อกันว่าทำแบบนี้แล้วทุกอย่างจะดีขึ้น สำหรับคุณคือ ${date}`,
    none: 'ในกลุ่มนี้ไม่มีวันที่ดีกว่าให้รอแล้ว ตำราว่าคนที่ขยันและรอบคอบก็ไปได้ดีอยู่ดี',
    group: 'ตำราพูดถึงกลุ่มวันของคุณว่า',
    name: 'มิกิซตลีแปลว่า “ความตาย” แต่เป็นแค่ชื่อวัน เหมือนชื่อเดือน ไม่ได้ทำนายอะไร',
    today: (name: string) => `วันนี้เป็นวัน ${name}`,
    living: 'ชาวนาวาเจ้าของการนับวันแบบนี้ยังอยู่ในเม็กซิโกทุกวันนี้ บางกลุ่มนับไม่เหมือนกัน วันของคุณตามวิธีของเขาจึงอาจเป็นวันอื่น',
    about: [
      'ชาวแอซเท็กในเม็กซิโกตอนกลางและชาวนาวากลุ่มอื่นนับวันเป็นรอบ รอบละ 260 วัน แต่ละวันมีเลข 1 ถึง 13 คู่กับชื่อหนึ่งใน 20 ชื่อ จึงแบ่งได้ 20 กลุ่ม กลุ่มละ 13 วัน',
      'กฎมาจากหนังสือที่นักเขียนชาวนาวาเขียนร่วมกับเบร์นาร์ดีโน เด ซาอากุน ชาวสเปน เสร็จราว ค.ศ. 1577 มีทั้งฉบับภาษานาวาตล์และภาษาสเปน ซึ่งบางวันพูดไม่ตรงกัน ยังมีตำราที่เก่ากว่าจากเมืองเตเปปุลโก บอกผลรวมของแต่ละกลุ่ม ส่วนใหญ่ตรงกัน ต่างกันไม่กี่กลุ่ม',
      'วันเหล่านี้ตรงกับวันไหนในปฏิทินของเรายังไม่มีข้อสรุป แอปใช้วิธีเทียบของอัลฟอนโซ กาโซ ที่นักประวัติศาสตร์ส่วนใหญ่ใช้ คือวันที่เมืองหลวงของแอซเท็กแตก 13 สิงหาคม ค.ศ. 1521 เป็นวัน 1 โกอัตล์ แต่บันทึกในตำราเตเปปุลโกที่ลงวันที่เดือนกันยายน ค.ศ. 1560 ไม่ตรงกับวิธีนี้ และนักวิชาการบางคนเสนอวิธีเทียบแบบอื่น',
      'ตำราไม่ได้บอกว่าวันใหม่เริ่มเมื่อไร แอปเปลี่ยนวันตอนเที่ยงคืน',
      'ตำราพูดถึงบางวันแรงมาก เรื่องอายุสั้น ความเจ็บป่วย การลักขโมย และเวทมนตร์ไม่ได้ใส่ไว้ และยังไม่มีชาวนาวามาช่วยตรวจหน้านี้',
    ],
  },
}

const nameOf = ({ number, sign }: Day, lang: Lang) => {
  const { name, means } = AZTEC_SIGNS[sign]
  return `${number} ${pick(name, lang)}${means ? ` (${pick(means, lang)})` : ''}`
}

export function AztecDay({ birth }: SmallCardProps) {
  const [lang] = useLang()
  const w = useWords(WORDS)
  const { day, group, luck, better } = aztecReading(birth)
  const now = aztecDay(todayYmd())
  const named = [day.sign, better?.day.sign, now.sign].includes(MIQUIZTLI)
  return (
    <div className="small-art" data-ask>
      <p className="small-head">{w.head[luck]}</p>
      <p className="small muted">{w.day(nameOf(day, lang))}</p>
      {better ? <p>{w.better(better.wait, nameOf(better.day, lang), shortDate(better.date, lang))}</p> : luck === 'wait' && <p>{w.none}</p>}
      <h4>{w.group}</h4>
      <p>{pick(group.says, lang)}</p>
      <p>{w.today(nameOf(now, lang))}</p>
      {named && <p className="small muted">{w.name}</p>}
      <p className="small muted">{w.living}</p>
      <SmallAbout lines={w.about} sources={AZTEC_SOURCES} />
      <AskAi title={w.day(nameOf(day, lang))} />
    </div>
  )
}
