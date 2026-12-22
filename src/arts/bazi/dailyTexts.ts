// The words of Bazi's daily reading (ROADMAP J83), English and Thai side by side. What the five sides
// and the stars stand for is in the reading's own words (plain.ts, stars.ts); the sentences are ours.
// None says "today", so they hold for tomorrow and the week as well.
import { STEM_INFO, type Branch, type Element, type Stem, type TenGod } from '../../core/ganzhi/index.ts'
import type { Tr } from '../../i18n/lang.ts'
import type { DailyArea } from '../daily.types.ts'
import type { Structure } from './strength.ts'
import { BAZI_WORDS } from './words.ts'

const t = (en: string, th: string): Tr => ({ en, th })
type Three = readonly [Tr, Tr, Tr]

/** The day by the side of life its stem brings, for a chart that side helps and for one it costs. */
export const SIDE_DAY: Record<Structure, { helps: Three; costs: Three }> = {
  Companion: {
    helps: [
      t('Friends are on your side, so ask one of them along.', 'เพื่อนอยู่ข้างคุณ ชวนสักคนมาทำด้วยกัน'),
      t('You feel sure of yourself. Do things your own way.', 'มั่นใจในตัวเองได้ อยากทำแบบไหนก็ทำแบบนั้น'),
      t('Work done together goes further than work done alone.', 'งานที่ช่วยกันทำไปได้ไกลกว่างานที่ทำคนเดียว'),
    ],
    costs: [
      t('Several people may want the same thing. Let the small ones go.', 'อาจมีหลายคนอยากได้อย่างเดียวกัน เรื่องเล็กยอมได้ก็ยอม'),
      t('Talk about who pays before you go out together.', 'จะไปไหนด้วยกัน ตกลงเรื่องค่าใช้จ่ายกันก่อน'),
      t('Friends may ask a lot of you. Help as far as you can, and no further.', 'เพื่อนอาจขอให้ช่วยหลายเรื่อง ช่วยเท่าที่ไหว'),
    ],
  },
  Output: {
    helps: [
      t('Ideas come easily. Write them down or tell someone.', 'ไอเดียมาง่าย จดไว้หรือเล่าให้ใครฟัง'),
      t('People like what you make. Show it.', 'คนชอบสิ่งที่คุณทำ เอาออกมาให้ดูได้เลย'),
      t('You put things well. Say what you have been meaning to say.', 'คุณพูดได้ตรงใจคน เรื่องที่อยากบอกมานานก็บอกได้'),
    ],
    costs: [
      t('Words slip out quickly. Think once more before you answer.', 'คำพูดหลุดปากง่าย คิดอีกรอบก่อนตอบ'),
      t('You give a lot of yourself. Keep some energy for the evening.', 'คุณเหนื่อยเพื่อคนอื่นเยอะ เหลือแรงไว้ให้ตัวเองตอนเย็นด้วย'),
      t('Many ideas, one pair of hands. Pick one.', 'ไอเดียมีเยอะ เลือกทำทีละเรื่อง'),
    ],
  },
  Wealth: {
    helps: [
      t('Your eye for money is good. Look for a chance to earn or save.', 'คุณมองเรื่องเงินออก ลองหาทางเพิ่มรายได้หรือเก็บเงิน'),
      t('What you do has a clear result, so choose something you can count.', 'ลงมือแล้วเห็นผลชัด เลือกเรื่องที่วัดผลได้'),
      t('Practical things go well: buying, selling, putting things in order.', 'เรื่องที่จับต้องได้ไปได้ดี ทั้งซื้อ ขาย และจัดของ'),
    ],
    costs: [
      t('There is much to do and much to pay for. Take the most needed first.', 'มีเรื่องต้องทำและต้องจ่ายหลายอย่าง เลือกที่จำเป็นก่อน'),
      t('A good offer can cost more than it looks. Read it twice.', 'ข้อเสนอดีๆ อาจจ่ายมากกว่าที่เห็น อ่านสักสองรอบ'),
      t('You may take on too much. Put one thing off.', 'อาจรับไว้หลายเรื่องเกินไป เลื่อนออกไปสักเรื่อง'),
    ],
  },
  Influence: {
    helps: [
      t('People trust you with something. Take it on.', 'มีคนไว้ใจให้คุณดูแลเรื่องหนึ่ง รับไว้ได้'),
      t('Rules and order work for you. Do it the proper way.', 'ระเบียบและขั้นตอนช่วยคุณ ทำตามขั้นตอนไปเลย'),
      t('You stand up to pressure well, so do the hard part.', 'คุณรับแรงกดดันได้ดี เอาส่วนที่ยากมาทำก่อน'),
    ],
    costs: [
      t('Others may press you. Do what is due and leave the rest.', 'อาจมีคนเร่ง ทำเรื่องที่ถึงกำหนดก่อน ที่เหลือค่อยว่ากัน'),
      t('Don’t argue with someone who has the last word.', 'กับคนที่มีอำนาจตัดสินใจ อย่าเพิ่งเถียง'),
      t('Duty weighs more than usual. Take a real break.', 'หน้าที่หนักกว่าปกติ หาเวลาพักจริงๆ สักช่วง'),
    ],
  },
  Resource: {
    helps: [
      t('Someone is ready to help or teach you. Say yes.', 'มีคนพร้อมช่วยหรือสอนคุณ รับไว้ได้เลย'),
      t('You take things in easily. Read or learn something.', 'เรียนอะไรก็เข้าใจง่าย ลองอ่านหรือหัดอะไรสักอย่าง'),
      t('A slow start does you good. Eat well and get your energy back.', 'ค่อยๆ เริ่มวันก็ได้ กินให้อิ่ม พักให้พอ'),
    ],
    costs: [
      t('It is easy to think too long. Choose, then begin.', 'คิดนานไปจะไม่ได้เริ่ม เลือกแล้วลงมือ'),
      t('Advice comes from every side. Listen to one person you trust.', 'มีคนแนะนำหลายทาง เลือกฟังคนที่ไว้ใจสักคน'),
      t('You may want to put things off. Do ten minutes of it first.', 'อาจอยากผัดไว้ก่อน ลองทำสัก 10 นาที'),
    ],
  },
}

export interface DayBest {
  lines: readonly [Tr, Tr]
  /** The same for a day to leave big things alone. */
  small: Tr
  area?: DailyArea
}
export type DayStar = '驛馬' | '文昌' | '桃花' | '祿神' | '將星' | '天乙貴人'

/** What the day is best used for when its branch is one of the person's own stars, or clashes with their birth day. */
export const BEST_STAR: Record<DayStar | 'clash', DayBest> = {
  驛馬: { lines: [t('Travel, run errands or see people who live far away.', 'เดินทาง ออกไปทำธุระ หรือไปหาคนที่อยู่ไกล'), t('Get out of your usual place, even for a short trip.', 'ออกจากที่เดิมๆ ไปใกล้ๆ ก็ยังดี')], small: t('A short errand or a walk somewhere new.', 'ออกไปทำธุระสั้นๆ หรือเดินเล่นที่ใหม่ๆ') },
  文昌: { lines: [t('Study, write or prepare for an exam.', 'อ่านหนังสือ เขียนงาน หรือเตรียมสอบ'), t('Put in papers and applications, or finish a report.', 'ยื่นเอกสารหรือใบสมัคร หรือทำรายงานให้เสร็จ')], small: t('Read or practise, and check your papers.', 'อ่านหรือฝึกทบทวน และเช็กเอกสาร') },
  桃花: { area: 'love', lines: [t('See people. They are glad of your company.', 'ออกไปเจอคน ใครๆ ก็อยากอยู่ใกล้คุณ'), t('Dress up a little, and make time for someone you like.', 'แต่งตัวให้ดูดีสักหน่อย แล้วให้เวลากับคนที่ชอบ')], small: t('Wear something you like and enjoy good company.', 'ใส่ชุดที่ชอบ แล้วอยู่กับคนที่คุยกันสบายใจ') },
  祿神: { area: 'money', lines: [t('See to your income: send a bill, ask about pay, check your accounts.', 'ดูแลเรื่องรายได้ เช่น ส่งบิล ถามเรื่องค่าจ้าง หรือเช็กบัญชี'), t('Work at what pays you regularly.', 'ลงแรงกับงานที่ได้เงินประจำ')], small: t('Tidy up your accounts and pay the small bills.', 'จัดบัญชีให้เรียบร้อย และจ่ายบิลเล็กๆ') },
  將星: { area: 'work', lines: [t('Take the lead: set up the meeting or make the first call.', 'เป็นคนเริ่ม จะนัดประชุมหรือโทรไปก่อนก็ได้'), t('Decide something that has been waiting for you.', 'ตัดสินใจเรื่องที่รอคุณอยู่')], small: t('Share out the everyday jobs at home or at work.', 'แบ่งงานประจำที่บ้านหรือที่ทำงานให้ลงตัว') },
  天乙貴人: { lines: [t('Ask for help. Someone is ready to give it.', 'เอ่ยปากขอให้ช่วยได้ มีคนพร้อมช่วย'), t('Talk to someone who knows more than you do.', 'ไปคุยกับคนที่รู้มากกว่า')], small: t('Ask a friend for a small favour, or for advice.', 'ขอให้เพื่อนช่วยเรื่องเล็กๆ หรือขอคำแนะนำ') },
  clash: { lines: [t('Finish old jobs and keep your plans loose.', 'สะสางเรื่องเก่า และเผื่อเปลี่ยนแผนไว้'), t('Clear out what you no longer need.', 'จัดของ เอาที่ไม่ใช้แล้วออกไป')], small: t('Finish old jobs and keep your plans loose.', 'สะสางเรื่องเก่า และเผื่อเปลี่ยนแผนไว้') },
}

/** The same for a day with none of those, by the side its branch brings. A side that costs gets something light. */
export const BEST_SIDE: Record<Structure, { helps: DayBest; costs: DayBest }> = {
  Companion: {
    helps: { lines: [t('Do something with friends or your team.', 'ทำอะไรร่วมกับเพื่อนหรือทีม'), t('Exercise, or work on something of your own.', 'ออกกำลังกาย หรือทำเรื่องของตัวเอง')], small: t('Meet a friend for something simple.', 'นัดเพื่อนทำอะไรง่ายๆ') },
    costs: { lines: [t('Work alone for a while, without comparing.', 'ทำงานคนเดียวสักพัก ไม่ต้องเทียบกับใคร'), t('Settle small debts and shared costs.', 'เคลียร์เงินที่ค้างกันเล็กๆ น้อยๆ')], small: t('Settle small debts and shared costs.', 'เคลียร์เงินที่ค้างกันเล็กๆ น้อยๆ') },
  },
  Output: {
    helps: { lines: [t('Make something, cook, write or present your work.', 'ลงมือทำของ ทำกับข้าว เขียน หรือเสนองาน'), t('Teach someone what you know.', 'สอนสิ่งที่รู้ให้ใครสักคน')], small: t('Do something you enjoy making.', 'ทำอะไรที่ทำแล้วเพลิน') },
    costs: { lines: [t('Listen more than you talk.', 'ฟังให้มากกว่าพูด'), t('Polish what you have already made.', 'แก้งานที่ทำไว้แล้วให้ดีขึ้น')], small: t('Listen more than you talk.', 'ฟังให้มากกว่าพูด') },
  },
  Wealth: {
    helps: { area: 'money', lines: [t('Buy, sell or agree on a price.', 'ซื้อ ขาย หรือตกลงราคา'), t('Plan your spending for the month.', 'วางแผนรายจ่ายของเดือน')], small: t('Shop for everyday things and note what you spend.', 'ซื้อของใช้ประจำวัน และจดรายจ่าย') },
    costs: { lines: [t('Go through your spending, and buy only what you need.', 'ดูรายจ่ายที่ผ่านมา และซื้อเท่าที่จำเป็น'), t('Put your things in order at home.', 'จัดของในบ้านให้เข้าที่')], small: t('Put your things in order at home.', 'จัดของในบ้านให้เข้าที่') },
  },
  Influence: {
    helps: { area: 'work', lines: [t('Official matters, or work your boss will see.', 'ติดต่อราชการ หรือทำงานที่หัวหน้าจะได้เห็น'), t('Take on a duty, and do it by the book.', 'รับหน้าที่มาทำ และทำตามขั้นตอน')], small: t('Meet a deadline and tidy your papers.', 'ส่งงานให้ทันกำหนด และจัดเอกสาร') },
    costs: { lines: [t('Finish what is due, then stop.', 'ทำเรื่องที่ถึงกำหนดให้เสร็จ แล้วพัก'), t('Go for a walk or do something that eases the pressure.', 'เดินเล่น หรือทำอะไรให้หายเครียด')], small: t('Finish what is due, then stop.', 'ทำเรื่องที่ถึงกำหนดให้เสร็จ แล้วพัก') },
  },
  Resource: {
    helps: { lines: [t('Learn something, or ask an older person for advice.', 'เรียนรู้อะไรสักอย่าง หรือปรึกษาผู้ใหญ่'), t('Rest, make merit or call home.', 'พักผ่อน ทำบุญ หรือโทรกลับบ้าน')], small: t('Rest, read or call home.', 'พักผ่อน อ่านหนังสือ หรือโทรกลับบ้าน') },
    costs: { lines: [t('Turn one plan into action, however small.', 'เอาแผนที่คิดไว้มาลงมือสักเรื่อง เล็กแค่ไหนก็ได้'), t('Get up and move. Thinking can wait.', 'ลุกไปขยับตัว เรื่องที่คิดอยู่พักไว้ก่อน')], small: t('Get up and move. Thinking can wait.', 'ลุกไปขยับตัว เรื่องที่คิดอยู่พักไว้ก่อน') },
  },
}

const SIDE: Record<Structure | 'partner', Tr> = {
  Companion: t('friends and rivals', 'เพื่อนและคู่แข่ง'),
  Output: t('ideas and skill', 'ไอเดียและฝีมือ'),
  Wealth: t('money', 'เงิน'),
  Influence: t('duty and rank', 'หน้าที่และตำแหน่ง'),
  Resource: t('support and learning', 'คนช่วยและการเรียนรู้'),
  partner: t('a partner', 'คู่'),
}
const helpsEn = (h: boolean) => (h ? 'which helps you' : 'which asks more of you')
const helpsTh = (h: boolean) => (h ? 'และช่วยคุณ' : 'แต่คุณต้องเหนื่อยกว่าปกติ')
const el = (e: Element): Tr => t(BAZI_WORDS.en.element[e], BAZI_WORDS.th.element[e])

const STAR: Record<DayStar | 'clash', Tr> = {
  驛馬: t('The day carries your own sign of travel.', 'เป็นวันที่เรื่องเดินทางเด่นในดวงของคุณ'),
  文昌: t('The day carries your own sign of study and writing.', 'เป็นวันที่เรื่องเรียนและเขียนเด่นในดวงของคุณ'),
  桃花: t('The day carries your own sign of charm.', 'เป็นวันที่เสน่ห์เด่นในดวงของคุณ'),
  祿神: t('The day carries your own sign of regular income.', 'เป็นวันที่รายได้ประจำเด่นในดวงของคุณ'),
  將星: t('The day carries your own sign of leading others.', 'เป็นวันที่เรื่องนำคนอื่นเด่นในดวงของคุณ'),
  天乙貴人: t('The day carries your own sign of helpful people.', 'เป็นวันที่คนคอยช่วยเด่นในดวงของคุณ'),
  clash: t('The day clashes with the day you were born on, so things tend to shift.', 'เป็นวันที่ชงกับวันเกิดของคุณ เรื่องต่างๆ จึงมักเปลี่ยน'),
}

export const SAY = {
  because: (stem: Stem, k: Structure, h: boolean): Tr => {
    const e = el(STEM_INFO[stem].element)
    return t(`Because it is a day of ${e.en}, which in your chart stands for ${SIDE[k].en} and ${h ? 'helps you' : 'asks more of you'}.`, `เพราะเป็นวันธาตุ${e.th} ซึ่งในดวงของคุณคือเรื่อง${SIDE[k].th} ${helpsTh(h)}`)
  },
  side: (k: Structure, h: boolean): Tr => t(`The day brings ${SIDE[k].en}, ${helpsEn(h)}.`, `เป็นวันที่มีเรื่อง${SIDE[k].th}เข้ามา ${helpsTh(h)}`),
  partner: (h: boolean): Tr => t(`The day brings the sign of ${SIDE.partner.en}, ${helpsEn(h)}.`, `เป็นวันที่มีเรื่อง${SIDE.partner.th}เข้ามา ${helpsTh(h)}`),
  month: (k: Structure | 'partner', h: boolean): Tr => t(`This whole month brings ${k === 'partner' ? 'the sign of ' : ''}${SIDE[k].en}, ${helpsEn(h)}.`, `ทั้งเดือนนี้มีเรื่อง${SIDE[k].th}เข้ามา ${helpsTh(h)}`),
  rivals: t('Rivals for the same money are about, so watch what you spend and lend.', 'มีคนแย่งส่วนแบ่งเรื่องเงิน ระวังตอนจ่ายและให้ยืม'),
  clash: STAR.clash,
  joins: t('The day gets on well with the day you were born on, which stands for home and a partner.', 'เป็นวันที่เข้ากันดีกับวันเกิดของคุณ ซึ่งในดวงคือเรื่องบ้านและคู่'),
  star: (s: DayStar | 'clash'): Tr => STAR[s],
}

export const HOW = {
  term: (gz: string, a: TenGod, b: TenGod, marks: string[]): Tr => {
    const x = [`${a} / ${b}`, ...marks].join(' · ')
    return t(`Day pillar ${gz}: ${x}.`, `เสาวัน ${gz}: ${x}`)
  },
  rules: t(
    'The day has two characters. The first says which side of life the day brings to your chart, and whether it helps you; the second is compared with the day you were born on and with your own stars. The month stays the same for weeks, so it only decides when the day’s own signs cancel out. Reading a single day by the stars of the birth chart, and putting the signs together into three rows, is Holy Moo’s own way.',
    'แต่ละวันมีตัวอักษรจีน 2 ตัว ตัวแรกบอกว่าวันนั้นพาเรื่องไหนมาสู่ดวงคุณ และช่วยคุณไหม ตัวที่สองเอาไปเทียบกับวันเกิดและดาวประจำตัวของคุณ ส่วนเดือนอยู่เหมือนเดิมหลายสัปดาห์ จึงใช้ตัดสินเฉพาะวันที่สัญญาณอื่นหักล้างกันเอง การเอาดาวในดวงมาดูรายวันและการสรุปออกมาเป็น 3 เรื่อง แอปคิดวิธีขึ้นเอง',
  ),
  three: (b: Branch): Tr => t(`The day, the month and the year all belong to the ${BAZI_WORDS.en.animal[b]}, so what the day brings is stronger than usual.`, `วัน เดือน และปีตรงกับปี${BAZI_WORDS.th.animal[b]}ทั้งหมด เรื่องที่เข้ามาจึงชัดกว่าปกติ`),
  noTime: t('With no birth time, what helps your chart is worked out from the date alone.', 'ยังไม่มีเวลาเกิด จึงดูว่าอะไรช่วยดวงจากวันเกิดอย่างเดียว'),
}
