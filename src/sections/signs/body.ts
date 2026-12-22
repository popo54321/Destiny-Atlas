// Signs from your own body: a twitching eye, an itchy palm, burning ears, a
// sneeze, hiccups. Written from the pages in each entry's sources, each opened
// while writing (J5, 17 December 2026). Where the sources disagree, the entry says so.
import type { Sign } from './types.ts'
import { src } from './sources.ts'

const S = {
  thairathRight: src('ตากระตุกข้างขวาแก้เคล็ดอย่างไร อ่านลางบอกเหตุ พร้อมวิธีแก้ที่นี่', 'Thairath Online', 'https://www.thairath.co.th/horoscope/belief/2696229', 2025),
  thairathLeft: src('ตากระตุกข้างซ้ายทํานายว่าอย่างไร เช็กลางบอกเหตุ พร้อมวิธีแก้ไขง่ายๆ', 'Thairath Online', 'https://www.thairath.co.th/horoscope/belief/2695907', 2024),
  sanookEye: src('ไขความลับ: ตากระตุก "ขวาร้าย ซ้ายดี" เป็นแค่เรื่องงมงายหรือวิทยาศาสตร์?', 'Sanook News', 'https://www.sanook.com/news/9855658/', 2025),
  pptvEye: src('"ตากระตุก" ไม่ใช่แค่โชคลาง อาจเป็นสัญญาณบอกโรค', 'PPTV HD36', 'https://www.pptvhd36.com/health/care/3240', 2023),
  central: src('15 ความเชื่อโบราณที่มีมานาน & คำอธิบายตามความเป็นจริง', 'Central Inspirer', 'https://www.central.co.th/e-shopping/get-to-know-15-common-thai-beliefs-and-the-truths-you-should-know', 2024),
  tvbs: src('眼皮跳，是好事還是壞事？專家教你看吉凶', 'TVBS 健康2.0', 'https://health.tvbs.com.tw/life/331260', 2022),
  star: src('Fearing “bad luck” omen, Chinese man repeatedly slaps twitching right eye, damaging vision', 'The Star (Malaysia), from the South China Morning Post', 'https://www.thestar.com.my/aseanplus/aseanplus-news/2026/07/05/fearing-bad-luck-omen-chinese-man-repeatedly-slaps-twitching-right-eye-damaging-vision', 2026),
  class101: src('Feeling Pulses in Your Right and Left Eyes', 'ChineseClass101', 'https://chineseclass101.com/lesson/culture-class-chinese-superstitions-and-beliefs-1-feeling-pulses-in-your-right-and-left-eyes'),
  onmanorama: src('Twitching of eyes and what it implicates astrologically', 'Onmanorama (Malayala Manorama)', 'https://www.onmanorama.com/lifestyle/astro/2020/12/06/twitching-of-eyes-and-what-it-implicates-astrologically.html', 2020),
  sciam: src('Anatomy of a Superstition: When Your Eye “Jumps”', 'Krystal D’Costa, Scientific American', 'https://www.scientificamerican.com/blog/anthropology-in-practice/anatomy-of-a-superstition-when-your-eye-jumps/', 2011),
  medlineEye: src('Eyelid twitch', 'MedlinePlus (U.S. National Library of Medicine)', 'https://medlineplus.gov/ency/article/000756.htm'),
  cleveland: src('Eye Twitching', 'Cleveland Clinic', 'https://my.clevelandclinic.org/health/symptoms/17663-eyelid-twitching'),
  almanacPalm: src('Itchy Palm Meaning: Left vs Right, Superstition, and When to See a Doctor', 'Farmers’ Almanac', 'https://www.farmersalmanac.com/itchy-palm-meaning', 2026),
  jagranPalm: src('Why Itchy Palm Is Believed To Be Harbinger Of Money?', 'Kashish Rai, The Daily Jagran', 'https://www.thedailyjagran.com/spiritual/why-itchy-palm-is-believed-to-be-harbinger-of-money-10275123', 2025),
  wordItch: src('‘itchy feet’, ‘itching palm’: restless desires', 'Pascal Tréguer, Word Histories', 'https://wordhistories.net/2017/08/07/itch-restless-desires/', 2017),
  nhsItch: src('Itchy skin', 'NHS', 'https://www.nhs.uk/symptoms/itchy-skin/'),
  grammarphobia: src('Are your ears burning?', 'The Grammarphobia Blog', 'https://grammarphobia.com/blog/2018/06/ears-burning.html', 2018),
  sohuEars: src('耳朵发热：有人骂你？有人想你？可能都不是', 'Sohu', 'https://www.sohu.com/a/393084027_515366', 2020),
  healthlineEars: src('Causes and Treatments of Hot Ears', 'Healthline', 'https://www.healthline.com/health/hot-ears', 2023),
  nhsTinnitus: src('Tinnitus', 'NHS', 'https://www.nhs.uk/conditions/tinnitus/'),
  abbott: src('Macedonian Folklore', 'G. F. Abbott', 'https://archive.org/details/macedonianfolklo00abbouoft', 1903),
  russia: src('Russian superstitions', 'Wikipedia', 'https://en.wikipedia.org/wiki/Russian_superstitions'),
  responses: src('Responses to sneezing', 'Wikipedia', 'https://en.wikipedia.org/wiki/Responses_to_sneezing'),
  jaSneeze: src('くしゃみ', 'Wikipedia (Japanese)', 'https://ja.wikipedia.org/wiki/%E3%81%8F%E3%81%97%E3%82%83%E3%81%BF'),
  zhSneeze: src('喷嚏', 'Wikipedia (Chinese)', 'https://zh.wikipedia.org/zh-cn/%E5%96%B7%E5%9A%8F'),
  sanookSneeze: src('จามบอกโรค VS จามบอกเหตุ แยกยังไง? มูอย่างเดียวไม่ได้ สุขภาพก็ต้องระวัง!', 'Sanook Women', 'https://www.sanook.com/women/262621/', 2025),
  jagranSneeze: src('Why Many People Wait A Few Minutes Before Leaving House If Someone Sneezes?', 'Kashish Rai, The Daily Jagran', 'https://www.thedailyjagran.com/spiritual/why-many-people-wait-a-few-minutes-before-leaving-house-if-someone-sneezes-superstitions-myths-10292891', 2026),
  medlineSneeze: src('Sneezing', 'MedlinePlus (U.S. National Library of Medicine)', 'https://medlineplus.gov/ency/article/003060.htm'),
  mentalFloss: src('7 Cures for Hiccups From World Folklore', 'Sonya Vatomsky, Mental Floss', 'https://www.mentalfloss.com/article/500937/7-cures-hiccups-world-folklore', 2017),
  pptvHiccup: src('วิธีแก้ "สะอึก" ปล่อยเรื้อรังอาจไม่ใช่แค่น่ารำคาญ แต่ร่างกายฟ้องโรค', 'PPTV HD36', 'https://www.pptvhd36.com/health/care/2672', 2023),
  mangoHiccup: src('Thai folk cures for hiccups, tried out', 'Mango Zero, on LINE TODAY', 'https://today.line.me/th/v2/article/BWpeE0', 2020),
  nhsHiccup: src('Hiccups', 'NHS', 'https://www.nhs.uk/conditions/hiccups/'),
}

const LEFT = { en: 'Left eye', th: 'ตาซ้าย' }
const RIGHT = { en: 'Right eye', th: 'ตาขวา' }
const TIME = { en: 'Time', th: 'เวลา' }

export const BODY_SIGNS: readonly Sign[] = [
  {
    id: 'eye-twitch',
    topic: 'body',
    names: { en: 'Your eye twitches', th: 'ตากระตุก', local: [{ lang: { en: 'Thai', th: 'ไทย' }, text: 'ตาเขม่น' }, { lang: { en: 'Chinese', th: 'จีน' }, text: '眼皮跳' }] },
    readings: [
      { tradition: 'thai', tone: 'mixed', meaning: { en: 'The usual saying is “right is bad, left is good” (ขวาร้าย ซ้ายดี): a twitching right eye warns of bad news, a twitching left eye brings good news, luck or a visitor. Some older people say it the other way round. The Thai newspaper Thairath also reads it by the time of day (the table is on this sign’s page).', th: 'คนส่วนใหญ่ถือว่า “ขวาร้าย ซ้ายดี” ตาขวากระตุกเตือนว่าจะมีข่าวร้าย ตาซ้ายกระตุกจะมีข่าวดี โชค หรือมีคนมาหา แต่คนเฒ่าคนแก่บางส่วนถือกลับกัน ไทยรัฐยังแยกความหมายตามช่วงเวลาไว้ด้วย (ดูตาราง)' } },
      { tradition: 'chinese', tone: 'mixed', meaning: { en: '“Left eye, money; right eye, disaster” (左眼跳财，右眼跳灾). In some regions it is the other way round. Fortune-tellers also read it by the two-hour period of the day (see the table).', th: '“ตาซ้ายกระตุกได้เงิน ตาขวากระตุกเจอเคราะห์” (左眼跳财，右眼跳灾) บางท้องถิ่นถือกลับกัน หมอดูยังแยกความหมายตามยามสองชั่วโมงของวันด้วย (ดูตาราง)' } },
      { tradition: 'indian', tone: 'mixed', meaning: { en: 'It depends on whether you are a man or a woman. For a man the right eye is good (meeting someone you love, a wish coming true) and the left eye means trouble. For a woman it is the other way round: the left eye brings happiness or money, the right eye is unlucky.', th: 'ขึ้นอยู่กับว่าเป็นผู้ชายหรือผู้หญิง ผู้ชายตาขวากระตุกดี (ได้เจอคนรัก สมหวัง) ตาซ้ายมีเรื่อง ผู้หญิงกลับกัน ตาซ้ายนำความสุขหรือเงินมา ตาขวาไม่ดี' } },
      { tradition: 'western', where: { en: 'Trinidad', th: 'ตรินิแดด' }, tone: 'mixed', meaning: { en: 'When the right eye “jumps”, there is good news or someone is speaking well of you; the left eye means bad news or someone speaking ill. Some families say it the other way round.', th: 'ตาขวา “เต้น” จะมีข่าวดีหรือมีคนพูดถึงในทางดี ตาซ้ายมีข่าวร้ายหรือมีคนนินทา บางบ้านถือกลับกัน' } },
    ],
    tables: [
      {
        tradition: 'thai',
        title: { en: 'By the time of day', th: 'ตามช่วงเวลา' },
        rowLabel: TIME,
        columns: [LEFT, RIGHT],
        rows: [
          { label: { en: 'Waking to 09:00', th: 'ตื่นนอนถึง 09:00' }, cells: [{ en: 'A quarrel, or words that cause trouble', th: 'อาจมีปากเสียง หรือพูดจาจนเกิดเรื่อง' }, { en: 'A relative or someone you know will visit soon', th: 'ญาติหรือคนรู้จักจะมาเยี่ยมเร็วๆ นี้' }] },
          { label: { en: '09:01 to 12:00', th: '09:01 ถึง 12:00' }, cells: [{ en: 'Family trouble', th: 'มีเรื่องในครอบครัว' }, { en: 'A windfall or a gift from family or friends', th: 'ได้โชคลาภ หรือของจากญาติมิตร' }] },
          { label: { en: '12:01 to 16:00', th: '12:01 ถึง 16:00' }, cells: [{ en: 'Someone of the opposite sex is thinking of you and may come to see you', th: 'เพศตรงข้ามกำลังคิดถึง และอาจมาหา' }, { en: 'What you hope for will come true soon', th: 'หวังอะไรไว้จะสำเร็จเร็วๆ นี้' }] },
          { label: { en: '16:01 to 19:00', th: '16:01 ถึง 19:00' }, cells: [{ en: 'A relative or close friend will come to see you', th: 'ญาติหรือเพื่อนสนิทจะมาหา' }, { en: 'You will meet a relative you lost touch with', th: 'จะได้เจอญาติที่ไม่ได้ติดต่อกันนาน' }] },
          { label: { en: '19:01 to bedtime', th: '19:01 ถึงเข้านอน' }, cells: [{ en: 'Good news about work, soon', th: 'จะได้ข่าวดีเรื่องงานเร็วๆ นี้' }, { en: 'You may quarrel with someone at home', th: 'อาจทะเลาะกับคนในบ้าน' }] },
        ],
      },
      {
        tradition: 'chinese',
        title: { en: 'By the two-hour period (時辰)', th: 'ตามยามจีน (時辰)' },
        rowLabel: TIME,
        columns: [LEFT, RIGHT],
        rows: [
          { label: { en: '23:00 to 00:59 (子)', th: '23:00 ถึง 00:59 (子)' }, cells: [{ en: 'Someone helps you out of a problem, or a good chance comes', th: 'มีคนช่วยแก้ปัญหา หรือมีโอกาสดีเข้ามา' }, { en: 'A good meal is coming', th: 'จะได้กินของอร่อย' }] },
          { label: { en: '01:00 to 02:59 (丑)', th: '01:00 ถึง 02:59 (丑)' }, cells: [{ en: 'Something may worry you; plan ahead', th: 'อาจมีเรื่องให้กังวล วางแผนรับมือไว้ก่อน' }, { en: 'Someone misses you: an old friend, an elder or a lover', th: 'มีคนคิดถึง อาจเป็นเพื่อนเก่า ผู้ใหญ่ หรือคนรัก' }] },
          { label: { en: '03:00 to 04:59 (寅)', th: '03:00 ถึง 04:59 (寅)' }, cells: [{ en: 'A visitor from far away, and a meal out', th: 'มีแขกมาจากไกล และจะได้ไปกินข้าวนอกบ้าน' }, { en: 'Something good, such as money you did not expect', th: 'มีเรื่องดี เช่น ได้เงินที่ไม่คาดคิด' }] },
          { label: { en: '05:00 to 06:59 (卯)', th: '05:00 ถึง 06:59 (卯)' }, cells: [{ en: 'Someone helps your career, or a matchmaker turns up', th: 'มีคนช่วยเรื่องงาน หรือมีพ่อสื่อแม่สื่อ' }, { en: 'A good sign: things will go smoothly', th: 'ลางดี ทำอะไรก็ราบรื่น' }] },
          { label: { en: '07:00 to 08:59 (辰)', th: '07:00 ถึง 08:59 (辰)' }, cells: [{ en: 'A pleasant surprise visitor', th: 'มีคนที่ทำให้ประหลาดใจและดีใจมาหา' }, { en: 'You are spending a lot; watch your money', th: 'ช่วงนี้ใช้เงินเยอะ ระวังเรื่องเงิน' }] },
          { label: { en: '09:00 to 10:59 (巳)', th: '09:00 ถึง 10:59 (巳)' }, cells: [{ en: 'Happy news and meals out', th: 'มีเรื่องน่ายินดี มีนัดกินข้าวบ่อย' }, { en: 'Things may not go well; take care on the road', th: 'อาจไม่ค่อยราบรื่น ระวังเรื่องการเดินทาง' }] },
          { label: { en: '11:00 to 12:59 (午)', th: '11:00 ถึง 12:59 (午)' }, cells: [{ en: 'Hard work pays off, and a good meal', th: 'ที่เหนื่อยมาจะได้ผล และได้กินของดี' }, { en: 'Something unplanned; take care when out', th: 'อาจมีเรื่องไม่คาดคิด ออกนอกบ้านให้ระวัง' }] },
          { label: { en: '13:00 to 14:59 (未)', th: '13:00 ถึง 14:59 (未)' }, cells: [{ en: 'Something good: act now on what you want to do', th: 'มีเรื่องดี อยากทำอะไรให้รีบทำ' }, { en: 'A small, pleasant surprise', th: 'มีเรื่องดีเล็กๆ ให้ประหลาดใจ' }] },
          { label: { en: '15:00 to 16:59 (申)', th: '15:00 ถึง 16:59 (申)' }, cells: [{ en: 'A sudden cost or lost money; be careful', th: 'อาจเสียเงินกะทันหันหรือทำเงินหาย ระวังตัว' }, { en: 'Someone misses you', th: 'มีคนคิดถึง' }] },
          { label: { en: '17:00 to 18:59 (酉)', th: '17:00 ถึง 18:59 (酉)' }, cells: [{ en: 'An unexpected guest', th: 'มีแขกไม่ได้นัด' }, { en: 'A friend or relative you have not seen for long', th: 'เพื่อนหรือญาติที่ไม่ได้เจอนานมาหา' }] },
          { label: { en: '19:00 to 20:59 (戌)', th: '19:00 ถึง 20:59 (戌)' }, cells: [{ en: 'Someone sends you work by message; take it', th: 'มีคนส่งงานมาทางข้อความ รับไว้ได้' }, { en: 'New friends, but do not trust them too fast', th: 'ได้เพื่อนใหม่ แต่อย่าเพิ่งไว้ใจเร็วนัก' }] },
          { label: { en: '21:00 to 22:59 (亥)', th: '21:00 ถึง 22:59 (亥)' }, cells: [{ en: 'A helpful guest brings good news', th: 'มีแขกผู้ใหญ่นำข่าวดีหรือโอกาสมา' }, { en: 'Watch your words to avoid gossip', th: 'ระวังคำพูด จะได้ไม่มีเรื่องนินทา' }] },
        ],
      },
    ],
    undo: [
      { tradition: 'thai', text: { en: 'When the right eye twitches, say the saying the other way round, “right is good, left is bad” (ขวาดี ซ้ายร้าย). Some people say what is on their mind and spit, to throw the bad thing away, and some do a good deed (make merit), such as giving food to monks.', th: 'ถ้าตาขวากระตุก ให้พูดกลับว่า “ขวาดี ซ้ายร้าย” บางคนพูดสิ่งที่คิดออกมาแล้วถ่มน้ำลายทิ้ง บางคนทำบุญหรือใส่บาตร' } },
      { tradition: 'chinese', text: { en: 'Some older people stick a small strip of white paper on the eyelid. Never hit the eye: in 2026 a man in Wuhan who slapped his twitching eyelid for three days needed surgery on his eye.', th: 'ผู้สูงอายุบางคนแปะกระดาษขาวชิ้นเล็กที่เปลือกตา อย่าตีตาเด็ดขาด เคยมีข่าวชายในอู่ฮั่นตบเปลือกตาที่กระตุกอยู่สามวัน จนต้องผ่าตัดตา' } },
    ],
    known: { en: 'An eyelid twitch is very common and usually harmless. Tiredness, stress, caffeine and alcohol are the usual causes, and it often stops within a week. See a doctor if it lasts more than a week or two, spreads to other parts of the face, or the eyelid droops or closes.', th: 'เปลือกตากระตุกเป็นเรื่องที่พบบ่อยและมักไม่อันตราย สาเหตุที่พบบ่อยคือพักผ่อนน้อย เครียด กาเฟอีน และแอลกอฮอล์ ส่วนใหญ่หายเองในหนึ่งสัปดาห์ ถ้าเป็นนานเกินหนึ่งถึงสองสัปดาห์ ลามไปส่วนอื่นของหน้า หรือเปลือกตาตกหรือปิดลง ควรไปหาหมอ' },
    sources: [S.thairathRight, S.thairathLeft, S.sanookEye, S.pptvEye, S.central, S.class101, S.tvbs, S.star, S.onmanorama, S.sciam, S.medlineEye, S.cleveland],
  },
  {
    id: 'itchy-palm',
    topic: 'body',
    names: { en: 'Your palm itches', th: 'คันฝ่ามือ' },
    readings: [
      { tradition: 'western', tone: 'mixed', meaning: { en: 'An itchy right palm means money is coming; an itchy left palm means money is going out. In parts of Ireland and Appalachia it is the other way round, and some go by whether you are a man or a woman.', th: 'คันฝ่ามือขวาจะมีเงินเข้า คันฝ่ามือซ้ายเงินจะออก บางส่วนของไอร์แลนด์และแถบแอปพาเลเชียนถือกลับกัน และบางคนดูว่าเป็นผู้ชายหรือผู้หญิง' } },
      { tradition: 'indian', tone: 'mixed', meaning: { en: 'By the old book of body signs, Samudrik Shastra, an itchy palm on waking means money: the right palm for a man, the left for a woman. The other palm means spending or loss, as if Lakshmi, the goddess of wealth, were leaving.', th: 'ตามตำราลักษณะร่างกายของอินเดีย (สามุทริกศาสตร์) ตื่นมาคันฝ่ามือแปลว่าจะได้เงิน ผู้ชายดูมือขวา ผู้หญิงดูมือซ้าย ถ้าคันอีกข้างจะเสียเงิน เหมือนพระลักษมีเทวีแห่งโชคลาภกำลังจากไป' } },
    ],
    undo: [
      { tradition: 'western', text: { en: 'Rub the palm on wood to keep the luck in, or on a banknote to draw more money, or put the hand in your pocket. Folk rule says scratching it lets the luck go.', th: 'ถูฝ่ามือกับไม้เพื่อเก็บโชคไว้ ถูกับธนบัตรเพื่อเรียกเงินเพิ่ม หรือล้วงมือใส่กระเป๋า ตามความเชื่อ ถ้าเกาโชคจะหลุดไป' } },
      { tradition: 'indian', text: { en: 'Don’t scratch the itchy spot, so the money is not lost.', th: 'อย่าเกาตรงที่คัน เงินจะได้ไม่หาย' } },
    ],
    known: { en: '“An itching palm” first meant a greed for money; Shakespeare used it in Julius Caesar around 1599. Itchy skin is usually nothing serious, often from dry skin. See a doctor if it keeps coming back or comes with a rash.', th: 'สำนวนอังกฤษ “ฝ่ามือคัน” เดิมแปลว่าโลภอยากได้เงิน เชกสเปียร์ใช้ในเรื่องจูเลียส ซีซาร์ ราว ค.ศ. 1599 อาการคันผิวส่วนใหญ่ไม่ร้ายแรง มักมาจากผิวแห้ง ถ้าคันบ่อยหรือมีผื่นขึ้นควรไปหาหมอ' },
    sources: [S.almanacPalm, S.jagranPalm, S.wordItch, S.nhsItch],
  },
  {
    id: 'ears-burning',
    topic: 'body',
    names: { en: 'Your ears burn or ring', th: 'หูร้อน หูอื้อ', local: [{ lang: { en: 'Chinese', th: 'จีน' }, text: '耳朵发热' }] },
    readings: [
      { tradition: 'western', tone: 'mixed', meaning: { en: 'Someone is talking about you behind your back. The Roman writer Pliny said so about ringing ears 2,000 years ago. One version: the right ear means praise, the left ear means criticism.', th: 'มีคนพูดถึงลับหลัง พลินี นักเขียนชาวโรมัน เขียนเรื่องหูอื้อไว้แบบนี้เมื่อราว 2,000 ปีก่อน บางตำราว่าหูขวาคือมีคนชม หูซ้ายคือมีคนติ' } },
      { tradition: 'chinese', tone: 'mixed', meaning: { en: 'Hot ears mean someone is thinking of you, or in some places that someone is scolding you. Left and right differ from place to place; one saying (左亲右情) has the left ear for family who miss you and the right ear for a lover.', th: 'หูร้อนแปลว่ามีคนคิดถึง บางที่ว่ามีคนด่าอยู่ ซ้ายขวาต่างกันไปตามท้องถิ่น คำหนึ่ง (左亲右情) ว่าหูซ้ายคือครอบครัวคิดถึง หูขวาคือคนรักคิดถึง' } },
    ],
    known: { en: 'Ears go hot with strong feelings such as embarrassment or anger, in the sun, or when you come in from the cold, and cool down again. Ringing in the ears (tinnitus) is not usually serious; see a doctor if it keeps happening or beats in time with your pulse.', th: 'หูร้อนได้เวลาอายหรือโกรธ ตากแดด หรือเข้าห้องอุ่นหลังโดนอากาศเย็น แล้วก็หายเอง เสียงในหูมักไม่ร้ายแรง ถ้าเป็นบ่อยหรือเต้นตามจังหวะชีพจร ควรไปหาหมอ' },
    sources: [S.grammarphobia, S.sohuEars, S.healthlineEars, S.nhsTinnitus],
  },
  {
    id: 'sneeze',
    topic: 'body',
    names: { en: 'You sneeze', th: 'จาม', local: [{ lang: { en: 'Chinese', th: 'จีน' }, text: '打喷嚏' }, { lang: { en: 'Japanese', th: 'ญี่ปุ่น' }, text: 'くしゃみ' }] },
    readings: [
      { tradition: 'thai', tone: 'mixed', meaning: { en: 'Count the sneezes, when you don’t have a cold: one, someone is talking about you; two, someone misses you; three, you will meet your match; more than three, bad luck may be coming. A sneeze in the morning means good news, in the afternoon someone is waiting for you, in the evening help is on its way.', th: 'นับครั้งที่จาม (ตอนไม่ได้เป็นหวัด) ครั้งเดียวมีคนพูดถึง สองครั้งมีคนคิดถึง สามครั้งจะเจอเนื้อคู่ เกินสามครั้งอาจมีเคราะห์ จามตอนเช้าจะมีข่าวดี ตอนบ่ายมีคนรออยู่ ตอนเย็นจะมีคนมาช่วย' } },
      { tradition: 'chinese', tone: 'mixed', meaning: { en: 'Someone is thinking of you, an idea as old as the Book of Songs (诗经). In the north-east: one sneeze, someone misses you; two, someone is scolding you; three, you have a cold. In Cantonese areas it means someone is speaking ill of you.', th: 'มีคนคิดถึง ความเชื่อนี้เก่าถึงสมัยคัมภีร์ซือจิง (诗经) ทางตะวันออกเฉียงเหนือของจีนนับว่า จามครั้งเดียวมีคนคิดถึง สองครั้งมีคนด่า สามครั้งเป็นหวัด คนกวางตุ้งถือว่ามีคนนินทา' } },
      { tradition: 'japanese', tone: 'mixed', meaning: { en: 'Someone is talking about you, read by the count: one, praised; two, disliked; three, someone has fallen for you; four, you have caught a cold (一にほめられ二に憎まれ三に惚れられ四に風邪をひく).', th: 'มีคนพูดถึง นับตามจำนวนครั้ง ครั้งเดียวมีคนชม สองครั้งมีคนเกลียด สามครั้งมีคนหลงรัก สี่ครั้งเป็นหวัด (一にほめられ二に憎まれ三に惚れられ四に風邪をひく)' } },
      { tradition: 'indian', tone: 'bad', meaning: { en: 'If someone sneezes just as you leave home for something important or a journey, it is a bad sign: an obstacle, or the trip will not do what you went for.', th: 'ถ้ามีคนจามตอนกำลังออกจากบ้านไปทำเรื่องสำคัญหรือเดินทาง ถือว่าไม่ดี จะเจออุปสรรค หรือไปไม่สำเร็จ' } },
      { tradition: 'western', where: { en: 'Greece', th: 'กรีซ' }, tone: 'good', meaning: { en: 'In ancient Greece a sneeze was a good sign from the gods. In Greek villages people also said that if someone sneezes while you are speaking, what you said is true.', th: 'กรีกโบราณถือว่าการจามเป็นลางดีจากเทพ ส่วนคนกรีกตามหมู่บ้านว่าถ้ามีคนจามตอนเราพูด แปลว่าเรื่องที่พูดเป็นความจริง' } },
      { tradition: 'western', where: { en: 'Russia', th: 'รัสเซีย' }, tone: 'good', meaning: { en: 'If someone sneezes while you are speaking, what you said is true.', th: 'ถ้ามีคนจามตอนเราพูด แปลว่าเรื่องที่พูดเป็นความจริง' } },
    ],
    undo: [
      { tradition: 'indian', text: { en: 'Wait a few minutes, drink some water or sit down before setting out again; some also say the name of their god.', th: 'รอสักครู่ ดื่มน้ำ หรือนั่งลงก่อนแล้วค่อยออกเดินทาง บางคนสวดชื่อเทพที่นับถือ' } },
      { tradition: 'japanese', text: { en: 'In old Japan people said “kusame” after a sneeze as a charm; in Okinawa people still say “kusukwe”.', th: 'ญี่ปุ่นสมัยก่อนพูด “คุซาเมะ” หลังจามเป็นคาถา ที่โอกินาวายังพูด “คุสุกเว” กันอยู่' } },
      { tradition: 'chinese', text: { en: 'Some Mandarin speakers say “a hundred years” (百岁); Cantonese speakers may say “great luck” (大吉利事).', th: 'คนพูดจีนกลางบางคนพูดว่า “ร้อยปี” (百岁) คนกวางตุ้งอาจพูดว่า “โชคดีมาก” (大吉利事)' } },
    ],
    known: { en: 'A sneeze clears something from your nose: dust, pollen, a cold, smoke, dry air, even bright light or spicy food. It is rarely a sign of anything serious.', th: 'การจามคือร่างกายไล่สิ่งที่ระคายจมูกออก เช่น ฝุ่น เกสร หวัด ควัน อากาศแห้ง หรือแม้แต่อาหารเผ็ด แทบไม่เคยเป็นสัญญาณของโรคร้ายแรง' },
    sources: [S.sanookSneeze, S.zhSneeze, S.jaSneeze, S.responses, S.abbott, S.russia, S.jagranSneeze, S.medlineSneeze],
  },
  {
    id: 'hiccups',
    topic: 'body',
    names: { en: 'You get hiccups', th: 'สะอึก', local: [{ lang: { en: 'Japanese', th: 'ญี่ปุ่น' }, text: 'しゃっくり' }] },
    readings: [
      { tradition: 'thai', tone: 'bad', meaning: { en: 'A well-known belief says that hiccuping 100 times in a row means death. The health desk of the Thai TV channel PPTV says it is not true.', th: 'มีความเชื่อว่าถ้าสะอึกครบ 100 ครั้งจะตาย ฝ่ายสุขภาพของ PPTV บอกว่าไม่จริง' } },
      { tradition: 'japanese', tone: 'bad', meaning: { en: 'The same belief: 100 hiccups in a row means you will die.', th: 'เชื่อเหมือนกันว่าสะอึกติดกัน 100 ครั้งจะตาย' } },
      { tradition: 'western', tone: 'neutral', meaning: { en: 'Someone misses you. In Russia you list names, and the name that stops the hiccups is the person thinking of you. In Hungary it means someone is gossiping about you. Old English blamed hiccups on elves.', th: 'มีคนคิดถึง ที่รัสเซียจะไล่ชื่อคนไปเรื่อยๆ ชื่อที่ทำให้หยุดสะอึกคือคนที่คิดถึงเรา ที่ฮังการีแปลว่ามีคนนินทา ส่วนคนอังกฤษสมัยโบราณโทษว่าเป็นฝีมือเอลฟ์' } },
    ],
    undo: [
      { tradition: 'thai', text: { en: 'Old Thai cures: bend over and drink from the far side of the glass, have someone give you a fright, hold your breath, or say “soy milk is made from soybeans” (น้ำเต้าหู้ทำมาจากถั่วเหลือง), a trick that went round in 2020.', th: 'วิธีโบราณของไทย ก้มดื่มน้ำจากขอบแก้วฝั่งตรงข้าม ให้คนทำให้ตกใจ กลั้นหายใจ หรือพูดว่า “น้ำเต้าหู้ทำมาจากถั่วเหลือง” ที่คนเคยพูดกันทั้งเมืองอยู่ช่วงหนึ่ง' } },
      { tradition: 'japanese', text: { en: 'Have someone suddenly ask what tofu is made of; answering “soybeans” is said to stop them.', th: 'ให้คนถามกะทันหันว่าเต้าหู้ทำจากอะไร ถ้าตอบว่า “ถั่วเหลือง” เชื่อว่าจะหายสะอึก' } },
      { tradition: 'western', text: { en: 'A spoonful of sugar, drinking from the wrong side of the glass, or being given a fright.', th: 'กินน้ำตาลหนึ่งช้อน ดื่มน้ำจากขอบแก้วฝั่งตรงข้าม หรือให้คนทำให้ตกใจ' } },
    ],
    known: { en: 'Hiccups usually stop by themselves within minutes. Eating, drinking and excitement can set them off. See a doctor if they last longer than 48 hours.', th: 'อาการสะอึกส่วนใหญ่หายเองในไม่กี่นาที การกิน การดื่ม และความตื่นเต้นทำให้สะอึกได้ ถ้าสะอึกนานเกิน 48 ชั่วโมง ควรไปหาหมอ' },
    sources: [S.pptvHiccup, S.mangoHiccup, S.mentalFloss, S.nhsHiccup],
  },
]
