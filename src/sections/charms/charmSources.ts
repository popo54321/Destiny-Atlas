// The sources of the charms (ROADMAP J34) and the buying guide, each one opened and read on
// 21 and 22 December 2026, and the lines several charms share.
import type { Both, LocalName, Source } from '../content.types.ts'
import { b } from './sources.ts'

export const wiki = (title: string, page: string, lang = 'en'): Source => ({ title, by: lang === 'th' ? 'วิกิพีเดีย' : 'Wikipedia', url: `https://${lang}.wikipedia.org/wiki/${page}` })
const pptv = (title: string, id: number): Source => ({ title, by: 'PPTV Online', url: `https://www.pptvhd36.com/news/%E0%B9%84%E0%B8%A5%E0%B8%9F%E0%B9%8C%E0%B8%AA%E0%B9%84%E0%B8%95%E0%B8%A5%E0%B9%8C/${id}` })

export const CSRC = {
  // Thai.
  buddhaAmulet: wiki('Thai Buddha amulet', 'Thai_Buddha_amulet'),
  shopeeAmulet: { title: 'คาถาบูชาพระเครื่อง', by: 'Shopee Blog', url: 'https://shopee.co.th/blog/worship-thai-amulet' },
  takrut: wiki('Takrut', 'Takrut'),
  wongnaiProtect: { title: 'ของขลังป้องกันคุณไสย ตามความเชื่อของคนไทย', by: 'Wongnai', url: 'https://www.wongnai.com/articles/thai-protection-amulet' },
  yantraCloth: wiki('Yantra cloth', 'Yantra_cloth'),
  yantraTattoo: wiki('Yantra tattooing', 'Yantra_tattooing'),
  shopeeSarika: { title: 'วิธีบูชาสาริกาเรียกทรัพย์', by: 'Shopee Blog', url: 'https://shopee.co.th/blog/worship-sarika-linthong' },
  shopeeNangKwak: { title: 'คาถาบูชานางกวัก', by: 'Shopee Blog', url: 'https://shopee.co.th/blog/worship-nang-kwak' },
  thNangKwak: wiki('นางกวัก', 'นางกวัก', 'th'),
  krungsriWessuwan: { title: 'วิธีบูชาท้าวเวสสุวรรณ', by: 'กรุงศรี', url: 'https://www.krungsri.com/th/plearn-plearn/lifestyle/living/thao-wessuwan-worship-guide' },
  pptvWessuwan: pptv('แจกบทสวดและเคล็ดลับบูชาท้าวเวสสุวรรณ', 260101),
  thWessuwan: wiki('ท้าวเวสวัณ', 'ท้าวเวสวัณ', 'th'),
  sanookBiaKae: { title: 'เบี้ยแก้', by: 'สนุก', url: 'https://www.sanook.com/men/1449/' },
  thBiaKae: wiki('เบี้ยแก้', 'เบี้ยแก้', 'th'),
  saiSin: { title: 'Monk Blessed String Bracelets in Thailand (Sai Sin Thread)', by: 'Live Less Ordinary', url: 'https://live-less-ordinary.com/southeast-asia-travel/string-bracelets-thailand-sai-sin-thread' },
  pptvGanesha: pptv('วิธีขอพรพระพิฆเนศ', 286038),
  sanookGanesha: { title: 'การบูชาพระพิฆเนศ', by: 'สนุก', url: 'https://www.sanook.com/horoscope/5509/' },
  postRahu: { title: 'พระราหู วัดศีรษะทอง กลับมาเหมือนเดิม', by: 'โพสต์ทูเดย์', url: 'https://www.posttoday.com/lifestyle/528545' },
  sanookRahu: { title: 'ราหู หลวงพ่อน้อย วัดศีรษะทอง', by: 'สนุก', url: 'https://www.sanook.com/men/1550/' },
  kumanThong: wiki('Kuman Thong', 'Kuman_Thong'),
  wgbhFanta: { title: 'In Thailand, blood sacrifice is out. Strawberry Fanta is in.', by: 'GBH (Patrick Winn)', year: 2017, url: 'https://www.wgbh.org/news/2017-04-14/in-thailand-blood-sacrifice-is-out-strawberry-fanta-is-in' },
  paladKhik: wiki('Palad khik', 'Palad_khik'),
  // Chinese.
  shopeePixiu: { title: 'บูชาปี่เซียะ พร้อมวิธีบูชาปี่เซียะข้อมือ', by: 'Shopee Blog', url: 'https://shopee.co.th/blog/chanting-pixiu-attract-wealth-luck/amp/' },
  pixiu: wiki('Pixiu', 'Pixiu'),
  shopeeCoins: { title: '五帝錢禁忌：五帝錢順序怎麼掛？開光、功效、淨化', by: 'Shopee 蝦皮', url: 'https://shopee.tw/blog/wudi-feng-shui/' },
  coinCharm: wiki('Chinese numismatic charm', 'Chinese_numismatic_charm'),
  tvbsTaiSui: { title: '2026安太歲懶人包', by: 'TVBS', year: 2026, url: 'https://news.tvbs.com.tw/life/2362677' },
  tvbsSafety: { title: '平安符竟然是有期限的！舊的平安符怎麼處理？', by: 'TVBS', url: 'https://health.tvbs.com.tw/life/352585' },
  tvbsYueLao: { title: '拜月老要說什麼？七夕拜月老供品、流程禁忌', by: 'TVBS', url: 'https://news.tvbs.com.tw/life/2576702' },
  tvbsGourd: { title: '財神最愛的6樣寶物', by: 'TVBS', url: 'https://health.tvbs.com.tw/life/354799' },
  // Japanese.
  omamori: wiki('Omamori', 'Omamori'),
  mlitReturn: { title: 'Koshinpu Nosatsusho, Box to Return Old Amulets', by: 'Japan Tourism Agency', url: 'https://www.mlit.go.jp/tagengo-db/en/H30-00525.html' },
  allAboutReturn: { title: '縁起物の正しい捨て方', by: 'All About', url: 'https://allabout.co.jp/gm/gc/507877' },
  manekiNeko: wiki('Maneki-neko', 'Maneki-neko'),
  daruma: wiki('Daruma doll', 'Daruma_doll'),
  ema: wiki('Ema (Shinto)', 'Ema_(Shinto)'),
  hamaYumi: wiki('Hama Yumi', 'Hama_Yumi'),
  ofuda: wiki('Ofuda', 'Ofuda'),
  jeTori: { title: 'Tori no Ichi Festival: A Celebration of Fortune and Tradition in Tokyo', by: 'Japan Experience', url: 'https://www.japan-experience.com/all-about-japan/tokyo/events-festivals/tori-no-ichi' },
  tcTori: { title: 'Tori-no-Ichi: Tokyo’s Lucky Rake Fairs', by: 'Tokyo Cheapo', year: 2026, url: 'https://tokyocheapo.com/entertainment/japanese-culture-and-tradition/tori-no-ichi-tokyo/' },
  // Korean.
  bujeok: { title: '부적(符籍)', by: '한국민족문화대백과사전 (Encyclopedia of Korean Culture)', url: 'https://encykorea.aks.ac.kr/Article/E0024533' },
  jumeoni: { title: '주머니', by: '한국민족문화대백과사전 (Encyclopedia of Korean Culture)', url: 'https://encykorea.aks.ac.kr/Article/E0053228' },
  bokjori: { title: '복조리', by: '한국민족문화대백과사전 (Encyclopedia of Korean Culture)', url: 'https://encykorea.aks.ac.kr/Article/E0023713' },
  norigae: wiki('Norigae', 'Norigae'),
  // Indian.
  rudraksha: wiki('Rudraksha', 'Rudraksha'),
  outlookRudraksha: { title: 'Rudraksha Dos And Don’ts: Important Wearing Rules You Should Know', by: 'Outlook India', url: 'https://www.outlookindia.com/astrology/astro-picks/rudraksha-dos-and-donts-important-wearing-rules-you-should-know' },
  drikRudraksha: { title: 'Rudraksha recommendation', by: 'Drik Panchang', url: 'https://www.drikpanchang.com/jyotisha/rudraksha/info/rudraksha-recommendation-info.html' },
  jagranYantra: { title: 'Stop Placing Yantras Wrong: 5 Vastu Errors Ruining Your Home’s Vibrations', by: 'The Daily Jagran', url: 'https://www.thedailyjagran.com/spiritual/stop-placing-yantras-wrong-vastu-errors-ruining-your-homes-vibrations-10332450' },
  kalavaDays: { title: 'How long should we keep Kalawa tied in our hands?', by: 'India Herald', url: 'https://www.indiaherald.com/Breaking/Read/994818830/How-long-should-we-keep-Kalawa-tied-in-our-hands-Any-Time-Limit' },
  nimbuMirchi: { title: 'Why Do We Hang Nimbu Mirchi? Meaning, Significance & Beliefs', by: 'Rudraksha Ratna (a seller)', url: 'https://www.rudraksha-ratna.com/articles/why-do-we-hang-nimbu-mirchi' },
  // Western and the Mediterranean.
  horseshoe: wiki('Horseshoe', 'Horseshoe'),
  clover: wiki('Four-leaf clover', 'Four-leaf_clover'),
  nazar: wiki('Nazar (amulet)', 'Nazar_(amulet)'),
  kansasNazar: { title: 'Nazar', by: 'Center for Russian, East European and Eurasian Studies, University of Kansas', url: 'https://crees.ku.edu/nazar' },
  iranicaEye: { title: 'Čašm-zaḵm (the evil eye)', by: 'Encyclopaedia Iranica', url: 'https://www.iranicaonline.org/articles/casm-zakm' },
  symbolNazar: { title: 'What Is the Nazar Boncugu?', by: 'Symbol Sage', url: 'https://symbolsage.com/?p=1169' },
  cornicello: wiki('Cornicello', 'Cornicello'),
  // Buying safely.
  who: { title: 'Mercury and health', by: 'WHO', url: 'https://www.who.int/news-room/fact-sheets/detail/mercury-and-health' },
  traffic: { title: 'Thais urged to pledge against buying and owning ivory and tiger amulets', by: 'TRAFFIC', url: 'https://www.traffic.org/news/thais-urged-to-pledge-against-buying-and-owning-ivory-and-tiger-amulets-under-new-mercy-is-power-campaign' },
  tatIvory: { title: 'Thailand continuing efforts to end illegal ivory trade', by: 'TAT Newsroom', year: 2017, url: 'https://www.tatnews.org/2017/03/thailand-continuing-efforts-to-end-illegal-ivory-trade/' },
  thanScam: { title: '5 กลลวงภัยออนไลน์วันมาฆบูชา', by: 'ฐานเศรษฐกิจ', url: 'https://www.thansettakij.com/news/general-news/558024' },
  aoc: { title: 'ศูนย์ AOC 1441', by: 'กระทรวงดิจิทัลเพื่อเศรษฐกิจและสังคม', url: 'https://www.mdes.go.th/mission/155' },
} satisfies Record<string, Source>

export const CLINE = {
  noRite: b('No ceremony needed that we could find. Start whenever you like.', 'ไม่พบว่าต้องทำพิธีก่อน เริ่มใช้ได้เลย'),
  namo: b('Before you put it on, put your palms together, say the short prayer “Namo tassa bhagavato arahato samma sambuddhassa” three times and ask the image to keep you safe (อาราธนา).', 'ก่อนสวม พนมมือ ตั้งนะโม 3 จบ แล้วอาราธนาขอให้คุ้มครอง'),
  aboveWaist: b('Wear it on the neck or anywhere above the waist, not in a trouser pocket.', 'สวมคอหรือไว้เหนือเอว ไม่ใส่กระเป๋ากางเกง'),
  precepts: b('Keep good conduct. Belief says it protects people who do.', 'ประพฤติตัวดี เชื่อกันว่าสิ่งศักดิ์สิทธิ์คุ้มครองคนที่มีศีลธรรม'),
  returnShrine: b('Take it back to a shrine after about a year, often at New Year. The shrine burns it in a sacred fire.', 'ครบราวหนึ่งปีนำไปคืนศาลเจ้า นิยมไปช่วงปีใหม่ ศาลเจ้าจะเผาในกองไฟศักดิ์สิทธิ์'),
  binSalt: b('If you can’t get back to one, wrap it in white paper with a little salt before you throw it away.', 'ถ้ากลับไปคืนไม่ได้ ให้ห่อกระดาษขาวพร้อมเกลือเล็กน้อยก่อนทิ้ง'),
} as const

/** A charm's name as it is written at home. */
export const local = (lang: Both) => (text: string): LocalName => ({ lang, text })
export const L = {
  zh: local(b('Chinese', 'จีน')),
  ja: local(b('Japanese', 'ญี่ปุ่น')),
  ko: local(b('Korean', 'เกาหลี')),
  hi: local(b('Hindi', 'ฮินดี')),
  tr: local(b('Turkish', 'ตุรกี')),
  el: local(b('Greek', 'กรีก')),
  fa: local(b('Persian', 'เปอร์เซีย')),
} as const
