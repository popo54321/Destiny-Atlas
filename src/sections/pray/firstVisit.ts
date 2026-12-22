// What to do from the gate on, for someone who has never been to a place of this kind (ROADMAP J47):
// "First time at a Thai temple?" on a place's page, over its own steps. It only says what the places' own
// entries and the pages below say. Pages opened on 22 December 2026.
import type { Both, Source } from '../content.types.ts'
import type { Place } from './types.ts'

const b = (en: string, th: string): Both => ({ en, th })

export const VISIT_KINDS = ['thai-temple', 'thai-shrine', 'chinese', 'hindu', 'shinto', 'buddhist-abroad'] as const
export type VisitKind = (typeof VISIT_KINDS)[number]

const TAT: Source = { title: 'Observing temple and sacred site etiquette', by: 'Tourism Authority of Thailand', url: 'https://www.tatnews.org/2018/08/observing-temple-and-sacred-site-etiquette/' }
const TRUE_MANNERS: Source = { title: 'มารยาทชาวพุทธ', by: 'ทรูปลูกปัญญา', url: 'https://www.trueplookpanya.com/learning/detail/34733' }
const CHINA_NAVIGATORS: Source = { title: 'Visiting Chinese temples: how to enter and behave', by: 'China Navigators', url: 'https://www.chinavigators.com/chinese-temple-etiquette/' }
const BERKLEY: Source = { title: 'Praying rituals and etiquettes of Southern China', by: 'Berkley Center, Georgetown University', url: 'https://berkleycenter.georgetown.edu/posts/praying-rituals-and-etiquettes-of-southern-china' }
const HAF: Source = { title: 'What do you do at a Hindu temple? Here are 5 things you should know', by: 'Hindu American Foundation', url: 'https://www.hinduamerican.org/blog/5-things-to-know-about-visiting-Hindu-temple' }
const JAPAN_GUIDE: Source = { title: 'Visiting temples and shrines', by: 'japan-guide.com', url: 'https://www.japan-guide.com/e/e2057.html' }

export interface FirstVisit {
  /** What to do, in order. */
  steps: Both[]
  sources: Source[]
}

export const FIRST_VISIT: Record<VisitKind, FirstVisit> = {
  'thai-temple': {
    steps: [
      b('Cover your shoulders and knees. Before you go into a hall, take off your shoes, hat and sunglasses, and step over the raised doorsill, not on it.', 'แต่งตัวปิดไหล่และเข่า ก่อนเข้าโบสถ์หรือวิหาร ถอดรองเท้า หมวก และแว่นกันแดด แล้วก้าวข้ามธรณีประตู อย่าเหยียบ'),
      b('Many temples sell a set of incense, a candle and flowers. Light yours where other people light theirs, and leave the flowers there too.', 'หลายวัดมีดอกไม้ธูปเทียนเป็นชุดให้ทำบุญ จุดและวางตรงที่คนอื่นวางกัน'),
      b('Kneel, put your palms together and bow down to the floor three times. When you sit, keep your feet behind you, never pointing at the Buddha.', 'คุกเข่า พนมมือ แล้วกราบพระ 3 ครั้ง ตอนนั่งให้พับเพียบ อย่าเหยียดเท้าไปทางพระพุทธรูป'),
      b('Women don’t touch a monk or hand him things directly. Put your gift on the cloth he lays out, or ask a man to pass it to him.', 'ผู้หญิงไม่แตะตัวพระและไม่ส่งของให้ถึงมือ ให้วางบนผ้าที่พระปูรับ หรือให้ผู้ชายช่วยส่งให้'),
    ],
    sources: [TAT, TRUE_MANNERS],
  },
  'thai-shrine': {
    steps: [
      b('Dress politely. At an open-air shrine your shoes can stay on. Take them off where a sign or the other visitors do.', 'แต่งตัวสุภาพ ศาลกลางแจ้งใส่รองเท้าได้ ถ้ามีป้ายบอกหรือเห็นคนอื่นถอดก็ถอดตาม'),
      b('The number of incense sticks is different from shrine to shrine. Look at the steps and the things to bring below, or ask the person who sells the set.', 'แต่ละศาลใช้ธูปไม่เท่ากัน ดูวิธีไหว้และของไหว้ด้านล่าง หรือถามคนขายชุดไหว้ก็ได้'),
      b('Put your palms together, say your name, then ask for one thing.', 'พนมมือ บอกชื่อตัวเอง แล้วขอเรื่องเดียวให้ชัด'),
      b('You don’t have to promise anything. If you do, promise only what you can give, and come back to give it when the wish comes true.', 'ไม่ต้องบนก็ขอได้ ถ้าจะบน ให้บนเท่าที่ทำได้จริง แล้วกลับมาแก้บนเมื่อสมหวัง'),
    ],
    sources: [],
  },
  chinese: {
    steps: [
      b('Step over the raised doorsill, not on it. Take off your hat in the halls and keep your voice down.', 'ก้าวข้ามธรณีประตู อย่าเหยียบ ถอดหมวกเมื่อเข้าไปข้างใน และพูดเบาๆ'),
      b('Buy the offering set at the temple if there is one, and ask the staff which altar comes first. Without signs or staff, start in the main hall.', 'ถ้าที่นั่นมีชุดไหว้ก็ซื้อได้เลย แล้วถามเจ้าหน้าที่ว่าเริ่มไหว้ตรงไหน ถ้าไม่มีคนหรือป้ายบอก เริ่มที่เทพองค์ประธาน'),
      b('Hold the incense in both hands, bow three times and stand it in the burner. Don’t blow on it: people see that as disrespectful. Some temples no longer use incense, and there you just put your palms together.', 'ถือธูปสองมือ ไหว้ 3 ครั้ง แล้วปักลงกระถาง อย่าเป่าธูป เพราะถือว่าไม่เคารพ บางที่เลิกใช้ธูปแล้ว แค่พนมมือไหว้ก็พอ'),
      b('Tell the god your name, your birth date and where you live, then ask for one thing.', 'บอกชื่อ วันเกิด และที่อยู่ แล้วขอเรื่องเดียวให้ชัด'),
      b('Bring no meat for Guanyin. Flowers and fruit are right for her.', 'ไหว้เจ้าแม่กวนอิม ใช้ดอกไม้กับผลไม้ ไม่ใช้เนื้อสัตว์'),
    ],
    sources: [CHINA_NAVIGATORS, BERKLEY],
  },
  hindu: {
    steps: [
      b('Cover your shoulders and legs. Leave your shoes outside a temple. At an open-air shrine they can stay on.', 'แต่งตัวปิดไหล่และขา ถ้าเป็นวัดให้ถอดรองเท้าไว้ข้างนอก ถ้าเป็นศาลกลางแจ้งใส่ได้'),
      b('Flowers or fruit are welcome, but you don’t have to bring anything. Don’t bring meat or eggs.', 'จะเอาดอกไม้หรือผลไม้ไปถวายก็ได้ ไม่มีก็ไม่เป็นไร แต่อย่าเอาเนื้อสัตว์หรือไข่ไป'),
      b('Many temples have a bell by the entrance. People ring it on the way in, to clear their minds.', 'หลายวัดมีระฆังตรงทางเข้า คนมักสั่นก่อนเข้าไป เพื่อให้ใจสงบ'),
      b('Put your palms together, bow to the god and ask for one thing.', 'พนมมือไหว้เทพ แล้วขอเรื่องเดียวให้ชัด'),
      b('Give and take things with your right hand. Food or flowers handed back to you are a blessing from the god (prasad).', 'ส่งและรับของด้วยมือขวา อาหารหรือดอกไม้ที่ได้กลับมาถือเป็นพรจากเทพ (ปราสาท)'),
    ],
    sources: [HAF],
  },
  shinto: {
    steps: [
      b('Bow once at the big gate, then walk at the side of the path. The middle is said to be for the gods.', 'โค้งหนึ่งครั้งที่เสาประตูใหญ่ แล้วเดินชิดข้างทาง เชื่อกันว่าตรงกลางเป็นทางของเทพ'),
      b('At the water basin, pour water over both hands with the ladle. Then rinse your mouth from your hand, not from the ladle.', 'ที่อ่างน้ำ ใช้กระบวยตักน้ำล้างมือทั้งสองข้าง แล้วเทน้ำใส่มือเพื่อบ้วนปาก อย่าดื่มจากกระบวย'),
      b('At the main hall, drop a coin in the box and ring the bell if there is one. Bow twice, clap twice, make your wish in silence, then bow once more.', 'หน้าอาคารหลัก หยอดเหรียญลงกล่อง ถ้ามีกระดิ่งก็สั่น โค้ง 2 ครั้ง ปรบมือ 2 ครั้ง ขอพรในใจ แล้วโค้งอีก 1 ครั้ง'),
      b('If you like, buy a wooden plaque (ema) at the shrine office, write your wish on it and hang it up.', 'ถ้าอยากเขียนคำขอด้วย ซื้อแผ่นไม้ขอพร (เอมะ) ที่จุดขายของศาลเจ้า เขียนแล้วแขวนไว้ได้เลย'),
    ],
    sources: [JAPAN_GUIDE],
  },
  'buddhist-abroad': {
    steps: [
      b('Cover your shoulders and knees. Take off your shoes and hat where other people do. In Myanmar, socks come off as well.', 'แต่งตัวปิดไหล่และเข่า ถอดรองเท้าและหมวกตรงที่คนอื่นถอด ที่เมียนมาต้องถอดถุงเท้าด้วย'),
      b('Flowers, candles or incense are often sold near the way in. Light incense only where other people do.', 'แถวทางเข้ามักมีดอกไม้ เทียน หรือธูปขาย จุดธูปเฉพาะตรงที่คนอื่นจุดกัน'),
      b('Stand or kneel in front of the main image, put your palms together and make your wish quietly.', 'ยืนหรือคุกเข่าหน้าองค์ประธาน พนมมือ แล้วขอพรในใจ'),
      b('Round a relic tower, walk clockwise, so that it is always on your right.', 'ถ้าเดินรอบเจดีย์ ให้เดินตามเข็มนาฬิกา โดยให้เจดีย์อยู่ทางขวามือ'),
      b('Don’t stand in front of people who are praying, and ask before you take a photo of them.', 'อย่ายืนบังคนที่กำลังไหว้ และขอก่อนถ้าจะถ่ายรูปเขา'),
    ],
    sources: [TAT],
  },
}

/** The kinds whose steps abroad are those of a Buddhist temple. */
const BUDDHIST_ABROAD: readonly string[] = ['buddhist-temple', 'spirit-shrine', 'city-pillar', 'royal-shrine']

/**
 * Which first-visit steps suit a place. None for a Sikh temple or the shrine in Si Racha: there is
 * one of each, and its own entry already starts at the gate. None for a kind not named here either: a
 * new kind of place gets steps of its own or none, never another faith's (J99).
 */
export function visitKindOf({ kind, country }: Pick<Place, 'kind' | 'country'>): VisitKind | null {
  const thai = country === 'thailand'
  if (kind === 'chinese-shrine') return 'chinese'
  if (kind === 'hindu-shrine') return 'hindu'
  if (kind === 'shinto-shrine') return thai ? null : 'shinto'
  if (!BUDDHIST_ABROAD.includes(kind)) return null
  if (!thai) return 'buddhist-abroad'
  return kind === 'buddhist-temple' ? 'thai-temple' : 'thai-shrine'
}
