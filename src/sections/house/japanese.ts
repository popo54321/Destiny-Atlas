// Japanese home lore (家相, J42): the north-east 鬼門 and the south-west 裏鬼門, told the way its own
// writers end it, with cleaning first and no need to worry. Shown only when "What to see" includes Japan.
import type { HouseTip } from './types.ts'
import { SRC, b } from './sources.ts'

export const JAPANESE_TIPS: readonly HouseTip[] = [
  {
    id: 'kimon',
    names: { en: 'The two sides to keep cleanest', th: 'สองด้านของบ้านที่ควรสะอาดที่สุด' },
    tradition: 'japanese',
    topic: 'facing',
    terms: '鬼門 · 裏鬼門',
    summary: b('Bad luck is said to come in from the north-east. People keep that side and the one across from it, the south-west, clean.', 'คนญี่ปุ่นเชื่อว่าสิ่งไม่ดีเข้ามาทางตะวันออกเฉียงเหนือ จึงดูแลด้านนี้และด้านตรงข้ามคือตะวันตกเฉียงใต้ให้สะอาด'),
    belief: b(
      'Seen from the middle of the home, the north-east is called 鬼門 (kimon) and the south-west 裏鬼門 (ura-kimon). A front door, kitchen or toilet is best kept out of both. Bedrooms, children’s rooms and storage are fine. The idea came from China long ago. Japanese home writers add that few homes avoid it completely, and that there is no need to worry too much.',
      'เมื่อมองจากกลางบ้าน ทางตะวันออกเฉียงเหนือเรียกว่าคิมง (鬼門) ทางตะวันตกเฉียงใต้เรียกว่าอูระคิมง (裏鬼門) คนญี่ปุ่นเลี่ยงไม่ให้ประตูหน้าบ้าน ห้องครัว หรือห้องน้ำอยู่สองด้านนี้ ส่วนห้องนอน ห้องเด็ก และที่เก็บของอยู่ได้ ความเชื่อนี้มาจากจีนตั้งแต่สมัยก่อน คนเขียนเรื่องบ้านในญี่ปุ่นบอกว่าบ้านที่เลี่ยงได้หมดมีน้อย และไม่ต้องคิดมาก',
    ),
    doThis: [
      b('Clean and tidy these two sides first. The writers call it the best remedy there is.', 'ทำความสะอาดและเก็บสองด้านนี้ก่อน เป็นวิธีที่คนญี่ปุ่นบอกว่าดีที่สุด'),
      b('Keep them bright and aired.', 'เปิดให้สว่างและอากาศถ่ายเท'),
      b('If you like, put out a small dish of salt and change it often.', 'ถ้าอยากทำเพิ่ม วางเกลือถ้วยเล็กๆ แล้วเปลี่ยนบ่อยๆ'),
    ],
    avoid: [b('Keeping the bin or a pile of old things there.', 'วางถังขยะหรือกองของเก่าไว้ตรงนั้น')],
    sense: b('In Japan the north-east side is cold and gets little sun, and the south-west is hot in the afternoon, so damp and smells build up.', 'ที่ญี่ปุ่นด้านตะวันออกเฉียงเหนือเย็นและได้แดดน้อย ส่วนด้านตะวันตกเฉียงใต้ร้อนตอนบ่าย จึงชื้นและมีกลิ่นง่าย'),
    sources: [SRC.kimonAthome, SRC.kimonLivable, SRC.kimonShikishima, SRC.kimonConcierge],
  },
  {
    id: 'kimon-toilet',
    names: { en: 'A toilet in the north-east', th: 'ห้องน้ำทางตะวันออกเฉียงเหนือ' },
    tradition: 'japanese',
    topic: 'toilet',
    terms: '鬼門のトイレ',
    summary: b('Clean it daily, air it and keep it warm. There is no need to rebuild.', 'ทำความสะอาดทุกวัน เปิดให้อากาศถ่ายเท และอย่าให้เย็นเกินไป ไม่ต้องรื้อหรือสร้างใหม่'),
    belief: b('A toilet or bath on the north-east or south-west side is counted as unlucky. One builder who writes about it says they have never seen a family come to harm because of it, and tells people to choose what is handy to live with.', 'คนญี่ปุ่นถือว่าห้องน้ำทางตะวันออกเฉียงเหนือหรือตะวันตกเฉียงใต้ไม่ค่อยดี แต่คนทำบ้านที่เขียนเรื่องนี้บอกว่าไม่เคยเห็นบ้านไหนเจอเรื่องร้ายเพราะห้องน้ำ และแนะนำให้เลือกแบบที่อยู่แล้วสะดวก'),
    doThis: [b('Clean it every day and run the fan.', 'ทำความสะอาดทุกวันและเปิดพัดลมดูดอากาศ'), b('Keep the floor dry and the light good.', 'ดูแลพื้นให้แห้งและไฟให้สว่าง')],
    avoid: [b('Paying for building work only because of this.', 'เสียเงินรีโนเวตเพราะเรื่องนี้เรื่องเดียว')],
    sources: [SRC.kimonPolaris, SRC.kimonLivable, SRC.kimonConcierge],
  },
  {
    id: 'kimon-door',
    names: { en: 'A front door on those sides', th: 'ประตูหน้าบ้านอยู่สองด้านนี้' },
    tradition: 'japanese',
    topic: 'door',
    summary: b('Sweep the step, keep it bright and close the door behind you.', 'กวาดหน้าประตู เปิดให้สว่าง และปิดประตูทุกครั้ง'),
    belief: b('An entrance in the north-east or south-west is said to let bad luck walk in. One home writer adds that a door there is nothing to fear if it is looked after.', 'เชื่อกันว่าทางเข้าด้านตะวันออกเฉียงเหนือหรือตะวันตกเฉียงใต้ทำให้สิ่งไม่ดีเข้าบ้านง่าย แต่คนเขียนเรื่องบ้านบอกว่าถ้าดูแลดีก็ไม่ต้องกลัว'),
    doThis: [b('Keep the doorway swept, bright and free of clutter.', 'กวาดหน้าประตูให้สะอาด สว่าง และไม่มีของวางเกะกะ'), b('Shut the door after you come in or go out.', 'เข้าออกแล้วปิดประตู')],
    avoid: [b('Dead plants beside the door.', 'ต้นไม้ที่เฉาแล้วข้างประตู')],
    sources: [SRC.kimonConcierge, SRC.kimonAthome],
  },
]
