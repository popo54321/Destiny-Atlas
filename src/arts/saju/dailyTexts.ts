// The words of the Korean daily reading (ROADMAP J88), English and Thai side by side. What each of the
// ten kinds of day is about follows docs/world-2026/core/korean.md, rule 2; the sentences are ours.
// None says "today", so they hold for tomorrow and the week as well.
import type { Element, TenGod } from '../../core/ganzhi/index.ts'
import type { Tr } from '../../i18n/lang.ts'
import { ELEMENT_NAME } from '../bazi/lucky.ts'
import type { Structure } from '../bazi/strength.ts'
import type { DailyArea } from '../daily.types.ts'

const t = (en: string, th: string): Tr => ({ en, th })

export interface DayKind {
  /** What the day is about. */
  about: Tr
  /** What to do on it, two ways to say it: one for each time the kind comes round, ten days apart. */
  good: readonly [Tr, Tr]
  /** What still suits it when the day asks for care, or is one to leave big things alone. */
  small: Tr
}

export const DAY_KIND: Record<TenGod, DayKind> = {
  比肩: {
    about: t('It is about you and people like you, and things go better done together.', 'เด่นเรื่องคุณกับคนที่คล้ายกัน ทำด้วยกันแล้วไปได้ดีกว่า'),
    good: [t('Work side by side with someone, or ask a friend for help.', 'ทำงานคู่กับใครสักคน หรือขอให้เพื่อนช่วย'), t('Compare notes with someone who does the same work.', 'คุยแลกเปลี่ยนกับคนที่ทำงานแบบเดียวกัน')],
    small: t('Do your own part, without making it a contest.', 'ทำส่วนของคุณให้ดี ไม่ต้องแข่งกับใคร'),
  },
  劫财: {
    about: t('You may be bolder than usual, and money slips away easily.', 'คุณอาจใจกล้ากว่าปกติ ส่วนเงินออกง่าย'),
    good: [t('Go for the thing others hesitate over.', 'ลงมือกับเรื่องที่คนอื่นยังลังเล'), t('Try something that takes a little nerve.', 'ลองทำเรื่องที่ต้องใช้ความกล้าสักหน่อย')],
    small: t('Small plans of your own. Keep your wallet shut, and put off lending.', 'ทำเรื่องเล็กๆ ของตัวเอง เก็บเงินไว้ก่อน และยังไม่ต้องให้ใครยืม'),
  },
  食神: {
    about: t('It suits making things, good food and steady work.', 'เหมาะกับการลงมือทำอะไรสักอย่าง กินของอร่อย และทำงานไปเรื่อยๆ'),
    good: [t('Make something: cook, or finish a draft.', 'ทำอะไรให้เสร็จสักอย่าง เช่น ทำกับข้าว หรือเขียนงานที่ค้างไว้'), t('Do what you are good at, and take your time over it.', 'ทำสิ่งที่ถนัด ไม่ต้องเร่ง')],
    small: t('Enjoy yourself, but finish one thing.', 'ทำอะไรที่ชอบ แต่ให้จบสักเรื่อง'),
  },
  伤官: {
    about: t('New ideas come easily, and words can come out sharp.', 'ไอเดียใหม่ๆ มาง่าย แต่คำพูดอาจแรงไปหน่อย'),
    good: [t('Pitch an idea, perform, or post something you made.', 'เสนอไอเดีย ขึ้นแสดง หรือโพสต์ผลงาน'), t('Say what you think could be done better, and how.', 'บอกว่าเรื่องไหนน่าจะทำได้ดีกว่านี้ และทำยังไง')],
    small: t('Note your ideas down, and read a message twice before you send it.', 'จดไอเดียเก็บไว้ ส่วนข้อความให้อ่านทวนก่อนส่ง'),
  },
  偏财: {
    about: t('There may be chances: a deal, a short trip or someone new.', 'อาจมีคนชวนไปไหน ได้เจอคนใหม่ หรือมีเรื่องซื้อขายเข้ามา'),
    good: [t('Say yes to an invitation.', 'มีใครชวนก็ตอบรับ'), t('See a customer, or go somewhere you haven’t been.', 'ไปหาลูกค้า หรือไปที่ที่ยังไม่เคยไป')],
    small: t('Go and look, and ask the price before you agree to anything.', 'ไปดูไปฟังได้ แต่ถามราคาก่อนตกลงอะไร'),
  },
  正财: {
    about: t('It is about steady money: pay, saving and chores.', 'เด่นเรื่องเงินที่ได้ประจำ การเก็บเงิน และงานบ้าน'),
    good: [t('Sort out your bills, or ask about your pay.', 'จัดการบิล หรือคุยเรื่องค่าจ้าง'), t('Put some money aside, then finish the chores.', 'แบ่งเงินเก็บ แล้วทำงานบ้านให้เสร็จ')],
    small: t('Everyday shopping, if you stick to the list.', 'ซื้อของใช้ตามที่จดไว้ก็พอ'),
  },
  七杀: {
    about: t('There may be pressure, such as a hard task or a deadline.', 'อาจมีเรื่องกดดัน เช่น งานยากหรืองานที่ต้องส่งให้ทัน'),
    good: [t('Do the hardest job first.', 'ทำงานที่ยากที่สุดก่อน'), t('Deal with the thing you have been putting off.', 'จัดการเรื่องที่ผัดมาหลายวันให้จบ')],
    small: t('Do less than you planned, and rest early.', 'ทำให้น้อยกว่าที่ตั้งใจไว้ แล้วพักเร็วหน่อย'),
  },
  正官: {
    about: t('It is about duty and rules, and people notice how you do things.', 'เด่นเรื่องหน้าที่และกฎระเบียบ คนมักสังเกตว่าคุณทำอะไรยังไง'),
    good: [t('Talk to your boss, or hand in your forms.', 'คุยกับหัวหน้า หรือยื่นเอกสาร'), t('Finish what you promised, and give it to whoever is waiting.', 'ทำเรื่องที่รับปากไว้ให้เสร็จ แล้วส่งให้คนที่รออยู่')],
    small: t('Be on time and follow the rules.', 'ไปให้ตรงเวลา และทำตามกฎ'),
  },
  偏印: {
    about: t('Your hunches are quick, and time alone suits you.', 'สัญชาตญาณของคุณไวกว่าปกติ อยู่คนเดียวแล้วสบายใจ'),
    good: [t('Look into something properly, or learn an unusual skill.', 'ค้นเรื่องที่สนใจให้ลึก หรือหัดทำอะไรแปลกใหม่'), t('Take an hour alone to think something through.', 'หาเวลาอยู่คนเดียวสักชั่วโมง คิดเรื่องที่ค้างใจ')],
    small: t('Read up on it, and check a hunch against the facts.', 'หาข้อมูลไว้ก่อน สังหรณ์ใจเรื่องไหนให้เช็กก่อนเชื่อ'),
  },
  正印: {
    about: t('It suits learning and paperwork, and someone may look after you.', 'เหมาะกับการเรียนและงานเอกสาร และอาจมีคนคอยดูแล'),
    good: [t('Ask for help, study, or get your papers done.', 'ขอให้คนช่วย อ่านหนังสือ หรือทำเอกสารให้เรียบร้อย'), t('Visit someone older who is fond of you.', 'ไปหาผู้ใหญ่ที่เอ็นดูคุณ')],
    small: t('Study or tidy your papers. You needn’t wait for permission to begin.', 'อ่านหนังสือหรือจัดเอกสาร เริ่มได้เลยไม่ต้องรอใครบอก'),
  },
}

/** How the day's animal meets the one of the birth day, the sign for home and the person closest to you. */
export type Meeting = 'combine' | 'trine' | 'clash' | 'wonjin' | 'same'
export const MEETING: Record<Meeting, Tr> = {
  combine: t('Someone close is easy to talk to.', 'คนใกล้ตัวคุยง่าย'),
  trine: t('Things done as a team go well.', 'ทำอะไรเป็นทีมจะไปได้ดี'),
  clash: t('Plans may move, so leave spare time.', 'แผนอาจเปลี่ยน เผื่อเวลาไว้หน่อย'),
  wonjin: t('Small things may annoy you, so let one go.', 'เรื่องเล็กๆ อาจกวนใจ ปล่อยผ่านไปบ้าง'),
  same: t('It is a day very like you, so take a break from your usual habits.', 'เป็นวันที่คล้ายตัวคุณมาก ลองทำอะไรต่างจากเดิมดูบ้าง'),
}
const MEETS: Record<Exclude<Meeting, 'same'>, Tr> = {
  combine: t('get on well', 'ถูกกัน'),
  trine: t('get on well', 'ถูกกัน'),
  clash: t('pull against each other', 'ไม่ลงรอยกัน'),
  wonjin: t('get on each other’s nerves', 'ชอบขัดใจกัน'),
}

/** What each of the five sides of a chart stands for. */
const SIDE: Record<Structure, Tr> = {
  Companion: t('you yourself and people like you', 'ตัวคุณเองและคนที่คล้ายกัน'),
  Output: t('what you make and say', 'สิ่งที่คุณทำและพูดออกมา'),
  Wealth: t('money', 'เรื่องเงิน'),
  Influence: t('duty, rules and pressure', 'หน้าที่ กฎระเบียบ และแรงกดดัน'),
  Resource: t('learning and people who back you', 'การเรียนรู้และคนที่คอยช่วย'),
}
const AREA: Record<DailyArea, Tr> = { money: t('money', 'เรื่องเงิน'), work: t('work', 'เรื่องงาน'), love: t('love', 'เรื่องความรัก') }

export type Lean = 1 | 0 | -1
export const SAY = {
  because: (e: Element, side: Structure): Tr => t(`Because it is a ${ELEMENT_NAME[e].en} day, and in your chart ${ELEMENT_NAME[e].en} stands for ${SIDE[side].en}.`, `เพราะเป็นวันธาตุ${ELEMENT_NAME[e].th} ซึ่งในดวงของคุณหมายถึง${SIDE[side].th}`),
  mark: (lean: Lean): Tr =>
    lean > 0
      ? t('The day’s elements suit your chart.', 'ธาตุของวันถูกกับดวงของคุณ')
      : lean < 0
        ? t('The day’s elements don’t suit your chart, so keep things simple.', 'ธาตุของวันไม่ค่อยถูกกับดวงของคุณ ทำเรื่องง่ายๆ ไว้ก่อน')
        : t('The day’s elements neither help nor hinder you much.', 'ธาตุของวันไม่ได้ช่วยหรือขัดกับดวงของคุณมากนัก'),
  area: (a: DailyArea, lean: Lean): Tr =>
    lean > 0
      ? t(`The day touches on ${AREA[a].en} for you, and its elements help.`, `วันแบบนี้เกี่ยวกับ${AREA[a].th}ของคุณ และธาตุของวันช่วยหนุน`)
      : lean < 0
        ? t(`The day touches on ${AREA[a].en} for you, and its elements work against it.`, `วันแบบนี้เกี่ยวกับ${AREA[a].th}ของคุณ แต่ธาตุของวันไม่ช่วย จึงควรระวัง`)
        : t(`The day touches on ${AREA[a].en} for you, and its elements neither help nor hinder.`, `วันแบบนี้เกี่ยวกับ${AREA[a].th}ของคุณ ส่วนธาตุของวันเป็นกลางๆ`),
  rivals: t('On this kind of day money tends to be shared out or spent.', 'วันแบบนี้เงินมักต้องแบ่งหรือใช้ออกไป'),
  meets: (kind: Exclude<Meeting, 'same'>, day: Tr, mine: Tr): Tr =>
    t(`The day’s animal, the ${day.en}, and the ${mine.en} of your birth day ${MEETS[kind].en}. That animal stands for home and the person closest to you.`, `นักษัตรของวันคือ${day.th} กับนักษัตรวันเกิดของคุณคือ${mine.th} ${MEETS[kind].th} นักษัตรวันเกิดหมายถึงบ้านและคนที่ใกล้ตัวที่สุด`),
}

export const HOW = {
  term: (pillar: string, god: string): Tr => t(`일진 ${pillar} · ${god}.`, `일진 ${pillar} · ${god}`),
  rules: t(
    'Every day has two signs in the Korean calendar. The first, set against the day you were born, says what the day is about. The elements that balance your chart say whether it helps. The second is the day’s animal, set against the animal of your birth day. What the ten kinds of day mean comes from Korean Saju. Turning that into three rows is Holy Moo’s own way.',
    'ปฏิทินเกาหลีให้แต่ละวันมีสัญลักษณ์สองตัว ตัวแรกเทียบกับวันเกิดของคุณ จะรู้ว่าวันนั้นเด่นเรื่องอะไร แล้วดูว่าธาตุของวันเป็นธาตุที่ช่วยดวงคุณไหม ตัวที่สองเป็นนักษัตรของวัน เทียบกับนักษัตรวันเกิด ความหมายของวันทั้งสิบแบบมาจากตำราซาจูของเกาหลี ส่วนการสรุปออกมาเป็น 3 เรื่อง แอปคิดวิธีขึ้นเอง',
  ),
  noTime: t('With no birth time, the elements that help you are worked out without your birth hour.', 'ยังไม่มีเวลาเกิด จึงหาธาตุที่ช่วยคุณโดยไม่มียามเกิด'),
}
