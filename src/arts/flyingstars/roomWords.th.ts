// The Thai words for the rooms on the plan and a condo's two readings (J42). The English is in roomWords.ts.
import { thaiList, thaiYear } from '../../i18n/thai.ts'
import type { Palace } from './flyingstars.ts'
import type { RoomKind } from './home.types.ts'
import { VASTU } from './rooms.ts'
import type { RoomWords } from './roomWords.types.ts'

const D: Record<Palace, string> = { C: 'กลางบ้าน', N: 'เหนือ', S: 'ใต้', E: 'ตะวันออก', W: 'ตะวันตก', NE: 'ตะวันออกเฉียงเหนือ', SE: 'ตะวันออกเฉียงใต้', NW: 'ตะวันตกเฉียงเหนือ', SW: 'ตะวันตกเฉียงใต้' }
/** A part of the home: ทิศใต้, or กลางบ้าน. */
const dir = (p: Palace) => (p === 'C' ? D.C : `ทิศ${D[p]}`)
const at = (p: Palace) => (p === 'C' ? 'ตรงกลางบ้าน' : `ทาง${dir(p)}`)
const list = (ps: readonly Palace[]) => thaiList(ps.map(dir))
const or = (ps: readonly Palace[]) => ps.map(dir).join(' หรือ')
const ROOM: Record<RoomKind, string> = { door: 'ประตูหน้าบ้าน', bedroom: 'ห้องนอน', kitchen: 'ห้องครัว', toilet: 'ห้องน้ำ', desk: 'โต๊ะทำงาน', living: 'ห้องนั่งเล่น', shelf: 'หิ้งพระ', storage: 'ที่เก็บของ' }

const VASTU_TIP: Record<RoomKind, string> = {
  door: 'ดูแลทางเข้าให้สะอาด สว่าง และไม่มีของขวาง',
  bedroom: 'นอนหันหัวไปทางใต้หรือตะวันออก',
  kitchen: 'ถ้าเตาหันได้ ให้ยืนทำกับข้าวหันหน้าไปทางตะวันออก และวางเตาห่างจากอ่างล้างจาน',
  toilet: 'ปิดประตู ปิดฝาชักโครก และเปิดพัดลมดูดอากาศ',
  desk: 'นั่งหันหน้าไปทางตะวันออกหรือเหนือ',
  living: 'วางเฟอร์นิเจอร์หนักๆ ชิดด้านใต้หรือตะวันตก แล้วเว้นกลางห้องให้โล่ง',
  shelf: 'เวลาไหว้ให้หันหน้าไปทางตะวันออกหรือเหนือ',
  storage: 'ของหนักให้อยู่ทางตะวันตกเฉียงใต้ ส่วนทางตะวันออกเฉียงเหนืออย่าวางของเยอะ',
}

export const TH: RoomWords = {
  title: 'ห้องของคุณ',
  how: 'เลือกห้อง แล้วกดส่วนของบ้านที่ห้องนั้นอยู่ กดซ้ำเพื่อเอาออก แอปจะบันทึกไว้กับบ้านหลังนี้',
  where: 'ไม่แน่ใจว่าอยู่ส่วนไหน ให้ยืนกลางบ้านแล้วดูเข็มทิศว่าห้องนั้นอยู่ทางไหน ถ้าห้องกินพื้นที่สองส่วน ให้กดทั้งสองช่อง',
  pick: 'เลือกห้อง',
  room: ROOM,
  grid: 'ผังบ้านของคุณ ทิศใต้อยู่ด้านบน',
  square: ({ place, rooms, kind, has }) => `${place} ${rooms.length ? `มี${thaiList(rooms)}` : 'ยังไม่มีห้อง'} กดเพื่อ${has ? 'เอา' : 'ใส่'}${ROOM[kind]}${has ? 'ออก' : ''}`,
  added: (kind, place) => `ใส่${ROOM[kind]}แล้ว ${place}`,
  removed: (kind, place) => `เอา${ROOM[kind]}ออกแล้ว ${place}`,
  empty: 'ใส่ห้องลงในผังก่อน แล้วคำแนะนำจะขึ้นตรงนี้',
  adviceTitle: 'คำแนะนำทีละห้อง',
  roomAt: (kind, p) => `${ROOM[kind]}อยู่${at(p)}`,
  grade: { good: 'อยู่ถูกที่แล้ว', fine: 'อยู่ตรงนี้ได้', care: 'ดูแลเพิ่มนิดหน่อย' },
  remove: 'เอาออก',
  removeRoom: (kind, place) => `เอา${ROOM[kind]}ออก ${place}`,
  says: ({ kind, cell, grade }) => {
    if (kind === 'toilet' && grade === 'good') return 'ห้องน้ำอยู่ตรงนี้ดีแล้ว เพราะเป็นมุมที่ไม่ค่อยเหมาะกับห้องอื่น'
    if (kind === 'storage' && grade === 'good') return 'มุมนี้ไม่ค่อยเหมาะกับห้องอื่น ใช้เก็บของดีแล้ว'
    if (kind === 'toilet' && ['money', 'both', 'touchy', 'rest'].includes(cell)) return 'บางอาจารย์เสียดายที่มุมดีๆ เป็นห้องน้ำ แต่แค่ดูแลให้สะอาดก็พอ'
    if (kind === 'storage' && ['money', 'both', 'touchy', 'rest'].includes(cell)) return 'เก็บของได้ แต่มุมนี้เป็นมุมดีของบ้าน ถ้าจัดเป็นห้องที่ใช้บ่อยก็ดีเหมือนกัน'
    if (cell === 'centre' && grade === 'care') return `กลางบ้านควรโล่ง ถ้า${ROOM[kind]}ต้องอยู่ตรงนี้ ให้เก็บให้เรียบร้อย แห้ง และอากาศถ่ายเท`
    if (grade === 'care') return kind === 'door' ? 'มุมนี้ต้องดูแลหน่อย แต่ประตูย้ายไม่ได้และไม่จำเป็นต้องย้าย' : `มุมนี้ไม่ค่อยเหมาะกับ${ROOM[kind]} ปรับนิดหน่อยก็พอ`
    if (kind === 'door') return grade === 'good' ? 'เป็นมุมที่ดีมากกับเรื่องเงินและงาน เข้าออกทางนี้ได้เลย' : 'มุมนี้กลางๆ เป็นประตูหน้าบ้านได้'
    if (kind === 'bedroom') return grade === 'good' ? 'เป็นมุมที่เหมาะกับการนอนมาก' : 'นอนตรงนี้ได้สบาย'
    if (kind === 'living' && cell === 'centre') return 'กลางบ้านควรโล่งอยู่แล้ว ห้องนั่งเล่นจึงเหมาะกับตรงนี้'
    if (grade === 'good') return kind === 'desk' ? 'เป็นมุมที่ดีมากกับเรื่องงานและเงิน' : 'มุมนี้ยิ่งมีคนอยู่ มีเสียงพูดคุย ก็ยิ่งดี'
    if (kind === 'shelf') return 'อยู่มุมไหนก็ได้ ดูแลหิ้งให้ดีสำคัญกว่า'
    return ''
  },
  todo: ({ kind, turn, better, grade }, thai) => {
    const second = turn[1] ? ` หรือ${dir(turn[1])}` : ''
    const out: Record<RoomKind, string[]> = {
      door: ['ดูแลทางเข้าให้สว่าง สะอาด และไม่มีของขวาง'],
      bedroom: [`หันหัวเตียงไปทาง${dir(turn[0])}${second} ให้ชิดผนังทึบ`, 'ถ้ามีกระจกส่องเตียง ให้หันไปทางอื่นหรือหาผ้าคลุม'],
      kitchen: ['เว้นที่ระหว่างเตากับอ่างล้างจาน', 'เช็ดคราบมัน ซ่อมก๊อกที่หยด และเปิดเครื่องดูดควัน'],
      toilet: ['ปิดประตู ปิดฝาชักโครก และดูแลให้แห้ง อากาศถ่ายเท'],
      desk: [`นั่งหันหน้าไปทาง${dir(turn[0])}${second} ให้มีผนังอยู่ด้านหลัง`],
      living: ['เปิดให้สว่าง และเว้นทางเดินให้โล่ง'],
      shelf: [thai ? 'ตั้งให้สูงกว่าศีรษะ หันไปทางเหนือ ตะวันออกเฉียงเหนือ หรือตะวันออก' : 'ตั้งให้สูงกว่าศีรษะ และดูแลให้สะอาด', 'อย่าให้ติดผนังเดียวกับห้องน้ำ'],
      storage: ['คัดของที่ไม่ใช้ออก ที่เหลืออย่าวางกองกับพื้น'],
    }
    const extra = !better ? [] : kind === 'bedroom' ? [`ถ้าเลือกห้องได้ ห้อง${at(better)}เหมาะกับการนอนมากกว่า`] : [`ถ้าย้ายโต๊ะได้ ${at(better)}ดีกับงานมากกว่า`]
    const calm = grade === 'care' && (kind === 'bedroom' || kind === 'living' || kind === 'desk') ? ['ให้ห้องสงบ สว่าง และเรียบร้อย'] : []
    return [...out[kind], ...calm, ...extra]
  },
  year: ({ year, until }) =>
    year === 'five'
      ? `ถึงวันที่ 4 กุมภาพันธ์ ${thaiYear(until)} ปล่อยมุมนี้ไว้เฉยๆ ก่อน อย่าเจาะ รีโนเวต หรือทำงานเสียงดัง`
      : year === 'two'
        ? `ถึงวันที่ 4 กุมภาพันธ์ ${thaiYear(until)} ให้มุมนี้สว่าง อากาศถ่ายเท และสงบ`
        : year === 'noBuilding'
          ? `ถึงวันที่ 4 กุมภาพันธ์ ${thaiYear(until)} อย่าเพิ่งเริ่มรีโนเวตตรงนี้`
          : null,
  metal: 'บางคนวางของโลหะที่มีอยู่แล้วไว้ตรงนี้ด้วย เช่น ชามทองเหลือง เป็นความเชื่อ ไม่ต้องซื้ออะไรเพิ่ม',
  vastuName: 'วาสตุอินเดีย',
  vastu: (kind, view) =>
    view === 'best' ? `วาสตุว่า${ROOM[kind]}อยู่ตรงนี้ดีที่สุด ${VASTU_TIP[kind]}` : `วาสตุแนะให้${ROOM[kind]}อยู่ทาง${or(VASTU[kind].best)} แต่ของคุณอยู่ที่เดิมได้ ${VASTU_TIP[kind]}`,
  kimonName: 'ความเชื่อเรื่องบ้านของญี่ปุ่น',
  kimonTerm: { NE: '鬼門', SW: '裏鬼門' },
  kimon: (kind, p, view) =>
    view === 'fine'
      ? `คนญี่ปุ่นดูแลด้าน${D[p]}ให้สะอาดเป็นพิเศษ ${ROOM[kind]}อยู่ตรงนี้ได้ แค่เก็บให้เรียบร้อย`
      : `คนญี่ปุ่นเลี่ยงไม่ให้${ROOM[kind]}อยู่ด้าน${D[p]} ถ้าของคุณอยู่ตรงนี้ ให้ดูแลให้สะอาด แห้ง สว่าง และอากาศถ่ายเทก็พอ บางคนวางเกลือถ้วยเล็กๆ ไว้ด้วยแล้วเปลี่ยนบ่อยๆ`,
  otherNote: 'แต่ละตำราชอบคนละทิศ บ้านที่ถูกทุกตำราแทบไม่มี คนที่เขียนเรื่องนี้เองก็บอกว่าบ้านที่อยู่แล้วสบายใจสำคัญกว่า',
  readingTitle: (name) => `${name}: ห้องของคุณ`,
  readingIntro: 'ห้องที่คุณใส่ไว้ในผัง แต่ละห้องบอกว่าควรทำอะไรก่อน ทุกข้อทำได้โดยไม่ต้องเสียเงิน',
  plain: (facts) => {
    const names = (xs: typeof facts) => thaiList(xs.map((f) => `${ROOM[f.kind]}${at(f.at)}`))
    const good = facts.filter((f) => f.grade === 'good').slice(0, 3)
    const care = facts.filter((f) => f.grade === 'care').slice(0, 3)
    const bed = facts.find((f) => f.kind === 'bedroom')
    const desk = facts.find((f) => f.kind === 'desk')
    const five = facts.find((f) => f.year === 'five')
    return [
      good.length ? `${names(good)} อยู่ถูกที่แล้ว` : '',
      care.length ? `${names(care)} ให้ดูแลเพิ่มนิดหน่อย ทำให้สะอาด สว่าง และเรียบร้อย` : '',
      !good.length && !care.length ? 'ห้องของคุณอยู่ที่เดิมได้ทั้งหมด' : '',
      [
        bed ? `หันหัวเตียงไปทาง${dir(bed.turn[0])}` : '',
        desk ? `นั่งทำงานหันหน้าไปทาง${dir(desk.turn[0])}` : '',
        five ? `ถึงวันที่ 4 กุมภาพันธ์ ${thaiYear(five.until)} อย่าเจาะหรือทำงานเสียงดัง${at(five.at)}` : '',
      ].filter(Boolean).join(' '),
    ].filter(Boolean)
  },
  house: 'บ้าน',
  condo: 'คอนโด',
  homeType: 'ที่อยู่ของคุณ',
  condoFacing: 'ระเบียงหรือหน้าต่างบานใหญ่ที่สุดหันไปทางไหน (องศาเข็มทิศ)',
  entranceLabel: 'ทางเข้าหลักของตึกหันไปทางไหน (องศา ถ้ารู้)',
  entranceHelp: 'ถ้าไม่รู้ ปล่อยว่างไว้ก่อน แล้วมาใส่ทีหลังได้',
  condoFront: 'หน้าบ้านของคอนโดในหน้านี้คือด้านระเบียงหรือหน้าต่างบานใหญ่ที่สุด',
  addEntrance: 'บางอาจารย์ใช้ทางเข้าหลักของตึกแทน กดแก้ไขแล้วใส่ทิศของทางเข้า จะได้เห็นทั้งสองแบบ',
  frontsTitle: 'คอนโดอ่านได้สองแบบ',
  frontsWhy: 'อาจารย์แต่ละคนนับหน้าคอนโดคนละด้าน ให้เริ่มจากข้อที่สองแบบตรงกันก่อน ข้อที่ไม่ตรงกันให้ยึดด้านระเบียง',
  same: 'วัดจากด้านไหนก็ได้คำตอบเดียวกัน ไม่ต้องเลือก',
  agree: (t) =>
    [
      t.sleep.length ? `ตรงกันว่าเหมาะกับการนอน: ${list(t.sleep)}` : '',
      t.work.length ? `ตรงกันว่าเหมาะกับการทำงานหรือห้องที่ใช้บ่อย: ${list(t.work)}` : '',
      t.quiet.length ? `ตรงกันว่าควรให้เงียบไว้: ${list(t.quiet)}` : '',
    ].filter(Boolean),
  noAgree: 'สองแบบไม่มีมุมไหนตรงกันเลย ให้ยึดด้านระเบียง',
  byBalcony: 'วัดจากระเบียง',
  byBuilding: 'วัดจากทางเข้าตึก',
  sleepRow: 'นอนตรงไหนดี',
  workRow: 'ทำงานตรงไหนดี',
  place: (p) => dir(p),
  condoReading: (name) => `${name}: อ่านจากระเบียงและจากทางเข้าตึก`,
  condoPlain: (t) => {
    if (t.same) return ['วัดจากระเบียงหรือทางเข้าตึกก็ได้คำตอบเดียวกัน']
    const both = [t.sleep.length ? `สองแบบตรงกันว่า${list(t.sleep)}เหมาะกับการนอน` : '', t.work.length ? `${t.sleep.length ? 'และ' : 'สองแบบตรงกันว่า'}${list(t.work)}เหมาะกับการทำงาน` : ''].filter(Boolean)
    return [
      both.length ? both.join(' ') : 'สองแบบไม่มีมุมนอนหรือมุมทำงานที่ตรงกัน ให้ยึดด้านระเบียง',
      `วัดจากระเบียง ให้นอน${at(t.balcony.sleep)} และทำงาน${at(t.balcony.work)}`,
      `วัดจากทางเข้าตึก ให้นอน${at(t.building.sleep)} และทำงาน${at(t.building.work)}`,
    ]
  },
  buildingChart: 'ผังที่วัดจากทางเข้าตึก',
  renterTitle: 'เช่าอยู่ ปรับอะไรได้บ้าง',
  renter: {
    can: 'ทำได้เลย ไม่เสียเงิน',
    canList: ['เลือกว่าจะนอนห้องไหน หันเตียงและโต๊ะไปทางไหน', 'ม่าน โคมไฟ พรม และที่วางกระจก', 'ปิดประตูห้องน้ำ ปิดฝาชักโครก เปิดพัดลมดูดอากาศ และเก็บของหน้าประตูให้โล่ง'],
    ask: 'ถามเจ้าของห้องก่อน',
    askList: ['ทาสีห้อง หรืออะไรก็ตามที่ต้องเจาะผนัง'],
    cannot: 'ปล่อยไว้อย่างเดิม',
    cannotList: ['ประตูหน้าห้อง หน้าต่าง ครัว และห้องน้ำ แค่ดูแลให้สะอาด สว่าง และแห้งก็พอ'],
  },
}
