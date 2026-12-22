// What India, Japan and Korea say of a direction, beside the Chinese reading (J106,
// docs/world-2026/sections/home-compass.md part 2). Peoples beyond the first six stand in ./world/. Each is its
// own custom: they are never laid over each other, added up, or given a mark. Nothing here is about which way to pray.
import { UTC9 } from '../../core/lunisolar/index.ts'
import type { YMD } from '../../core/time/date.ts'
import { yearIn } from '../../i18n/years.ts'
import type { Both } from '../content.types.ts'
import { EHO_SOURCE, luckyDirection } from '../festivals/luckyDirection.ts'
import type { BySide, DirectionCustom, Side } from './elsewhereTypes.ts'

const b = (en: string, th: string): Both => ({ en, th })
const s = (title: string, by: string, url: string) => ({ title, by, url })

/** The eight sides, clockwise from the north. */
export const SIDES: readonly Side[] = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
/** The side a compass bearing falls in: 45° each, 22.5° either way of its middle. */
export const sideOf = (degrees: number): Side => SIDES[Math.floor((((degrees % 360) + 360 + 22.5) % 360) / 45)]

/** Japan's lucky direction of the year (恵方), on the side of the eight it falls in. */
export function ehoSide(today: YMD): BySide {
  const d = luckyDirection(today.year)
  return { [sideOf(d.degrees)]: b(`the lucky direction of ${yearIn(today.year, 'en')}, a little inside this side: ${d.name.en}`, `ทิศมงคลของปี ${yearIn(today.year, 'th')} คือ${d.name.th}`) }
}

/** The side Korea's wandering spirit 손 is on, by the last digit of the lunar day: none on 9 and 0. */
const SON: readonly (Side | null)[] = [null, 'E', 'E', 'S', 'S', 'W', 'W', 'N', 'N', null]
export function sonSide(today: YMD): BySide {
  const side = SON[UTC9.lunarDate(today).day % 10]
  return side ? { [side]: b('the side people don’t move house towards today', 'วันนี้คนเลี่ยงการย้ายบ้านไปทางนี้') } : {}
}

export const OTHER_DIRECTIONS: readonly DirectionCustom[] = [
  {
    id: 'japan-eho',
    origins: ['japanese'],
    names: { ...b('Japan: the lucky direction of the year', 'ญี่ปุ่น ทิศมงคลของปี'), local: [{ lang: b('Japanese', 'ญี่ปุ่น'), text: '恵方' }] },
    says: b('One direction is lucky for everyone for a whole year. People face it on 3 February or so to eat a long sushi roll in silence.', 'แต่ละปีมีทิศมงคลทิศเดียวสำหรับทุกคน ราววันที่ 3 กุมภาพันธ์ คนจะหันไปทางนั้นแล้วกินซูชิม้วนยาวเงียบๆ'),
    at: ehoSide,
    note: b('It is somewhere to face, and no reason to turn a house round.', 'เป็นทิศให้หันหน้าไป ไม่ต้องเปลี่ยนทิศบ้านตาม'),
    sources: [EHO_SOURCE, s('歳徳神と恵方', '国立国会図書館 (National Diet Library)', 'https://www.ndl.go.jp/koyomi/chapter3/s2.html')],
  },
  {
    id: 'india-guardians',
    origins: ['indian'],
    names: { ...b('India: a guardian on every side', 'อินเดีย เทพผู้ดูแลทั้ง 8 ทิศ'), local: [{ lang: b('Sanskrit', 'สันสกฤต'), text: 'दिक्पाल' }] },
    says: b('Hindus give each direction a god who looks after it. Indian house planning (Vastu) puts the kitchen in the south-east because that is the side of fire.', 'ชาวฮินดูถือว่าแต่ละทิศมีเทพดูแล ตำราบ้านอินเดีย (วาสตุ) จึงวางครัวไว้ทางตะวันออกเฉียงใต้ เพราะเป็นทิศของไฟ'),
    at: {
      N: b('Kubera, god of wealth', 'ท้าวกุเวร เทพแห่งความมั่งคั่ง'),
      NE: b('Ishana, a form of Shiva', 'พระอีศาน ปางหนึ่งของพระศิวะ'),
      E: b('Indra, king of the gods, who brings rain', 'พระอินทร์ ราชาแห่งเทพ ผู้ให้ฝน'),
      SE: b('Agni, god of fire', 'พระอัคนี เทพแห่งไฟ'),
      S: b('Yama, god of justice', 'พระยม เทพแห่งความยุติธรรม'),
      SW: b('Nirrti, who guards the south-west', 'พระนิรฤติ ผู้ดูแลทิศตะวันตกเฉียงใต้'),
      W: b('Varuna, god of the sea and rain', 'พระวรุณ เทพแห่งทะเลและฝน'),
      NW: b('Vayu, god of the wind', 'พระพาย เทพแห่งลม'),
    },
    sources: [s('Guardians of the directions', 'Wikipedia', 'https://en.wikipedia.org/wiki/Guardians_of_the_directions')],
  },
  {
    id: 'korea-son',
    origins: ['korean'],
    names: { ...b('Korea: the side to leave alone today', 'เกาหลี ทิศที่วันนี้ควรเว้น'), local: [{ lang: b('Korean', 'เกาหลี'), text: '손' }] },
    says: b('A wandering spirit called son is on one side for two days at a time, by the lunar calendar. On two days in ten it is nowhere, and those are the days people like to move house.', 'ผีเร่ร่อนชื่อซนอยู่ทิศละ 2 วันตามวันทางจันทรคติ ทุก 10 วันจะมี 2 วันที่ไม่อยู่ทิศไหนเลย คนจึงชอบย้ายบ้านในวันนั้น'),
    at: sonSide,
    note: b('Only for moving house and work on the home, and only today. If you have to go that way, go.', 'ใช้กับการย้ายบ้านและซ่อมบ้านเท่านั้น และเฉพาะวันนี้ ถ้าต้องไปทางนั้นก็ไปได้'),
    sources: [s('손 없는 날 날짜표와 고르는 법', 'Brain Detox', 'https://braindetox.kr/posts/son_eomneun_nal_2027_moving_dates.html'), s('손 없는 날', '위드뉴스 (WithNews)', 'https://car.withnews.kr/society/senior-234')],
  },
]
