// What to look at when the new moon first shows (ROADMAP J108). It rests on today's date, and on the
// sunset of "Where I live now" when that is set.
import { useLang } from '../../i18n/lang.ts'
import { longDate } from '../../i18n/dates.ts'
import { useWords } from '../../core/text/t.ts'
import { isoOf } from '../../core/time/date.ts'
import { todayYmd } from '../../core/time/today.ts'
import type { Person } from '../../people/people.ts'
import { CRESCENT_SOURCES, firstCrescent } from '../../sections/small/crescent.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { useHomeTown } from '../../shared/homeTown/homeTown.ts'
import { SmallAbout } from './SmallAbout.tsx'
import './small.css'

const NOBODY: readonly Person[] = []
const WORDS = {
  en: {
    title: 'First sight of the new moon',
    tonight: 'Look for the new moon this evening',
    next: (d: string) => `Next chance: around ${d}`,
    where: 'Look low in the west just after the sun has set. The moon is a very thin curve, and cloud or haze can hide it until the next evening.',
    how: 'What to do',
    steps: ['Close your eyes and think of everything you wish for.', 'Open them, and look first at something fresh: water, a green tree or snow.', 'Indoors or on a journey, look at a turquoise stone.'],
    about: [
      'An Iranian woman told this habit to Bess Allen Donaldson, who wrote it down in a book of 1938. Donaldson says people cared about what they saw first with the new moon, because it brought the month’s luck. No source was found on who still does it.',
      'The evening is worked out by the app: the first one when the moon is at least a day past new. It can be a day out, so don’t use it to set the date of any calendar.',
    ],
  },
  th: {
    title: 'เห็นจันทร์เสี้ยวแรก ควรมองอะไร',
    tonight: 'เย็นนี้ลองมองหาจันทร์เสี้ยวแรก',
    next: (d: string) => `ครั้งหน้าราว${d}`,
    where: 'มองต่ำๆ ทางทิศตะวันตกหลังพระอาทิตย์ตกแล้ว จะเห็นเป็นเส้นโค้งบางมาก ถ้ามีเมฆหรือหมอกอาจต้องรอเย็นวันถัดไป',
    how: 'ทำอย่างไร',
    steps: ['หลับตาแล้วนึกถึงทุกอย่างที่อยากได้', 'ลืมตาแล้วมองของที่สดชื่นเป็นอย่างแรก เช่น น้ำ ต้นไม้เขียว หรือหิมะ', 'ถ้าอยู่ในบ้านหรือกำลังเดินทาง ให้มองหินเทอร์ควอยซ์แทน'],
    about: [
      'ผู้หญิงอิหร่านคนหนึ่งเล่าเรื่องนี้ให้เบสส์ อัลเลน โดนัลด์สันฟัง และเธอเขียนไว้ในหนังสือ ค.ศ. 1938 ในหนังสือบอกว่าคนที่นั่นใส่ใจว่าเห็นอะไรเป็นอย่างแรกพร้อมจันทร์เสี้ยว เพราะเชื่อว่าจะนำโชคมาทั้งเดือน ยังไม่พบแหล่งที่บอกว่าตอนนี้ใครยังทำอยู่บ้าง',
      'แอปคำนวณวันเอง โดยใช้เย็นแรกที่ดวงจันทร์ผ่านคืนเดือนมืดมาแล้วอย่างน้อย 1 วัน อาจคลาดไป 1 วัน จึงไม่ควรใช้กำหนดวันในปฏิทินใดๆ',
    ],
  },
}

export function NewMoonSight() {
  const [lang] = useLang()
  const w = useWords(WORDS)
  const home = useHomeTown()
  const today = todayYmd()
  const day = firstCrescent(today, home?.on ? home : null)
  return (
    <div className="small-art" data-ask>
      <p className="small-head">{isoOf(day) === isoOf(today) ? w.tonight : w.next(longDate(day, lang))}</p>
      <p>{w.where}</p>
      <h4>{w.how}</h4>
      <ol>
        {w.steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      <SmallAbout lines={w.about} sources={CRESCENT_SOURCES} />
      <AskAi title={w.title} people={NOBODY} />
    </div>
  )
}
