// The everyday don'ts: no haircut on a Wednesday, no cutting nails or whistling
// at night, no pointing at a rainbow and so on, with the reason each tradition
// gives and the everyday reason behind many of them. Written from the pages in
// each entry's sources, each opened while writing (J5, 17 December 2026).
import type { Sign } from './types.ts'
import { src } from './sources.ts'

const S = {
  thairathHair: src('Why Is Haircutting Forbidden on Wednesdays?', 'Thairath Online', 'https://en.thairath.co.th/lifestyle/life/2943637', 2026),
  pptvHair: src('ตัดผมวันไหนดี? ตารางวันมงคลเสริมดวง ตามความเชื่อโบราณ', 'PPTV Online', 'https://www.pptvhd36.com/news/284061', 2026),
  timeout: src('Thai superstitions: the spooky house rules explained', 'Tita Honghirunkham, Time Out Thailand', 'https://timeout.com/bangkok/things-to-do/thai-superstitions-the-spooky-house-rules-explained', 2026),
  sanookDonts: src('7 ข้อห้ามโบราณ ที่ผู้ใหญ่มักห้ามทำ เปิดความจริงคืออะไรกันแน่?', 'Sanook', 'https://www.sanook.com/campus/1432515/', 2026),
  sanookBeliefs: src('ความเชื่อในสังคมไทย กับกุศโลบายเพื่อให้คนอยู่ในร่องในรอย', 'Sanook', 'https://www.sanook.com/campus/1417951/', 2023),
  thairathSweep: src('Why Did Ancient People Prohibit Sweeping the House at Night?', 'Thairath Online', 'https://en.thairath.co.th/lifestyle/life/2945139', 2026),
  thairathRainbow: src('Pointing at a Rainbow Will Make Your Finger Short: Fact or Just an Old Folktale?', 'Thairath Online', 'https://en.thairath.co.th/lifestyle/life/2943604', 2026),
  smartLocal: src('20 Scary Thai Superstitions Locals Believe In And What They Actually Mean', 'Petpailin Kirdsaeng, TheSmartLocal Thailand', 'https://thesmartlocal.co.th/thai-superstitions-explained/', 2020),
  dailynews: src('ตัดเล็บวันไหนดี เสริมดวงตามความเชื่อ', 'Daily News', 'https://www.dailynews.co.th/news/5481686/', 2026),
  liveJapan: src('蛇、櫛、そして蜘蛛…… 日本の奇妙な迷信10選', 'LIVE JAPAN', 'https://livejapan.com/ja/article-a0001290/', 2021),
  getnavi: src('爪には魂が宿る？「夜に爪を切ってはいけない」という言い伝えを、あなたは知っていますか？', '内藤みか, GetNavi web', 'https://getnavi.jp/entertainment/228824/', 2018),
  japan: src('Japanese superstitions', 'Wikipedia', 'https://en.wikipedia.org/wiki/Japanese_superstitions'),
  joongang: src('[WHY] Beware fan death and evil mice doppelgangers', 'Lim Jeong-won, Korea JoongAng Daily', 'https://www.koreajoongangdaily.com/2022/10/15/why/Korea-superstitions-beliefs/20221015070009332.html', 2022),
  herald: src('Korean superstitions', 'Song Seung-hyun, The Korea Herald', 'https://www.koreaherald.com/article/3323892', 2024),
  koreaNet: src('11 Korean superstitions that persist to this day', 'Korea.net', 'https://www.korea.net/NewsFocus/HonoraryReporters/view?articleId=191095', 2020),
  joongang2013: src('Gaining good luck, fending off bad', 'Michelle Kang, Korea JoongAng Daily', 'https://www.koreajoongangdaily.com/korea/gaining-good-luck-fending-off-bad/11789635', 2013),
  fanDeath: src('Fan death', 'Wikipedia', 'https://en.wikipedia.org/wiki/Fan_death'),
  newYear: src('Chinese New Year', 'Wikipedia', 'https://en.wikipedia.org/wiki/Chinese_New_Year'),
  zhNewYear: src('春节', 'Wikipedia (Chinese)', 'https://zh.wikipedia.org/wiki/%E6%98%A5%E8%8A%82'),
  supertasteNewYear: src('討吉利不可不知！大年初一小心觸犯15個禁忌', 'TVBS 食尚玩家', 'https://supertaste.tvbs.com.tw/pack/320806'),
  supertasteRed: src('為什麼不能用紅筆寫名字？', '李艾庭, TVBS 食尚玩家', 'https://supertaste.tvbs.com.tw/hot/354974'),
  evilEye: src('Evil eye', 'Wikipedia', 'https://en.wikipedia.org/wiki/Evil_eye'),
  nazar: src('Nazar battu', 'Wikipedia', 'https://en.wikipedia.org/wiki/Nazar_battu'),
  thairathSill: src('What Is the Door Sill and Why Did Ancient People Prohibit Stepping on It?', 'Thairath Online', 'https://en.thairath.co.th/lifestyle/culture/2945914', 2026),
  nownews: src('習俗小百科／要注意 寺廟門檻踩不得！', 'NOWnews', 'https://www.nownews.com/news/3356898', 2019),
  korea: src('Superstition in Korea', 'Wikipedia', 'https://en.wikipedia.org/wiki/Superstition_in_Korea'),
}

const DAY = { en: 'Day', th: 'วัน' }

export const TABOO_SIGNS: readonly Sign[] = [
  {
    id: 'haircut-wednesday',
    topic: 'taboos',
    names: { en: 'Cutting your hair on a Wednesday', th: 'ตัดผมวันพุธ' },
    readings: [
      { tradition: 'thai', tone: 'bad', meaning: { en: 'Wednesday is the one day not to have a haircut: it is the unlucky day (วันกาลกิณี) for it, and a cut is said to make your luck drain away. The story most often told is that Wednesday was the day the king had his hair cut, so the barbers were at the palace. Another says Wednesday is a day of growth, so nothing should be cut, not even trees.', th: 'วันพุธเป็นวันเดียวที่ห้ามตัดผม เพราะเป็นวันกาลกิณีของการตัดผม ตัดแล้วโชคจะไหลออก เรื่องที่เล่ากันมากที่สุดคือวันพุธเป็นวันที่พระเจ้าแผ่นดินทรงพระเครื่องใหญ่ (ตัดผม) ช่างตัดผมจึงต้องเข้าวัง อีกเรื่องว่าวันพุธเป็นวันแห่งการเจริญงอกงาม จึงไม่ควรตัดอะไร แม้แต่ต้นไม้' } },
    ],
    tables: [
      {
        tradition: 'thai',
        title: { en: 'Which day to cut your hair', th: 'ตัดผมวันไหนดี' },
        rowLabel: DAY,
        columns: [{ en: 'What it brings', th: 'ตัดแล้วได้อะไร' }],
        rows: [
          { label: { en: 'Sunday', th: 'อาทิตย์' }, cells: [{ en: 'Health and a long life', th: 'สุขภาพดี อายุยืน' }] },
          { label: { en: 'Monday', th: 'จันทร์' }, cells: [{ en: 'Money, and help from elders', th: 'ได้เงิน ผู้ใหญ่เมตตา' }] },
          { label: { en: 'Tuesday', th: 'อังคาร' }, cells: [{ en: 'Authority', th: 'มีอำนาจ' }] },
          { label: { en: 'Wednesday', th: 'พุธ' }, cells: [{ en: 'Don’t: the unlucky day for a haircut', th: 'ห้ามตัด เป็นวันกาลกิณี' }] },
          { label: { en: 'Thursday', th: 'พฤหัสบดี' }, cells: [{ en: 'Protection, and work going well', th: 'มีสิ่งคุ้มครอง งานราบรื่น' }] },
          { label: { en: 'Friday', th: 'ศุกร์' }, cells: [{ en: 'Charm, being liked', th: 'มีเสน่ห์ คนรักใคร่' }] },
          { label: { en: 'Saturday', th: 'เสาร์' }, cells: [{ en: 'Success', th: 'ประสบความสำเร็จ' }] },
        ],
      },
    ],
    known: { en: 'With the barbers busy at the palace on Wednesdays, the shops in town had none, and many barbers still close on a Wednesday today.', th: 'เมื่อช่างตัดผมต้องเข้าวังทุกวันพุธ ร้านในเมืองจึงไม่มีช่าง ทุกวันนี้ร้านตัดผมหลายร้านก็ยังปิดวันพุธ' },
    sources: [S.thairathHair, S.pptvHair, S.sanookDonts, S.dailynews, S.timeout],
  },
  {
    id: 'nails-at-night',
    topic: 'taboos',
    names: { en: 'Cutting your nails at night', th: 'ตัดเล็บตอนกลางคืน', local: [{ lang: { en: 'Japanese', th: 'ญี่ปุ่น' }, text: '夜爪' }] },
    readings: [
      { tradition: 'thai', tone: 'bad', meaning: { en: 'It disturbs the souls of your ancestors.', th: 'จะรบกวนวิญญาณบรรพบุรุษ' } },
      { tradition: 'japanese', tone: 'bad', meaning: { en: 'If you cut your nails at night, you won’t be with your parents when they die. One reason: “night nails” (夜爪, yozume) sounds like a word for a shortened life (世詰め).', th: 'ถ้าตัดเล็บตอนกลางคืน จะไม่ได้อยู่ดูใจพ่อแม่ในวาระสุดท้าย เหตุผลหนึ่งคือ “เล็บกลางคืน” (夜爪 โยซุเมะ) ออกเสียงคล้ายคำที่แปลว่าชีวิตสั้น (世詰め)' } },
      { tradition: 'korean', tone: 'bad', meaning: { en: 'A mouse eats the clippings and turns into a double of you, which does wicked things and in the end steals your soul.', th: 'หนูจะมากินเศษเล็บแล้วกลายร่างเป็นตัวเรา ไปทำเรื่องร้ายๆ และสุดท้ายขโมยวิญญาณของเราไป' } },
    ],
    known: { en: 'Before electric light, people cut their nails with small knives in the dark and hurt themselves easily, so the rule kept them safe.', th: 'สมัยก่อนไม่มีไฟฟ้า คนตัดเล็บด้วยมีดเล็กๆ ในที่มืด บาดมือได้ง่าย ข้อห้ามนี้จึงช่วยให้ปลอดภัย' },
    sources: [S.smartLocal, S.liveJapan, S.getnavi, S.japan, S.joongang, S.koreaNet],
  },
  {
    id: 'whistling-at-night',
    topic: 'taboos',
    names: { en: 'Whistling at night', th: 'ผิวปากตอนกลางคืน' },
    readings: [
      { tradition: 'japanese', tone: 'bad', meaning: { en: 'Whistle at night and snakes will come. The snake stands for thieves, who were said to signal to each other by whistling after dark.', th: 'ผิวปากตอนกลางคืนงูจะมา งูในที่นี้หมายถึงโจร ซึ่งเชื่อกันว่าใช้เสียงผิวปากส่งสัญญาณกันตอนกลางคืน' } },
      { tradition: 'korean', tone: 'bad', meaning: { en: 'Whistling at night draws ghosts, spirits or snakes; parents say it to keep children quiet after dark.', th: 'ผิวปากตอนกลางคืนจะเรียกผี วิญญาณ หรืองู พ่อแม่มักใช้ห้ามลูกให้เงียบตอนค่ำ' } },
    ],
    known: { en: 'It kept people quiet at night and away from the signals thieves used.', th: 'ช่วยให้คนเงียบตอนกลางคืน และไม่ไปเลียนเสียงสัญญาณของโจร' },
    sources: [S.liveJapan, S.japan, S.herald, S.joongang, S.joongang2013],
  },
  {
    id: 'pointing-at-rainbow',
    topic: 'taboos',
    names: { en: 'Pointing at a rainbow', th: 'ชี้รุ้ง' },
    readings: [
      { tradition: 'thai', tone: 'bad', meaning: { en: 'Point at a rainbow and your finger will become stunted (นิ้วกุด). Some legends make the rainbow the god Indra’s bow, so pointing at it is rude.', th: 'ชี้รุ้งแล้วนิ้วจะกุด บางตำนานว่ารุ้งคือคันศรของพระอินทร์ การชี้จึงไม่สุภาพ' } },
    ],
    undo: [{ tradition: 'thai', text: { en: 'If you point by accident, wipe the finger on your bottom, a light-hearted folk fix.', th: 'ถ้าเผลอชี้ ให้เอานิ้วนั้นถูกับก้น เป็นวิธีแก้แบบขำๆ ที่เล่ากันมา' } }],
    known: { en: 'A rainbow is sunlight split by raindrops, and nothing happens to your finger. The rule may have kept children indoors in the rain, or watching their step on muddy ground instead of looking up.', th: 'รุ้งคือแสงแดดที่หักเหผ่านหยดน้ำ นิ้วไม่เป็นอะไร ข้อห้ามนี้อาจมีไว้ให้เด็กอยู่ในบ้านตอนฝนตก หรือให้ดูทางเวลาเดินบนพื้นโคลนแทนที่จะแหงนมองฟ้า' },
    sources: [S.thairathRainbow, S.timeout, S.smartLocal],
  },
  {
    id: 'sweeping-at-night',
    topic: 'taboos',
    names: { en: 'Sweeping the house at night', th: 'กวาดบ้านตอนกลางคืน' },
    readings: [
      { tradition: 'thai', tone: 'bad', meaning: { en: 'Sweeping after dark sweeps your money and luck out of the house; night is also when the house spirits rest.', th: 'กวาดบ้านตอนค่ำจะกวาดเงินและโชคออกจากบ้าน และกลางคืนเป็นเวลาที่ผีบ้านผีเรือนพักผ่อน' } },
      { tradition: 'chinese', tone: 'bad', meaning: { en: 'In feng shui, sweeping dust out of the front door at night sweeps away wealth and good energy (氣).', th: 'ตามฮวงจุ้ย กวาดฝุ่นออกประตูหน้าบ้านตอนกลางคืน จะกวาดทรัพย์และพลังดี (氣) ออกไป' } },
    ],
    known: { en: 'By lamp or candle light, rings and coins could be swept out without anyone noticing, and the dust and noise disturb people going to bed.', th: 'สมัยใช้ตะเกียงหรือเทียน แหวนหรือเหรียญอาจถูกกวาดทิ้งโดยไม่รู้ตัว ฝุ่นและเสียงยังรบกวนคนที่จะนอน' },
    sources: [S.thairathSweep, S.sanookDonts, S.timeout, S.smartLocal],
  },
  {
    id: 'chinese-new-year-donts',
    topic: 'taboos',
    names: { en: 'Don’ts on Chinese New Year’s day', th: 'ข้อห้ามวันชิวอิดตรุษจีน', local: [{ lang: { en: 'Chinese', th: 'จีน' }, text: '大年初一禁忌' }] },
    readings: [
      { tradition: 'chinese', tone: 'bad', meaning: { en: 'On the first day: no sweeping or taking out rubbish, so the new luck stays in; no washing your hair, because “wash” (洗) sounds close to “death” (死) and washes the luck away; no breaking things; no knives or scissors; no unlucky words such as “death” or “four”.', th: 'วันแรกของปี ห้ามกวาดบ้านหรือทิ้งขยะ โชคใหม่จะได้อยู่ในบ้าน ห้ามสระผม เพราะ “ล้าง” (洗) ออกเสียงคล้าย “ตาย” (死) และจะล้างโชคทิ้ง ห้ามทำของแตก ห้ามใช้มีดหรือกรรไกร ห้ามพูดคำไม่ดี เช่น “ตาย” หรือ “สี่”' } },
    ],
    undo: [{ tradition: 'chinese', text: { en: 'If you must sweep, sweep from the door inwards. If something breaks, say “suì suì píng ān” (碎碎平安, “peace year after year”), wrap the pieces in red paper and throw them out on the fifth day.', th: 'ถ้าจำเป็นต้องกวาด ให้กวาดจากประตูเข้ามาในบ้าน ถ้าของแตก ให้พูด “碎碎平安” ห่อเศษด้วยกระดาษแดงแล้วทิ้งวันที่ห้า' } }],
    sources: [S.newYear, S.zhNewYear, S.supertasteNewYear],
  },
  {
    id: 'name-in-red-ink',
    topic: 'taboos',
    names: { en: 'Writing a living person’s name in red ink', th: 'เขียนชื่อคนที่ยังมีชีวิตด้วยหมึกแดง' },
    readings: [
      { tradition: 'korean', tone: 'bad', meaning: { en: 'A name in red means that person will die, so it is very rude. Red was used for the names of the dead in family records.', th: 'เขียนชื่อด้วยสีแดงแปลว่าคนนั้นจะตาย จึงเป็นเรื่องไม่สุภาพมาก เพราะสมัยก่อนใช้สีแดงเขียนชื่อผู้ล่วงลับในบันทึกตระกูล' } },
      { tradition: 'chinese', tone: 'bad', meaning: { en: 'It is said to shorten the person’s life: officials once wrote death sentences in red, and in folk belief the King of Hell marks the souls to be taken in red in his book of life and death.', th: 'เชื่อว่าจะทำให้อายุสั้น เพราะขุนนางสมัยก่อนใช้หมึกแดงเขียนโทษประหาร และตามความเชื่อพื้นบ้าน ยมบาลใช้สีแดงวงชื่อคนที่จะต้องตายในบัญชีเกิดตาย' } },
      { tradition: 'japanese', tone: 'bad', meaning: { en: 'A person’s name should not be written in red.', th: 'ไม่ควรเขียนชื่อคนด้วยสีแดง' } },
    ],
    known: { en: 'In Korea the one accepted use of red for a name is the ink of a personal seal.', th: 'ในเกาหลี การใช้สีแดงกับชื่อที่ยอมรับกันคือหมึกตราประทับประจำตัว' },
    sources: [S.herald, S.joongang, S.koreaNet, S.supertasteRed, S.japan],
  },
  {
    id: 'praising-a-baby',
    topic: 'taboos',
    names: { en: 'Praising a baby as beautiful', th: 'ชมเด็กว่าน่ารัก' },
    readings: [
      { tradition: 'thai', tone: 'bad', meaning: { en: 'Calling a newborn beautiful may draw spirits, who like pretty babies and might take them, so people say “ugly” (น่าเกลียด) as a loving word instead. Not every family keeps to this.', th: 'ชมเด็กแรกเกิดว่าน่ารัก อาจเรียกผีมา เพราะผีชอบเด็กหน้าตาดีและอาจเอาตัวไป คนจึงพูดว่า “น่าเกลียดน่าชัง” แทนคำชม แต่ไม่ใช่ทุกบ้านที่ถือ' } },
      { tradition: 'indian', tone: 'neutral', meaning: { en: 'Children get a small black spot on the cheek to keep off the evil eye (nazar), the harm said to come from envious looks.', th: 'จะแต้มจุดดำเล็กๆ ที่แก้มเด็ก กันสายตาอิจฉาที่เชื่อว่าทำให้เกิดเรื่องร้าย (นาซาร์)' } },
      { tradition: 'western', where: { en: 'Mexico and Central America', th: 'เม็กซิโกและอเมริกากลาง' }, tone: 'neutral', meaning: { en: 'Someone who admires a baby should touch the child, which is said to stop the evil eye.', th: 'ใครชมเด็กควรแตะตัวเด็กด้วย เชื่อว่าจะกันสายตาอิจฉาได้' } },
    ],
    sources: [S.timeout, S.nazar, S.evilEye],
  },
  {
    id: 'clothes-out-at-night',
    topic: 'taboos',
    names: { en: 'Leaving washing out overnight', th: 'ตากผ้าทิ้งไว้ตอนกลางคืน' },
    readings: [
      { tradition: 'thai', tone: 'bad', meaning: { en: 'A wandering spirit may try the clothes on; in another version the ghost Krasue uses them to wipe her mouth.', th: 'ผีเร่ร่อนอาจมาลองสวมเสื้อผ้า อีกเรื่องว่ากระสือจะมาเอาผ้าเช็ดปาก' } },
      { tradition: 'japanese', tone: 'bad', meaning: { en: 'Washing hung out at night may draw the spirits of the dead.', th: 'ผ้าที่ตากไว้ตอนกลางคืนอาจเรียกวิญญาณผู้ล่วงลับมา' } },
    ],
    known: { en: 'Damp night air keeps clothes damp and musty, and washing left out while you sleep can get rained on.', th: 'อากาศกลางคืนชื้น ผ้าจะไม่แห้งและมีกลิ่นอับ และถ้าทิ้งไว้ตอนนอนอาจโดนฝน' },
    sources: [S.timeout, S.smartLocal, S.liveJapan],
  },
  {
    id: 'singing-while-cooking',
    topic: 'taboos',
    names: { en: 'Singing while you cook', th: 'ร้องเพลงในครัว' },
    readings: [{ tradition: 'thai', tone: 'bad', meaning: { en: 'Sing while you cook and you will marry an old man (จะได้สามีแก่).', th: 'ร้องเพลงตอนทำกับข้าวจะได้สามีแก่' } }],
    known: { en: 'It keeps the cook’s mind on the job: a cook who isn’t paying attention burns the food or cuts a finger.', th: 'ช่วยให้คนทำครัวมีสมาธิ ถ้าใจลอยอาจทำอาหารไหม้หรือมีดบาดมือ' },
    sources: [S.timeout, S.sanookBeliefs],
  },
  {
    id: 'door-sill',
    topic: 'taboos',
    names: { en: 'Stepping on the doorsill', th: 'เหยียบธรณีประตู', local: [{ lang: { en: 'Korean', th: 'เกาหลี' }, text: '문지방' }] },
    readings: [
      { tradition: 'thai', tone: 'bad', meaning: { en: 'A guardian spirit of the house lives in the raised sill, so stepping on it is rude and may bring bad luck. Step over it.', th: 'ธรณีประตูเป็นที่สถิตของเทวดาหรือผีบ้านผีเรือนที่เฝ้าบ้าน เหยียบถือว่าลบหลู่ท่านและอาจโชคร้าย ให้ก้าวข้าม' } },
      { tradition: 'chinese', tone: 'bad', meaning: { en: 'Inside the sill belongs to the family, or in a temple to its god, so stepping on it is disrespectful.', th: 'ด้านในธรณีประตูเป็นเขตของเจ้าของบ้าน หรือของเทพในศาลเจ้า เหยียบจึงถือว่าไม่เคารพ' } },
      { tradition: 'korean', tone: 'bad', meaning: { en: 'The sill of the front door is the line between this world and the next, and stepping on it can bring misfortune.', th: 'ธรณีประตูหน้าบ้านเป็นเส้นแบ่งโลกนี้กับโลกหน้า เหยียบแล้วอาจโชคร้าย' } },
    ],
    known: { en: 'A raised sill keeps out water, dust and crawling animals, and in a wooden house stepping on it wears it down or trips you up.', th: 'ธรณีประตูยกสูงช่วยกันน้ำ ฝุ่น และสัตว์เลื้อยคลาน ในบ้านไม้ การเหยียบทำให้สึกหรือสะดุดล้มได้' },
    sources: [S.thairathSill, S.timeout, S.nownews, S.korea],
  },
  {
    id: 'fan-death',
    topic: 'taboos',
    names: { en: 'Sleeping with a fan on in a closed room', th: 'เปิดพัดลมนอนในห้องปิด', local: [{ lang: { en: 'Korean', th: 'เกาหลี' }, text: '선풍기 사망' }] },
    readings: [{ tradition: 'korean', tone: 'bad', meaning: { en: 'A fan running all night in a closed room can kill you. The belief was widespread in South Korea until the mid-2010s, and some still hold it.', th: 'เปิดพัดลมทั้งคืนในห้องปิดอาจทำให้เสียชีวิต ความเชื่อนี้แพร่หลายในเกาหลีใต้จนถึงราว ค.ศ. 2015 และยังมีคนเชื่ออยู่' } }],
    known: { en: 'A fan only moves the air and uses up no oxygen. A doctor told Korea JoongAng Daily that no death caused by a fan has been reported anywhere.', th: 'พัดลมแค่พัดอากาศให้เคลื่อน ไม่ได้ใช้ออกซิเจน แพทย์คนหนึ่งบอกโคเรียจุงอังเดลีว่ายังไม่เคยมีรายงานว่าใครเสียชีวิตเพราะพัดลมที่ไหนเลย' },
    sources: [S.fanDeath, S.joongang, S.koreaNet],
  },
  {
    id: 'hearse-thumbs',
    topic: 'taboos',
    names: { en: 'A hearse goes by', th: 'รถศพแล่นผ่าน', local: [{ lang: { en: 'Japanese', th: 'ญี่ปุ่น' }, text: '霊柩車を見たら親指を隠す' }] },
    readings: [{ tradition: 'japanese', tone: 'bad', meaning: { en: 'Hide your thumbs in your fists. The thumb is the “parent finger” (親指), so hiding it protects your parents; another version says it stops the dead person’s spirit getting in under your thumbnail.', th: 'ให้กำนิ้วโป้งซ่อนไว้ในมือ นิ้วโป้งภาษาญี่ปุ่นแปลว่า “นิ้วพ่อแม่” (親指) การซ่อนไว้จึงปกป้องพ่อแม่ อีกเรื่องว่ากันไม่ให้วิญญาณผู้ล่วงลับเข้าทางเล็บโป้ง' } }],
    sources: [S.liveJapan, S.japan],
  },
]
