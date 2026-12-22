// The gods, spirits and holy figures people look for, to choose and to search the places by
// (ROADMAP J43). Each place names the ones worshipped there that people go to see. A place
// whose figure is its own (Luang Pho Sothon, Mae Nak) is found by its name instead.
import type { Both } from '../content.types.ts'

export interface Deity {
  names: Both
  /** What people call them, in any language and spelling, for the search. */
  words: readonly string[]
}

const d = (en: string, th: string, words: string): Deity => ({ names: { en, th }, words: [en.split(',')[0], th, ...words.split(', ')] })

/** In the order of the picker: the ones Thai people ask about most first. */
export const DEITIES = {
  ganesha: d('Ganesha, who clears obstacles', 'พระพิฆเนศ', 'ganesh, ganapati, ganpati, vinayaka, vinayagar, elephant god, พระพิฆเณศ, พระพิฆเนศวร, พิฆเนศ, พิฆเณศ, พระคเณศ, คเณศ, พระพิคเณศ'),
  guanyin: d('Guanyin, goddess of mercy', 'เจ้าแม่กวนอิม', 'kuan yin, guan yin, kwan im, kwun yam, quan am, kannon, gwaneum, goddess of mercy, กวนอิม, พระแม่กวนอิม, พระโพธิสัตว์กวนอิม'),
  wessuwan: d('Thao Wessuwan, the guardian giant', 'ท้าวเวสสุวรรณ', 'thao wessuwan, wessuwan, vessavana, kubera, เวสสุวรรณ, ท้าวเวสสุวรรณโณ, ท้าวเวส, ท้าวกุเวร'),
  brahma: d('Phra Phrom (Brahma), the four-faced god', 'พระพรหม', 'brahma, phra phrom, four faced buddha, four face god, ท้าวมหาพรหม, พรหมเอราวัณ'),
  rahu: d('Phra Rahu, god of eclipses', 'พระราหู', 'rahu, phra rahu, eclipse god, ราหู, ไหว้ราหู, ราหูย้าย'),
  lakshmi: d('Lakshmi, goddess of wealth and love', 'พระแม่ลักษมี', 'laxmi, lakshmi, mahalakshmi, ลักษมี, พระลักษมี, พระแม่มหาลักษมี, ลักษมีเทวี'),
  trimurti: d('Trimurti, three Hindu gods in one', 'พระตรีมูรติ', 'trimurti, ตรีมูรติ, พระตรี'),
  uma: d('Uma Devi (Parvati or Durga), wife of Shiva', 'พระแม่อุมาและพระแม่ทุรคา', 'uma, uma devi, uma devi (parvati, durga), parvati, durga, mariamman, meenakshi, bhagwati, พระแม่อุมา, พระอุมา, อุมาเทวี, พระแม่อุมาเทวี, พระแม่ทุรคา, ทุรคา, ปารวตี, มีนากษี, พระแม่กาลี'),
  shiva: d('Shiva, one of the great Hindu gods', 'พระศิวะ', 'shiva, siva, mahadev, พระอิศวร, อิศวร, ศิวะ, ศิวลึงค์'),
  vishnu: d('Vishnu and Krishna, protectors of the world', 'พระวิษณุและพระกฤษณะ', 'vishnu, narayana, venkateswara, balaji, krishna, พระวิษณุ, วิษณุ, พระนารายณ์, นารายณ์, พระกฤษณะ, กฤษณะ, บาลาจี'),
  murugan: d('Murugan (Skanda), son of Shiva', 'พระขันทกุมาร', 'murugan, skanda, kartikeya, kataragama, ขันทกุมาร, ขันธกุมาร, พระมุรุกัน, มุรุกัน'),
  mazu: d('Mazu, goddess of the sea', 'เจ้าแม่ทับทิม', 'mazu, matsu, tin hau, tian hou, thean hou, a-ma, chao mae thapthim, tuptim, sea goddess, ทับทิม, หม่าโจ้ว, หมาจู่, ม่าโจ้ว'),
  'yue-lao': d('Yue Lao, the matchmaker', 'เทพเย่ว์เหล่า', 'เฒ่าจันทรา, เทพเฒ่าจันทรา, yue lao, yuelao, matchmaker, red thread, old man under the moon, เย่ว์เหล่า, เย่วเหล่า, เหย่วเหล่า, ผู้เฒ่าจันทรา, ด้ายแดง'),
  'guan-yu': d('Guan Yu, god of loyalty', 'เทพเจ้ากวนอู', 'guan yu, kwan tai, guan gong, kwan yu, กวนอู, เจ้าพ่อกวนอู'),
  caishen: d('Chinese god of wealth', 'ไฉ่ซิงเอี๊ย', 'caishen, cai shen, tsai shen yeh, god of wealth, god of fortune, เทพเจ้าโชคลาภ, ไฉซิงเอี๊ย, ไฉ่สิ่งเอี๊ย'),
  'tai-sui': d('Tai Sui, god of the year', 'ไท้ส่วยเอี๊ย', 'tai sui, god of the year, ไท้ส่วย, ไท้ส่วย, ไท้ส่วยเอี๋ย'),
  wenchang: d('Gods of learning (Wenchang, Tenjin)', 'เทพแห่งการเรียน', 'wenchang, man cheong, tenjin, michizane, confucius, god of learning, เหวินชาง, บุ๋นเชียง, เท็นจิน, ขงจื๊อ, ขงจื้อ'),
  inari: d('Inari, the fox god', 'เทพอินาริ', 'inari, fox god, อินาริ, เทพจิ้งจอก, จิ้งจอก'),
  naga: d('Naga, great serpent spirits', 'พญานาค', 'naga, serpent king, ปู่ศรีสุทโธ, พญานาคราช, นาคราช, ย่าศรีปทุมมา, ศรีสุทโธ'),
  upakhut: d('Phra Upakhut, a monk of legend', 'พระอุปคุต', 'upakhut, upakut, upagupta, อุปคุต'),
  'thep-than-jai': d('Thep Than Jai (Bo Bo Gyi), who answers fast', 'เทพทันใจ', 'bo bo gyi, thep than jai, เทพทันใจ, นัตโบโบยี, โบโบยี'),
  'pu-thuat': d('Luang Pu Thuat, a monk who protects', 'หลวงปู่ทวด', 'luang pu thuat, luang phor tuad, หลวงพ่อทวด, ปู่ทวด'),
  taksin: d('King Taksin', 'สมเด็จพระเจ้าตากสินมหาราช', 'king taksin, taksin, พระเจ้าตาก, พระเจ้าตากสิน, สมเด็จพระเจ้าตาก'),
  'city-pillar': d('City pillar, a sacred post', 'ศาลหลักเมือง', 'city pillar, lak mueang, lak muang, หลักเมือง, เจ้าพ่อหลักเมือง, เสาหลักเมือง'),
} as const satisfies Record<string, Deity>

export type DeityId = keyof typeof DEITIES
export const DEITY_IDS = Object.keys(DEITIES) as DeityId[]

/** Who is worshipped at each place, the main one first. */
export const PLACE_DEITIES: Record<string, readonly DeityId[]> = {
  'erawan-shrine': ['brahma'],
  'trimurti-shrine': ['trimurti'],
  'huai-khwang-ganesha': ['ganesha'],
  'wat-saman-rattanaram': ['ganesha'],
  'wat-khaek-silom': ['uma', 'ganesha', 'shiva', 'vishnu', 'lakshmi'],
  'bangkok-city-pillar': ['city-pillar'],
  'wat-leng-noei-yi': ['guanyin', 'tai-sui'],
  'kham-chanot': ['naga'],
  'wat-huay-mongkol': ['pu-thuat'],
  'king-taksin-wat-hong': ['taksin'],
  'kian-an-keng': ['guanyin', 'mazu'],
  'tubtim-saphan-lueang': ['mazu'],
  'thian-fa-guanyin': ['guanyin'],
  'phra-phuttha-chinnarat': ['wessuwan'],
  'ganesha-shrine-centralworld': ['ganesha'],
  'empire-tower-trimurti-shrine': ['trimurti', 'ganesha'],
  'uma-devi-shrine-big-c-ratchadamri': ['uma'],
  'lakshmi-shrine-gaysorn-village': ['lakshmi'],
  'lakshmi-shrine-central-ladprao': ['lakshmi'],
  'wat-phai-ngoen-chotanaram': ['lakshmi'],
  'wat-vishnu': ['vishnu', 'lakshmi'],
  'wat-thep-monthian': ['vishnu'],
  'wat-sisa-thong': ['rahu'],
  'wat-chulamani': ['wessuwan'],
  'wat-nang-takhian': ['wessuwan'],
  'wat-maniwong': ['naga'],
  'wat-paknam-jolo': ['taksin'],
  'chonburi-city-pillar-shrine': ['city-pillar'],
  'samnak-song-khao-phra-khru': ['upakhut', 'naga'],
  'abandoned-ganesha-park': ['ganesha'],
  'wat-noen-sutthawat': ['wessuwan'],
  'durga-shrine-pattaya': ['uma'],
  'wat-nong-kai-thuean': ['pu-thuat'],
  'wat-pa-daet': ['ganesha'],
  'wat-upakhut': ['upakhut'],
  'kham-chanod-wang-nam-khiao': ['naga'],
  'srimant-ganapati-shrine-rawai-beach': ['ganesha'],
  'nakhon-si-thammarat-city-pillar-shrine': ['city-pillar'],
  'wat-leng-noei-yi-2': ['guanyin'],
  'botahtaung-bo-bo-gyi': ['thep-than-jai'],
  'wat-si-muang': ['city-pillar'],
  'temple-of-literature-hanoi': ['wenchang'],
  'kek-lok-si': ['guanyin'],
  'batu-caves': ['murugan'],
  'thian-hock-keng': ['mazu', 'guanyin'],
  'kwan-im-thong-hood-cho': ['guanyin'],
  'pura-besakih': ['shiva'],
  'wong-tai-sin-temple': ['guanyin', 'yue-lao', 'tai-sui', 'wenchang'],
  'man-mo-temple': ['guan-yu', 'wenchang'],
  'repulse-bay-kwun-yam': ['guanyin', 'mazu'],
  'longshan-temple-taipei': ['guanyin', 'yue-lao', 'wenchang', 'mazu', 'guan-yu'],
  'xiahai-city-god-temple': ['yue-lao'],
  'fushimi-inari-taisha': ['inari'],
  'kitano-tenmangu': ['wenchang'],
  'one-pillar-pagoda': ['guanyin'],
  'sri-senpaga-vinayagar-temple': ['ganesha'],
  'xian-zu-gong-temple': ['caishen', 'guan-yu', 'guanyin'],
  'a-ma-temple': ['mazu'],
  'kwuan-tai-temple-macau': ['guan-yu'],
  'thean-hou-kuala-lumpur': ['mazu', 'guanyin', 'yue-lao'],
  'xingtian-temple-taipei': ['guan-yu'],
  'dazaifu-tenmangu': ['wenchang'],
  'haedong-yonggungsa': ['guanyin'],
  'siddhivinayak-mumbai': ['ganesha'],
  'dagdusheth-ganpati-pune': ['ganesha'],
  'mahalakshmi-mumbai': ['lakshmi', 'uma'],
  'tirumala-venkateswara': ['vishnu'],
  'chilkur-balaji': ['vishnu'],
  'meenakshi-madurai': ['uma', 'shiva'],
  'kashi-vishwanath': ['shiva'],
  pashupatinath: ['shiva'],
  manakamana: ['uma'],
  kataragama: ['murugan'],
}

export const deitiesOf = (id: string): readonly DeityId[] => (Object.hasOwn(PLACE_DEITIES, id) ? PLACE_DEITIES[id] : [])
