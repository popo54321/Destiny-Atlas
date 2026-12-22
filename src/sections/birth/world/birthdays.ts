// What goes with a birth date among the Burmese and in the United States (ROADMAP J105,
// docs/world-2026/sections/birthday-ages.md entries 1, 6 and 7).
import type { YMD } from '../../../core/time/date.ts'
import type { Both, Source } from '../../content.types.ts'
import type { BirthCustom, Born } from '../customTypes.ts'
import type { WorldBirth } from '../world.ts'

const b = (en: string, th: string): Both => ({ en, th })
const s = (title: string, by: string, url: string): Source => ({ title, by, url })

const MONTHS: readonly Both[] = [
  b('January', 'มกราคม'),
  b('February', 'กุมภาพันธ์'),
  b('March', 'มีนาคม'),
  b('April', 'เมษายน'),
  b('May', 'พฤษภาคม'),
  b('June', 'มิถุนายน'),
  b('July', 'กรกฎาคม'),
  b('August', 'สิงหาคม'),
  b('September', 'กันยายน'),
  b('October', 'ตุลาคม'),
  b('November', 'พฤศจิกายน'),
  b('December', 'ธันวาคม'),
]
const byMonth = (list: readonly Both[]) => list.map((is, i) => ({ on: MONTHS[i], is }))
const monthOf = ({ birth }: Born) => [birth.month - 1]

/** The weekday, 0 Sunday to 6 Saturday. */
const weekday = (d: YMD) => new Date(Date.UTC(d.year, d.month - 1, d.day)).getUTCDay()

/** The row in the Burmese table. Its Wednesday splits at noon, unlike the Thai one, which splits at 18:00. */
export function burmeseDay({ birth, time }: Born): number[] {
  const d = weekday(birth)
  if (d !== 3) return [d < 3 ? d : d + 1]
  return time ? [time.hour < 12 ? 3 : 4] : [3, 4]
}

const birthday: BirthCustom[] = [
  {
    id: 'burmese-weekday-corner',
    origins: ['burmese'],
    name: b('Your weekday animal in Burma', 'สัตว์ประจำวันเกิดแบบพม่า'),
    says: b('Each day of the week has an animal and a corner of the pagoda.', 'แต่ละวันเกิดมีสัตว์และมุมของเจดีย์ประจำวัน'),
    rows: [
      { on: b('Sunday', 'วันอาทิตย์'), is: b('the great bird Garuda, at the north-east corner', 'ครุฑ มุมตะวันออกเฉียงเหนือ') },
      { on: b('Monday', 'วันจันทร์'), is: b('the tiger, at the east corner', 'เสือ มุมตะวันออก') },
      { on: b('Tuesday', 'วันอังคาร'), is: b('the lion, at the south-east corner', 'สิงห์ มุมตะวันออกเฉียงใต้') },
      { on: b('Wednesday before noon', 'วันพุธก่อนเที่ยง'), is: b('the elephant with tusks, at the south corner', 'ช้างมีงา มุมใต้') },
      { on: b('Wednesday from noon', 'วันพุธตั้งแต่เที่ยง'), is: b('the elephant without tusks, at the north-west corner', 'ช้างไม่มีงา มุมตะวันตกเฉียงเหนือ') },
      { on: b('Thursday', 'วันพฤหัสบดี'), is: b('the rat, at the west corner', 'หนู มุมตะวันตก') },
      { on: b('Friday', 'วันศุกร์'), is: b('the guinea pig, at the north corner', 'หนูตะเภา มุมเหนือ') },
      { on: b('Saturday', 'วันเสาร์'), is: b('the great serpent Naga, at the south-west corner', 'พญานาค มุมตะวันตกเฉียงใต้') },
    ],
    find: burmeseDay,
    do: b('At Shwedagon in Yangon, find your corner, pour water over the Buddha image there and make a quiet wish.', 'ถ้าไปเจดีย์ชเวดากองที่ย่างกุ้ง หามุมประจำวันเกิด สรงน้ำพระตรงนั้น แล้วอธิษฐานในใจ'),
    place: 'shwedagon-pagoda',
    about: b(
      'A book of 1882 on Burmese life already has the eight animals and corners. Burma divides Wednesday at noon and Thailand at 18:00, so somebody born at three in the afternoon is “Wednesday daytime” in Thailand and “Wednesday from noon” in Burma. The app goes by the date and time on the clock.',
      'สัตว์ทั้ง 8 และมุมทั้ง 8 มีอยู่ในหนังสือเรื่องชีวิตชาวพม่าตั้งแต่ ค.ศ. 1882 พม่าแบ่งวันพุธตอนเที่ยง ไทยแบ่งตอน 18:00 น. คนเกิดบ่ายสามวันพุธจึงเป็นพุธกลางวันแบบไทย แต่เป็นพุธหลังเที่ยงแบบพม่า แอปนับตามวันที่และเวลาบนนาฬิกา',
    ),
    sources: [
      s('The Burman: His Life and Notions, pages 6 and 9 (first printed 1882)', 'Shway Yoe', 'https://archive.org/details/cu31924098140456'),
      s('Shwedagon Pagoda', 'Wikipedia', 'https://en.wikipedia.org/wiki/Shwedagon_Pagoda'),
    ],
  },
  {
    id: 'birthstone',
    origins: ['american'],
    name: b('Your birthstone', 'อัญมณีประจำเดือนเกิด'),
    says: b('Jewellers have a stone for each month.', 'ร้านเพชรพลอยมีอัญมณีประจำทุกเดือน'),
    rows: byMonth([
      b('garnet', 'โกเมน (การ์เนต)'),
      b('amethyst', 'อเมทิสต์'),
      b('aquamarine or bloodstone', 'อความารีน หรือบลัดสโตน'),
      b('diamond', 'เพชร'),
      b('emerald', 'มรกต'),
      b('pearl, moonstone or alexandrite', 'ไข่มุก มูนสโตน หรืออเล็กซานไดรต์'),
      b('ruby', 'ทับทิม'),
      b('peridot, spinel or sardonyx', 'เพอริดอต สปิเนล หรือซาร์โดนิกซ์'),
      b('sapphire', 'แซปไฟร์ (ไพลิน)'),
      b('opal or tourmaline', 'โอปอล หรือทัวร์มาลีน'),
      b('topaz or citrine', 'โทแพซ หรือซิทริน'),
      b('turquoise, zircon or tanzanite', 'เทอร์ควอยซ์ เพทาย หรือแทนซาไนต์'),
    ]),
    find: monthOf,
    do: b('There is no need to buy one: its colour does just as well.', 'ไม่ต้องซื้อก็ได้ ใช้แค่สีของอัญมณีก็พอ'),
    about: b(
      'American jewellers agreed on the first list in Kansas City in 1912 and have added stones since, such as tanzanite in 2002 and spinel in 2016. Wearing one stone for your birth month is a few centuries older, and older lists give some months another stone. Thai stones for the day of the week are a separate custom.',
      'ร้านเพชรพลอยในอเมริกาตกลงรายชื่อชุดแรกกันที่เมืองแคนซัสซิตี ค.ศ. 1912 แล้วเพิ่มมาเรื่อยๆ เช่น แทนซาไนต์ ค.ศ. 2002 และสปิเนล ค.ศ. 2016 ส่วนการใส่อัญมณีประจำเดือนเกิดมีมาก่อนนั้นไม่กี่ร้อยปี รายชื่อเก่าบางเดือนก็ใช้คนละอย่าง และเป็นคนละเรื่องกับอัญมณีประจำวันเกิดแบบไทย',
    ),
    sources: [
      s('The evolution of the birthstone list', 'National Jeweler', 'https://nationaljeweler.com/articles/5278-rocks-on-the-evolution-of-the-birthstone-list'),
      s('Birthstone', 'Wikipedia', 'https://en.wikipedia.org/wiki/Birthstone'),
    ],
  },
  {
    id: 'birth-flower',
    origins: ['american'],
    name: b('Your birth flower', 'ดอกไม้ประจำเดือนเกิด'),
    says: b('Each month has a flower or two, handy when you don’t know what to put in a birthday bunch.', 'แต่ละเดือนมีดอกไม้หนึ่งหรือสองชนิด เอาไว้ใช้ตอนคิดไม่ออกว่าจะให้ดอกอะไรวันเกิด'),
    rows: byMonth([
      b('carnation or snowdrop', 'คาร์เนชัน หรือสโนว์ดรอป'),
      b('violet or primrose', 'ไวโอเล็ต หรือพริมโรส'),
      b('daffodil', 'แดฟโฟดิล'),
      b('sweet pea or daisy', 'สวีตพี หรือเดซี'),
      b('lily of the valley or hawthorn', 'ลิลลี่ออฟเดอะแวลลีย์ หรือฮอว์ธอร์น'),
      b('rose or honeysuckle', 'กุหลาบ หรือสายน้ำผึ้ง'),
      b('larkspur or water lily', 'ลาร์กสเปอร์ หรือบัวสาย'),
      b('gladiolus or poppy', 'แกลดิโอลัส หรือป๊อปปี'),
      b('aster or morning glory', 'แอสเตอร์ หรือมอร์นิงกลอรี'),
      b('marigold or cosmos', 'ดาวเรือง หรือคอสมอส'),
      b('chrysanthemum', 'เบญจมาศ'),
      b('holly or narcissus', 'ฮอลลี หรือนาร์ซิสซัส'),
    ]),
    find: monthOf,
    about: b('This is the list in an American almanac. Other lists add the iris in February, the peony in April and the dahlia in August. No page we read says who drew it up or when.', 'รายชื่อนี้มาจากปฏิทินประจำปีของอเมริกา บางที่เพิ่มไอริสในเดือนกุมภาพันธ์ โบตั๋นในเดือนเมษายน และรักเร่ในเดือนสิงหาคม ไม่มีหน้าไหนที่อ่านบอกว่าใครเป็นคนจัดหรือเริ่มเมื่อไร'),
    sources: [s('Birth Month Flowers and Their Meanings', 'The Old Farmer’s Almanac', 'https://www.almanac.com/content/birth-month-flowers-and-their-meanings')],
  },
]

export default { birthday } satisfies Partial<WorldBirth>
