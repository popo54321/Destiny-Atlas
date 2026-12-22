// What dream books and customs of other countries say (ROADMAP J32, 22 December 2026): Korea,
// Japan, India and Islam. Only what the page named beside it says, retold in plain words. The
// Agni Purana's uneasy dreams come with its own advice, so that nobody is left with a bad sign.
import type { Both, Source } from '../content.types.ts'
import type { CountryReading, OtherTradition } from './types.ts'

export const AGNI: Source = { title: 'Agni Purana, chapter 229: Good and bad dreams', by: 'N. Gangadharan (translator), Wisdom Library', year: 1954, url: 'https://www.wisdomlib.org/hinduism/book/the-agni-purana/d/doc1083458.html' }
export const TAEMONG: Source = { title: '태몽 (胎夢), dreams about a baby on the way', by: 'Encyclopedia of Korean Culture, Academy of Korean Studies', url: 'https://encykorea.aks.ac.kr/Article/E0058917' }
export const KOREA_HERALD: Source = { title: 'Good dreams, bad dreams and baby omens', by: 'The Korea Herald', year: 2015, url: 'https://www.koreaherald.com/article/414191' }
export const JOONGANG: Source = { title: 'Sweet dreams ― and sour ones', by: 'Korea JoongAng Daily', url: 'https://www.koreajoongangdaily.com/lifestyle/sweet-dreams-and-sour-ones/11602241' }
export const KHAN_PIG: Source = { title: '돼지꿈은 길몽? 맹신은 금물!', by: '스포츠경향 (Sports Kyunghyang)', year: 2007, url: 'https://sports.khan.co.kr/article/200711192147313' }
export const KHAN_FIRE: Source = { title: '불+분뇨+은어 연속 꿈꾼 뒤 “심봤다”', by: '스포츠경향 (Sports Kyunghyang)', year: 2009, url: 'https://sports.khan.co.kr/article/200902172124566' }
export const HATSUYUME: Source = { title: '初夢 (Hatsuyume, the first dream of the year)', by: 'Wikipedia (Japanese)', url: 'https://ja.wikipedia.org/wiki/%E5%88%9D%E5%A4%A2' }
export const QURAN_COWS: Source = { title: 'Qur’an 12:43–49, translated by Mustafa Khattab', by: 'Quran.com', url: 'https://quran.com/12/43-49' }
export const QURAN_JOSEPH: Source = { title: 'Qur’an 12:4–6 and 12:100, translated by Mustafa Khattab', by: 'Quran.com', url: 'https://quran.com/12/4' }

const say = (tradition: OtherTradition, from: Source | Source[], en: string, th: string): CountryReading => ({ tradition, says: { en, th }, sources: Array.isArray(from) ? from : [from] })
const korea = (source: Source | Source[], en: string, th: string) => say('korean', source, en, th)
const japan = (en: string, th: string) => say('japanese', HATSUYUME, en, th)
const india = (en: string, th: string) => say('indian', AGNI, en, th)
/** One of the Agni Purana's uneasy dreams, with what the book itself says to do. */
const uneasy = (en: string, th: string) =>
  india(`${en} is on its list of uneasy dreams. Its advice is short: go back to sleep, bathe in the morning and say a prayer.`, `${th} อยู่ในกลุ่มฝันที่ไม่ค่อยสบายใจ ตำราแนะนำสั้นๆ ให้นอนต่อ ตื่นเช้าค่อยอาบน้ำและสวดมนต์`)
const BABY: Both = {
  en: 'People also see it as a dream about a baby on the way, dreamt by the mother, the father or a relative.',
  th: 'บางคนถือว่าเป็นฝันบอกว่ากำลังจะมีเด็กมาเกิด ซึ่งแม่ พ่อ หรือญาติเป็นคนฝันก็ได้',
}

export const COUNTRY_READINGS: Readonly<Record<string, CountryReading[]>> = {
  snake: [
    korea(KOREA_HERALD, `A lucky animal, along with dragons and carp. ${BABY.en}`, `เป็นสัตว์นำโชค เหมือนมังกรและปลาคาร์ป ${BABY.th}`),
  ],
  naga: [korea(KOREA_HERALD, `One of the luckiest dreams of all: athletes tell of a dragon dream before a big win. ${BABY.en}`, `ฝันเห็นมังกรเป็นหนึ่งในฝันที่ดีที่สุด นักกีฬามักเล่าว่าฝันถึงมังกรก่อนชนะรายการใหญ่ ${BABY.th}`)],
  tiger: [korea([JOONGANG, TAEMONG], `A sign of passing an exam. ${BABY.en}`, `จะสอบผ่าน ${BABY.th}`)],
  pig: [korea(KOREA_HERALD, 'The money dream. Many people buy a lottery ticket after it. The pig should come towards you, and hugging it is best of all.', 'ฝันเรื่องเงินทองที่คนเกาหลีชอบที่สุด หลายคนฝันแล้วไปซื้อลอตเตอรี่ หมูต้องเดินเข้ามาหา และถ้าได้กอดหมูถือว่าดีที่สุด')],
  fish: [korea(TAEMONG, `A carp is a very good dream. ${BABY.en}`, `ฝันเห็นปลาคาร์ปถือว่าดีมาก ${BABY.th}`)],
  turtle: [korea(TAEMONG, `A very good dream. ${BABY.en}`, `ฝันเห็นเต่าหรือตะพาบถือว่าดีมาก ${BABY.th}`)],
  chicken: [korea(TAEMONG, BABY.en, BABY.th)],
  fruit: [
    korea(TAEMONG, `${BABY.en} Some say the fruit tells a boy from a girl, but one part of Korea says the opposite of another.`, `${BABY.th} บางคนว่าผลไม้บอกได้ว่าเป็นลูกชายหรือลูกสาว แต่แต่ละที่ในเกาหลีก็ว่าไม่เหมือนกัน`),
    india('A tree heavy with fruit is a lucky sight.', 'เห็นต้นไม้ออกผลดกว่าเป็นฝันดี'),
  ],
  flowers: [korea(TAEMONG, BABY.en, BABY.th), india('White flowers are lucky. Red ones are on the list of uneasy dreams.', 'ดอกไม้สีขาวถือว่าดี ส่วนดอกไม้สีแดงอยู่ในกลุ่มฝันที่ไม่ค่อยสบายใจ')],
  ring: [korea(TAEMONG, BABY.en, BABY.th)],
  water: [
    korea(JOONGANG, 'Moving water is best: a waterfall is one of the dreams lottery winners tell of. Still water is less welcome.', 'น้ำไหลถือว่าดีที่สุด คนที่ถูกลอตเตอรี่เล่าว่าเคยฝันเห็นน้ำตก ส่วนน้ำนิ่งถือว่าไม่ค่อยดี'),
    india('Clear water is lucky. Muddy water is on the list of uneasy dreams.', 'น้ำใสถือว่าดี ส่วนน้ำขุ่นอยู่ในกลุ่มฝันที่ไม่ค่อยสบายใจ'),
  ],
  fire: [
    korea(KHAN_FIRE, 'Flames burning high are read as a business taking off or a windfall.', 'ไฟลุกโชน ทายว่าธุรกิจจะเติบโต หรือได้เงินก้อนใหญ่'),
    india('A house burning down is, surprisingly, one of its lucky dreams.', 'ฝันว่าไฟไหม้บ้านกลับอยู่ในกลุ่มฝันดี'),
  ],
  mountain: [
    korea(KOREA_HERALD, 'Walking up a mountain is good. Walking down is less so.', 'เดินขึ้นเขาถือว่าดี ส่วนเดินลงเขาถือว่าไม่ค่อยดี'),
    japan('Mount Fuji is the best thing to see in the first dream of the year, usually counted as the night of 1 January.', 'ฝันแรกของปีถ้าเห็นภูเขาไฟฟูจิ ถือว่าดีที่สุด คนญี่ปุ่นมักนับจากคืนวันที่ 1 ม.ค.'),
    india('Climbing a hill is lucky.', 'ฝันว่าได้ขึ้นเขาถือว่าดี'),
  ],
  excrement: [
    korea(JOONGANG, 'Lucky. It is used to feed the fields, so it stands for fortunes that grow.', 'ถือว่าดี เพราะใช้เป็นปุ๋ยในไร่นา จึงหมายถึงโชคที่งอกงาม'),
    india('Being smeared with it is one of the lucky dreams.', 'ฝันว่าตัวเปื้อนอยู่ในกลุ่มฝันดี'),
  ],
  teeth: [korea(JOONGANG, 'A bad tooth coming out means something that has bothered you gets settled. A healthy one is a sadder dream, about missing someone dear.', 'ฟันผุหลุด ทายว่าเรื่องที่กวนใจมานานจะคลี่คลาย ถ้าเป็นฟันดีๆ จะเป็นฝันที่เศร้ากว่า หมายถึงคิดถึงคนที่รัก')],
  'dead-person': [korea(JOONGANG, 'Dreaming of a parent or grandparent who has died is a good sign. One lottery winner had seen her late mother harvesting golden rice.', 'ฝันเห็นพ่อแม่หรือปู่ย่าตายายที่ล่วงลับไปแล้วถือว่าเป็นลางดี มีคนถูกลอตเตอรี่เล่าว่าฝันเห็นแม่ที่เสียไปแล้วกำลังเกี่ยวข้าวสีทอง')],
  bird: [japan('A hawk is the second-best thing to see in the first dream of the year, after Mount Fuji. Third is an aubergine.', 'ฝันแรกของปีถ้าเห็นเหยี่ยว ถือว่าดีเป็นอันดับสอง รองจากภูเขาไฟฟูจิ ส่วนอันดับสามคือมะเขือยาว')],
  boat: [japan('A ship full of treasure is a new year’s wish. People put a picture of it under the pillow to bring a good first dream.', 'เรือบรรทุกสมบัติเป็นภาพมงคลช่วงปีใหม่ คนญี่ปุ่นเอาภาพเรือสอดไว้ใต้หมอนเพื่อให้ฝันแรกของปีเป็นฝันดี')],
  elephant: [india('Very lucky. Seeing or riding an elephant means your family will do well.', 'ถือว่าดีมาก เห็นช้างหรือได้ขี่ช้าง ทายว่าครอบครัวจะเจริญ')],
  horse: [india('Lucky. Seeing or riding a horse means your family will do well.', 'ถือว่าดี เห็นม้าหรือได้ขี่ม้า ทายว่าครอบครัวจะเจริญ')],
  'cow-buffalo': [
    india('Lucky. Seeing a cow or a bull means your family will do well.', 'ถือว่าดี เห็นวัว ทายว่าครอบครัวจะเจริญ'),
    say('islamic', QURAN_COWS, 'The Qur’an tells of a king who dreamt that seven thin cows ate seven fat ones. The Prophet Joseph read it as seven good harvests, then seven hard years, and told the king to store grain while there was plenty.', 'อัลกุรอานเล่าเรื่องกษัตริย์ที่ฝันเห็นวัวผอมเจ็ดตัวกินวัวอ้วนเจ็ดตัว นบียูซุฟทำนายว่าจะเก็บเกี่ยวได้ดีเจ็ดปี แล้วจะลำบากอีกเจ็ดปี จึงให้เก็บข้าวไว้ในปีที่มีมาก'),
  ],
  'sun-moon': [
    say('islamic', QURAN_JOSEPH, 'The Qur’an tells how the young Joseph dreamt that the sun, the moon and eleven stars bowed to him. His father told him not to tell his brothers, and years later it came true.', 'อัลกุรอานเล่าว่าตอนเด็ก นบียูซุฟฝันเห็นดวงอาทิตย์ ดวงจันทร์ และดาวสิบเอ็ดดวงก้มคารวะ พ่อบอกว่าอย่าเล่าให้พี่น้องฟัง แล้วหลายปีต่อมาฝันก็เป็นจริง'),
  ],
  gold: [india('Seeing gold is lucky and means your family will do well.', 'เห็นทองถือว่าดี ครอบครัวจะเจริญ')],
  blood: [india('Seeing blood is, surprisingly, one of the lucky dreams.', 'ฝันเห็นเลือดกลับอยู่ในกลุ่มฝันดี')],
  crying: [india('Crying is one of the lucky dreams.', 'ฝันว่าร้องไห้อยู่ในกลุ่มฝันดี')],
  'own-death': [india('Dreaming of your own death is one of the lucky dreams.', 'ฝันว่าตัวเองตายอยู่ในกลุ่มฝันดี')],
  hair: [india('Grey hair is lucky. Having your head shaved is on the list of uneasy dreams.', 'ผมหงอกว่าดี ส่วนฝันว่าโกนหัวอยู่ในกลุ่มฝันที่ไม่ค่อยสบายใจ')],
  clothes: [india('White clothes are lucky. Torn or dirty ones are on the list of uneasy dreams.', 'เสื้อผ้าสีขาวถือว่าดี ส่วนเสื้อผ้าขาดหรือสกปรกอยู่ในกลุ่มฝันที่ไม่ค่อยสบายใจ')],
  falling: [uneasy('Falling from a height', 'ฝันว่าตกจากที่สูง')],
  wedding: [uneasy('Your own wedding', 'ฝันว่าตัวเองแต่งงาน')],
  naked: [uneasy('Being naked', 'ฝันว่าไม่ได้ใส่เสื้อผ้า')],
  vomiting: [uneasy('Being sick', 'ฝันว่าอาเจียน')],
  drowning: [uneasy('Sinking in a river', 'ฝันว่าจมน้ำ')],
  monkey: [uneasy('Playing with monkeys', 'ฝันว่าเล่นกับลิง')],
  earthquake: [uneasy('An earthquake', 'ฝันว่าแผ่นดินไหว')],
}
