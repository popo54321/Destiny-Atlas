// Plain words for the stove, a bed for two, luck resting in the middle of the home, what stands
// outside, and rented rooms (J86). English and Thai side by side; the rules are in place.ts.
import type { Lang } from '../../i18n/lang.ts'
import { thaiYear } from '../../i18n/thai.ts'
import type { Palace } from './flyingstars.ts'
import type { OutsideKind } from './home.types.ts'
import type { OutsideFacts, RestingLuck } from './place.ts'

export interface PlaceWords {
  // The home form
  rentLabel: string
  rent: { own: string; rent: string }
  studioLabel: string
  studio: { rooms: string; one: string }
  shutLabel: string
  shut: { open: string; shut: string }
  doorLabel: string
  doorHelp: string
  /** The balcony stays shut, and the door's direction is not known yet. */
  doorMissing: string
  condoMeasure: string
  // Luck resting in the middle of the home
  restingTitle: (name: string) => string
  resting: (r: RestingLuck) => string
  // The kitchen
  stoveNote: string
  // A bed for two
  bedWho: string
  bedAlone: string
  bedNobody: string
  // Outside
  outsideTitle: string
  outsideWish: (o: { open: Palace | null; high: Palace | null }) => string
  outsideHow: string
  outsidePick: string
  outside: Record<OutsideKind, string>
  outsideGrid: string
  outsideSquare: (o: { place: string; here: string | null; kind: OutsideKind; has: boolean }) => string
  outsideAdded: (kind: OutsideKind, place: string) => string
  outsideRemoved: (kind: OutsideKind, place: string) => string
  /** "South: tall building or hill". */
  sideHas: (f: OutsideFacts) => string
  says: (f: OutsideFacts, until: number) => string[]
  /** Nothing outside says anything either way. */
  outsideFine: string
  outsideNote: string
  outsideReading: (name: string) => string
  // A studio
  studioTitle: string
  studioIntro: string
  studioList: string[]
  roomNumber: string
}

const P: Record<Palace, string> = { C: 'middle', N: 'north', S: 'south', E: 'east', W: 'west', NE: 'north-east', SE: 'south-east', NW: 'north-west', SW: 'south-west' }
const cap = (s: string) => s[0].toUpperCase() + s.slice(1)
const OUT: Record<OutsideKind, string> = { open: 'Open view', water: 'Water or a wide road', high: 'Tall building or hill' }

const EN: PlaceWords = {
  rentLabel: 'Do you rent it?',
  rent: { own: 'No', rent: 'Yes, I rent' },
  studioLabel: 'How many rooms?',
  studio: { rooms: 'Separate rooms', one: 'One room for everything' },
  shutLabel: 'Do you open the balcony or curtains most days?',
  shut: { open: 'Yes', shut: 'Rarely, or there is no balcony' },
  doorLabel: 'Which way your own front door faces, looking out (degrees, if you know)',
  doorHelp: 'If the balcony stays shut, the home is read from this door.',
  doorMissing: 'Your balcony stays shut, so your own front door is the better side to read from. Press edit to add which way it faces.',
  condoMeasure: 'In a condo, steel, lifts and power boxes can turn a phone compass a long way off. Take three readings, a step apart. If they differ by more than about 7°, find your building on a map app and read the direction there.',
  restingTitle: (name) => `${name}: luck that is on pause`,
  resting: (r) =>
    `${r.kind === 'money' ? 'This home’s luck with money is on pause until' : 'This home’s luck with rest and family is on pause until'} ${r.until}. ${r.kind === 'money' ? 'Work and earn as usual; just don’t count on the house to help.' : 'Rest and look after each other as usual; just don’t count on the house to help.'} If there is a window or door in the ${P[r.view]}, keep it clear.`,
  stoveNote: 'The old rule puts the stove in one of your less good directions, with its knobs facing a good one. This app counts from the side with the knobs, where the cook stands; some teachers count from the wall behind.',
  bedWho: 'Who else sleeps in this bed?',
  bedAlone: 'Nobody else',
  bedNobody: 'Two of you in this bed? Save the other person’s birth details in the app, and the advice will suit you both.',
  outsideTitle: 'What is outside',
  outsideWish: ({ open, high }) =>
    [
      open && open === high ? `This home likes an open view or something tall to the ${P[open]}; either is fine.` : '',
      open && open !== high ? `This home likes an open view, water or a wide road to the ${P[open]}.` : '',
      high && open !== high ? `It likes something tall and solid to the ${P[high]}, such as a building or a hill.` : '',
      !open && !high ? 'This home has no special wish for any side.' : '',
    ].filter(Boolean).join(' '),
  outsideHow: 'Choose what you see from a window or the balcony, then press the side it is on. Press again to take it off. Leave out any side you can’t see.',
  outsidePick: 'Choose what is there',
  outside: OUT,
  outsideGrid: 'The eight sides around your home, south at the top',
  outsideSquare: ({ place, here, kind, has }) => `${place}: ${here ?? 'nothing yet'}. ${has ? 'Take off' : 'Add'} ${OUT[kind].toLowerCase()}`,
  outsideAdded: (kind, place) => `${OUT[kind]} added: ${place}.`,
  outsideRemoved: (kind, place) => `${OUT[kind]} taken off: ${place}.`,
  sideHas: (f) => `${cap(P[f.at])}: ${OUT[f.kind].toLowerCase()}`,
  says: (f, until) => {
    const home = {
      moneyOpen: 'A good match. This is the side with the home’s money luck, and it likes to be open.',
      moneyHigh: 'The home’s money luck is on this side and likes it open. Keep the window here clean and the curtains open by day. A desk or a busy room on this side helps too.',
      peopleHigh: 'A good match. This is the side with the home’s luck for rest and family, and it likes something solid.',
      peopleOpen: 'The home’s luck for rest and family is on this side and likes something solid. A bookcase or cupboard you already have can stand on this side, or draw the curtains at night.',
      none: '',
    }[f.home]
    const area = f.area === 'waterGood' ? `Until ${until}, water to the ${P[f.at]} is welcome for any building.` : f.area === 'highGood' ? `Until ${until}, something tall to the ${P[f.at]} is welcome for any building.` : f.area === 'waterLess' ? `Until ${until}, teachers like water to the ${P[f.at]} less, for any building. You don’t need to do anything about it.` : ''
    const said = [home, area].filter(Boolean)
    return said.length ? said : ['Fine as it is.']
  },
  outsideFine: 'Nothing you have added outside needs any attention.',
  outsideNote: 'Nobody can move a building or a river, and you don’t have to. This is more useful when you are choosing a home. For a road that runs straight at the door, or a sharp corner pointing at it, see Lucky home.',
  outsideReading: (name) => `${name}: what is outside`,
  studioTitle: 'Bed, desk and stove in one room',
  studioIntro: 'It’s fine for them to share a part of the room. If one of these bothers you, here is a fix that leaves no mark:',
  studioList: [
    'Keep bedding, curtains and paper well away from the stove, and never sleep with it on.',
    'Feet pointing at the door: turn the bed, or put a low cabinet or a light curtain between.',
    'Bathroom door facing the bed: keep it shut, or hang a curtain over it.',
    'Bed under a beam: move it 30 to 50 cm away.',
    'Mirror showing the bed: turn it, or cover it at night.',
    'Desk: sit with a solid wall behind you.',
  ],
  roomNumber: 'Floor and room numbers have nothing to do with directions. You can check yours on the Lucky numbers page.',
}

const D: Record<Palace, string> = { C: 'กลางบ้าน', N: 'เหนือ', S: 'ใต้', E: 'ตะวันออก', W: 'ตะวันตก', NE: 'ตะวันออกเฉียงเหนือ', SE: 'ตะวันออกเฉียงใต้', NW: 'ตะวันตกเฉียงเหนือ', SW: 'ตะวันตกเฉียงใต้' }
const OUT_TH: Record<OutsideKind, string> = { open: 'วิวโล่ง', water: 'น้ำหรือถนนกว้าง', high: 'ตึกสูงหรือเนินเขา' }

const TH: PlaceWords = {
  rentLabel: 'เช่าอยู่ไหม',
  rent: { own: 'ไม่ได้เช่า', rent: 'เช่าอยู่' },
  studioLabel: 'แบ่งห้องไหม',
  studio: { rooms: 'แยกเป็นห้องๆ', one: 'ห้องเดียวใช้ทุกอย่าง' },
  shutLabel: 'ปกติเปิดระเบียงหรือเปิดม่านไหม',
  shut: { open: 'เปิดเกือบทุกวัน', shut: 'แทบไม่เปิด หรือไม่มีระเบียง' },
  doorLabel: 'ยืนในห้องมองออกไป ประตูห้องหันไปทางไหน (องศา ถ้ารู้)',
  doorHelp: 'ถ้าแทบไม่เปิดระเบียง แอปจะดูจากประตูห้องนี้แทน',
  doorMissing: 'ห้องนี้แทบไม่เปิดระเบียง ดูจากประตูห้องจะเหมาะกว่า กดแก้ไขแล้วใส่ว่าประตูหันไปทางไหน',
  condoMeasure: 'ในคอนโด เหล็ก ลิฟต์ และตู้ไฟทำให้เข็มทิศในโทรศัพท์เพี้ยนได้มาก ให้วัด 3 ครั้ง ขยับทีละก้าว ถ้าตัวเลขต่างกันเกิน 7° ให้เปิดแอปแผนที่ หาตึกของคุณ แล้วดูทิศจากแผนที่แทน',
  restingTitle: (name) => `${name}: เรื่องที่พักตัวอยู่`,
  resting: (r) =>
    `${r.kind === 'money' ? 'เรื่องเงินของบ้านหลังนี้พักตัวถึงปี' : 'บ้านหลังนี้เรื่องการนอนและคนในบ้านพักตัวถึงปี'} ${thaiYear(r.until)} ${r.kind === 'money' ? 'ทำงานหาเงินได้ตามปกติ แค่อย่าหวังให้บ้านช่วยเสริม' : 'พักผ่อนและดูแลกันได้ตามปกติ แค่อย่าหวังให้บ้านช่วยเสริม'} ถ้ามีหน้าต่างหรือประตูทางทิศ${D[r.view]} อย่าให้มีของบัง`,
  stoveNote: 'ตำราเก่าให้ตั้งเตาในทิศที่ไม่ค่อยดีของคุณ แล้วหันปุ่มเตาไปทางทิศดี แอปนี้นับจากด้านที่มีปุ่ม คือด้านที่คนทำกับข้าวยืน บางอาจารย์นับจากผนังหลังเตา',
  bedWho: 'มีใครนอนเตียงนี้ด้วย',
  bedAlone: 'ไม่มี',
  bedNobody: 'นอนเตียงนี้สองคนใช่ไหม บันทึกข้อมูลวันเกิดของอีกคนไว้ในแอป แล้วคำแนะนำจะดูให้ทั้งสองคน',
  outsideTitle: 'นอกบ้านมีอะไร',
  outsideWish: ({ open, high }) =>
    [
      open && open === high ? `บ้านนี้ถ้าทางทิศ${D[open]}เป็นวิวโล่งหรือมีตึกสูงก็ดีทั้งคู่` : '',
      open && open !== high ? `บ้านนี้ถ้าทางทิศ${D[open]}เป็นวิวโล่ง น้ำ หรือถนนกว้างจะดี` : '',
      high && open !== high ? `${open ? 'ส่วน' : 'บ้านนี้ถ้า'}ทางทิศ${D[high]}${open ? 'ถ้า' : ''}มีของสูงและทึบ เช่น ตึกหรือเนินเขา จะดี` : '',
      !open && !high ? 'บ้านนี้ด้านไหนจะมีอะไรก็ได้' : '',
    ].filter(Boolean).join(' '),
  outsideHow: 'เลือกสิ่งที่เห็นจากหน้าต่างหรือระเบียง แล้วกดด้านที่สิ่งนั้นอยู่ กดซ้ำเพื่อเอาออก ด้านไหนมองไม่เห็นก็เว้นไว้',
  outsidePick: 'เลือกสิ่งที่อยู่ตรงนั้น',
  outside: OUT_TH,
  outsideGrid: 'แปดด้านรอบบ้าน ทิศใต้อยู่ด้านบน',
  outsideSquare: ({ place, here, kind, has }) => `${place} ${here ?? 'ยังไม่ได้ใส่'} กดเพื่อ${has ? 'เอา' : 'ใส่'}${OUT_TH[kind]}${has ? 'ออก' : ''}`,
  outsideAdded: (kind, place) => `ใส่${OUT_TH[kind]}แล้ว ${place}`,
  outsideRemoved: (kind, place) => `เอา${OUT_TH[kind]}ออกแล้ว ${place}`,
  sideHas: (f) => `ทิศ${D[f.at]}: ${OUT_TH[f.kind]}`,
  says: (f, until) => {
    const home = {
      moneyOpen: 'เข้ากันดี ด้านนี้ดีเรื่องเงินและควรโล่ง',
      moneyHigh: 'ด้านนี้ดีเรื่องเงินและควรโล่ง ให้เช็ดหน้าต่างให้สะอาดและเปิดม่านตอนกลางวัน วางโต๊ะทำงานหรือใช้เป็นห้องที่คนเข้าออกบ่อยก็ช่วยได้',
      peopleHigh: 'เข้ากันดี ด้านนี้ดีเรื่องการพักผ่อนและคนในบ้าน และควรมีของทึบ',
      peopleOpen: 'ด้านนี้ดีเรื่องการพักผ่อนและคนในบ้าน และควรมีของทึบ ใช้ชั้นหนังสือหรือตู้ที่มีอยู่แล้ววางด้านนี้ได้ หรือปิดม่านตอนกลางคืน',
      none: '',
    }[f.home]
    const y = thaiYear(until)
    const area = f.area === 'waterGood' ? `ถึงปี ${y} มีน้ำทางทิศ${D[f.at]}ถือว่าดีกับทุกตึก` : f.area === 'highGood' ? `ถึงปี ${y} มีของสูงทางทิศ${D[f.at]}ถือว่าดีกับทุกตึก` : f.area === 'waterLess' ? `ถึงปี ${y} อาจารย์ไม่ค่อยชอบให้มีน้ำทางทิศ${D[f.at]} ไม่ว่าตึกไหน แต่ไม่ต้องแก้อะไร` : ''
    const said = [home, area].filter(Boolean)
    return said.length ? said : ['อยู่แบบนี้ได้เลย']
  },
  outsideFine: 'สิ่งที่ใส่ไว้รอบบ้านไม่มีอะไรต้องห่วง',
  outsideNote: 'ตึกหรือแม่น้ำย้ายไม่ได้ และไม่จำเป็นต้องย้าย ข้อนี้มีประโยชน์ตอนเลือกบ้านมากกว่า ถ้ามีถนนพุ่งตรงเข้าประตูหรือมีมุมตึกแหลมชี้มา ดูวิธีได้ที่หน้าบ้านมงคล',
  outsideReading: (name) => `${name}: นอกบ้านมีอะไร`,
  studioTitle: 'เตียง โต๊ะ และเตาอยู่ห้องเดียวกัน',
  studioIntro: 'อยู่มุมเดียวกันได้ ไม่เป็นไร ถ้าข้อไหนกวนใจ แก้ได้โดยไม่ทิ้งรอย',
  studioList: [
    'วางที่นอน ผ้าม่าน และกระดาษให้ห่างจากเตา และอย่าเปิดเตาทิ้งไว้ตอนนอน',
    'ปลายเท้าชี้ไปทางประตู ให้หันเตียงใหม่ หรือวางตู้เตี้ยหรือม่านบางๆ คั่น',
    'ประตูห้องน้ำตรงกับเตียง ให้ปิดประตูไว้ หรือแขวนม่านบัง',
    'เตียงอยู่ใต้คาน ให้ขยับออก 30–50 เซนติเมตร',
    'กระจกส่องเตียง ให้หันไปทางอื่น หรือคลุมไว้ตอนกลางคืน',
    'โต๊ะทำงาน ให้นั่งหันหลังชิดผนังทึบ',
  ],
  roomNumber: 'เลขชั้นและเลขห้องไม่เกี่ยวกับทิศ เช็กได้ที่หน้าเบอร์มงคล ทะเบียนรถ บ้านเลขที่',
}

export const PLACE_WORDS: Record<Lang, PlaceWords> = { en: EN, th: TH }
