// Today on the Babylonian list of good days, and what the month suits (ROADMAP J109).
import { useWords } from '../../core/text/t.ts'
import { todayYmd } from '../../core/time/today.ts'
import { shortDate } from '../../i18n/dates.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import type { Person } from '../../people/people.ts'
import { BABYLON_MONTHS, BABYLON_SOURCES, BABYLON_TASKS, babylonianDay, babylonLuck, nextBabylonian } from '../../sections/small/babylon.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { SmallAbout } from './SmallAbout.tsx'
import './small.css'

const NOBODY: readonly Person[] = []
const WORDS = {
  en: {
    head: { good: 'A good day for any plan', midday: 'Good around midday', unlisted: 'Not one of the listed good days', damaged: 'The tablet is damaged here', extra: 'The old lists disagree' },
    note: {
      good: '',
      midday: '',
      unlisted: 'That doesn’t make it a bad day. The tablet lists good days and says nothing about the rest.',
      damaged: 'It has the 14th or the 15th of this month as a good day. The sign is broken, so nobody can tell which.',
      extra: 'This is an extra month, added to keep the year in step with the seasons. Two old tablets differ about its days.',
    },
    day: (n: number, name: string, m: number) => `Today is day ${n} of ${name}, ${m > 12 ? 'an extra month' : `month ${m}`} in the Babylonian year.`,
    edge: 'The month is just changing, so this may be a day out.',
    next: 'The next good days',
    month: (end: string) => `This month suits (until ${end})`,
    about: [
      'The list is on a clay tablet from Nineveh in Assyria, copied from tablets that came from Babylon. A second, from Sippar, has much the same days and differs on some. They were copied from one tradition, so the agreement shows that the list was stable, not that it works.',
      'The tablet calls its days “good to accomplish any plan”. The good months for work on a house and garden are from the same tablets.',
      'A Babylonian month began on the evening the thin new moon was first seen, and the day ran from sunset to sunset. The app works out that evening for Babylon and shows the day that goes with the daytime of today’s date. After sunset the next day has begun. Tested against the published table of more than 1,200 ancient months, it agrees on 94 in 100 and is a day out on the rest.',
      'For today, the app starts the year with the first month to begin at or after the March equinox. That is its own choice. It fits how the Babylonians did it in their last centuries.',
      'The tablets don’t agree about weddings, so those are left out, with everything on birth, death, illness and the courts.',
    ],
  },
  th: {
    head: { good: 'วันดีสำหรับทุกแผน', midday: 'ดีช่วงกลางวัน', unlisted: 'วันนี้ไม่อยู่ในรายชื่อวันดี', damaged: 'แผ่นดินเหนียวชำรุดตรงนี้', extra: 'ตำราเก่าพูดไม่ตรงกัน' },
    note: {
      good: '',
      midday: '',
      unlisted: 'ไม่ได้แปลว่าเป็นวันไม่ดี ตำราจดไว้แค่วันดี ส่วนวันอื่นไม่ได้พูดถึง',
      damaged: 'เดือนนี้มีวันดีที่เป็นวันที่ 14 หรือวันที่ 15 แต่ตัวเลขแตกไป จึงไม่รู้ว่าเป็นวันไหน',
      extra: 'เดือนนี้เป็นเดือนที่เพิ่มเข้ามาให้ปีตรงกับฤดู ตำราเก่า 2 แผ่นให้วันดีไม่เหมือนกัน',
    },
    day: (n: number, name: string, m: number) => `วันนี้เป็นวันที่ ${n} เดือน${name} ซึ่งเป็น${m > 12 ? 'เดือนที่เพิ่มเข้ามา' : `เดือนที่ ${m}`} ของปีแบบบาบิโลน`,
    edge: 'ช่วงนี้กำลังเปลี่ยนเดือนพอดี อาจคลาดไป 1 วัน',
    next: 'วันดีครั้งต่อไป',
    month: (end: string) => `เดือนนี้เหมาะกับ (ถึง ${end})`,
    about: [
      'รายชื่อวันดีอยู่บนแผ่นดินเหนียวจากเมืองนีนะเวห์ในอัสซีเรีย ซึ่งคัดลอกจากแผ่นที่มาจากบาบิโลน อีกแผ่นจากเมืองซิปปาร์มีวันดีคล้ายกัน ต่างกันบางวัน ทั้งสองมาจากตำราสายเดียวกัน ที่ตรงกันจึงบอกได้แค่ว่าคนคัดลอกต่อกันมาอย่างดี ไม่ได้พิสูจน์ว่าแม่น',
      'บนแผ่นดินเหนียวเขียนว่าวันเหล่านี้ “ดีสำหรับทำทุกแผนให้สำเร็จ” ส่วนเดือนที่เหมาะกับงานบ้านงานสวนก็มาจากแผ่นชุดเดียวกัน',
      'เดือนของบาบิโลนเริ่มในเย็นที่เห็นจันทร์เสี้ยวบางๆ ครั้งแรก และวันหนึ่งนับจากพระอาทิตย์ตกถึงพระอาทิตย์ตก แอปคำนวณเย็นนั้นที่เมืองบาบิโลน แล้วแสดงวันที่ตรงกับช่วงกลางวันของวันนี้ หลังพระอาทิตย์ตกถือเป็นวันถัดไปแล้ว แอปลองเทียบกับตารางเดือนสมัยโบราณกว่า 1,200 เดือน ตรงกัน 94 ใน 100 ที่เหลือคลาดไป 1 วัน',
      'แอปเริ่มปีด้วยเดือนแรกที่เริ่มตรงกับหรือหลังวันวสันตวิษุวัต คือวันในเดือนมีนาคมที่กลางวันกับกลางคืนยาวเท่ากัน ข้อนี้แอปเลือกเอง และตรงกับที่ชาวบาบิโลนทำในช่วงร้อยปีท้ายๆ',
      'เรื่องแต่งงานตำราพูดไม่ตรงกันจึงไม่ได้ใส่ไว้ รวมถึงเรื่องการเกิด การจากไป ความเจ็บป่วย และคดีความ',
    ],
  },
}

export function BabylonDays() {
  const [lang] = useLang()
  const w = useWords(WORDS)
  const today = todayYmd()
  const now = babylonianDay(today)
  const luck = babylonLuck(now)
  const title = w.day(now.day, pick(BABYLON_MONTHS[now.month - 1], lang), now.month)
  const tasks = BABYLON_TASKS.filter((t) => t.months.includes(now.month)).map((t) => pick(t.task, lang))
  return (
    <div className="small-art" data-ask>
      <p className="small-head">{w.head[luck]}</p>
      <p className="small muted">
        {title}
        {now.edge && ` ${w.edge}`}
      </p>
      {w.note[luck] && <p>{w.note[luck]}</p>}
      <h4>{w.next}</h4>
      <p>{nextBabylonian(today, 3).map((d) => shortDate(d, lang)).join(' · ')}</p>
      {tasks.length > 0 && (
        <>
          <h4>{w.month(shortDate(now.end, lang))}</h4>
          <ul className="small-days">
            {tasks.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </>
      )}
      <SmallAbout lines={w.about} sources={BABYLON_SOURCES} />
      <AskAi title={title} people={NOBODY} />
    </div>
  )
}
