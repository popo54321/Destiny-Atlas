// Benin and Egypt (J102). Evidence: docs/world-2026/sections/places.md, and the pages below, opened on
// 22 December 2026. Vodun is a living religion: no dolls, no "voodoo" jokes, and the part of the forest kept for
// its own people is told as closed. The scarab's custom is modern and is told so.
import { b } from '../sources.ts'
import type { WorldPlaces } from '../world.ts'

export default {
  places: [
    {
      id: 'kpasse-forest-ouidah',
      names: { en: 'The iroko tree in Kpassè’s sacred forest', th: 'ต้นอิโรโกในป่าศักดิ์สิทธิ์ของกษัตริย์กปาเซ เบนิน', local: [{ lang: b('French', 'ฝรั่งเศส'), text: 'Forêt sacrée de Kpassè' }] },
      search: ['kpasse', 'sacred forest', 'ouidah', 'vodun', 'ป่าศักดิ์สิทธิ์', 'วีดาห์', 'วูดู'],
      kind: 'sacred-nature',
      country: 'benin',
      origins: ['hueda'],
      region: b('Ouidah, southern Benin', 'เมืองวีดาห์ ทางใต้ของเบนิน'),
      deity: b('King Kpassè, who founded the town. People who keep the Vodun religion hold that he turned into this tree.', 'กษัตริย์กปาเซผู้ก่อตั้งเมือง คนที่นับถือศาสนาโวดุนเชื่อว่าพระองค์กลายเป็นต้นไม้ต้นนี้'),
      askFor: ['anything'],
      why: b('Guides tell visitors that they may touch the tree and make a wish. With a kind heart and a small gift, it is said to come true.', 'ไกด์บอกว่าคนที่มาเยี่ยมจับต้นไม้แล้วขอพรได้ ถ้าคิดดีและมีของเล็กๆ น้อยๆ มาให้ เชื่อกันว่าจะสมหวัง'),
      howToPray: [b('Go in with the forest’s guide.', 'เข้าไปกับไกด์ของป่า'), b('At the iroko tree, put your hand on the trunk and ask for one good thing that harms nobody.', 'ที่ต้นอิโรโก วางมือบนลำต้น แล้วขอเรื่องดีๆ หนึ่งเรื่องที่ไม่ทำร้ายใคร')],
      offerings: [b('A small gift of money, as the guide suggests.', 'เงินเล็กน้อย ตามที่ไกด์แนะนำ')],
      etiquette: [b('Dress modestly and speak quietly. Priests pray at the tree every five days.', 'แต่งตัวสุภาพและพูดเบาๆ นักบวชมาสวดที่ต้นไม้ทุก 5 วัน'), b('Ask the guide before each photo.', 'ถามไกด์ก่อนถ่ายรูปทุกครั้ง')],
      dont: [b('Don’t go into the part kept for initiated members. Only some of the forest is open to visitors.', 'อย่าเข้าส่วนที่สงวนไว้ให้ผู้ผ่านพิธี ป่าเปิดให้คนนอกเข้าได้แค่บางส่วน'), b('Don’t joke about Vodun. It is people’s religion.', 'อย่าล้อเล่นเรื่องโวดุน เพราะเป็นศาสนาที่มีคนนับถือจริง')],
      visitNote: b('Look up the travel advice for Benin first.', 'ดูประกาศเรื่องการเดินทางไปเบนินก่อน'),
      sources: [
        { title: 'A forest full of voodoo deities', by: 'Silver Travel Advisor', year: 2024, url: 'https://silvertraveladvisor.com/?p=95016' },
        { title: 'Things to do in Ouidah', by: 'Laure Wanders', url: 'https://www.laurewanders.com/things-to-do-in-ouidah/' },
        { title: 'Tourism in Ouidah: a practical guide', by: 'Government of Benin', url: 'https://benin.bj/en/news/tourism-in-ouidah-a-practical-guide-to-exploring-the-historic-city' },
      ],
    },
    {
      id: 'karnak-scarab',
      names: { en: 'The giant scarab of Karnak', th: 'แมลงสคารับยักษ์ วิหารคาร์นัก อียิปต์' },
      search: ['scarab', 'karnak', 'luxor', 'แมลงสคารับ', 'สคารับ', 'คาร์นัก', 'ลักซอร์'],
      kind: 'folk-spot',
      country: 'egypt',
      origins: ['egyptian'],
      region: b('Karnak Temple, Luxor', 'วิหารคาร์นัก เมืองลักซอร์'),
      deity: b('A stone beetle over 3,000 years old. In ancient Egypt it stood for the rising sun and for starting again. The walk round it is a modern custom.', 'แมลงหินอายุกว่า 3,000 ปี ชาวอียิปต์โบราณให้หมายถึงพระอาทิตย์ขึ้นและการเริ่มใหม่ ส่วนการเดินวนขอพรเพิ่งมีในสมัยนี้'),
      askFor: ['love', 'luck', 'anything'],
      why: b('Visitors walk round the stone beetle seven times for love, luck or a wish of their own.', 'คนมาเดินวนรอบแมลงหินเพื่อขอความรักหรือขอโชค เดินให้ครบ 7 รอบ จะขอเรื่องอื่นก็ได้'),
      howToPray: [b('Walk round it seven times and keep your wish in mind.', 'เดินวน 7 รอบ ระหว่างเดินให้นึกถึงเรื่องที่ขอ')],
      offerings: [],
      etiquette: [b('Take water and a hat: there is little shade.', 'พกน้ำและหมวกไปด้วย เพราะแทบไม่มีร่ม')],
      dont: [b('Don’t touch or climb the statue.', 'อย่าจับหรือปีนรูปสลัก')],
      hours: b('Every day 6:00–17:00.', 'ทุกวัน 06:00–17:00 น.'),
      fee: b('600 Egyptian pounds for visitors from abroad (price seen in December 2026).', 'คนต่างชาติ 600 ปอนด์อียิปต์ (ราคาเมื่อธันวาคม 2569)'),
      getThere: b('Inside Karnak Temple, beside the Sacred Lake.', 'อยู่ในวิหารคาร์นัก ข้างสระน้ำศักดิ์สิทธิ์'),
      visitNote: b('Look up the travel advice for Egypt first.', 'ดูประกาศเรื่องการเดินทางไปอียิปต์ก่อน'),
      sources: [
        { title: 'Colossal Khepri', by: 'Egypt Museum', url: 'https://egypt-museum.com/colossal-khepri/' },
        { title: 'The Sacred Lake of Karnak', by: 'Explore Luxor', year: 2026, url: 'https://exploreluxor.org/the-sacred-lake-of-karnak' },
        { title: 'Karnak', by: 'Ministry of Tourism and Antiquities, Egypt', url: 'https://egymonuments.gov.eg/en/archaeological-sites/karnak' },
      ],
    },
  ],
} satisfies Partial<WorldPlaces>
