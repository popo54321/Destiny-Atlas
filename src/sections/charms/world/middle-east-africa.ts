// Charms of Armenia, Iraq, ancient Egypt and the Tuareg (J103, docs/world-2026/sections/charms.md and
// gaps/charms-signs-dreams.md). Each source was opened and read on 22 December 2026. Lines that no source
// gives (what to buy, how to stay safe) are ours. Writing is left off every one: pieces with holy words are
// not for this app.
import { CLINE, local, wiki } from '../charmSources.ts'
import { b } from '../sources.ts'
import type { WorldCharms } from '../world.ts'

const NEW_NOT_OLD = b('Buy a new one. A real ancient piece may have been dug up illegally, and most “ancient” ones sold to visitors are new anyway.', 'ซื้อของทำใหม่ก็พอ ของโบราณแท้อาจถูกลักลอบขุดมา ส่วนที่คนขายบอกนักท่องเที่ยวว่าโบราณมักเป็นของใหม่')

export default {
  charms: [
    {
      id: 'daghdghan',
      names: { en: 'Carved wood charm (Daghdghan)', th: 'เครื่องรางไม้อาร์เมเนีย', local: [local(b('Armenian', 'อาร์เมเนีย'))('դաղդղան')] },
      origins: ['armenian'],
      uses: ['protection'],
      kept: 'home',
      what: b('A palm-sized piece of carved wood, most often a crescent or a triangle.', 'ไม้แกะสลักขนาดราวฝ่ามือ มักเป็นรูปจันทร์เสี้ยวหรือสามเหลี่ยม'),
      meaning: b('It guards the house, the cattle and the stored grain against envious looks and bad spirits.', 'ช่วยดูแลบ้าน วัวควาย และข้าวที่เก็บไว้ ให้พ้นจากสายตาอิจฉาและสิ่งไม่ดี'),
      place: [b('Where everyone who comes in can see it.', 'แขวนไว้ในบ้านตรงที่คนเข้ามาแล้วเห็น')],
      firstUse: [b('The carver does his part first: he works in silence, or with only kind words in his mind, so that nothing bad gets into the wood.', 'ช่างต้องแกะเงียบๆ หรือคิดแต่คำอวยพรขณะแกะ จะได้ไม่มีเรื่องไม่ดีติดเข้าไปในเนื้อไม้ คนรับไปแขวนได้เลย')],
      care: [b('Dust it, and keep it out of the damp.', 'ปัดฝุ่น และอย่าให้ชื้น')],
      taboos: [],
      buying: [b('Woodcarvers sell them in the markets of Yerevan, the capital.', 'ช่างแกะไม้วางขายในตลาดที่เยเรวาน เมืองหลวงของอาร์เมเนีย')],
      search: ['armenia', 'wood', 'crescent', 'triangle', 'evil eye', 'อาร์เมเนีย', 'ไม้แกะ', 'จันทร์เสี้ยว', 'สายตาอิจฉา'],
      sources: [
        { title: 'Armenian amulets', by: 'ArmGeo, Armenia', url: 'https://www.armgeo.am/en/armenian-amulets/' },
        { title: 'The Heart and Soul of Armenia Lives in a Slab of Wood', by: 'NPR, with the woodcarver Vahagn Amiryan', year: 2018, url: 'https://www.wwno.org/2018-07-14/the-heart-and-soul-of-armenia-lives-in-a-slab-of-wood' },
      ],
    },
    {
      id: 'seven-eyes',
      names: { en: 'Seven Eyes disc (Saba uyun)', th: 'แผ่นเจ็ดตาสีฟ้า', local: [local(b('Arabic', 'อาหรับ'))('سبع عيون')] },
      origins: ['iraqi'],
      uses: ['protection'],
      kept: 'both',
      what: b('A round disc, glazed bright blue, with seven holes. It is common in Iraq, and in Syria and Jordan too.', 'แผ่นกลมเคลือบสีฟ้าสด เจาะ 7 รู พบมากในอิรัก และมีในซีเรียกับจอร์แดนด้วย'),
      meaning: b('Seven eyes watch for envy. An Iraqi man whose family makes them says that blue also calms the mind, like looking at the sea.', 'เจ็ดตาคอยกันความอิจฉา คนอิรักที่บ้านทำแผ่นนี้ขายเล่าว่าสีฟ้ายังทำให้ใจสงบ เหมือนได้มองทะเล'),
      place: [b('A big one on the wall by the door, a small one on a chain or key ring.', 'แผ่นใหญ่แขวนผนังใกล้ประตู แผ่นเล็กใส่สร้อยหรือพวงกุญแจ')],
      firstUse: [CLINE.noRite],
      care: [b('Glazed ones chip, so hang them firmly.', 'แบบเคลือบบิ่นง่าย แขวนให้แน่น')],
      taboos: [],
      buying: [b('In Iraq they cost a dollar or two. Newer ones are enamel or plastic. Nobody is sure how old the design is, so don’t pay an antique price.', 'ที่อิรักขายกันราว 1 ถึง 2 ดอลลาร์ แบบใหม่มีทั้งเคลือบและพลาสติก ไม่มีใครแน่ใจว่าลายนี้เก่าแค่ไหน อย่าจ่ายราคาของโบราณ')],
      search: ['iraq', 'syria', 'jordan', 'blue disc', 'evil eye', 'seven', 'อิรัก', 'ซีเรีย', 'จอร์แดน', 'เจ็ดตา', '7 ตา', 'สายตาอิจฉา'],
      sources: [
        { title: '“Seven Eyes” amulets', by: 'Dr Sigrid van Roode, Bedouin Silver', year: 2025, url: 'https://bedouinsilver.com/seven-eyes-saba-uyun/' },
        { title: 'Inside an Iraqi workshop for traditional talismans', by: 'Reuters', year: 2021, url: 'https://news.yahoo.com/inside-iraqi-workshop-traditional-talismans-174604671.html' },
      ],
    },
    {
      id: 'scarab',
      names: { en: 'Scarab beetle, ancient Egypt', th: 'แมลงสคารับอียิปต์โบราณ' },
      origins: ['ancient-egyptian'],
      uses: ['protection', 'luck'],
      kept: 'worn',
      what: b('A small stone or glazed beetle, flat underneath with a name or a pattern.', 'แมลงปีกแข็งตัวเล็กทำจากหินหรือเซรามิกเคลือบ ใต้ท้องเรียบ สลักชื่อหรือลวดลาย'),
      meaning: b('Egyptians watched a beetle roll its ball along the ground and thought of the Sun coming up each day. They wore one for protection and good things to come.', 'ชาวอียิปต์โบราณเห็นแมลงกลิ้งก้อนกลมไปตามพื้น แล้วนึกถึงดวงอาทิตย์ที่ขึ้นใหม่ทุกเช้า จึงพกไว้คุ้มครองและขอให้เจอแต่เรื่องดี'),
      place: [b('On a cord, a ring or a bracelet, as they wore it.', 'ร้อยเชือก ทำแหวน หรือทำกำไล แบบที่คนสมัยนั้นใส่')],
      firstUse: [b('No ceremony. Many people start wearing one when they begin something new.', 'ไม่ต้องทำพิธี จะเริ่มใส่ตอนเริ่มเรื่องใหม่ในชีวิตก็เหมาะ')],
      care: [b('Glazed ones chip, so take it off for housework.', 'แบบเคลือบบิ่นง่าย ถอดก่อนทำงานบ้าน')],
      taboos: [],
      buying: [NEW_NOT_OLD],
      search: ['egypt', 'egyptian', 'beetle', 'scarab', 'khepri', 'sun', 'อียิปต์', 'แมลง', 'ด้วง', 'สคารับ', 'ดวงอาทิตย์'],
      sources: [
        { title: 'Sacred Scarab', by: 'McClung Museum, University of Tennessee', url: 'https://mcclungmuseum.utk.edu/1996/01/01/sacred-scarab/' },
      ],
    },
    {
      id: 'eye-of-horus',
      names: { en: 'Eye of Horus (Wedjat)', th: 'ดวงตาฮอรัส อียิปต์โบราณ' },
      origins: ['ancient-egyptian'],
      uses: ['protection'],
      kept: 'worn',
      what: b('A painted eye with a brow above it and a falcon’s markings below.', 'รูปดวงตามีคิ้วอยู่ข้างบน และมีลายแบบขนนกเหยี่ยวอยู่ข้างล่าง'),
      meaning: b('The eye of the god Horus, hurt in a fight and made whole again. Egyptians wore it to stay safe and whole for more than 2,000 years.', 'เป็นดวงตาของเทพฮอรัสที่เจ็บจากการต่อสู้แล้วกลับมาสมบูรณ์ ชาวอียิปต์โบราณใส่เพื่อให้ปลอดภัยมานานกว่า 2,000 ปี'),
      place: [b('At the neck or on a bracelet.', 'ห้อยคอหรือทำกำไล')],
      firstUse: [CLINE.noRite],
      care: [b('Wipe it with a soft cloth.', 'เช็ดด้วยผ้านุ่ม')],
      taboos: [],
      buying: [NEW_NOT_OLD],
      search: ['egypt', 'egyptian', 'eye', 'horus', 'falcon', 'อียิปต์', 'ฮอรัส', 'ดวงตา', 'เหยี่ยว'],
      sources: [
        { title: 'Wedjat eye amulet, carnelian', by: 'Victoria and Albert Museum', url: 'https://collections.vam.ac.uk/item/O1443468' },
        wiki('Eye of Horus', 'Eye_of_Horus'),
      ],
    },
    {
      id: 'agadez-pendant',
      names: { en: 'Agadez pendant (Teneghelt)', th: 'จี้เงินอากาเดซของชาวทัวเร็ก' },
      origins: ['tuareg'],
      uses: ['travel', 'protection', 'love'],
      kept: 'worn',
      what: b('A cast silver pendant from Niger with a ring at the top and pointed arms.', 'จี้เงินหล่อจากไนเจอร์ มีห่วงอยู่ข้างบนและมีแขนปลายแหลม'),
      meaning: b('One Tuareg father gave it to his son with the words “I give you the four directions of the world.” Some see the word for love in its shape. Ask most owners and they will say only that it has always been worn.', 'พ่อชาวทัวเร็กคนหนึ่งให้ลูกชายพร้อมคำพูดว่า "พ่อให้ทั้งสี่ทิศของโลกแก่ลูก" บางคนว่ารูปทรงมาจากตัวอักษรของคำว่ารัก แต่ถ้าถามคนที่ใส่ หลายคนตอบแค่ว่าใส่กันมานานแล้ว'),
      place: [b('On a cord at the neck.', 'ร้อยเชือกห้อยคอ')],
      firstUse: [b('Traditionally it is a gift, from a father to his son or from a groom to his bride.', 'ตามธรรมเนียมเป็นของขวัญ พ่อให้ลูกชาย หรือเจ้าบ่าวให้เจ้าสาว')],
      care: [b('Silver darkens. Rub it with a soft cloth.', 'เงินจะหมองลง ใช้ผ้านุ่มขัด')],
      taboos: [],
      buying: [b('Tuareg silversmiths make them to sell. Buy from one, or from a shop that names the smith, and ask whether it is silver.', 'ช่างเงินชาวทัวเร็กทำขายอยู่แล้ว ซื้อจากช่างหรือร้านที่บอกชื่อช่าง และถามด้วยว่าเป็นเงินแท้ไหม')],
      search: ['tuareg', 'niger', 'sahara', 'silver', 'desert', 'directions', 'ไนเจอร์', 'ซาฮารา', 'ทะเลทราย', 'ทูอาเร็ก', 'จี้เงิน', 'สี่ทิศ'],
      sources: [
        { title: 'La croix d’Agadez: Teneghelt', by: 'Ingall-Niger', url: 'https://www.ingall-niger.org/culturalite/les-bijoux/la-croix-d-agadez' },
        { title: 'Teneghelt or the Agadez cross', by: 'Terres Touareg', url: 'https://www.terres-touareg.com/en/teneghelt-or-the-agadez-cross/' },
        { title: 'Cross of Agadez, study collection', by: 'Kenyon College', url: 'https://digital.kenyon.edu/exhibit/arthistorystudycollection/africa/cross-of-agadez/' },
        wiki('Agadez Cross (quoting Dieterlen and Ligers, 1972)', 'Agadez_Cross'),
      ],
    },
  ],
} satisfies Partial<WorldCharms>
