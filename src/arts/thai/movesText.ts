// What Jupiter, Saturn and Rahu bring in each of the twelve parts of a chart (ภพ), and what to do
// (ROADMAP J77). From docs/world-2026/core/thai.md, part 6 rule 4: the transit verse in เทพย์
// สาริกบุตร's book as fortunestars.com gives it, checked there against ฟองสนาน จามรจันทร์'s columns.
// The verse's lines on death, illness, fire and a parent's death are left out on purpose, in
// Details too: never put them back. What to do is worded by us.
import type { Mover } from './moves.ts'

/** Mostly good, some of each, or take care. */
export type MoveMark = 'good' | 'mixed' | 'care'
interface MoveText {
  mark: MoveMark
  en: string
  th: string
}
const m = (mark: MoveMark, en: string, th: string): MoveText => ({ mark, en, th })

/** Parts 1 to 12, in order. */
export const MOVE_TEXT: Record<Mover, readonly MoveText[]> = {
  jupiter: [
    m('good', 'Seniors help you and people respect you, perhaps after a hurdle at first. Ask someone you look up to for advice.', 'ผู้ใหญ่ช่วย คนเกรงใจมากขึ้น ช่วงแรกอาจมีคนขวางบ้าง มีเรื่องอะไรลองปรึกษาผู้ใหญ่ที่ไว้ใจ'),
    m('good', 'Money improves, and someone you fell out with may make peace. Put part of what comes in aside.', 'เรื่องเงินดีขึ้น คนที่เคยมีปัญหากันอาจกลับมาคุยกันดีๆ ได้เงินมาแล้วแบ่งเก็บไว้บ้าง'),
    m('good', 'Good things you did before pay back, through friends, contacts and trips. Get in touch with people you haven’t spoken to for a while.', 'สิ่งดีๆ ที่เคยทำไว้ให้ผล มักมาจากเพื่อน การติดต่อ และการเดินทาง ลองติดต่อคนที่ไม่ได้คุยกันนาน'),
    m('mixed', 'A good time for a home, a car or study. If something is to be shared with brothers and sisters, talk it through clearly.', 'เหมาะกับเรื่องบ้าน รถ และการเรียน ถ้าต้องแบ่งอะไรกับพี่น้อง คุยกันให้ชัด'),
    m('good', 'Your own talent pays, and children and love go well. Show people what you can do.', 'ได้ดีเพราะความสามารถของตัวเอง เรื่องลูกและความรักสดใส มีฝีมืออะไรลองเอาออกมาให้คนเห็น'),
    m('care', 'Good for exams and contests. Clear up misunderstandings early, and think twice before you borrow.', 'เหมาะกับสอบและแข่งขัน ถ้าเข้าใจผิดกับคนใกล้ตัวให้รีบคุย จะกู้เงินให้คิดดีๆ ก่อน'),
    m('good', 'A partner or someone you work with brings good things. Make plans together.', 'แฟน หุ้นส่วน หรือคนที่ทำงานด้วยพาเรื่องดีมา ลองวางแผนอะไรด้วยกัน'),
    m('care', 'Money you have long waited for may come. You may be blamed for something you didn’t do, so keep records.', 'อาจได้เงินที่รอมานาน แต่อาจถูกเข้าใจผิดด้วย เก็บหลักฐานไว้'),
    m('good', 'A lucky time for study, travel or a new position. If you have been thinking of applying, apply.', 'มีโชคเรื่องเรียนต่อ เดินทาง หรือตำแหน่งใหม่ ถ้าคิดจะสมัครอะไรอยู่ก็สมัครเลย'),
    m('good', 'Work moves up and more people know your name. Tell your boss what you would like to do next.', 'งานก้าวหน้า มีชื่อเสียงขึ้น อยากทำอะไรต่อลองบอกหัวหน้า'),
    m('good', 'Hopes come true, income is good and friends help. Tell friends what you are looking for.', 'สมหวัง รายได้ดี เพื่อนช่วย กำลังมองหาอะไรอยู่ลองบอกเพื่อน'),
    m('care', 'Good for quiet work behind the scenes. More money goes out than usual, so set a budget.', 'เหมาะกับงานที่ทำเงียบๆ เงินออกมากกว่าปกติ ตั้งงบไว้ก่อน'),
  ],
  saturn: [
    m('care', 'You have more work and more to look after. Don’t carry it all alone: ask for help.', 'งานและภาระมากขึ้น อย่ารับไว้คนเดียวทั้งหมด หาคนช่วยแบ่ง'),
    m('care', 'Keep some savings. Don’t stand guarantor for anyone or look after other people’s valuables.', 'เก็บเงินสำรองไว้ อย่าค้ำประกันให้ใคร และอย่ารับฝากของมีค่า'),
    m('good', 'Your effort shows, in a position or in money. Keep going with what you have started.', 'ความพยายามเห็นผล ได้ตำแหน่งหรือเงิน อะไรที่เริ่มไว้ให้ทำต่อ'),
    m('care', 'Home takes more effort and others can’t help much. Take it one job at a time.', 'เรื่องบ้านต้องเหนื่อยกว่าปกติ คนอื่นช่วยได้น้อย ค่อยๆ ทำไปทีละเรื่อง'),
    m('mixed', 'Fair results, nothing showy. Keep up what you already do well.', 'ได้ผลพอใช้ ไม่หวือหวา อะไรที่ทำได้ดีอยู่แล้วให้ทำต่อ'),
    m('good', 'Hard work wins big. A good time to clear debts and enter contests.', 'พยายามแล้วได้ผลใหญ่ เหมาะกับปลดหนี้และแข่งขัน'),
    m('care', 'A partner needs patience. Agree clearly who does what.', 'กับแฟนหรือหุ้นส่วนต้องใจเย็น คุยกันให้ชัดว่าใครทำอะไร'),
    m('care', 'There may be costs you didn’t plan for. Check your contracts and insurance, and keep some money ready.', 'อาจมีค่าใช้จ่ายที่ไม่ได้คิดไว้ เช็กสัญญาและประกัน แล้วเผื่อเงินไว้บ้าง'),
    m('mixed', 'You may start on a new path. Money comes in but is hard to keep, so put some away as soon as you get it.', 'อาจได้เริ่มทางใหม่ เงินหาได้แต่เก็บยาก ได้มาแล้วแยกเก็บก่อนเลย'),
    m('care', 'Work is heavy and people above you may disagree. Don’t take sides.', 'งานหนัก หัวหน้าหรือผู้ใหญ่อาจเห็นไม่ตรงกัน อย่าเลือกข้าง'),
    m('good', 'You win back something you lost, and side work does well. If you have an idea for extra income, try it.', 'ได้ของที่เคยเสียไปคืน งานเสริมไปได้ดี ถ้าคิดจะหารายได้เพิ่มก็ลองดู'),
    m('care', 'Spending is high and you mostly rely on yourself. Decide what can wait.', 'รายจ่ายมาก และต้องพึ่งตัวเองเป็นหลัก ดูว่าอะไรรอได้ก็เอาไว้ก่อน'),
  ],
  rahu: [
    m('mixed', 'Something changes for you. Be careful with offers that sound too good.', 'มีอะไรเปลี่ยนแปลงกับตัวเอง คำชวนที่ฟังดูดีเกินไปให้คิดก่อน'),
    m('care', 'Money comes and goes in large amounts. Leave gambling and big loans to others alone.', 'เงินเข้าออกทีละมากๆ อย่าเสี่ยงโชค และอย่าให้ใครยืมเงินก้อนใหญ่'),
    m('good', 'Seniors back you, and travel and contacts go well. Take the trip or make the call.', 'ผู้ใหญ่สนับสนุน เดินทางและติดต่อคนได้ผลดี อยากไปหาใครหรือคุยกับใครให้ไปเลย'),
    m('care', 'Something about your home or car needs sorting out. Check the papers carefully.', 'เรื่องที่อยู่หรือรถมีอะไรให้จัดการ เช็กเอกสารให้ดี'),
    m('care', 'Love or children may be unsettled. Wait until you are calm before you talk.', 'เรื่องความรักหรือลูกอาจวุ่นหน่อย ใจเย็นก่อนแล้วค่อยคุย'),
    m('good', 'You win if you try. Let the other side keep face.', 'พยายามแล้วชนะ แต่อย่าหักหน้าใคร'),
    m('care', 'Something isn’t settled with a partner. Write down what you agree.', 'กับแฟนหรือหุ้นส่วนมีเรื่องที่ยังไม่ลงตัว ตกลงอะไรกันแล้วเขียนไว้'),
    m('care', 'Something you had forgotten may come back to you. Allow extra time when you travel.', 'อาจได้ของเก่าหรือเงินที่ลืมไปแล้วคืน เวลาเดินทางให้เผื่อเวลา'),
    m('mixed', 'A gain comes with conditions. Read all of them before you say yes.', 'มีลาภที่มาพร้อมเงื่อนไข อ่านให้ครบก่อนตกลง'),
    m('care', 'You have rivals at work. Don’t resign in a temper.', 'งานมีคู่แข่ง อย่าลาออกเพราะอารมณ์'),
    m('good', 'A trip, a move or something bigger than before turns out well. If you have a plan ready, start it.', 'เดินทาง ย้ายที่ หรือขยับขยายแล้วได้ดี ถ้ามีแผนพร้อมอยู่แล้วก็เริ่มได้'),
    m('care', 'People may talk behind your back. Keep private things private for now.', 'อาจมีคนพูดลับหลัง เรื่องส่วนตัวเก็บไว้ก่อน'),
  ],
}
