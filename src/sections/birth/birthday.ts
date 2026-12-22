// Your birthday (ROADMAP J29): the Buddha image of each weekday of birth (พระประจำวันเกิด), its
// story in a line, the prayer said to it with the sounds in English letters, what it means, how
// many rounds (กำลังวัน) and the day's colour. Wednesday is two days, daytime and night (Rahu).
//
// The short prayer of each day is not a sentence: it is the old praise of the Buddha's qualities
// (อิติปิโส, 56 syllables) read as eight columns of seven, one column a day. `itipisoColumn`
// builds it, and the test checks the texts below against it, since web pages carry typing slips.
// The meanings are in our own words, from the translations named in sources.ts.
import type { Both } from '../content.types.ts'

const b = (en: string, th: string): Both => ({ en, th })

/** The weekday of birth: 1 Sunday to 7 Saturday, 8 Wednesday night. The same numbers as the Thai art's planets. */
export type BirthDay = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8
/** In the order of the week, with Wednesday night after Wednesday. */
export const BIRTH_DAYS: readonly BirthDay[] = [1, 2, 3, 4, 8, 5, 6, 7]

/** The praise of the Buddha's qualities (พุทธคุณ), syllable by syllable. */
const ITIPISO = 'อิ ติ ปิ โส ภะ คะ วา อะ ระ หัง สัม มา สัม พุท โธ วิช ชา จะ ระ ณะ สัม ปัน โน สุ คะ โต โล กะ วิ ทู อะ นุต ตะ โร ปุ ริ สะ ธัม มะ สา ระ ถิ สัต ถา เท วะ มะ นุส สา นัง พุท โธ ภะ คะ วา ติ'.split(' ')
/** Which of the eight columns each day reads. */
const COLUMN: Record<BirthDay, number> = { 2: 0, 3: 1, 4: 2, 7: 3, 5: 4, 8: 5, 6: 6, 1: 7 }
export const itipisoColumn = (day: BirthDay): string => ITIPISO.filter((_, i) => i % 8 === COLUMN[day]).join(' ')

export interface DayBuddha {
  day: BirthDay
  /** "Friday", "Wednesday night". */
  name: Both
  /** The image: what the Buddha is doing, in plain words. */
  image: Both
  /** ปางรำพึง: its Thai name, and the same sounded out for English readers. */
  pang: Both
  /** How to know it: what the image looks like. */
  look: Both
  /** The story behind it. */
  story: Both
  colour: Both & { hex: string }
  /** กำลังวัน: how many times to say the prayer. */
  rounds: number
  short: { text: string; sound: string }
  full: { text: string; sound: string; means: Both }
}

export const DAY_BUDDHAS: Record<BirthDay, DayBuddha> = {
  1: {
    day: 1,
    name: b('Sunday', 'วันอาทิตย์'),
    image: b('The Buddha giving thanks to the tree', 'พระพุทธรูปทอดพระเนตรต้นโพธิ์'),
    pang: b('Pang Thawai Net', 'ปางถวายเนตร'),
    look: b('Standing with eyes open, hands crossed in front of the thighs, the right over the left.', 'ประทับยืน ลืมพระเนตร พระหัตถ์ประสานกันอยู่ด้านหน้าพระเพลา (หน้าขา) ข้างขวาทับข้างซ้าย'),
    story: b('After he became enlightened, the Buddha stood for seven days looking at the Bodhi tree that had sheltered him, to thank it.', 'หลังตรัสรู้ พระพุทธเจ้าประทับยืนทอดพระเนตรต้นโพธิ์อยู่ 7 วัน เพื่อรำลึกถึงคุณของต้นไม้ที่ให้ร่มเงา'),
    colour: { ...b('red', 'แดง'), hex: '#c8312b' },
    rounds: 6,
    short: { text: 'อะ วิช สุ นุต สา นุส ติ', sound: 'a · wit · su · nut · sa · nut · ti' },
    full: {
      text: 'อุเทตะยัญจักขุมา เอกะราชา หะริสสะวัณโณ ปะฐะวิปปะภาโส ตัง ตัง นะมัสสามิ หะริสสะวัณณัง ปะฐะวิปปะภาสัง ตะยัชชะ คุตตา วิหะเรมุ ทิวะสัง เย พราหมะณา เวทะคุ สัพพะธัมเม เต เม นะโม เต จะ มัง ปาละยันตุ นะมัตถุ พุทธานัง นะมัตถุ โพธิยา นะโม วิมุตตานัง นะโม วิมุตติยา อิมัง โส ปะริตตัง กัตวา โมโร จะระติ เอสะนา',
      sound: 'u-the-ta-yan-jak-khu-ma e-ka-ra-cha ha-rit-sa-wan-no pa-tha-wip-pa-pha-so tang tang na-mat-sa-mi ha-rit-sa-wan-nang pa-tha-wip-pa-pha-sang ta-yat-cha khut-ta wi-ha-re-mu thi-wa-sang ye phra-ma-na we-tha-khu sap-pha-tham-me te me na-mo te ja mang pa-la-yan-tu na-mat-thu phut-tha-nang na-mat-thu pho-thi-ya na-mo wi-mut-ta-nang na-mo wi-mut-ti-ya i-mang so pa-rit-tang kat-wa mo-ro ja-ra-ti e-sa-na',
      means: b('This is the prayer of a golden peacock in an old story. At sunrise it greets the sun that lights the earth, asks to be safe all day, honours the Buddhas, and only then goes out to look for food.', 'เป็นบทสวดของนกยูงทองในชาดก พอพระอาทิตย์ขึ้น นกยูงก็ไหว้แสงที่ส่องโลก ขอให้ปลอดภัยทั้งวัน ไหว้พระพุทธเจ้าทุกพระองค์ แล้วค่อยออกหากิน'),
    },
  },
  2: {
    day: 2,
    name: b('Monday', 'วันจันทร์'),
    image: b('The Buddha stopping a quarrel', 'พระพุทธรูปยกพระหัตถ์ห้าม'),
    pang: b('Pang Ham Yat', 'ปางห้ามญาติ'),
    look: b('Standing with a hand raised at the chest, palm out. Some images raise the right hand, some both.', 'ประทับยืน ยกพระหัตถ์เสมอพระอุระ (อก) หันฝ่าพระหัตถ์ออก บางองค์ยกข้างขวา บางองค์ยกทั้งสองข้าง'),
    story: b('Two sides of the Buddha’s own family were about to fight over the water of a river in a dry year. He went to stand between them and talked them out of it.', 'ญาติสองฝ่ายของพระพุทธเจ้าแย่งน้ำในแม่น้ำกันจนเกือบจะรบกัน พระองค์เสด็จไปห้ามและตรัสเตือนจนทั้งสองฝ่ายยอมเลิก'),
    colour: { ...b('yellow', 'เหลือง'), hex: '#e8c547' },
    rounds: 15,
    short: { text: 'อิ ระ ชา คะ ตะ ระ สา', sound: 'i · ra · cha · kha · ta · ra · sa' },
    full: {
      text: 'ยันทุนนิมิตตัง อะวะมังคะลัญจะ โย จามะนาโป สะกุณัสสะ สัทโท ปาปัคคะโห ทุสสุปินัง อะกันตัง พุทธานุภาเวนะ วินาสะเมนตุ ยันทุนนิมิตตัง อะวะมังคะลัญจะ โย จามะนาโป สะกุณัสสะ สัทโท ปาปัคคะโห ทุสสุปินัง อะกันตัง ธัมมานุภาเวนะ วินาสะเมนตุ ยันทุนนิมิตตัง อะวะมังคะลัญจะ โย จามะนาโป สะกุณัสสะ สัทโท ปาปัคคะโห ทุสสุปินัง อะกันตัง สังฆานุภาเวนะ วินาสะเมนตุ',
      sound: 'yan-thun-ni-mit-tang a-wa-mang-kha-lan-ja yo ja-ma-na-po sa-ku-nat-sa sat-tho pa-pak-kha-ho thut-su-pi-nang a-kan-tang phut-tha-nu-pha-we-na wi-na-sa-men-tu yan-thun-ni-mit-tang a-wa-mang-kha-lan-ja yo ja-ma-na-po sa-ku-nat-sa sat-tho pa-pak-kha-ho thut-su-pi-nang a-kan-tang tham-ma-nu-pha-we-na wi-na-sa-men-tu yan-thun-ni-mit-tang a-wa-mang-kha-lan-ja yo ja-ma-na-po sa-ku-nat-sa sat-tho pa-pak-kha-ho thut-su-pi-nang a-kan-tang sang-kha-nu-pha-we-na wi-na-sa-men-tu',
      means: b('May bad omens, unlucky things, bird cries that worry us, bad stars and bad dreams all fade away. It is said three times: by the power of the Buddha, of his teaching, and of the monks.', 'ขอให้ลางร้าย เรื่องไม่เป็นมงคล เสียงนกที่ฟังแล้วไม่สบายใจ ดาวร้าย และฝันร้ายหายไปให้หมด ว่าซ้ำ 3 รอบ ด้วยอำนาจพระพุทธ พระธรรม และพระสงฆ์'),
    },
  },
  3: {
    day: 3,
    name: b('Tuesday', 'วันอังคาร'),
    image: b('The Buddha lying down', 'พระพุทธรูปบรรทม (พระนอน)'),
    pang: b('Pang Saiyat', 'ปางไสยาสน์'),
    look: b('Lying on the right side, head resting on the right hand, the left arm along the body and the feet together.', 'บรรทมตะแคงขวา พระหัตถ์ขวารองพระเศียร พระหัตถ์ซ้ายทอดไปตามพระวรกาย พระบาทซ้อนกัน'),
    story: b('This image is usually said to show the Buddha with a proud giant, Asurin Rahu, who would not bow to someone so small. The Buddha made himself larger than the giant and lay down, and the giant gave up his pride.', 'เล่าถึงตอนที่พระพุทธเจ้าโปรดอสุรินทราหู อสูรตนนี้ถือตัวว่าร่างใหญ่ จึงไม่ยอมแสดงความเคารพ พระองค์ทรงเนรมิตพระวรกายให้ใหญ่กว่าแล้วบรรทม อสูรจึงเลิกถือตัว'),
    colour: { ...b('pink', 'ชมพู'), hex: '#e07fa8' },
    rounds: 8,
    short: { text: 'ติ หัง จะ โต โร ถิ นัง', sound: 'ti · hang · ja · to · ro · thi · nang' },
    full: {
      text: 'ยัสสานุสสะระเณนาปิ อันตะลิกเขปิ ปาณิโน ปะติฏฐะมะธิคัจฉันติ ภูมิยัง วิยะ สัพพะทา สัพพูปัททะวะชาลัมหา ยักขะโจราทิสัมภะวา คะณะนา นะ จะ มุตตานัง ปะริตตันตัมภะณามะ เห',
      sound: 'yat-sa-nut-sa-ra-ne-na-pi an-ta-lik-khe-pi pa-ni-no pa-tit-tha-ma-thi-khat-chan-ti phu-mi-yang wi-ya sap-pha-tha sap-phu-pat-tha-wa-cha-lam-ha yak-kha-jo-ra-thi-sam-pha-wa kha-na-na na ja mut-ta-nang pa-rit-tan-tam-pha-na-ma he',
      means: b('Just to remember this protection gives firm footing, even in mid-air, as if standing on the ground. More people than can be counted have come through danger with it. Let us say it.', 'แค่นึกถึงบทนี้ก็เหมือนมีพื้นให้ยืนมั่นคง แม้อยู่กลางอากาศ คนที่รอดพ้นอันตรายมาได้เพราะบทนี้มีมากจนนับไม่ถ้วน มาสวดด้วยกัน'),
    },
  },
  4: {
    day: 4,
    name: b('Wednesday, daytime', 'วันพุธกลางวัน'),
    image: b('The Buddha with an alms bowl', 'พระพุทธรูปอุ้มบาตร'),
    pang: b('Pang Um Bat', 'ปางอุ้มบาตร'),
    look: b('Standing and holding a monk’s alms bowl in both hands.', 'ประทับยืน ทรงอุ้มบาตรด้วยพระหัตถ์ทั้งสอง'),
    story: b('Back in his father’s city, the Buddha walked for food in the morning like any other monk. The people there had never seen their prince do such a thing.', 'ตอนเสด็จกลับกรุงกบิลพัสดุ์ เมืองของพระราชบิดา พระพุทธเจ้าเสด็จออกบิณฑบาตตอนเช้า ชาวเมืองได้เห็นเป็นครั้งแรก'),
    colour: { ...b('green', 'เขียว'), hex: '#2f8a4f' },
    rounds: 17,
    short: { text: 'ปิ สัม ระ โล ปุ สัต พุท', sound: 'pi · sam · ra · lo · pu · sat · phut' },
    full: {
      text: 'สัพพาสีวิสะชาตีนัง ทิพพะมันตาคะทัง วิยะ ยันนาเสติ วิสัง โฆรัง เสสัญจาปิ ปะริสสะยัง อาณักเขตตัมหิ สัพพัตถะ สัพพะทา สัพพะปาณินัง สัพพะโสปิ นิวาเรติ ปะริตตันตัมภะณามะ เห',
      sound: 'sap-pha-si-wi-sa-cha-ti-nang thip-pha-man-ta-kha-thang wi-ya yan-na-se-ti wi-sang kho-rang se-san-ja-pi pa-rit-sa-yang a-nak-khet-tam-hi sap-phat-tha sap-pha-tha sap-pha-pa-ni-nang sap-pha-so-pi ni-wa-re-ti pa-rit-tan-tam-pha-na-ma he',
      means: b('Like a medicine from heaven against snake bites, this protection takes away poison and other dangers, for every living thing, everywhere and at all times. Let us say it.', 'บทนี้เหมือนยาทิพย์แก้พิษงู ช่วยให้พิษและอันตรายอื่นๆ หายไป คุ้มครองทุกชีวิต ทุกที่ ทุกเวลา มาสวดด้วยกัน'),
    },
  },
  8: {
    day: 8,
    name: b('Wednesday night', 'วันพุธกลางคืน'),
    image: b('The Buddha in the forest, with an elephant and a monkey', 'พระพุทธรูปในป่า มีช้างกับลิงเฝ้าอยู่'),
    pang: b('Pang Pa Lelai', 'ปางป่าเลไลยก์'),
    look: b('Sitting on a rock with both feet down. An elephant offers water and a monkey offers honeycomb.', 'ประทับนั่งห้อยพระบาทบนก้อนหิน มีช้างถวายน้ำและลิงถวายรวงผึ้ง'),
    story: b('The monks of Kosambi kept quarrelling and would not listen, so the Buddha went to live quietly in the forest. An elephant and a monkey looked after him there.', 'พระภิกษุที่เมืองโกสัมพีทะเลาะกันไม่เลิกและไม่เชื่อฟัง พระพุทธเจ้าจึงเสด็จไปประทับในป่าอย่างสงบ มีช้างกับลิงคอยปรนนิบัติ'),
    colour: { ...b('grey', 'เทา'), hex: '#55565c' },
    rounds: 12,
    short: { text: 'คะ พุท ปัน ทู ธัม วะ คะ', sound: 'kha · phut · pan · thu · tham · wa · kha' },
    full: {
      text: 'กินนุ สันตะระมาโนวะ ราหุ จันทัง ปะมุญจะสิ สังวิคคะรูโป อาคัมมะ กินนุ ภีโต วะ ติฏฐะสีติ สัตตะธา เม ผะเล มุทธา ชีวันโต นะ สุขัง ละเภ พุทธะคาถาภิคีโตมหิ โน เจ มุญเจยยะ จันทิมันติ',
      sound: 'kin-nu san-ta-ra-ma-no-wa ra-hu jan-thang pa-mun-ja-si sang-wik-kha-ru-po a-kham-ma kin-nu phi-to wa tit-tha-si-ti sat-ta-tha me pha-le mut-tha chi-wan-to na su-khang la-phe phut-tha-kha-tha-phi-khi-tom-hi no je mun-jey-ya jan-thi-man-ti',
      means: b('Someone asks the giant Rahu why he let go of the moon in such a hurry and stands there shaking. He says he heard the Buddha’s verse, and would have had no peace had he kept hold of her.', 'มีผู้ถามพระราหูว่าทำไมรีบปล่อยพระจันทร์แล้วมายืนตัวสั่น พระราหูตอบว่าได้ยินคาถาของพระพุทธเจ้า ถ้าไม่ยอมปล่อยก็คงอยู่ไม่เป็นสุข'),
    },
  },
  5: {
    day: 5,
    name: b('Thursday', 'วันพฤหัสบดี'),
    image: b('The Buddha in meditation', 'พระพุทธรูปนั่งสมาธิ'),
    pang: b('Pang Samathi', 'ปางสมาธิ'),
    look: b('Sitting cross-legged, the right leg on the left, hands in the lap with the right on top.', 'ประทับนั่งขัดสมาธิ พระบาทขวาทับพระบาทซ้าย พระหัตถ์วางบนพระเพลา (ตัก) ข้างขวาทับข้างซ้าย'),
    story: b('This is the night he became the Buddha. He sat in meditation until dawn on the full moon of the sixth month, the day Buddhists now keep as Visakha Bucha.', 'เป็นตอนที่พระพุทธเจ้าตรัสรู้ พระองค์ประทับนั่งสมาธิตลอดคืนจนรุ่งเช้าวันเพ็ญเดือน 6 ซึ่งก็คือวันวิสาขบูชา'),
    colour: { ...b('orange', 'ส้ม'), hex: '#e0822b' },
    rounds: 19,
    short: { text: 'ภะ สัม สัม วิ สะ เท ภะ', sound: 'pha · sam · sam · wi · sa · the · pha' },
    full: {
      text: 'ปูเรนตัมโพธิสัมภาเร นิพพัตตัง วัฏฏะชาติยัง ยัสสะ เตเชนะ ทาวัคคิ มะหาสัตตัง วิวัชชะยิ เถรัสสะ สารีปุตตัสสะ โลกะนาเถนะ ภาสิตัง กัปปัฏฐายิ มะหาเตชัง ปะริตตันตัมภะณามะ เห',
      sound: 'pu-ren-tam-pho-thi-sam-pha-re nip-phat-tang wat-ta-cha-ti-yang yat-sa te-che-na tha-wak-khi ma-ha-sat-tang wi-wat-cha-yi the-rat-sa sa-ri-put-tat-sa lo-ka-na-the-na pha-si-tang kap-pat-tha-yi ma-ha-te-chang pa-rit-tan-tam-pha-na-ma he',
      means: b('In an earlier life the Buddha was born as a quail, and by the power of this verse a forest fire turned away from him. He later taught it to his disciple Sariputta. Let us say it.', 'ชาติก่อน พระพุทธเจ้าเคยเสวยพระชาติเป็นนกคุ่ม อำนาจของบทนี้ทำให้ไฟป่าเลี่ยงไปทางอื่น ภายหลังทรงสอนบทนี้ให้พระสารีบุตร มาสวดด้วยกัน'),
    },
  },
  6: {
    day: 6,
    name: b('Friday', 'วันศุกร์'),
    image: b('The Buddha thinking it over', 'พระพุทธรูปประทับยืนรำพึง'),
    pang: b('Pang Ramphueng', 'ปางรำพึง'),
    look: b('Standing with the hands crossed on the chest, the right over the left.', 'ประทับยืน พระหัตถ์ประสานกันที่พระอุระ (อก) ข้างขวาทับข้างซ้าย'),
    story: b('After he became enlightened, the Buddha wondered whether to teach at all, as what he had seen is hard to understand. The god Brahma asked him to, and he agreed.', 'หลังตรัสรู้ พระพุทธเจ้าทรงรำพึงว่าธรรมะที่ตรัสรู้เข้าใจยาก จะทรงสอนดีหรือไม่ ท้าวสหัมบดีพรหมจึงมาทูลอาราธนาให้ทรงแสดงธรรม และพระองค์ทรงรับ'),
    colour: { ...b('light blue', 'ฟ้า'), hex: '#5b9bd5' },
    rounds: 21,
    short: { text: 'วา โธ โน อะ มะ มะ วา', sound: 'wa · tho · no · a · ma · ma · wa' },
    full: {
      text: 'อัปปะสันเนหิ นาถัสสะ สาสะเน สาธุ สัมมะเต อะมะนุสเสหิ จัณเฑหิ สะทา กิพพิสะการิภี ปะริสานัญจะ ตัสสันนะ มะหิงสายะ จะ คุตติยา ยันเทเสสิ มะหาวีโร ปะริตตันตัมภะณามะ เห',
      sound: 'ap-pa-san-ne-hi na-that-sa sa-sa-ne sa-thu sam-ma-te a-ma-nut-se-hi jan-the-hi sa-tha kip-phi-sa-ka-ri-phi pa-ri-sa-nan-ja tat-san-na ma-hing-sa-ya ja khut-ti-ya yan-the-se-si ma-ha-wi-ro pa-rit-tan-tam-pha-na-ma he',
      means: b('The Buddha taught this protection so that monks, nuns, laymen and laywomen would be safe from fierce spirits who do not respect his teaching. Let us say it.', 'พระพุทธเจ้าทรงสอนบทนี้ไว้คุ้มครองภิกษุ ภิกษุณี อุบาสก และอุบาสิกา ให้พ้นจากอมนุษย์ดุร้ายที่ไม่นับถือพระศาสนา มาสวดด้วยกัน'),
    },
  },
  7: {
    day: 7,
    name: b('Saturday', 'วันเสาร์'),
    image: b('The Buddha sheltered by the naga', 'พระพุทธรูปที่มีพญานาคแผ่พังพานปกพระเศียร'),
    pang: b('Pang Nak Prok', 'ปางนาคปรก'),
    look: b('Sitting in meditation on the coils of a naga, a great serpent, whose seven heads spread over him like a hood.', 'ประทับนั่งสมาธิบนขนดพญานาค มีเศียรนาค 7 เศียรแผ่อยู่ด้านบน'),
    story: b('While the Buddha sat under a Mucalinda tree, it rained for seven days with a cold wind. A naga king wound himself round him and kept him dry.', 'ตอนพระพุทธเจ้าประทับใต้ต้นมุจลินท์ ฝนตกและลมหนาวพัดอยู่ 7 วัน พญานาคจึงมาขดล้อมและแผ่พังพานบังฝนถวาย'),
    colour: { ...b('purple', 'ม่วง'), hex: '#6b3fa0' },
    rounds: 10,
    short: { text: 'โส มา ณะ กะ ริ ถา โธ', sound: 'so · ma · na · ka · ri · tha · tho' },
    full: {
      text: 'ยะโตหัง ภะคินิ อะริยายะ ชาติยา ชาโต นาภิชานามิ สัญจิจจะ ปาณัง ชีวิตา โวโรเปตา เตนะ สัจเจนะ โสตถิ เต โหตุ โสตถิ คัพภัสสะ',
      sound: 'ya-to-hang pha-khi-ni a-ri-ya-ya cha-ti-ya cha-to na-phi-cha-na-mi san-jit-ja pa-nang chi-wi-ta wo-ro-pe-ta te-na sat-je-na sot-thi te ho-tu sot-thi khap-phat-sa',
      means: b('“Sister, since I was born into the noble life, I have never knowingly taken a life. By this truth, may you be well, and your child too.” The monk Angulimala said it for a woman in a hard labour.', '“น้องหญิง ตั้งแต่เราเกิดในอริยชาติ เราไม่เคยตั้งใจฆ่าสัตว์เลย ด้วยความจริงนี้ ขอให้น้องและลูกในท้องปลอดภัย” พระองคุลิมาลกล่าวให้หญิงที่คลอดลูกยาก'),
    },
  },
}
