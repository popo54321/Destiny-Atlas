// How to get a charm safely (ROADMAP J34): the words people use at Thai temples, fakes and scams,
// charms from other countries (J103), ivory and other protected animals, human remains, and charms that hold poison. No penalty figures:
// the sources give different ones.
import type { Both, Source } from '../content.types.ts'
import { CSRC } from './charmSources.ts'
import { b } from './sources.ts'

export interface GuidePart {
  id: 'words' | 'fakes' | 'scams' | 'abroad' | 'wildlife' | 'remains' | 'poison'
  title: Both
  lines: readonly Both[]
  tone?: 'care'
}

export const BUY_SAFELY: readonly GuidePart[] = [
  {
    id: 'words',
    title: b('What to say at a Thai temple', 'ที่วัดใช้คำว่าอะไร'),
    lines: [
      b('Sacred things are rented (เช่า) or worshipped (บูชา), never bought or sold. To say “I’d like to rent this one”, say “kho chao ong nee” (ขอเช่าองค์นี้).', 'ของศักดิ์สิทธิ์ใช้คำว่า "เช่า" หรือ "บูชา" เช่น "ขอเช่าองค์นี้"'),
      b('“Ong” (องค์) is the polite word for one Buddha image or god. Some temples set the amount to give; at others you give what you can.', 'พระพุทธรูปและเทพเจ้าเรียกเป็น "องค์" บางวัดกำหนดค่าบูชาไว้ บางวัดให้ทำบุญตามศรัทธา'),
      b('A cheap charm from a temple is as good a start as a famous one.', 'เริ่มจากองค์ที่ค่าบูชาไม่สูงของวัดใกล้บ้านก็ได้ ไม่ต้องตามหาองค์ที่มีชื่อเสียง'),
    ],
  },
  {
    id: 'fakes',
    title: b('Spotting fakes', 'ดูของปลอมอย่างไร'),
    lines: [
      b('Copies of famous amulets are everywhere, and even people who have collected for years get caught. If the price is far below others, ask why.', 'พระเครื่องที่มีชื่อเสียงมีของปลอมมาก คนที่สะสมมานานยังพลาดได้ ถ้าราคาถูกกว่าที่อื่นมาก ให้สงสัยไว้ก่อน'),
      b('The surest place is the temple or shrine that makes it.', 'รับจากวัดหรือศาลเจ้าที่จัดสร้างโดยตรงมั่นใจที่สุด'),
      b('For an old and costly one, have it checked before you pay, by someone who isn’t the seller. Agree on returns in writing.', 'ถ้าเป็นของเก่าราคาสูง ให้คนที่ไม่ใช่คนขายช่วยตรวจก่อนจ่าย และตกลงเรื่องคืนเงินเป็นข้อความไว้'),
      b('A certificate can be faked too. Check its number with whoever issued it.', 'บัตรรับรองก็ปลอมได้ ให้เช็กเลขบัตรกับผู้ออกบัตร'),
    ],
  },
  {
    id: 'scams',
    title: b('Scams online', 'ระวังถูกโกงออนไลน์'),
    tone: 'care',
    lines: [
      b('Thai police warn of sellers who ask for the transfer first, then send nothing or send a fake. See the piece, or pay when it arrives.', 'ตำรวจเตือนว่ามีคนหลอกให้โอนเงินก่อน แล้วไม่ส่งของหรือส่งของปลอมมา ควรขอดูของจริงก่อน หรือเลือกจ่ายเงินปลายทาง'),
      b('Stop if someone says you are cursed and only a payment to them will lift it.', 'ถ้ามีคนทักว่ามีเคราะห์หนัก ต้องจ่ายเงินให้เขาแก้เท่านั้น ให้หยุดคุย'),
      b('If you have already paid a cheat in Thailand, call 1441, day or night, to have the account frozen, then report it to the police.', 'ถ้าโอนไปแล้ว โทร 1441 ได้ตลอด 24 ชั่วโมง เพื่อขอระงับบัญชี แล้วแจ้งความ'),
    ],
  },
  {
    id: 'abroad',
    title: b('A charm from another country', 'เครื่องรางจากต่างประเทศ'),
    lines: [
      b('Buy from the people whose charm it is, or from a shop that names the maker.', 'ซื้อจากคนในวัฒนธรรมนั้น หรือร้านที่บอกชื่อคนทำ'),
      b('New is fine. An “ancient” piece without clear papers may be stolen or fake, and a new one means just as much.', 'ของใหม่ก็ใช้ได้ ของที่อ้างว่าโบราณแต่ไม่มีเอกสารชัดเจน อาจถูกขโมยมาหรือเป็นของปลอม ของทำใหม่ก็มีความหมายเหมือนกัน'),
      b('If someone puts a charm in your hand and then asks for money, give it back.', 'ถ้ามีคนยัดเครื่องรางใส่มือแล้วขอเงิน คืนไปได้เลย'),
      b('Some charms are only given, by a temple or a teacher. Wait until one is offered.', 'บางอย่างเป็นของที่วัดหรือครูมอบให้เท่านั้น รอให้ท่านให้เอง'),
      b('Coral, shells, feathers, seeds and dried plants may be stopped at the border. Choose metal, glass, clay or cloth.', 'ปะการัง เปลือกหอย ขนนก เมล็ดพืช และต้นไม้แห้ง อาจนำเข้าประเทศไม่ได้ เลือกแบบโลหะ แก้ว ดินเผา หรือผ้าแทน'),
    ],
  },
  {
    id: 'wildlife',
    title: b('Ivory, tiger and other animals', 'งา เขี้ยวเสือ และสัตว์คุ้มครอง'),
    tone: 'care',
    lines: [
      b('Don’t buy ivory. In Thailand it is only legal if its owner registered it, and taking it in or out of the country is against the law.', 'ไม่ซื้อขายงาช้าง ในไทยงาที่ไม่ได้ขึ้นทะเบียนผิดกฎหมาย และห้ามนำเข้าหรือนำออกนอกประเทศ'),
      b('Tiger teeth, claws and skin are illegal to sell. Leave pangolin scales and hornbill casque alone too.', 'เขี้ยวเสือ เล็บเสือ และหนังเสือซื้อขายไม่ได้ เกล็ดลิ่นและโหนกนกเงือกก็ควรเลี่ยง'),
      b('Wood, metal, clay and resin make charms people honour just as much. To report a sale, call 1362, the wildlife hotline.', 'แบบไม้ โลหะ ดิน หรือเรซินก็บูชาได้เหมือนกัน เจอคนขายของจากสัตว์ป่า แจ้งสายด่วน 1362'),
    ],
  },
  {
    id: 'remains',
    title: b('Nothing from a human body', 'ไม่รับของที่ทำจากร่างกายคน'),
    tone: 'care',
    lines: [
      b('No good charm needs any part of a person’s body. If someone offers bones, oil from a body or any other part, refuse and call the police on 191.', 'เครื่องรางที่ดีไม่ต้องใช้ชิ้นส่วนร่างกายคน ถ้ามีคนเสนอกระดูก น้ำมันจากศพ หรือชิ้นส่วนร่างกายใดๆ ให้ปฏิเสธและแจ้งตำรวจ 191'),
      b('This app doesn’t cover charms or spells meant to control another person’s heart.', 'แอปนี้ไม่มีเครื่องรางหรือคาถาที่ใช้บังคับใจคนอื่น'),
    ],
  },
  {
    id: 'poison',
    title: b('Charms that hold poison', 'ของที่มีสารพิษ'),
    tone: 'care',
    lines: [
      b('Bia kae holds mercury, and the red ink on old paper charms can be cinnabar, which has mercury in it. Don’t open, burn or taste them, and keep them from children.', 'เบี้ยแก้มีปรอทอยู่ข้างใน ส่วนหมึกแดงบนยันต์เก่าอาจเป็นชาดซึ่งมีปรอท ห้ามแกะ ห้ามเผา ห้ามชิม และเก็บให้พ้นมือเด็ก'),
      b('Never drink the ash of a charm.', 'ห้ามดื่มน้ำผสมเถ้ายันต์'),
    ],
  },
]

export const BUY_SOURCES: readonly Source[] = [CSRC.buddhaAmulet, CSRC.thanScam, CSRC.aoc, CSRC.traffic, CSRC.tatIvory, CSRC.kumanThong, CSRC.who]
