// After a bad dream (ROADMAP J32, 22 December 2026): what people do about one, by tradition. Each
// custom was read on the page it names. Nothing here says that a bad dream brings anything bad:
// the customs are kind, they cost little, and the page starts with what helps anyone.
import type { Both, Source } from '../content.types.ts'
import type { BadDreamCustom } from './types.ts'
import { AGNI } from './countries.ts'

export const SANOOK_FIVE: Source = { title: 'วิธีแก้เคล็ดฝันร้าย ความเชื่อโบราณเปลี่ยนลางร้ายให้กลายเป็นดี', by: 'Sanook (สนุก)', url: 'https://www.sanook.com/horoscope/335458/' }
export const SANOOK_UNDO: Source = { title: 'เคล็ด "การแก้ฝัน" ตามตำราไทย', by: 'Sanook (สนุก)', url: 'https://www.sanook.com/horoscope/32377/' }
const SANOOK_MERIT: Source = { title: 'ทำบุญสะเดาะเคราะห์ ชีวิตรุ่งเรือง', by: 'Sanook (สนุก)', year: 2014, url: 'https://www.sanook.com/horoscope/61049/' }
const CHANT: Source = { title: 'อภยปริตร (แปล) สวดแล้วไม่ฝันร้าย', by: 'Cheewajit (ชีวจิต)', url: 'https://cheewajit.com/mind/30336.html' }
const QIANJIN: Source = { title: '千金要方 (四庫全書本), 卷81', by: '孫思邈 (Sun Simiao), Wikisource (維基文庫)', url: 'https://zh.wikisource.org/wiki/%E5%8D%83%E9%87%91%E8%A6%81%E6%96%B9_(%E5%9B%9B%E5%BA%AB%E5%85%A8%E6%9B%B8%E6%9C%AC)/%E5%8D%B781' }
const HANABE: Source = { title: '夢とまじない (Dreams and charms)', by: '花部英雄 (Hanabe Hideo), Bulletin of the National Museum of Japanese History 174', year: 2012, url: 'https://rekihaku.repo.nii.ac.jp/records/2046' }
const TALMUD: Source = { title: 'Dream amelioration', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Dream_amelioration' }
const KENTUCKY: Source = { title: 'Kentucky Superstitions: Dream superstitions', by: 'Daniel Lindsey Thomas and Lucy Blayney Thomas', year: 1920, url: 'https://chestofbooks.com/fairy-tale/Kentucky-Superstitions/Dream-Superstitions.html' }
const MUSLIM: Source = { title: 'Sahih Muslim, the book of dreams', by: 'IslamicFinder', url: 'https://www.islamicfinder.org/hadith/muslim/dreams/' }
/** When nightmares keep coming: Ireland's public health service. */
export const HSE: Source = { title: 'Nightmares and night terrors in adults', by: 'HSE, Ireland’s health service', url: 'https://www2.hse.ie/conditions/nightmares-and-night-terrors-in-adults/' }

export const BAD_DREAM_CUSTOMS: readonly BadDreamCustom[] = [
  {
    id: 'thai-water',
    tradition: 'thai',
    names: { en: 'Tell the dream to water', th: 'เล่าฝันให้น้ำฟัง' },
    how: [
      { en: 'Turn on a tap, or go to a river or canal.', th: 'เปิดก๊อกน้ำ หรือไปที่แม่น้ำลำคลอง' },
      { en: 'Tell the whole dream to the water, or to Phra Mae Khongkha, the goddess of rivers.', th: 'เล่าฝันทั้งหมดให้สายน้ำหรือพระแม่คงคาฟัง' },
      { en: 'Wash your face and let the worry run off with the water.', th: 'ล้างหน้า แล้วปล่อยเรื่องกังวลไหลไปกับน้ำ' },
    ],
    why: { en: 'Said out loud, a dream loses its weight, and the water takes it away.', th: 'พอได้พูดออกมาใจก็เบาลง แล้วน้ำจะพัดเรื่องไม่ดีไป' },
    source: SANOOK_FIVE,
  },
  {
    id: 'thai-turn',
    tradition: 'thai',
    names: { en: 'Have someone turn it into a good dream', th: 'แก้ฝันให้ร้ายกลายเป็นดี' },
    how: [
      { en: 'Tell the dream to a parent or an older person you trust.', th: 'เล่าฝันให้พ่อแม่หรือผู้ใหญ่ที่ไว้ใจฟัง' },
      { en: 'They answer: “A good dream. Luck is coming.”', th: 'ให้คนฟังตอบว่า “ฝันดี จะมีลาภ”' },
      { en: 'Put your hands together and say: “May it be as you say.”', th: 'ยกมือไหว้แล้วพูดว่า “สมพรปากเถิด”' },
    ],
    why: { en: 'The old saying is that a bad dream then turns good, and a good one gets even better.', th: 'คนโบราณว่าฝันร้ายจะกลายเป็นดี ส่วนฝันดีก็จะดียิ่งขึ้น' },
    quote: { text: 'ฝันดี จะมีลาภ · สมพรปากเถิด', lang: 'th', means: { en: '“A good dream. Luck is coming.” “May it be as you say.”', th: 'คนฟังพูดประโยคแรก คนฝันพูดประโยคหลัง' } },
    source: SANOOK_UNDO,
  },
  {
    id: 'thai-chant',
    tradition: 'thai',
    names: { en: 'A short chant before going back to sleep', th: 'สวดมนต์สั้นๆ แล้วนอนต่อ' },
    how: [
      { en: 'Sit up, bow three times at your pillow and say Namo three times.', th: 'ลุกขึ้นนั่ง กราบที่หมอน แล้วตั้งนะโม 3 จบ' },
      { en: 'Say the verse below three times. The second time, change the first word of its last line to ธัมมานุภาเวนะ (the Dhamma), and the third time to สังฆานุภาเวนะ (the monks).', th: 'สวดบทข้างล่าง 3 รอบ รอบที่สองเปลี่ยนพุทธานุภาเวนะเป็นธัมมานุภาเวนะ รอบที่สามเปลี่ยนเป็นสังฆานุภาเวนะ' },
      { en: 'Wish everyone well, then lie down again.', th: 'แผ่เมตตา แล้วค่อยล้มตัวลงนอน' },
    ],
    why: { en: 'It is a Buddhist verse called Abhaya Paritta, “no fear”.', th: 'บทนี้ชื่ออภยปริตร หรือที่เรียกกันว่าคาถายันทุน อภัยแปลว่าไม่ต้องกลัว' },
    quote: {
      text: 'ยันทุนนิมิตตัง อะวะมังคะลัญจะ\nโย จามะนาโป สะกุณัสสะ สัทโท\nปาปัคคะโห ทุสสุปินัง อะกันตัง\nพุทธานุภาเวนะ วินาสะเมนตุ',
      lang: 'pi-Thai',
      means: { en: 'Any bad sign, any unwelcome bird’s cry, any bad star, any bad dream: by the power of the Buddha, may they come to nothing.', th: 'ลางไม่ดี เสียงนกที่ฟังแล้วไม่สบายใจ เคราะห์ และฝันร้าย ขอให้หายไปด้วยพุทธานุภาพ' },
    },
    source: CHANT,
  },
  {
    id: 'thai-merit',
    tradition: 'thai',
    names: { en: 'Make merit', th: 'ทำบุญ' },
    how: [
      { en: 'Offer flowers, incense and candles at a temple, or a set of everyday needs to monks.', th: 'ถวายดอกไม้ ธูปเทียน หรือสังฆทานที่วัด' },
      { en: 'Give something to a person in need.', th: 'ให้ทานคนที่ลำบาก' },
      { en: 'If you dreamt of someone who has died, share the merit with them.', th: 'ถ้าฝันเห็นผู้ล่วงลับ ให้อุทิศส่วนกุศลไปให้' },
    ],
    why: { en: 'Doing something good puts the mind at ease. Give what you can; there is no set price.', th: 'ได้ทำเรื่องดีแล้วใจสบายขึ้น ทำตามกำลังศรัทธาก็พอ' },
    source: SANOOK_MERIT,
  },
  {
    id: 'chinese-water',
    tradition: 'chinese',
    names: { en: 'Send it to the grass and trees', th: 'ฝากฝันร้ายไว้กับต้นไม้ใบหญ้า' },
    how: [
      { en: 'Don’t tell anyone the dream.', th: 'อย่าเพิ่งเล่าฝันให้ใครฟัง' },
      { en: 'At dawn, face east with a mouthful of water and spray it out.', th: 'ตอนเช้าหันหน้าไปทางทิศตะวันออก อมน้ำแล้วพ่นออก' },
      { en: 'Say the line below.', th: 'แล้วพูดประโยคข้างล่าง' },
    ],
    why: { en: 'It is from a medical book by the physician Sun Simiao, about 1,400 years old. “Then no harm comes,” he writes.', th: 'มาจากตำราแพทย์ของหมอซุนซือเหมี่ยวเมื่อราว 1,400 ปีก่อน ในตำราเขียนว่าทำแล้วจะไม่มีเรื่องร้าย' },
    quote: { text: '惡夢著草木好夢成寳玊', lang: 'zh-Hant', means: { en: 'Bad dreams, cling to the grass and trees. Good dreams, turn into jewels.', th: 'ฝันร้ายจงไปอยู่กับต้นไม้ใบหญ้า ฝันดีจงกลายเป็นแก้วแหวนเงินทอง' } },
    source: QIANJIN,
  },
  {
    id: 'japanese-nandina',
    tradition: 'japanese',
    names: { en: 'Give it to the dream eater', th: 'ยกฝันร้ายให้ตัวบาคุกิน' },
    how: [
      { en: 'In the morning, before you talk to anyone, go to a nandina bush and stroke a leaf towards its tip three times. Its name, nanten, sounds like “trouble turned round”.', th: 'ตอนเช้าก่อนคุยกับใคร ไปที่ต้นนันเท็น แล้วลูบใบไปทางปลายใบ 3 ครั้ง ชื่อนันเท็นพ้องเสียงกับคำว่าพลิกเรื่องร้าย' },
      { en: 'Or look at the bush and say “baku, eat it” three times. The baku is a gentle beast that eats bad dreams.', th: 'หรือมองต้นไม้แล้วพูดว่า “บาคุ กินเลย” 3 ครั้ง บาคุเป็นสัตว์ในตำนานที่ใจดีและกินฝันร้าย' },
      { en: 'In Tokushima people say they gave last night’s dream to the baku, and pour water on the bush.', th: 'ที่เมืองโทคุชิมะจะพูดว่ายกฝันเมื่อคืนให้บาคุแล้ว จากนั้นรดน้ำต้นนันเท็น' },
    ],
    why: { en: 'Collected by a folklore scholar. The idea is the same as the Chinese one: a bad dream belongs on a leaf.', th: 'เป็นธรรมเนียมที่นักคติชนวิทยาบันทึกไว้ คิดคล้ายกับของจีน คือให้ฝันร้ายไปติดอยู่ที่ใบไม้' },
    quote: { text: '昨夜の夢は獏に食わせ', lang: 'ja', means: { en: 'Last night’s dream, I feed to the baku.', th: 'ฝันเมื่อคืนยกให้บาคุกิน' } },
    source: HANABE,
  },
  {
    id: 'indian-bathe',
    tradition: 'indian',
    names: { en: 'Go back to sleep, then bathe and pray', th: 'นอนต่อ แล้วตื่นมาอาบน้ำสวดมนต์' },
    how: [
      { en: 'Go back to sleep. If you dream twice in one night, only the later dream counts.', th: 'นอนต่อ ถ้าคืนเดียวฝันสองครั้ง ให้ถือฝันหลังเป็นหลัก' },
      { en: 'In the morning, bathe.', th: 'ตื่นเช้าแล้วอาบน้ำ' },
      { en: 'Pray to the god you feel close to: Vishnu, Brahma, Shiva, the Sun or Ganesha.', th: 'ไหว้เทพที่นับถือ เช่น พระวิษณุ พระพรหม พระศิวะ พระอาทิตย์ หรือพระพิฆเนศ' },
    ],
    why: { en: 'This is the advice of the Agni Purana, an old Hindu book. After a good dream it says to stay up.', th: 'เป็นคำแนะนำในคัมภีร์อัคนีปุราณะของฮินดู ส่วนถ้าฝันดี ตำราบอกว่าอย่าเพิ่งนอนต่อ' },
    source: AGNI,
  },
  {
    id: 'islamic-refuge',
    tradition: 'islamic',
    names: { en: 'Seek refuge with Allah and turn over', th: 'ขอความคุ้มครองจากอัลลอฮ์แล้วพลิกตัว' },
    how: [
      { en: 'Seek refuge with Allah from the dream, and spit lightly to your left three times.', th: 'ขอความคุ้มครองจากอัลลอฮ์ให้พ้นจากฝันนั้น และถ่มเบาๆ ไปทางซ้าย 3 ครั้ง' },
      { en: 'Turn over onto your other side.', th: 'พลิกตัวไปนอนอีกข้าง' },
      { en: 'Don’t tell a bad dream to anyone. Tell a good one only to people you love.', th: 'ฝันร้ายไม่ต้องเล่าให้ใครฟัง ส่วนฝันดีให้เล่าเฉพาะกับคนที่รัก' },
    ],
    why: { en: 'From the sayings of the Prophet Muhammad in Sahih Muslim, which add that the dream will then do no harm.', th: 'มาจากคำสอนของท่านนบีมุฮัมมัดในเศาะฮีฮ์มุสลิม ซึ่งบอกว่าทำแล้วฝันนั้นจะไม่เป็นอันตราย' },
    source: MUSLIM,
  },
  {
    id: 'jewish-three',
    tradition: 'jewish',
    names: { en: 'Ask three friends to say it is good', th: 'ให้เพื่อนสามคนบอกว่าเป็นฝันดี' },
    how: [
      { en: 'Bring three people together and tell them you had a good dream.', th: 'ชวนคนมาสามคน แล้วบอกว่าเมื่อคืนฝันดี' },
      { en: 'They answer that it is good, and may it stay good.', th: 'ให้ทุกคนตอบว่าดีแล้ว ขอให้ดีต่อไป' },
    ],
    why: { en: 'A Jewish custom from the Talmud, and very close to the Thai one.', th: 'เป็นธรรมเนียมของชาวยิวจากคัมภีร์ทัลมุด คล้ายกับการแก้ฝันของไทยมาก' },
    source: TALMUD,
  },
  {
    id: 'western-breakfast',
    tradition: 'western',
    names: { en: 'Have breakfast first', th: 'กินมื้อเช้าก่อนค่อยเล่า' },
    how: [
      { en: 'Don’t tell the dream before breakfast. The old saying is that a dream told before breakfast comes true.', th: 'อย่าเพิ่งเล่าฝันก่อนกินมื้อเช้า เพราะมีคำพูดเก่าว่าเล่าก่อนมื้อเช้าแล้วฝันจะเป็นจริง' },
      { en: 'Remember the other old saying: “Dreams go by contraries.” A bad dream means something good.', th: 'นึกถึงคำพูดเก่าอีกประโยคว่าความฝันมักกลับกัน ฝันร้ายจึงแปลว่าดี' },
    ],
    why: { en: 'Sayings from Kentucky in the United States, printed in 1920.', th: 'เป็นคำพูดเก่าจากรัฐเคนทักกี สหรัฐอเมริกา พิมพ์ไว้เมื่อ ค.ศ. 1920' },
    source: KENTUCKY,
  },
]

/** The old Thai way of undoing one particular dream, all from the same page: where to go, or whom to ask. */
export const THAI_UNDO: Readonly<Record<string, Both>> = {
  hair: { en: 'If it fell out in patches, tell it to a pregnant woman and let her say the good words.', th: 'ถ้าฝันว่าผมร่วงเป็นหย่อมๆ ให้เล่าให้คนท้องฟัง แล้วให้เขาช่วยพูดแก้ฝันให้' },
  dog: { en: 'If a dog bit you, tell it to a monk.', th: 'ถ้าฝันว่าโดนหมากัด ให้ไปเล่าให้พระฟัง' },
  fire: { en: 'Wash your face with water from a river or canal, and ask Phra Mae Khongkha, the goddess of rivers, to look after you.', th: 'เอาน้ำจากแม่น้ำลำคลองมาล้างหน้า แล้วขอให้พระแม่คงคาคุ้มครอง' },
  toilet: { en: 'If you fell in, tell it in the middle of a bridge. It is also said to mean you will be well known.', th: 'ถ้าฝันว่าตกส้วม ให้ไปแก้ฝันที่กลางสะพาน ตำราว่าจะมีชื่อเสียง' },
  horse: { en: 'If you fell off, tell it where three roads meet, facing east.', th: 'ถ้าฝันว่าตกม้า ให้ไปแก้ฝันที่ทางสามแพร่ง หันหน้าไปทางทิศตะวันออก' },
  'cow-buffalo': { en: 'If you fell off, tell it where three roads meet.', th: 'ถ้าฝันว่าตกจากหลังวัวหรือควาย ให้ไปแก้ฝันที่ทางสามแพร่ง' },
  drowning: { en: 'If you couldn’t swim across, tell it in front of a Buddha image.', th: 'ถ้าฝันว่าว่ายน้ำข้ามไม่ไหว ให้ไปเล่าต่อหน้าพระพุทธรูป' },
  boat: { en: 'If the boat sank, tell it under a big tree.', th: 'ถ้าฝันว่าเรือล่ม ให้ไปแก้ฝันใต้ต้นไม้ใหญ่' },
  falling: { en: 'If you jumped from high up, tell it to a post of your house.', th: 'ถ้าฝันว่ากระโดดลงมาจากที่สูง ให้ไปแก้ฝันกับเสาบ้าน' },
  gold: { en: 'If you were given money, scatter rice for the chickens and dogs first, then tell the dream.', th: 'ถ้าฝันว่าได้เงิน ให้โปรยข้าวให้ไก่ให้หมากินก่อน แล้วค่อยแก้ฝัน' },
}
