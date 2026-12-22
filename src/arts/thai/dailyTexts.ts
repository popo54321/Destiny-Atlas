// The words of the Thai daily reading (ROADMAP J75), English and Thai side by side. What each house
// and each star means follows docs/world-2026/core/thai.md, part 6, rule 2 (from the old verse on the
// moving planets, and from the uses of the nine ฤกษ์); the sentences are ours. None says "today", so
// they hold for tomorrow and the week as well. Illness and death in the old verse are left out.
import type { Tr } from '../../i18n/lang.ts'
import type { DailyArea } from '../daily.types.ts'

const t = (en: string, th: string): Tr => ({ en, th })

export interface MoonHouse {
  /** Which row the Moon's house speaks to, and which way. */
  area: DailyArea
  lean: 1 | -1
  /** Three ways to say it, since the Moon stays two days or more. */
  lines: readonly [Tr, Tr, Tr]
}

/** The Moon through the twelve houses (จันทร์จรเข้าภพ). */
export const MOON_HOUSE: readonly MoonHouse[] = [
  { area: 'love', lean: 1, lines: [
    t('Someone is thinking of you, and a small treat may come your way.', 'มีคนนึกถึงคุณ อาจได้ของกินหรือของฝาก'),
    t('A visit or a message may come. Answer it soon.', 'อาจมีคนแวะมาหาหรือทักมา รีบตอบเขาหน่อยก็ดี'),
    t('People are kind to you. If someone offers to help, say yes.', 'คนรอบตัวใจดีกับคุณ ใครมีน้ำใจให้ก็รับไว้'),
  ] },
  { area: 'money', lean: -1, lines: [
    t('Check your change and your bag, so nothing goes missing.', 'เช็กเงินทอนและของที่ถือให้ดี จะได้ไม่เสียดายทีหลัง'),
    t('Small sums slip away easily. Note down what you spend.', 'เงินเล็กๆ น้อยๆ ออกง่าย จดไว้หน่อยว่าจ่ายอะไรไปบ้าง'),
    t('Look back once before you leave a place, in case you forgot something.', 'ก่อนลุกจากที่ไหน หันไปดูอีกรอบว่าลืมอะไรไหม'),
  ] },
  { area: 'work', lean: 1, lines: [
    t('You have the edge when you talk or bargain.', 'คุยหรือต่อรองเรื่องไหน คุณได้เปรียบ'),
    t('If there is something you want from someone, say it plainly.', 'อยากขออะไรจากใคร พูดกับเขาตรงๆ ได้เลย'),
    t('Bring up what you couldn’t settle before. The other side may give way.', 'เรื่องที่เคยคุยกันไม่จบ ลองคุยอีกที อีกฝ่ายอาจยอมให้'),
  ] },
  { area: 'love', lean: -1, lines: [
    t('Rest enough, eat simply, and talk gently at home.', 'พักให้พอ กินอะไรง่ายๆ เรื่องในบ้านคุยกันดีๆ'),
    t('You may feel unsettled. Go home early and keep the evening quiet.', 'ใจอาจไม่ค่อยนิ่ง กลับบ้านเร็วหน่อย แล้วอยู่เงียบๆ สักพัก'),
    t('Don’t let a small thing at home grow into a big one.', 'เรื่องเล็กในบ้านอย่าเพิ่งให้เป็นเรื่องใหญ่ ใจเย็นๆ ไว้'),
  ] },
  { area: 'love', lean: -1, lines: [
    t('Someone close may be blunt. Listen first, answer later.', 'คนใกล้ตัวอาจพูดแรง ฟังไว้ก่อน ยังไม่ต้องตอบ'),
    t('There may be some grumbling in the family. Let them finish.', 'คนในบ้านอาจบ่นบ้าง ปล่อยให้เขาพูดจนจบก่อน'),
    t('If a remark from someone close stings, ask what they meant.', 'ถ้าคำพูดของคนสนิททำให้น้อยใจ ถามเขาก่อนว่าหมายถึงอะไร'),
  ] },
  { area: 'work', lean: -1, lines: [
    t('Don’t argue about work. Let what you do speak for you.', 'อย่าเพิ่งเถียงเรื่องงาน ให้ผลงานพูดแทน'),
    t('Being good at something can make others compete with you. Work quietly.', 'พอทำได้ดี คนอื่นอาจอยากแข่งด้วย ทำงานไปเงียบๆ จะสบายกว่า'),
    t('If someone disagrees, let it pass and do your own part well.', 'ใครไม่เห็นด้วยก็ปล่อยไปก่อน ทำส่วนของคุณให้ดี'),
  ] },
  { area: 'love', lean: 1, lines: [
    t('Time with your partner or the person you work with goes well. There may be good news.', 'เวลาที่อยู่กับแฟนหรือคนที่ทำงานด้วยกันจะดี อาจมีข่าวดี'),
    t('Doing things with someone goes better than doing them alone.', 'มีคนทำด้วยแล้วราบรื่นกว่าทำคนเดียว'),
    t('Ask someone you feel at ease with to eat with you.', 'ชวนคนที่อยู่ด้วยแล้วสบายใจไปกินข้าวสักมื้อ'),
  ] },
  { area: 'money', lean: -1, lines: [
    t('Read everything before you sign or send money.', 'อ่านให้ครบก่อนเซ็นหรือโอนเงิน'),
    t('If an offer looks too good, check before you believe it.', 'ข้อเสนอไหนดีเกินไป เช็กก่อนแล้วค่อยเชื่อ'),
    t('If someone rushes you to decide, say you need time to think.', 'ใครเร่งให้ตัดสินใจ บอกเขาว่าขอคิดก่อน'),
  ] },
  { area: 'work', lean: -1, lines: [
    t('Plans may hit a snag. Leave some extra time.', 'แผนอาจสะดุด เผื่อเวลาไว้หน่อย'),
    t('Something may get in your way, so have a second plan.', 'อาจมีเรื่องมาขวาง เตรียมแผนสำรองไว้'),
    t('Leave home a little earlier than usual, so you needn’t hurry.', 'ออกจากบ้านเร็วกว่าปกตินิดหน่อย จะได้ไม่ต้องรีบ'),
  ] },
  { area: 'work', lean: -1, lines: [
    t('Check important work twice.', 'งานสำคัญเช็กสองรอบ'),
    t('Put what you agree with people in writing, so nobody is blamed later.', 'ตกลงอะไรกับใครให้เขียนไว้ จะได้ไม่เข้าใจผิดกันทีหลัง'),
    t('If someone finds fault with your work, fix what can be fixed and move on.', 'มีคนติเรื่องงานก็ฟังไว้ แก้ตรงที่แก้ได้แล้วไปต่อ'),
  ] },
  { area: 'money', lean: 1, lines: [
    t('Something good may come through money or friends.', 'อาจมีเรื่องดีๆ จากเงินหรือจากเพื่อน'),
    t('Your mind is at ease. Follow up on something you have been waiting for.', 'ใจสบายขึ้น เรื่องที่รออยู่ลองถามความคืบหน้าดู'),
    t('A friend can help. Tell one what you need.', 'เพื่อนช่วยคุณได้ ติดเรื่องไหนลองบอกเขาดู'),
  ] },
  { area: 'money', lean: -1, lines: [
    t('Spend a little less, and find a quiet hour for yourself.', 'ใช้จ่ายน้อยหน่อย แล้วหาเวลาเงียบๆ ให้ตัวเอง'),
    t('If your spirits are low, doing only what has to be done is enough.', 'ถ้ารู้สึกไม่ค่อยสดชื่น ทำแค่เรื่องจำเป็นก็พอ'),
    t('If something tempts you to buy it, wait and look again another day.', 'เห็นอะไรแล้วอยากซื้อ รอไว้ก่อน วันหลังค่อยดูใหม่'),
  ] },
]

/** The part of life each house stands for, as it sits in "the Moon has reached …". */
export const HOUSE_PART: readonly Tr[] = [
  t('you yourself', 'ตัวคุณเอง'),
  t('money', 'เรื่องเงิน'),
  t('brothers, sisters and talking to people', 'เรื่องพี่น้องและการพูดคุย'),
  t('home', 'เรื่องบ้าน'),
  t('children and romance', 'เรื่องลูกหลานและความรัก'),
  t('rivals and debts', 'เรื่องคู่แข่งและหนี้สิน'),
  t('partners', 'เรื่องแฟนและหุ้นส่วน'),
  t('unexpected things', 'เรื่องไม่คาดคิด'),
  t('luck and long trips', 'เรื่องโชคและการเดินทางไกล'),
  t('work', 'เรื่องงาน'),
  t('income and friends', 'เรื่องรายได้และเพื่อน'),
  t('spending', 'เรื่องรายจ่าย'),
]

export interface StarDay {
  area?: DailyArea
  lean?: 1 | -1
  /** What the day suits, as it sits in a sentence. */
  suits: Tr
  /** What to do, two ways to say it. */
  lines: readonly [Tr, Tr]
  /** The same for a day to leave big things alone; missing when the lines already fit one. */
  small?: Tr
}

/** The nine kinds of day counted from the person's own birth star (ฤกษ์ล่าง), 1 to 9. */
export const STAR_DAY: readonly StarDay[] = [
  { suits: t('asking for things', 'เรื่องที่ต้องขอคนอื่น'), lines: [
    t('Ask: for help, to make up with someone, or for something you lent.', 'เอ่ยปากขอ เช่น ขอให้ช่วย ขอคืนดี หรือทวงของที่ให้ยืมไป'),
    t('If something needs another person’s help, go and ask them.', 'เรื่องไหนต้องพึ่งคนอื่น ลองขอเขาดู'),
  ] },
  { area: 'money', lean: 1, suits: t('money and trade', 'เรื่องเงินและค้าขาย'), lines: [
    t('Deal with money, or with buying and selling.', 'จัดการเรื่องเงินหรือเรื่องซื้อขาย'),
    t('Follow up on money owed to you, or talk about a price.', 'ตามเงินที่ค้างอยู่ หรือคุยเรื่องราคา'),
  ], small: t('Small money jobs, such as paying bills or doing your accounts.', 'เรื่องเงินเล็กๆ เช่น จ่ายบิลหรือทำบัญชี') },
  { area: 'money', lean: -1, suits: t('quick jobs, but keep an eye on valuables', 'เรื่องสั้นๆ และต้องดูของมีค่าให้ดี'), lines: [
    t('Quick jobs you can finish at once. Look after your valuables.', 'เรื่องสั้นๆ ที่ทำจบได้เร็ว และเก็บของมีค่าให้ดี'),
    t('Pick what you can finish in one go, and keep your things close.', 'เลือกงานที่เสร็จได้ในรอบเดียว ของมีค่าเก็บไว้ใกล้ตัว'),
  ] },
  { area: 'work', lean: 1, suits: t('home and things meant to last', 'เรื่องบ้านและงานระยะยาว'), lines: [
    t('Home, long-term work, or agreeing something with people.', 'ทำเรื่องบ้าน งานระยะยาว หรือตกลงเรื่องต่างๆ กับคน'),
    t('Work on something you want to last.', 'ลงมือกับเรื่องที่อยากให้อยู่ไปนานๆ'),
  ], small: t('Look after things at home, or carry on with long-term work.', 'ดูแลเรื่องในบ้าน หรือทำงานระยะยาวต่อจากเดิม') },
  { suits: t('going out and meeting people, not big decisions', 'การออกไปพบคน แต่ยังไม่เหมาะกับเรื่องใหญ่'), lines: [
    t('Go out and meet people. Leave the big decision for later.', 'ออกไปข้างนอก ไปเจอคน ส่วนเรื่องใหญ่ยังไม่ต้องตัดสินใจ'),
    t('See a friend or work somewhere new. Big decisions can wait.', 'ไปหาเพื่อน หรือเปลี่ยนที่นั่งทำงาน เรื่องใหญ่ค่อยตัดสินใจวันหลัง'),
  ] },
  { area: 'love', lean: 1, suits: t('being with people, who warm to you', 'การพบคน เพราะคนเอ็นดูคุณ'), lines: [
    t('Dress up a little and see people. They warm to you.', 'แต่งตัวให้ดูดีแล้วไปเจอคน เขาจะเอ็นดูคุณ'),
    t('Go on a date, or see someone you’d like to be closer to.', 'นัดเดต หรือไปหาคนที่อยากสนิทด้วย'),
  ], small: t('Wear something you like and spend time with people you like.', 'ใส่ชุดที่ชอบ แล้วใช้เวลากับคนที่ชอบ') },
  { area: 'work', lean: -1, suits: t('finishing old jobs, not starting new ones', 'การสะสางเรื่องเก่า แต่ยังไม่เหมาะจะเริ่มเรื่องใหม่'), lines: [
    t('Finish what is still hanging. Don’t start something new yet.', 'สะสางเรื่องที่ค้าง ยังไม่ต้องเริ่มเรื่องใหม่'),
    t('Take the job that has waited longest and get it done.', 'หยิบเรื่องที่ค้างนานที่สุดมาทำให้จบ'),
  ] },
  { area: 'work', lean: 1, suits: t('work, with help from people above you', 'เรื่องงาน และมีผู้ใหญ่ช่วย'), lines: [
    t('Apply for something, or show people your work. Seniors help.', 'สมัครงานหรือเสนองาน ผู้ใหญ่พร้อมช่วย'),
    t('Talk to your boss, or ask someone older for advice.', 'เข้าไปคุยกับหัวหน้า หรือขอคำแนะนำจากผู้ใหญ่'),
  ], small: t('Ask someone older for advice, and hand things in another day.', 'ปรึกษาผู้ใหญ่ไว้ก่อน ส่วนที่ต้องยื่นจริงรอวันอื่น') },
  { suits: t('study, merit and quiet', 'การเรียน ทำบุญ และอยู่เงียบๆ'), lines: [
    t('Study, make merit, or have a quiet day.', 'อ่านหนังสือ ทำบุญ หรืออยู่เงียบๆ'),
    t('Learn something new, or give your mind a rest.', 'เรียนอะไรใหม่ๆ หรือให้ใจได้พัก'),
  ] },
]

const AREA: Record<DailyArea, Tr> = { money: t('money', 'เรื่องเงิน'), work: t('work', 'เรื่องงาน'), love: t('love', 'เรื่องความรัก') }
const PLANET = {
  venus: t('Venus, the planet of love and money,', 'ดาวศุกร์ ซึ่งดูแลเรื่องความรักและเงิน '),
  sun: t('The Sun, which stands for rank and work,', 'ดวงอาทิตย์ ซึ่งดูแลเรื่องงานและตำแหน่ง '),
  mercury: t('Mercury, the planet of talk and papers,', 'ดาวพุธ ซึ่งดูแลเรื่องการพูดคุยและเอกสาร '),
}
export type SlowPlanet = keyof typeof PLANET

export const SAY = {
  moonAt: (h: number): Tr => t(`Because the Moon has reached the part of your chart about ${HOUSE_PART[h - 1].en}.`, `เพราะดวงจันทร์เดินมาถึง${HOUSE_PART[h - 1].th}ในดวงของคุณ`),
  moonMoves: (h: number): Tr => t(`The Moon moves on to the part about ${HOUSE_PART[h - 1].en}.`, `ดวงจันทร์ย้ายไป${HOUSE_PART[h - 1].th}ในดวงของคุณ`),
  moonFor: (h: number, a: DailyArea, good: boolean): Tr =>
    t(`The Moon is in the part of your chart about ${HOUSE_PART[h - 1].en}, which ${good ? 'helps' : 'asks for care'} with ${AREA[a].en}.`, `ดวงจันทร์อยู่ใน${HOUSE_PART[h - 1].th}ในดวงของคุณ ${good ? `ช่วย${AREA[a].th}` : `${AREA[a].th}จึงควรระวัง`}`),
  starFor: (n: number): Tr =>
    t(`Counted from the Moon’s star at your birth, it is day ${n} of 9: it suits ${STAR_DAY[n - 1].suits.en}.`, `นับจากดาวที่ดวงจันทร์อยู่ตอนคุณเกิด ได้วันลำดับที่ ${n} จาก 9 เหมาะกับ${STAR_DAY[n - 1].suits.th}`),
  slow: (p: SlowPlanet, h: number, a: DailyArea, good: boolean): Tr =>
    t(`${PLANET[p].en} is in the part of your chart about ${HOUSE_PART[h - 1].en} for now, which ${good ? 'helps' : 'asks for care'} with ${AREA[a].en}.`, `${PLANET[p].th}ช่วงนี้อยู่ใน${HOUSE_PART[h - 1].th}ในดวงของคุณ ${good ? `ช่วย${AREA[a].th}` : `${AREA[a].th}จึงควรระวัง`}`),
}

export const HOW = {
  /** The house by its number only: some of the houses' old names are frightening. */
  term: (house: number | null, n: number, reuk: string): Tr =>
    t(`${house ? `The Moon in house ${house} (จันทร์จรภพที่ ${house}) · ` : ''}star day ${n} (ฤกษ์ล่างที่ ${n}, ${reuk})`, `${house ? `จันทร์จรภพที่ ${house} · ` : ''}ฤกษ์ล่างที่ ${n} ${reuk}`),
  rules: t(
    'The Moon, the Sun, Mercury and Venus are read by the part of your chart they pass through, as an old Thai verse on the moving planets has it, and the day is counted from your birth star. The Moon is taken at 08:00. The other three stay put for weeks, so they only decide when the day’s own signs cancel out. Putting the signs together into three rows is Holy Moo’s own way.',
    'ดวงจันทร์ ดวงอาทิตย์ ดาวพุธ และดาวศุกร์ ดูว่าเดินอยู่เรื่องไหนในดวงของคุณ ตามกลอนดาวจรของโหรไทย แล้วนับวันจากดาววันเกิด ใช้ตำแหน่งดวงจันทร์ตอน 08:00 น. ส่วนดาวอีก 3 ดวงอยู่ที่เดิมหลายสัปดาห์ จึงใช้ตัดสินเฉพาะวันที่สัญญาณอื่นหักล้างกันเอง และการสรุปออกมาเป็น 3 เรื่อง แอปคิดวิธีขึ้นเอง',
  ),
  noTime: t('With no birth time, the birth star is taken at noon, so the count may be one day out.', 'ยังไม่มีเวลาเกิด จึงใช้ดาววันเกิดตอนเที่ยง ลำดับวันอาจคลาดไปหนึ่งวัน'),
  near: t('Your birth time is close to a border between two rising signs. If it is a few minutes out, the parts of life above move by one.', 'เวลาเกิดของคุณอยู่ใกล้รอยต่อของลัคนา ถ้าคลาดไปไม่กี่นาที เรื่องที่ดวงจันทร์และดาวอยู่จะเลื่อนไปหนึ่งช่อง'),
}
