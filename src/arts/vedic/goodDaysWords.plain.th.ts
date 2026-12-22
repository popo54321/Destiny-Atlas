// ภาษาไทยแบบเข้าใจง่ายสำหรับดวงอินเดียในหน้าหาฤกษ์ (ROADMAP 8e). Same shape as VEDIC_GD_TH:
// each reason leads with everyday Thai, and the art's own term follows after the TERM mark
// (src/calendar/gooddays/term.ts). Entries left as VEDIC_GD_TH were plain already.
import { addTerm, pt, termOf, textOf, withTerm } from '../../calendar/gooddays/term.ts'
import { KARANA_NAME_TH, LUNAR_MONTH_TH, TARA_TH, WEEKDAY_TH, YOGA_NAME_TH, tithiNameTh } from './texts.th.ts'
import { karanaName } from './vedic.ts'
import type { NakClass, VedicGdWords } from './goodDaysWords.ts'
import { CHOG, NAK, VEDIC_GD_TH } from './goodDaysWords.th.ts'

const NAK_PLAIN: Record<NakClass, string> = { fixed: 'เรื่องที่อยากให้อยู่นาน', movable: 'การเดินทาง', fierce: 'เรื่องที่ต้องเด็ดขาด', mixed: 'เรื่องทั่วไป', swift: 'เรื่องที่อยากให้เสร็จเร็ว', soft: 'ความรักและงานมงคล', sharp: 'งานยากที่ต้องเด็ดขาด' }

/** The name of each stretch in plain words. */
const CHOG_PLAIN: Record<string, string> = { Udveg: 'ช่วงที่ใจไม่ค่อยสงบ', Chal: 'ช่วงเดินทาง', Labh: 'ช่วงโชคลาภ', Amrit: 'ช่วงที่ดีที่สุด', Kaal: 'ช่วงที่ต้องระวัง', Shubh: 'ช่วงมงคล', Rog: 'ช่วงที่ควรพัก' }

export const VEDIC_GD_PLAIN_TH: VedicGdWords = {
  ...VEDIC_GD_TH,
  tithi: (shukla, t) => {
    const n = ((t - 1) % 15) + 1
    const text = t === 15 ? 'วันเพ็ญ' : t === 30 ? 'วันเดือนดับ' : `${shukla ? 'ขึ้น' : 'แรม'} ${n} ค่ำ`
    return withTerm(text, `${shukla ? 'ศุกลปักษ์' : 'กฤษณปักษ์'} ${tithiNameTh(t)}`)
  },
  amavasyaRite: withTerm('วันเดือนดับ วันทำพิธีให้บรรพบุรุษ', 'อมาวสยา'),
  amavasya: withTerm('วันเดือนดับ ไม่เริ่มเรื่องใหม่', 'อมาวสยา'),
  rikta: (tn) => addTerm(pt`${tn} ตำราอินเดียให้เลี่ยงการเริ่มงานมงคล`, 'ดิถีริกตา'),
  goodTithi: (tn) => addTerm(pt`${tn}: วันดีตามตำราอินเดีย`, 'ดิถี'),
  lateWaning: (tn) => addTerm(pt`${tn}: ปลายข้างแรม ไม่ค่อยเหมาะกับงานแต่งและขึ้นบ้านใหม่`, 'ดิถี'),
  ekadashi: withTerm('วันถือศีลอดและบูชา', 'เอกาทศี'),
  purnima: withTerm('วันเพ็ญ วันศักดิ์สิทธิ์สำหรับบูชา', 'ปูรณิมา'),
  sankranti: withTerm('ดวงอาทิตย์ย้ายราศีวันนี้ ตำราให้เลี่ยงงานมงคล', 'สงกรานต์'),
  nakClass: NAK_PLAIN,
  nak: (n, cls) => withTerm(`กลุ่มดาวที่เหมาะกับ${NAK_PLAIN[cls]}`, `นักษัตร${NAK[n]} กลุ่ม${VEDIC_GD_TH.nakClass[cls]}`),
  nakSuits: (nn) => pt`ดวงจันทร์อยู่ใน${nn} ใช้กับเรื่องนี้ได้ดี`,
  nakAvoid: (nn) => pt`ดวงจันทร์อยู่ใน${nn} ตำราว่าไม่เหมาะกับงานมงคล`,
  nakPlain: (nn) => pt`ดวงจันทร์อยู่ใน${nn}`,
  nakMoves: (n, time) => withTerm(`ดวงจันทร์ย้ายเข้ากลุ่มดาวถัดไปเวลา ${time}`, `นักษัตร${NAK[n]}`),
  nakSince: (time) => `อยู่ตรงนี้ตั้งแต่ ${time}`,
  beneficDay: (wd) => withTerm(`${WEEKDAY_TH[wd]}เหมาะจะเริ่มงานมงคล`, 'วันของดาวศุภเคราะห์'),
  harshDay: (wd) => withTerm(`${WEEKDAY_TH[wd]}ไม่เหมาะจะเริ่มงานมงคล`, 'วันของดาวบาปเคราะห์'),
  loanTuesday: withTerm('ธรรมเนียมว่ากู้เงินวันอังคารแล้วใช้คืนยาก', 'มังคลวาร'),
  repayTuesday: withTerm('ธรรมเนียมว่าใช้หนี้วันอังคารแล้วหนี้จะไม่กลับมาอีก', 'มังคลวาร'),
  noHaircut: (wd) => withTerm(`ตามตำราโบราณ ห้ามตัดผม${WEEKDAY_TH[wd]}`, 'ตำราเกษากรรม'),
  mahapata: (y) => withTerm('วันนี้ตำราให้เลี่ยงเรื่องสำคัญทุกเรื่อง', `โยค${YOGA_NAME_TH[y]} มหาปาตะ`),
  badYoga: (y) => withTerm('ช่วงนั้นดวงอาทิตย์กับดวงจันทร์อยู่ในตำแหน่งที่ไม่ค่อยดีต่อกัน', `โยค${YOGA_NAME_TH[y]}`),
  goodYoga: (y) => withTerm('วันนี้ดวงอาทิตย์กับดวงจันทร์อยู่ในตำแหน่งที่ดีต่อกัน', `โยค${YOGA_NAME_TH[y]}`),
  vishti: (from, to) => withTerm(`อย่าจัดงานมงคลช่วง ${from}–${to ?? 'หลังเที่ยงคืน'}`, 'กรณะวิษฏิ (ภัทรา)'),
  taraGood: (tara, birthNak) => withTerm(`วันนี้ดีกับดวงของคุณ ${TARA_TH[tara].text}`, `ตาราพละ: ${TARA_TH[tara].name} (${TARA_TH[tara].en}) จากนักษัตร${NAK[birthNak]}`),
  taraBad: (tara) => withTerm(`วันนี้ไม่ค่อยดีกับดวงของคุณ ${TARA_TH[tara].text}`, `ตาราพละ: ${TARA_TH[tara].name} (${TARA_TH[tara].en})`),
  taraNeutral: (tara) => withTerm('วันนี้ดวงจันทร์อยู่กลุ่มดาวเดียวกับตอนคุณเกิด อารมณ์อ่อนไหวง่าย ทำเรื่องธรรมดาก็พอ', `ตาราพละ: ${TARA_TH[tara].name} (${TARA_TH[tara].en})`),
  chandrashtamaBlock: withTerm('วันนี้คุณอาจเหนื่อยหรือหงุดหงิดง่าย เลื่อนเรื่องใหญ่ไปก่อน เป็นช่วงที่อ่อนไหวที่สุดของเดือน', 'จันทราษฏมะ ราศีที่ 8 จากดวงจันทร์กำเนิด'),
  chandrashtama: withTerm('วันนี้คุณอาจเหนื่อยหรือหงุดหงิดง่าย เลื่อนเรื่องใหญ่ไปก่อน', 'จันทราษฏมะ ราศีที่ 8 จากดวงจันทร์กำเนิด'),
  moon8From: (time) => withTerm(`ตั้งแต่ ${time} น. เป็นช่วงที่คุณต้องระวังที่สุด ทำให้เสร็จก่อนเวลานั้น`, 'จันทราษฏมะ ราศีที่ 8 จากดวงจันทร์กำเนิด'),
  moon8Until: (time) => withTerm(`ก่อน ${time} น. เป็นช่วงที่คุณต้องระวังที่สุด เริ่มหลังเวลานั้น`, 'จันทราษฏมะ ราศีที่ 8 จากดวงจันทร์กำเนิด'),
  noOpen: withTerm('วันนี้ดวงจันทร์ไม่เหมาะกับเรื่องนี้นานถึง 1 ชั่วโมงเลยสักช่วง', 'นักษัตร ดิถี โยค และกรณะ'),
  nightOnly: (time, next) => withTerm(`ช่วงดีมีแค่ตั้งแต่ ${time} น. ${next ? 'ของเช้าวันถัดไป ' : ''}เลือกวันอื่นสะดวกกว่า`, 'มุหูรตะ'),
  noHour: withTerm('ดวงจันทร์วันนี้เหมาะกับเรื่องนี้ แต่ไม่มีช่วงเวลาไหนดีพอ', 'มุหูรตะ'),
  cbGood: (house) => withTerm('วันนี้คุณน่าจะสดชื่นและอารมณ์ดี', `จันทรพละ: ราศีที่ ${house} จากดวงจันทร์กำเนิด`),
  cbBad: (house) => withTerm('วันนี้คุณอาจเหนื่อยง่าย', `จันทรพละ: ราศีที่ ${house} จากดวงจันทร์กำเนิด`),
  kharmas: (dhanu) => withTerm(`เดือนที่ไม่จัดงานแต่งและขึ้นบ้านใหม่ (ดวงอาทิตย์อยู่${dhanu ? 'ราศีธนู' : 'ราศีมีน'})`, 'ขรมาส'),
  chaturmas: (m) => withTerm('สี่เดือนที่เทพบรรทม งานแต่งและขึ้นบ้านใหม่ให้รอก่อน', `จาตุรมาส (${LUNAR_MONTH_TH[m]})`),
  adhika: (m) => withTerm('เดือนแทรกในปฏิทินอินเดีย เลี่ยงงานพิธี', `อธิกมาส ${LUNAR_MONTH_TH[m]}`),
  sunWaits: withTerm('เดือนที่ตำราอินเดียไม่จัดงานแต่ง', 'ดวงอาทิตย์อยู่ราศีกรกฎ สิงห์ หรือกันย์'),
  shukraAsta: withTerm('ช่วงนี้มองไม่เห็นดาวศุกร์ ตำราให้เว้นงานแต่งและขึ้นบ้านใหม่', 'ศุกร์อัสตะ'),
  guruAsta: withTerm('ช่วงนี้มองไม่เห็นดาวพฤหัสบดี ตำราให้เว้นงานแต่งและขึ้นบ้านใหม่', 'คุรุอัสตะ'),
  panchakaFuneral: withTerm('ดวงจันทร์อยู่ราศีกุมภ์หรือมีน วันนี้ตำราอินเดียให้ทำพิธีแก้ก่อนพิธีฌาปนกิจ ปรึกษาผู้รู้', 'ปัญจกะ'),
  panchakaBed: (bed) => withTerm(`ห้าม${bed ? 'ทำหรือตั้งเตียง' : 'มุงหลังคา'}ขณะดวงจันทร์อยู่ราศีกุมภ์หรือมีน`, 'ปัญจกะ'),
  panchakaSouth: withTerm('อย่าออกเดินทางไปทางทิศใต้วันนี้', 'ปัญจกะ'),
  best: (o) =>
    withTerm(
      `${o.from}–${o.to}${o.abhijit === 'is' ? ' ช่วงเที่ยงที่ดี' : o.abhijit === 'takes' ? ' รวมช่วงเที่ยงที่ดี' : ''} ไม่ตรงกับช่วงไม่ดี ${o.rahuFrom}–${o.rahuTo}${o.bhadra ? ' และช่วงไม่ดีครึ่งวัน' : ''}`,
      o.abhijit ? 'อภิชิตมุหูรตะ' : null,
      'ราหูกาล',
      o.bhadra ? 'ภัทรา' : null,
    ),
  panchang: (o) => withTerm(`อาทิตย์ขึ้นเวลา ${o.sunrise}`, `ปัญจางค์: ${termOf(o.tithi) ?? o.tithi} นักษัตร${NAK[o.nak]} โยค${YOGA_NAME_TH[o.yoga]} กรณะ${KARANA_NAME_TH[karanaName(o.karana)] ?? ''}`),
  slotsNote: withTerm(
    'แบ่งกลางวันและกลางคืนเป็นอย่างละ 8 ช่วง นับจากพระอาทิตย์ขึ้นและตก ตามปฏิทินอินเดียเหนือส่วนใหญ่ แต่ละช่วงบอกว่าดีหรือไม่ดี ก่อนพระอาทิตย์ขึ้นยังนับเป็นคืนของวันก่อน',
    'โจฆฑิยะ ราหูกาล ยมคัณฑะ คุลิกกาล ทุรมุหูรตะ วิษฏิ อภิชิตมุหูรตะ',
  ),
  chog: (name) => withTerm(CHOG_PLAIN[name] ?? '', `โจฆฑิยะ${CHOG[name] ?? ''}`),
  chogNote: {
    amrit: 'ทำได้ทุกเรื่อง',
    shubh: 'เหมาะกับงานพิธีและการเริ่มเรื่องใหม่',
    labh: 'ได้ผลดีเรื่องธุรกิจและการเรียน',
    chalGood: 'เหมาะกับการเดินทาง',
    chal: 'ไม่ดีไม่ร้าย เหมาะกับการเดินทาง',
    udvegGov: 'อาจกังวลใจ แต่เหมาะกับการติดต่อราชการ',
    udveg: 'อาจกังวลใจ เลี่ยงการเริ่มเรื่องใหม่',
    kaal: 'ไม่ควรเริ่มเรื่องใหม่',
    rog: 'ไม่ควรเริ่มเรื่องใหม่',
  },
  bar: {
    rahu: { name: withTerm('ช่วงไม่ดี', 'ราหูกาล'), note: 'ไม่เริ่มเรื่องใหม่' },
    yama: { name: withTerm('ช่วงไม่ดี', 'ยมคัณฑะ'), note: 'ไม่เริ่มเรื่องใหม่' },
    gulika: { name: withTerm('ช่วงไม่ดี', 'คุลิกกาล'), note: 'เลี่ยงการเริ่มเรื่องใหม่' },
    vishti: { name: withTerm('ช่วงไม่ดีครึ่งวัน', 'วิษฏิ (ภัทรา)'), note: 'ไม่ควรจัดงานมงคล' },
    newmoon: { name: withTerm('จันทร์ดับ', 'อมาวสยา'), note: 'ไม่เริ่มเรื่องใหม่' },
    mahapata: { name: withTerm('ช่วงไม่ดี', 'โยคมหาปาตะ'), note: 'เลี่ยงเรื่องสำคัญทุกเรื่อง' },
    moon8: { name: withTerm('ช่วงที่คุณต้องระวัง', 'จันทราษฏมะ'), note: 'อาจเหนื่อยหรือหงุดหงิดง่าย เลื่อนเรื่องใหญ่ไปก่อน' },
    naidhana: { name: withTerm('ช่วงที่คุณควรพัก', 'ตาราไนธนะ'), note: 'กลุ่มดาวที่ไม่ถูกกับดวงคุณที่สุดของเดือน' },
    dur: { name: withTerm('ช่วงไม่ดี', 'ทุรมุหูรตะ'), note: 'ไม่เริ่มเรื่องใหม่' },
  },
  barJoin: (names) => withTerm([...new Set(names.map(textOf))].join(' + '), ...names.map(termOf)),
  weakLimb: { star: withTerm('ช่วงนี้ดี แต่กลุ่มดาวของวันเหมาะกับเรื่องที่ต้องเด็ดขาดมากกว่า', 'นักษัตรดุหรือแข็งกร้าว'), offlist: withTerm('ช่วงนี้ดี แต่กลุ่มดาวของดวงจันทร์ไม่ค่อยเหมาะกับเรื่องนี้', 'นักษัตร'), rikta: withTerm('ช่วงนี้ดี แต่เป็นวันที่ตำราให้เลี่ยงงานมงคล', 'ดิถีริกตา'), tithi: withTerm('ช่วงนี้ดี แต่เป็นค่ำที่ไม่ใช้กับงานแต่ง', 'ดิถี'), yoga: withTerm('ช่วงนี้ดี แต่ดวงอาทิตย์กับดวงจันทร์อยู่ในตำแหน่งที่ไม่ใช้กับงานแต่ง', 'โยค'), quarter: withTerm('ช่วงนี้ดี แต่ดวงจันทร์อยู่ชิดขอบกลุ่มดาว ไม่ใช้กับงานแต่ง', 'บาทของนักษัตร') },
  abhijit: withTerm('ช่วงเที่ยงที่ดี', 'อภิชิตมุหูรตะ'),
  abhijitNote: 'เริ่มอะไรช่วงนี้ก็ดี',
}
