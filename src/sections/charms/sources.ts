// The sources of the Charms section, each one opened and read on 17 December
// 2026, and the lines several stones share. GIA and Wikipedia give the facts
// about each stone; Thai articles, Crystals.com and Healthline say what people
// believe; the cleansing lines come from Crystals.com and LoveToKnow.
import type { Both, Source } from '../content.types.ts'

/** A text in both languages, to keep the data short. */
export const b = (en: string, th: string): Both => ({ en, th })

const gia = (title: string, page: string): Source => ({ title, by: 'GIA (Gemological Institute of America), Gem Encyclopedia', url: `https://www.gia.edu/${page}` })
const wiki = (title: string, page: string, lang = 'en'): Source => ({ title, by: lang === 'th' ? 'วิกิพีเดีย' : 'Wikipedia', url: `https://${lang}.wikipedia.org/wiki/${page}` })
const cc = (title: string, page: string): Source => ({ title, by: 'Crystals.com, Crystal Encyclopedia', url: `https://www.crystals.com/pages/crystals/${page}` })

export const SRC = {
  // The nine gems and the birth weekdays (Thai and Indian belief).
  nopparat: wiki('นพรัตน์', 'นพรัตน์', 'th'),
  navaratna: wiki('Navaratna', 'Navaratna'),
  shopeeWeekday: { title: 'อัญมณีและหินประจำวันเกิดทั้ง 7 วัน', by: 'Shopee Blog', year: 2024, url: 'https://shopee.co.th/blog/birthstones-lucky-color' },
  centralWeekday: { title: 'อัญมณีนำโชคตามวันเกิด เสริมโชคลาภ การงาน และความรัก', by: 'Central Online', year: 2026, url: 'https://www.central.co.th/e-shopping/birthstones-for-your-good-fortune-and-good-luck' },
  // Thai lucky-stone lists.
  wongnaiStones: { title: 'มหากาพย์ "หินนำโชค" เลือกหินมงคลเสริมดวงให้ตรงใจที่สุด', by: 'Wongnai', year: 2022, url: 'https://www.wongnai.com/articles/lucky-stones-list' },
  sanookStones: { title: 'ความเชื่อเรื่องหินนำโชค', by: 'Sanook', year: 2012, url: 'https://www.sanook.com/horoscope/30161/' },
  // Western crystal beliefs, and what science says about them.
  healthline: { title: 'Healing Crystals 101: Everything You Need to Know', by: 'Healthline', year: 2023, url: 'https://www.healthline.com/health/mental-health/guide-to-healing-crystals' },
  crystalHealing: wiki('Crystal healing', 'Crystal_healing'),
  birthstone: wiki('Birthstone', 'Birthstone'),
  cc25: { title: '25 Essential Crystals and Their Meanings', by: 'Crystals.com', year: 2023, url: 'https://www.crystals.com/blogs/news/25-essential-crystals-meanings-guide' },
  ccAZ: { title: 'Crystal Meanings A-Z', by: 'Crystals.com', url: 'https://www.crystals.com/blogs/news/crystal-meanings' },
  ccWater: { title: 'Crystals and water: what not to get wet', by: 'Crystals.com', url: 'https://www.crystals.com/blogs/news/crystals-water-the-whys-how-tos-and-what-not-to-dos-of-getting-your-crystals-wet' },
  ccJade: { title: 'Jade: meanings, properties and uses', by: 'Crystals.com', url: 'https://www.crystals.com/blogs/news/jade-stone-meanings-properties-and-uses' },
  cleansing: { title: 'How to Cleanse Crystals to Recharge Their Energy', by: 'LoveToKnow', url: 'https://www.lovetoknow.com/home/design-decor/cleansing-crystals' },
  fireMountain: { title: 'Rutilated quartz meaning', by: 'Fire Mountain Gems', url: 'https://www.firemountaingems.com/learn/categories/essential-resources/gemstone-meanings/rutilated-quartz-gemstone-meanings.html' },
  // Chinese belief.
  chineseJade: wiki('Chinese jade', 'Chinese_jade'),
  pixiu: wiki('Pixiu', 'Pixiu'),
  // Facts: GIA.
  giaTreatment: { title: 'An Introduction to Gem Treatments', by: 'GIA (Gemological Institute of America)', url: 'https://www.gia.edu/gem-treatment' },
  giaDiamond: gia('Diamond description', 'diamond-description'),
  giaRuby: gia('Ruby description', 'ruby-description'),
  giaSapphire: gia('Sapphire', 'sapphire'),
  giaEmerald: gia('Emerald', 'emerald'),
  giaGarnet: gia('Garnet', 'garnet'),
  giaMoonstone: gia('Moonstone', 'moonstone'),
  giaZircon: gia('Zircon', 'zircon'),
  giaJade: gia('Jade', 'jade'),
  giaAmethyst: gia('Amethyst', 'amethyst'),
  // Old stone lore, opened and read on 22 December 2026 (J103).
  pliny37: { title: 'Natural History, book 37 (on gemstones)', by: 'Pliny the Elder, translated by D. E. Eichholz', url: 'https://www.attalus.org/pliny/hn37b.html' },
  kunz: { title: 'The Curious Lore of Precious Stones', by: 'George Frederick Kunz', year: 1913, url: 'https://archive.org/details/curiousloreprec00kunz' },
  budge: { title: 'Amulets and Superstitions', by: 'E. A. Wallis Budge', year: 1930, url: 'https://archive.org/details/amuletssuperstit00budg' },
  giaCitrine: gia('Citrine', 'citrine'),
  giaRoseQuartz: gia('Rose quartz', 'rose-quartz'),
  giaTourmaline: gia('Tourmaline', 'tourmaline'),
  giaLapis: gia('Lapis lazuli', 'lapis-lazuli'),
  giaTurquoise: gia('Turquoise', 'turquoise'),
  giaPearl: gia('Pearl', 'pearl'),
  giaAmber: gia('Amber', 'amber'),
  giaAquamarine: gia('Aquamarine', 'aquamarine'),
  giaPeridot: gia('Peridot', 'peridot'),
  agtaPearls: { title: 'Pearls', by: 'AGTA (American Gem Trade Association)', url: 'https://agta.org/pearls/' },
  // Facts: Wikipedia.
  wChrysoberyl: wiki('Chrysoberyl', 'Chrysoberyl'),
  wGrossular: wiki('Grossular (hessonite)', 'Grossular'),
  wZircon: wiki('Zircon', 'Zircon'),
  wCoral: wiki('Precious coral', 'Precious_coral'),
  wRutilated: wiki('Rutilated quartz', 'Rutilated_quartz'),
  wObsidian: wiki('Obsidian', 'Obsidian'),
  wTigersEye: wiki("Tiger's eye", "Tiger's_eye"),
  wOnyx: wiki('Onyx', 'Onyx'),
  wSmoky: wiki('Smoky quartz', 'Smoky_quartz'),
  wTourmaline: wiki('Tourmaline', 'Tourmaline'),
  wAventurine: wiki('Aventurine', 'Aventurine'),
  wCarnelian: wiki('Carnelian', 'Carnelian'),
  wLabradorite: wiki('Labradorite', 'Labradorite'),
  wMalachite: wiki('Malachite', 'Malachite'),
  wHematite: wiki('Hematite', 'Hematite'),
  wPearl: wiki('Pearl', 'Pearl'),
  wAmber: wiki('Amber', 'Amber'),
  wPyrite: wiki('Pyrite', 'Pyrite'),
  wFluorite: wiki('Fluorite', 'Fluorite'),
  // Crystals.com entries: what it is used for, whether it can get wet, how to look after it.
  ccRuby: cc('Ruby', 'ruby'),
  ccSapphire: cc('Sapphire', 'sapphire'),
  ccEmerald: cc('Emerald', 'emerald'),
  ccGarnet: cc('Garnet', 'garnet'),
  ccMoonstone: cc('Moonstone', 'moonstone'),
  ccZircon: cc('Zircon', 'zircon'),
  ccJadeEntry: cc('Jade', 'jade'),
  ccRutilated: cc('Rutilated quartz', 'rutilated-quartz'),
  ccObsidian: cc('Obsidian', 'obsidian'),
  ccTigersEye: cc("Tiger's eye", 'tiger-s-eye'),
  ccOnyx: cc('Onyx', 'onyx'),
  ccRoseQuartz: cc('Rose quartz', 'rose-quartz'),
  ccAmethyst: cc('Amethyst', 'amethyst'),
  ccCitrine: cc('Citrine', 'citrine'),
  ccClearQuartz: cc('Clear quartz', 'clear-quartz'),
  ccSmoky: cc('Smoky quartz', 'smoky-quartz'),
  ccTourmaline: cc('Black tourmaline', 'black-tourmaline'),
  ccLapis: cc('Lapis lazuli', 'lapis-lazuli'),
  ccTurquoise: cc('Turquoise', 'turquoise'),
  ccAventurine: cc('Green aventurine', 'green-aventurine'),
  ccCarnelian: cc('Carnelian', 'carnelian'),
  ccLabradorite: cc('Labradorite', 'labradorite'),
  ccMalachite: cc('Malachite', 'malachite'),
  ccHematite: cc('Hematite', 'hematite'),
  ccPearl: cc('Pearl', 'pearl'),
  ccAmber: cc('Amber', 'amber'),
  ccAquamarine: cc('Aquamarine', 'aquamarine'),
  ccPeridot: cc('Peridot', 'peridot'),
  ccPyrite: cc('Pyrite', 'pyrite'),
  ccFluorite: cc('Fluorite', 'fluorite'),
} satisfies Record<string, Source>

/** Lines several stones share. */
export const LINE = {
  // The nine gems.
  askAstrologer: b('Old Thai belief says a gem can bring bad luck as well as good, so people ask an astrologer before wearing one.', 'ตำราโบราณว่าพลอยให้ได้ทั้งคุณและโทษ จึงนิยมถามโหรก่อนใส่'),
  wearNine: b('In a ring or pendant on its own, or with the other eight gems in a nine-gem ring (นพรัตน์).', 'ใส่เป็นแหวนหรือจี้เม็ดเดียว หรือรวมกับพลอยอีกแปดชนิดเป็นแหวนนพรัตน์'),
  carryOnDay: b('Thai birthday-gem guides say to wear or carry the gem of your birth weekday.', 'ตำราพลอยประจำวันเกิดแนะนำให้ใส่หรือพกพลอยของวันที่ตัวเองเกิด'),
  beads: b('As round beads on a bracelet, or as a pendant.', 'ร้อยเป็นกำไลลูกปัดหรือทำเป็นจี้'),
  // Care.
  soapy: b('Clean it with warm water, mild soap and a soft brush or cloth.', 'ล้างด้วยน้ำอุ่นผสมสบู่อ่อนๆ ใช้แปรงนุ่มหรือผ้านุ่ม'),
  wipeDry: b('Wipe it with a soft, dry cloth. Keep it away from water, oils and cleaning sprays.', 'เช็ดด้วยผ้านุ่มแห้ง อย่าให้โดนน้ำ น้ำมัน หรือน้ำยาทำความสะอาด'),
  storeApart: b('Keep it in its own pouch so harder stones do not scratch it.', 'เก็บแยกถุง จะได้ไม่โดนหินที่แข็งกว่าขูดเป็นรอย'),
  noHeat: b('Keep it away from heat and chemicals such as perfume, alcohol and acetone.', 'อย่าให้โดนความร้อนหรือสารเคมี เช่น น้ำหอม แอลกอฮอล์ และน้ำยาล้างเล็บ'),
  noSun: b('Keep it out of strong sun for long spells: the colour can fade.', 'อย่าตากแดดจัดนานๆ สีอาจซีด'),
  knocks: b('It can split if knocked hard, so take it off for sport and heavy work.', 'ถ้ากระแทกแรงอาจแตกได้ ถอดออกก่อนเล่นกีฬาหรือทำงานหนัก'),
  // Cleansing (belief).
  cleanseWet: b('Hold it under running water for a minute, or leave it in moonlight overnight.', 'ถือไว้ใต้น้ำไหลสักนาที หรือวางรับแสงจันทร์ทิ้งไว้หนึ่งคืน'),
  cleanseDry: b('Cleanse it without water: in incense smoke, in moonlight overnight, or resting on a quartz cluster for a night.', 'ล้างพลังแบบไม่ใช้น้ำ เช่น ผ่านควันธูปหรือกำยาน วางรับแสงจันทร์ทั้งคืน หรือวางบนกลุ่มผลึกควอตซ์ไว้หนึ่งคืน'),
  noSalt: b('Not in salt: salt scratches it and can get into the stone.', 'อย่าแช่หรือฝังในเกลือ เกลือจะขูดผิวและซึมเข้าเนื้อหิน'),
  saltOk: b('Untreated quartz can also be buried in dry sea salt overnight.', 'ควอตซ์ที่ไม่ผ่านการปรุงแต่งฝังในเกลือทะเลแห้งทิ้งไว้หนึ่งคืนก็ได้'),
  moonNotSun: b('Use moonlight, not sunlight: sun fades the colour.', 'ใช้แสงจันทร์ อย่าใช้แสงแดด เพราะแดดทำให้สีซีด'),
}
