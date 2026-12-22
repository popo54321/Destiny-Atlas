// What ancient Assyria and Egypt, Zambia and the Malay world say of the dreams the app has, and three dreams it
// doesn't have (J104). Lines about death, illness, war and prison are left out.
import type { OriginId } from '../../../systems/regions.ts'
import { from, type BookId } from '../../oldBooks.ts'
import type { WorldDreams } from '../world.ts'

const says = (tradition: OriginId, books: BookId[], en: string, th: string) => ({ tradition, ...from(...books), says: { en, th } })
const say = (dream: string, tradition: OriginId, books: BookId[], en: string, th: string) => ({ dream, ...says(tradition, books, en, th) })
const assyria = (dream: string, en: string, th: string) => say(dream, 'ancient-mesopotamian', ['assyria'], en, th)
const lamba = (dream: string, en: string, th: string) => say(dream, 'lamba', ['lamba'], en, th)

export default {
  readings: [
    assyria('snake', 'You catch a snake in a river: riches.', 'จับงูในแม่น้ำได้ จะร่ำรวย'),
    assyria('fish', 'You catch a fish in the river: you get what your heart wants.', 'จับปลาในแม่น้ำได้ จะได้สิ่งที่ใจอยากได้'),
    assyria('flying', 'You take off and fly once: for an ordinary person, bad luck leaves.', 'บินขึ้นไปครั้งเดียว ถ้าเป็นคนธรรมดา โชคร้ายจะไปจากตัว'),
    assyria('fruit', 'Eating an apple: you get what your heart wants.', 'ฝันว่ากินแอปเปิล จะได้สิ่งที่ใจอยากได้'),

    say('cat', 'ancient-egyptian', ['beatty'], 'Seeing a large cat is good: a big harvest.', 'เห็นแมวตัวใหญ่ถือว่าดี จะเก็บเกี่ยวได้มาก'),
    say('cow-buffalo', 'ancient-egyptian', ['jena'], 'Feeding a cow: you are given grain and a field, and you prosper.', 'ฝันว่าป้อนอาหารให้วัว จะได้ข้าวและที่นา แล้วมั่งมี'),

    say('flying', 'ila', ['ila'], '“That is a great dream,” the elders say of flying over the trees. You will live well.', 'ถ้าบินข้ามยอดไม้ ผู้ใหญ่จะบอกว่า “ฝันนี้ดีมาก” ชีวิตจะดี'),
    lamba('dead-person', 'Dreaming that a relative has died means that he is well. It goes by opposites.', 'ฝันว่าญาติเสียชีวิต แปลว่าเขาสบายดี ให้อ่านกลับกัน'),
    lamba('being-chased', 'If many people chase you, look after your belongings.', 'ถ้าคนหลายคนไล่ตาม ให้ดูแลข้าวของให้ดี'),
    lamba('dog', 'If a dog bites you, put off the trip you had planned.', 'ถ้าหมากัด ให้เลื่อนการเดินทางไปก่อน'),
    lamba('lion', 'A lion that bites you is a good sign: set out on your journey without fear.', 'ถ้าสิงโตกัด กลับถือว่าดี ออกเดินทางได้อย่างสบายใจ'),
    lamba('being-shot', 'If someone fires at you and the gun doesn’t go off, it is good luck.', 'ถ้ามีคนยิงแต่ปืนไม่ลั่น ถือว่าโชคดี'),
    lamba('excrement', 'Lying in dung means that meat is coming.', 'ฝันว่านอนอยู่ในมูลสัตว์ จะได้กินเนื้อ'),
    lamba('rice', 'Millet means a long life, because nobody can count the grains.', 'ฝันเห็นข้าวฟ่าง จะอายุยืน เพราะไม่มีใครนับเมล็ดได้หมด'),
    lamba('clothes', 'Wearing white is a good sign.', 'ฝันว่าใส่เสื้อผ้าสีขาวถือว่าดี'),

    say('rain', 'malay', ['malay'], 'Bathing in heavy rain means getting out of a tight spot.', 'อาบน้ำฝนที่ตกหนัก จะผ่านเรื่องคับขันไปได้'),
  ],
  dreams: [
    {
      id: 'bread',
      theme: 'home',
      icon: '🍞',
      names: { en: 'Bread, or a big meal', th: 'ขนมปัง หรืออาหารมื้อใหญ่' },
      keywords: ['bread', 'loaf', 'toast', 'butter', 'food', 'eating', 'meal', 'hungry', 'hunger', 'ขนมปัง', 'เนย', 'อาหาร', 'กินข้าว', 'กินอาหาร', 'หิว', 'ของกิน'],
      readings: [
        says('surinamese', ['suriname'], 'Bread without butter: you get a job. With butter, the job doesn’t work out.', 'ขนมปังไม่ทาเนย จะได้งาน ถ้าทาเนย งานนั้นจะไม่สำเร็จ'),
        says('french', ['paris'], 'Bread is profit, and white bread is a lasting friendship.', 'ขนมปังหมายถึงกำไร ขนมปังขาวหมายถึงมิตรภาพที่ยาวนาน'),
        says('ancient-greek', ['artemidorus'], 'The bread you usually eat is good. One man dreamt of dipping bread in honey, took up philosophy and did well from it.', 'ขนมปังแบบที่กินทุกวันถือว่าดี มีชายคนหนึ่งฝันว่าเอาขนมปังจิ้มน้ำผึ้ง แล้วไปเรียนปรัชญาจนมีฐานะดี'),
        says('lamba', ['lamba'], 'It goes by opposites: much food means going to bed hungry, and hunger means food.', 'ให้อ่านกลับกัน ฝันว่ามีของกินเยอะจะต้องเข้านอนทั้งที่หิว ฝันว่าหิวจะได้กิน'),
      ],
      calm: { en: 'Work, profit or a joke about your supper: nobody takes this one too seriously.', th: 'บางที่ว่าได้งาน บางที่ว่าได้กำไร บางที่ว่าจะได้กินข้าวเย็นไหม ฝันนี้ไม่มีใครจริงจังมาก' },
      sources: [from('suriname'), from('paris'), from('artemidorus'), from('lamba')].flatMap((x) => x.sources),
    },
    {
      id: 'kite',
      theme: 'nature',
      icon: '🪁',
      names: { en: 'Flying a kite', th: 'เล่นว่าว' },
      keywords: ['kite', 'kites', 'fly a kite', 'ว่าว', 'เล่นว่าว', 'ชักว่าว', 'ว่าวขาด'],
      readings: [says('native-hawaiian', ['hawaii'], 'Reel the kite in and a large fortune is yours. If it breaks away, there is no luck the next day.', 'ดึงว่าวกลับมาได้ จะได้ลาภก้อนใหญ่ ถ้าว่าวขาดลอยไป วันรุ่งขึ้นจะไม่มีโชค')],
      calm: { en: 'Hold on to what you have started and bring it in slowly.', th: 'ทำอะไรค้างอยู่ก็จับให้มั่น แล้วค่อยๆ ทำให้จบ' },
      sources: from('hawaii').sources,
    },
    {
      id: 'window',
      theme: 'home',
      icon: '🪟',
      names: { en: 'Looking out of a window', th: 'มองออกไปนอกหน้าต่าง' },
      keywords: ['window', 'windows', 'looking out', 'หน้าต่าง', 'มองนอกหน้าต่าง'],
      readings: [says('ancient-egyptian', ['britishMuseum'], 'Good: your god hears your cry.', 'ถือว่าดี เทพเจ้าได้ยินที่เราขอ')],
      calm: { en: 'If you need help with something, now is a fine time to ask someone.', th: 'ถ้ามีเรื่องอยากให้ช่วย ลองบอกใครสักคนดู' },
      sources: from('britishMuseum').sources,
    },
  ],
} satisfies Partial<WorldDreams>
