// Prayers of Japan and India beside the ones said in Thailand, and how India, China and Japan keep a
// promise (J106, docs/world-2026/sections/chants-vows.md). Peoples beyond the first six stand in ./world/.
// Each prayer is one its own people publish for anyone, with no initiation. The meanings are in our own
// words. Nothing here may promise that saying it grants a wish or takes bad deeds away.
import type { Both } from '../content.types.ts'
import type { Chant, VowCustom } from './types.ts'

const b = (en: string, th: string): Both => ({ en, th })
const s = (title: string, by: string, url: string) => ({ title, by, url })

export const OTHER_CHANTS: readonly Chant[] = [
  {
    id: 'namo-amida',
    icon: '🙏',
    group: 'world',
    origins: ['japanese'],
    names: b('Namo Amida Butsu, a thank-you', 'นะโม อะมิดะ บุตสึ คำขอบคุณ'),
    about: b('Japanese Buddhists of the Pure Land schools say it to give thanks.', 'ชาวพุทธนิกายสุขาวดีในญี่ปุ่นกล่าวเพื่อขอบคุณ'),
    welcome: b('Yes. The Shin Buddhist temples in America say that everyone is welcome and that nobody has to join. This is the one thing the school asks people to say.', 'ได้ วัดพุทธนิกายชินในอเมริกาเขียนไว้ว่ายินดีต้อนรับทุกคน ไม่ต้องเป็นสมาชิก และคำนี้เป็นอย่างเดียวที่นิกายให้กล่าว'),
    namo: false,
    rounds: b('Once is enough.', 'ครั้งเดียวก็พอ'),
    when: b('Whenever you feel thankful, with your palms together.', 'เวลารู้สึกขอบคุณ พนมมือแล้วกล่าวได้เลย'),
    parts: [
      {
        text: 'นะโม อะมิดะ บุตสึ',
        sound: 'na-mo a-mi-da but-su',
        original: { text: '南無阿弥陀仏', lang: 'ja' },
        means: b('I turn to Amida, the Buddha of endless light. In Shin Buddhism it says thank you and asks for nothing.', 'ขอน้อมใจถึงพระอมิตาภพุทธเจ้า นิกายชินถือว่าเป็นคำขอบคุณ ไม่ได้ขออะไร'),
      },
    ],
    notes: [b('Many people in Japan say namu. Said fast, it can sound like “naman dabu”.', 'คนญี่ปุ่นจำนวนมากออกเสียงว่า นะมุ พูดเร็วๆ จะได้ยินเป็น นะมันดะบุ'), b('The Chinese prayer to the same Buddha is written with the same characters.', 'บทสวดจีนที่กล่าวถึงพระพุทธเจ้าองค์เดียวกันใช้ตัวอักษรชุดเดียวกัน')],
    places: [],
    sources: [s('Just Say the Nembutsu', 'BCA, the Shin Buddhist temples of America', 'https://www.buddhistchurchesofamerica.org/post/just-say-the-nembutsu'), s('Life of Gratitude: Nembutsu', 'BCA, the Shin Buddhist temples of America', 'https://www.buddhistchurchesofamerica.org/post/life-of-gratitude-nembutsu'), s('Frequently asked questions', 'BCA, the Shin Buddhist temples of America', 'https://www.buddhistchurchesofamerica.org/frequently-asked-questions')],
  },
  {
    id: 'navkar',
    icon: '🪷',
    group: 'world',
    origins: ['indian'],
    names: b('Navkar, the Jain bow to good people', 'บทนวการ์ บทไหว้คนดีของศาสนาเชน'),
    about: b('The first prayer of the Jains of India. It bows to good people and names no god.', 'บทแรกของชาวเชนในอินเดีย ไหว้คนดีโดยไม่เอ่ยชื่อเทพองค์ไหน'),
    welcome: b('Yes. A Jain association in Britain calls it a prayer for everyone, whatever their group, caste or creed.', 'ได้ สมาคมชาวเชนในอังกฤษเรียกบทนี้ว่าบทสวดของทุกคน ไม่ว่าจะอยู่กลุ่มไหนหรือเชื่ออะไร'),
    namo: false,
    rounds: b('As many times as you like. Jains say it every day.', 'กี่รอบก็ได้ ชาวเชนสวดทุกวัน'),
    when: b('Before any other prayer, or to start the day.', 'ก่อนสวดบทอื่น หรือเริ่มต้นวัน'),
    parts: [
      {
        text: 'ณะโม อะริหันตาณัง\nณะโม สิทธาณัง\nณะโม อายะริยาณัง\nณะโม อุวัชฌายาณัง\nณะโม โลเอ สัพวะ สาหูณัง',
        sound: 'na-mo a-ri-han-ta-nam\nna-mo sid-dha-nam\nna-mo a-ya-ri-ya-nam\nna-mo u-vaj-jha-ya-nam\nna-mo lo-e sav-va sa-hu-nam',
        original: { text: 'णमो अरिहंताणं\nणमो सिद्धाणं\nणमो आयरियाणं\nणमो उवज्झायाणं\nणमो लोए सव्व साहूणं', lang: 'pra' },
        means: b('I bow to those who have won over their own anger and greed, to those who are free, to those who lead, to those who teach, and to all in the world who have given their lives to simplicity.', 'ขอไหว้ผู้ที่ชนะความโกรธและความโลภในใจตัวเอง ผู้ที่หลุดพ้นแล้ว ผู้นำ ครูผู้สอน และนักบวชทุกคนในโลกที่ใช้ชีวิตเรียบง่าย'),
      },
    ],
    notes: [b('Jains go on to a few closing lines in praise of the prayer. They aren’t here.', 'ชาวเชนยังมีท่อนปิดท้ายที่สรรเสริญบทนี้ แต่ไม่ได้ใส่ไว้ที่นี่')],
    places: [],
    sources: [s('Navkar Mantra', 'Oshwal Association of the UK', 'https://oshwal.org.uk/wp-content/uploads/2024/12/2024-12%20-%20Navkar%20Mantra.pdf'), s('Namokar Mantra', 'Wikipedia', 'https://en.wikipedia.org/wiki/Namokar_Mantra')],
  },
  {
    id: 'lokah-samastah',
    icon: '🌏',
    group: 'world',
    origins: ['indian'],
    names: b('May the whole world be happy', 'ขอให้ทุกคนในโลกมีความสุข'),
    about: b('An old Sanskrit wish that Hindus say at the end of a prayer or a gathering.', 'คำอวยพรภาษาสันสกฤตที่ชาวฮินดูกล่าวปิดท้ายการสวดหรือการรวมตัว'),
    welcome: b('Yes. The Indian teacher Amma had a whole stadium say it together and take each other’s hands.', 'ได้ อัมมา ครูทางธรรมชาวอินเดีย เคยชวนคนทั้งสนามกีฬากล่าวพร้อมกันแล้วจับมือกัน'),
    namo: false,
    rounds: b('Three times is common.', 'ปกติกล่าว 3 รอบ'),
    when: b('To end a prayer, or whenever you wish the world well.', 'ปิดท้ายการสวดมนต์ หรือเวลาอยากอวยพรให้ทุกคน'),
    parts: [
      {
        text: 'โลกาห์ สะมัสตาห์ สุขิโน ภะวันตุ\nโอม ศานติ ศานติ ศานติห์',
        sound: 'lo-kah sa-mas-tah su-khi-no bha-van-tu\nom shan-ti shan-ti shan-tih',
        original: { text: 'लोकाः समस्ताः सुखिनो भवन्तु\nॐ शान्तिः शान्तिः शान्तिः', lang: 'sa' },
        means: b('May everyone in every world be happy. Peace, peace, peace.', 'ขอให้ทุกชีวิตในทุกโลกมีความสุข ขอให้สงบ สงบ สงบ'),
      },
    ],
    notes: [b('Some websites say it comes from the Vedas, India’s oldest scriptures. It isn’t in the ones that survive; the oldest place it is known from is stone inscriptions of 1336 to 1485 AD.', 'บางเว็บบอกว่ามาจากพระเวท คัมภีร์เก่าที่สุดของอินเดีย แต่ฉบับที่เหลืออยู่ไม่มีบทนี้ หลักฐานเก่าที่สุดที่รู้คือจารึกหินช่วง ค.ศ. 1336 ถึง 1485')],
    places: [],
    sources: [s('Lokah Samastah Sukhino Bhavantu', 'Amritapuri', 'https://www.amritapuri.org/?p=49204'), s('Om Lokah Samastah Sukhino Bhavantu', 'Amrita University', 'https://www.amrita.edu/?p=44464'), s('Lokaksema (Hindu prayer)', 'Wikipedia', 'https://en.wikipedia.org/wiki/Lokaksema_(Hindu_prayer)')],
  },
]

export const OTHER_VOWS: readonly VowCustom[] = [
  {
    id: 'taiwan-huanyuan',
    origins: ['chinese'],
    names: { ...b('Taiwan: do what you promised the god', 'ไต้หวัน สัญญากับเทพไว้อย่างไรก็ทำตามนั้น'), local: [{ lang: b('Chinese', 'จีน'), text: '還願' }] },
    says: b('People ask a god for something and say what they will do if it comes true. When it does, they go back and do it.', 'คนขอเทพแล้วบอกไว้ว่าถ้าสมหวังจะทำอะไร พอสมหวังก็กลับไปทำตามที่บอก'),
    thanks: b('Food and fruit, walking behind the god’s procession, a puppet show or an opera in front of the temple, or rice and warm clothes for families in need. Ask the temple staff first: some gods take no meat.', 'ของไหว้และผลไม้ เดินตามขบวนแห่เทพ จ้างละครหุ่นหรืองิ้วไปแสดงหน้าศาลเจ้า หรือบริจาคข้าวและเสื้อกันหนาวให้ครอบครัวที่ลำบาก ถามคนของศาลเจ้าก่อน เพราะเทพบางองค์ไม่รับเนื้อสัตว์'),
    ifNot: b('Choose something within your means. If you can’t walk far or spend much, help out at the temple for a day. The gods are kind and take nothing from someone who forgot.', 'เลือกสิ่งที่ทำไหว ถ้าเดินไกลไม่ได้หรือไม่มีเงินมาก ไปช่วยงานที่ศาลเจ้าสักวันก็ได้ เทพมีเมตตา ไม่เอาอะไรจากคนที่ลืม'),
    sources: [s('還願／正正當當的還願 一點都不困難', 'NOWnews', 'https://www.nownews.com/news/20190223/3240513/')],
  },
  {
    id: 'japan-ema-thanks',
    origins: ['japanese'],
    names: { ...b('Japan: a second wooden plaque', 'ญี่ปุ่น เขียนแผ่นไม้อีกแผ่นไปขอบคุณ'), local: [{ lang: b('Japanese', 'ญี่ปุ่น'), text: '絵馬' }] },
    says: b('People write a wish on a small wooden plaque (ema) and hang it up at a Shinto shrine. A plaque can carry thanks as well as a wish.', 'คนเขียนคำขอลงบนแผ่นไม้เล็กๆ (เอมะ) แล้วแขวนไว้ที่ศาลเจ้าชินโต แผ่นไม้นี้ใช้เขียนขอบคุณก็ได้'),
    thanks: b('A plaque that says thank you. At Meiji Shrine in Tokyo anyone may write one, in any language and of any faith.', 'แผ่นไม้ที่เขียนขอบคุณ ที่ศาลเจ้าเมจิในโตเกียวใครก็เขียนได้ ภาษาไหนหรือนับถืออะไรก็ได้'),
    place: 'meiji-shrine',
    sources: [s('Votive tablet rack and writing desk, Meiji Jingu', 'Japan Tourism Agency', 'https://www.mlit.go.jp/tagengo-db/en/H30-00534.html')],
  },
  {
    id: 'tirumala-hair',
    origins: ['indian'],
    names: { ...b('India: hair, or a walk up the hill', 'อินเดีย ถวายผมหรือเดินขึ้นเขา'), local: [{ lang: b('Telugu', 'เตลูกู'), text: 'తిరుమల' }] },
    says: b('At the hill temple of Tirumala, Hindus keep a promise to the god Venkateswara with something of themselves.', 'ที่วัดบนเขาติรุมาลา ชาวฮินดูทำตามที่สัญญาไว้กับพระเวงกเฏศวรด้วยสิ่งที่มาจากตัวเอง'),
    thanks: b('Their hair, which temple barbers shave for free, or the climb on foot, with their bags carried up for them. It is close to the Thai promise to become a monk for a while.', 'ถวายผม โดยมีช่างของวัดโกนให้ฟรี หรือเดินเท้าขึ้นเขา โดยวัดช่วยขนกระเป๋าขึ้นไปให้ คล้ายกับการบวชแก้บนของไทย'),
    place: 'tirumala-venkateswara',
    sources: [s('Fulfilling vows', 'Tirumala Tirupati Devasthanams', 'https://tirumala.org/vows.aspx')],
  },
]
