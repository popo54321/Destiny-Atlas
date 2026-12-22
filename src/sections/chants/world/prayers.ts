// Prayers of Tibet, Sri Lanka, Burma and Ireland (J106, docs/world-2026/sections/chants-vows.md, C-01,
// C-02, C-03 and C-12). Each is shared openly by its own people; the meanings are in our own words.
import type { Both } from '../../content.types.ts'
import type { WorldChants } from '../world.ts'

const b = (en: string, th: string): Both => ({ en, th })
const s = (title: string, by: string, url: string) => ({ title, by, url })

export default {
  chants: [
    {
      id: 'om-mani',
      icon: '💎',
      group: 'world',
      origins: ['tibetan'],
      names: b('Om mani padme hum, for kindness', 'โอม มณี ปัทเม หุม บทแห่งความเมตตา'),
      about: b('Six syllables that Tibetan Buddhists say all through the day.', 'บทสั้น 6 พยางค์ที่ชาวพุทธทิเบตสวดกันทั้งวัน'),
      welcome: b('Yes. Lama Zopa Rinpoche, a teacher of Tibetan Buddhism, wrote a whole part of a book on why everyone should say it.', 'ได้ ลามะโซปะ รินโปเช พระอาจารย์สายพุทธทิเบต เขียนไว้ในหนังสือว่าทำไมทุกคนควรสวดบทนี้'),
      namo: false,
      rounds: b('As many times as you like.', 'กี่รอบก็ได้'),
      when: b('Any time: while walking, or for somebody who is having a hard time.', 'เวลาไหนก็ได้ ตอนเดิน หรือสวดให้คนที่กำลังลำบาก'),
      parts: [
        {
          text: 'โอม มานี เปเม ฮุง',
          sound: 'om ma-ni pe-me hung',
          original: { text: 'ཨོཾ་མ་ཎི་པདྨེ་ཧཱུྂ', lang: 'bo' },
          means: b('It has the words for a jewel and a lotus. Scholars don’t agree on the exact meaning. Tibetans say it to call on Chenrezig, who stands for kindness.', 'ในบทมีคำว่าแก้วมณีกับดอกบัว ความหมายตรงตัวนักวิชาการยังเห็นไม่ตรงกัน ชาวทิเบตสวดเพื่อระลึกถึงพระโพธิสัตว์เชนเรซิก ผู้แทนความเมตตา'),
        },
      ],
      notes: [b('This is how Tibetans say it. From the Sanskrit it is om mani padme hum.', 'ข้างบนคือเสียงแบบทิเบต ถ้าอ่านตามภาษาสันสกฤตคือ โอม มณี ปัทเม หุม'), b('Chenrezig is the Tibetan name of the bodhisattva Thais know as Guanyin.', 'เชนเรซิกคือชื่อทิเบตของพระโพธิสัตว์องค์เดียวกับเจ้าแม่กวนอิม')],
      places: [],
      sources: [s('The benefits of reciting Om mani padme hum', 'Lama Zopa Rinpoche, Lama Yeshe Wisdom Archive', 'https://www.lamayeshe.com/article/chapter/6-benefits-reciting-om-mani-padme-hum'), s('Om mani padme hum', 'Wikipedia', 'https://en.wikipedia.org/wiki/Om_mani_padme_hum')],
    },
    {
      id: 'flowers-sri-lanka',
      icon: '🌼',
      group: 'world',
      origins: ['sri-lankan'],
      names: b('Offering flowers to the Buddha', 'บทถวายดอกไม้แบบศรีลังกา'),
      about: b('Buddhists in Sri Lanka say it as they lay flowers before the Buddha.', 'ชาวพุทธศรีลังกากล่าวตอนวางดอกไม้ถวายพระพุทธเจ้า'),
      welcome: b('Yes. It is in a prayer book that a Sri Lankan temple group gives out in three languages, so that people understand what they say.', 'ได้ อยู่ในหนังสือสวดมนต์ที่กลุ่มวัดในศรีลังกาแจก 3 ภาษา เพื่อให้คนสวดรู้ความหมาย'),
      namo: false,
      rounds: b('Once.', '1 จบ'),
      when: b('As you put down the flowers, at a temple or at home.', 'ตอนวางดอกไม้ ที่วัดหรือที่บ้านก็ได้'),
      prepare: [b('Fresh flowers. In Sri Lanka they are the least one brings, and people lay them out in patterns.', 'ดอกไม้สด ที่ศรีลังกาถือเป็นของที่ต้องมี และคนนิยมจัดเรียงเป็นลาย')],
      parts: [
        {
          text: 'วัณณะคันธะคุโณเปตัง\nเอตัง กุสุมะสันตะติง\nปูชะยามิ มุนินทัสสะ\nสิริปาทะสะโรรุเห',
          means: b('I offer these flowers, with their colour and their scent, at the feet of the Buddha.', 'ขอถวายดอกไม้ที่มีทั้งสีและกลิ่นหอมเหล่านี้ แทบพระบาทพระพุทธเจ้า'),
        },
      ],
      notes: [b('The words are Pali, as in Thai temples. In Sri Lanka it sounds closer to “vanna gandha gunopetam”.', 'เป็นภาษาบาลีเหมือนบทสวดในวัดไทย แต่ชาวศรีลังกาออกเสียงต่างไปนิดหน่อย')],
      places: [],
      sources: [s('Vandana Book', 'Mahamevnawa, Serene Colombo', 'https://www.serenecolombo.org/wp-content/uploads/2020/09/Pali-Sinhala-English-Vandana-Book.pdf'), s('Buddhist Ceremonies and Rituals of Sri Lanka', 'A. G. S. Kariyawasam, Buddhist Publication Society', 'https://www.accesstoinsight.org/lib/authors/kariyawasam/wheel402.html')],
    },
    {
      id: 'metta-burma',
      icon: '🕊️',
      group: 'world',
      origins: ['burmese'],
      names: b('Kind wishes to every world', 'แผ่เมตตาทั่วทุกภพแบบพม่า'),
      about: b('A verse of kind wishes in the book of the Burmese monk Mahasi Sayadaw.', 'บทแผ่เมตตาในหนังสือของมหาสีสยาดอ พระอาจารย์ชาวพม่า'),
      welcome: b('Yes. A monk of the Burmese tradition writes that kind wishes are open and free for anyone to try, Buddhist or not.', 'ได้ พระสายพม่ารูปหนึ่งเขียนไว้ว่าการแผ่เมตตาเปิดให้ทุกคนลองทำ จะนับถือพุทธหรือไม่ก็ได้'),
      namo: false,
      rounds: b('Once.', '1 จบ'),
      when: b('After chanting or sitting quietly, or before sleep.', 'หลังสวดมนต์หรือนั่งสมาธิ หรือก่อนนอน'),
      parts: [
        {
          text: 'อุทธัง ยาวะ ภะวัคคา จะ\nอะโธ ยาวะ อะวีจิโต\nสะมันตา จักกะวาเฬสุ\nเย สัตตา ปะฐะวีจะรา\nอัพยาปัชฌา นิเวรา จะ\nนิททุกขา จานุปัททะวา',
          means: b('From the highest world to the lowest and all around, may every living thing on the earth be free of ill will, free of suffering and safe.', 'ตั้งแต่ภพสูงสุดถึงภพต่ำสุดและทุกทิศโดยรอบ ขอให้ทุกชีวิตบนแผ่นดินไม่คิดร้ายต่อกัน ไม่มีทุกข์ และปลอดภัย'),
        },
      ],
      notes: [b('The full version says it again for living things in water, in the air and in fire.', 'แบบเต็มจะสวดซ้ำให้สัตว์ในน้ำ ในอากาศ และในไฟด้วย')],
      places: [],
      sources: [s('Brahmavihara Dhamma', 'Mahasi Sayadaw, BuddhaNet', 'https://www.buddhanet.net/brahmaviharas/bvd047/'), s('Metta Bhavana', 'Ven. Dhammarakkhita', 'https://archive.org/download/plus-buddhism-1/PLUS%20BUDDHISM%201.rar/PLUS%20BUDDHISM%201%2FPLUS%20EBOOK%2FETC%2FSARIPUTTA%2FMEDITATION%2FENG%2Fscrn_mettapdf.pdf'), s('Metta chanting', 'Vipassana Hawai‘i', 'https://vipassanahawaii.org/wp-content/uploads/2021/02/PAF-Metta-Chanting.pdf')],
    },
    {
      id: 'irish-road',
      icon: '🍀',
      group: 'world',
      origins: ['irish'],
      names: b('May your road go well', 'ขอให้เดินทางราบรื่นแบบไอร์แลนด์'),
      about: b('An everyday good wish in Irish, for anyone setting out.', 'คำอวยพรภาษาไอริชที่ใช้กันทั่วไป บอกคนที่กำลังจะออกเดินทาง'),
      welcome: b('Yes. It is a good wish like “have a good trip”, and needs no religion.', 'ได้ เป็นคำอวยพรเหมือน “เดินทางดีๆ นะ” ไม่เกี่ยวกับศาสนา'),
      namo: false,
      rounds: b('Once.', 'ครั้งเดียว'),
      when: b('To somebody leaving on a trip or starting something new.', 'บอกคนที่กำลังจะเดินทาง หรือกำลังเริ่มอะไรใหม่'),
      parts: [
        {
          text: 'กึ ไนรี อึน โบเฮอร์ ลัต',
          sound: 'guh NYE-ree un BOH-her lat',
          original: { text: 'Go n-éirí an bóthar leat', lang: 'ga' },
          means: b('May your journey go well.', 'ขอให้การเดินทางของคุณราบรื่น'),
        },
      ],
      notes: [b('“May the road rise to meet you”, as printed on tea towels, is a wrong translation. The Irish Times traced it to the United States in 1943.', 'ประโยคฝรั่งที่แปลว่า “ขอให้ถนนยกตัวขึ้นมาหา” แปลผิดจากคำนี้ หนังสือพิมพ์ไอริชไทมส์พบว่าเริ่มใช้ในอเมริกาเมื่อ ค.ศ. 1943')],
      places: [],
      sources: [s('Taking a rise out of us', 'The Irish Times', 'https://www.irishtimes.com/opinion/taking-a-rise-out-of-us-frank-mcnally-on-the-mysterious-origins-of-ireland-s-rising-roads-1.4818668'), s('go n-éirí an bóthar leat', 'Wiktionary', 'https://en.wiktionary.org/wiki/go_n-%C3%A9ir%C3%AD_an_b%C3%B3thar_leat')],
    },
  ],
} satisfies Partial<WorldChants>
