// Charms of the Andes, Chile, Guatemala and Brazil (J103, docs/world-2026/sections/charms.md and
// gaps/charms-signs-dreams.md). Each source was opened and read on 22 December 2026. Lines that no source
// gives (what to buy, how to stay safe) are ours. No place or custom of the Church is named.
import { CLINE, local } from '../charmSources.ts'
import { b } from '../sources.ts'
import type { WorldCharms } from '../world.ts'

const es = local(b('Spanish', 'สเปน'))

export default {
  charms: [
    {
      id: 'pucara-bulls',
      names: { en: 'Two bulls on the roof (Toritos de Pucará)', th: 'วัวดินเผาคู่บนหลังคา (ปูการา)', local: [es('Toritos de Pucará')] },
      origins: ['peruvian'],
      uses: ['protection', 'luck', 'money'],
      kept: 'home',
      what: b('A pair of small pottery bulls from Puno, in the highlands of Peru.', 'วัวดินเผาตัวเล็ก 1 คู่ จากแคว้นปูโนบนที่ราบสูงของเปรู'),
      meaning: b('They look after the house and bring its people enough of everything. There are two because Andean belief likes things in pairs that complete each other.', 'ช่วยดูแลบ้านและให้คนในบ้านมีกินมีใช้ ตั้งเป็นคู่เพราะความเชื่อแถบแอนดีสถือว่าของคู่กันเติมเต็มกัน'),
      place: [b('In Peru, on the roof or over the door. In a flat, on a shelf facing the door.', 'ที่เปรูวางบนหลังคาหรือเหนือประตู ถ้าอยู่คอนโดวางบนชั้นที่หันไปทางประตู')],
      firstUse: [CLINE.noRite],
      care: [b('They are fired clay, so set them where nothing knocks them.', 'เป็นดินเผา วางในที่ที่ไม่มีอะไรมาชน')],
      taboos: [b('Keep the two together.', 'อย่าแยกคู่')],
      safety: [b('Nothing heavy over a door or on a balcony rail.', 'อย่าวางของหนักเหนือประตูหรือบนราวระเบียง')],
      buying: [b('Potters in Puno make them, and Peru has a day for them, 18 March. Bulls came with the Spanish in the 1500s, so an “Inca” bull is a seller’s story.', 'ช่างปั้นในปูโนทำขาย เปรูมีวันของวัวคู่นี้ด้วยคือ 18 มีนาคม วัวมากับชาวสเปนราว 500 ปีก่อน ใครขายว่าเป็นวัวอินคาแปลว่าแต่งเรื่องเอง')],
      search: ['peru', 'bull', 'bulls', 'andes', 'pottery', 'roof', 'เปรู', 'วัว', 'แอนดีส', 'หลังคา', 'ดินเผา'],
      sources: [
        { title: 'Puno celebró el Día Nacional del Torito de Pucará', by: 'Ministry of Culture of Peru', year: 2026, url: 'https://www.gob.pe/institucion/cultura/noticias/1369029-puno-celebro-el-dia-nacional-del-torito-de-pucara-con-danzas-y-feria-artesanal' },
        { title: 'Torito de Pucará: ¿por qué la tradicional cerámica es un amuleto de protección y abundancia?', by: 'La República', year: 2022, url: 'https://larepublica.pe/datos-lr/respuestas/2022/09/18/torito-de-pucara-por-que-la-tradicional-ceramica-es-un-amuleto-de-proteccion-y-abundancia-simbologia-atmp' },
        { title: 'Toritos de Pucará: symbols of protection and prosperity', by: 'Peru Travel', year: 2026, url: 'https://www.peru.travel/en/masperu/toritos-de-pucara-simbols-protection-prosperity' },
      ],
    },
    {
      id: 'alasita-miniatures',
      names: { en: 'Tiny versions of a wish (Alasita)', th: 'ของจิ๋วขอพรโบลิเวีย (อาลาซิตา)', local: [es('Alasita')] },
      origins: ['bolivian', 'aymara'],
      uses: ['money', 'luck'],
      kept: 'home',
      what: b('A miniature of what you hope for, such as food, things for the house or a bundle of banknotes.', 'ของจำลองชิ้นจิ๋วของสิ่งที่อยากได้ เช่น อาหาร ของใช้ในบ้าน หรือปึกธนบัตร'),
      meaning: b('In La Paz people buy one at a fair that starts on 24 January, hoping to have the real thing within the year. The miniatures belong with Ekeko, the city’s kindly god of plenty.', 'ที่เมืองลาปาซ คนซื้อของจิ๋วในงานที่เริ่มวันที่ 24 มกราคม ขอให้ได้ของจริงภายในปีนั้น ของจิ๋วนี้คู่กับเอเกโก เทพเจ้าใจดีผู้ให้ความอุดมสมบูรณ์ของเมือง'),
      place: [b('Somewhere good at home, not in a corner.', 'วางในที่ดีๆ ของบ้าน อย่าซุกไว้ตามมุม')],
      firstUse: [b('At the fair, an Andean ritualist blesses it. It works best as a gift: buy one for someone else.', 'ที่งานมีผู้ทำพิธีแบบแอนดีสอวยพรให้ คนนิยมซื้อให้กันมากกว่าซื้อให้ตัวเอง')],
      care: [b('Keep it until the wish comes true, or until next January.', 'เก็บไว้จนได้ตามที่ขอ หรือจนถึงเดือนมกราคมปีถัดไป')],
      taboos: [],
      search: ['bolivia', 'ekeko', 'miniature', 'wish', 'tiny', 'โบลิเวีย', 'เอเกโก', 'ของจิ๋ว', 'ขอพร'],
      sources: [
        { title: 'Ritual journeys in La Paz during Alasita', by: 'UNESCO', year: 2017, url: 'https://ich.unesco.org/en/RL/ritual-journeys-in-la-paz-during-alasita-01182' },
        { title: 'Ekeko', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Ekeko' },
      ],
    },
    {
      id: 'chanchito',
      names: { en: 'Three-legged clay pig (Chanchito)', th: 'หมูดินเผาสามขาชิลี', local: [es('chanchito de tres patas')] },
      origins: ['chilean'],
      uses: ['luck', 'love', 'money'],
      kept: 'home',
      what: b('A little brown clay pig on three legs, often a money box.', 'หมูดินเผาสีน้ำตาลตัวเล็ก มี 3 ขา หลายตัวเป็นกระปุกออมสิน'),
      meaning: b('In the story nobody wanted a piglet born with three legs. It dug in the ground and found treasure, and after that everyone wanted one. The three legs are said to be love, health and money.', 'เรื่องเล่าว่ามีลูกหมูเกิดมา 3 ขา ไม่มีใครซื้อ วันหนึ่งมันขุดดินไปเจอสมบัติ จากนั้นทุกคนก็อยากได้หมูสามขา ว่ากันว่า 3 ขาคือความรัก สุขภาพ และเงิน'),
      place: [b('On a kitchen shelf or by the till.', 'วางบนชั้นในครัวหรือข้างเครื่องคิดเงิน')],
      firstUse: [b('Give one to a friend.', 'ซื้อให้เพื่อนเป็นของขวัญ')],
      care: [b('Wipe it with a dry cloth. Plain clay soaks up water.', 'เช็ดด้วยผ้าแห้ง ดินเผาดูดน้ำ')],
      taboos: [],
      buying: [b('The potters’ villages are Quinchamalí and Pomaire. Handmade ones are a little uneven.', 'หมู่บ้านช่างปั้นคือกินชามาลีกับโปไมเร แบบปั้นมือจะเบี้ยวนิดๆ')],
      search: ['chile', 'pig', 'piglet', 'piggy bank', 'pottery', 'pomaire', 'ชิลี', 'หมู', 'กระปุกออมสิน', 'ดินเผา', 'สามขา'],
      sources: [
        { title: 'Chanchito de greda de Pomaire es destacado en serie coreana', by: 'Canal 13, Chile (the story told by the potter Corina Carrasco)', year: 2025, url: 'https://www.13.cl/c/programas/espacio-13c/chanchito-de-greda-de-pomaire-es-destacado-en-serie-coreana' },
        { title: '¿Por qué los chanchitos de Pomaire tienen solo 3 patas?', by: 'Diario UNO', year: 2025, url: 'https://www.diariouno.com.ar/sociedad/por-que-los-chanchitos-pomaire-tienen-solo-3-patas-n1417599' },
      ],
    },
    {
      id: 'worry-dolls',
      names: { en: 'Worry dolls (Quitapenas)', th: 'ตุ๊กตาฝากกังวลกัวเตมาลา', local: [es('muñecas quitapenas')] },
      origins: ['maya'],
      uses: ['calm'],
      kept: 'home',
      what: b('Tiny dolls of wire and scraps of cloth in Maya dress, often six in a box.', 'ตุ๊กตาจิ๋วทำจากลวดกับเศษผ้า แต่งชุดแบบชาวมายา มักขายกล่องละ 6 ตัว'),
      meaning: b('Tell one doll one worry before you sleep. It does the worrying while you rest.', 'ก่อนนอนเล่าเรื่องกังวลให้ตุ๊กตาฟังตัวละเรื่อง แล้วให้ตุ๊กตากังวลแทนคืนหนึ่ง'),
      place: [b('Under your pillow for the night.', 'สอดไว้ใต้หมอนตอนนอน')],
      firstUse: [b('One worry to a doll, in a whisper. The custom says not to tell anyone else what you told it.', 'กระซิบตัวละเรื่องเดียว ตามธรรมเนียมจะไม่บอกคนอื่นว่าฝากเรื่องอะไรไว้')],
      care: [b('Put them back in the box in the morning.', 'ตอนเช้าเก็บใส่กล่อง')],
      taboos: [],
      safety: [b('Small parts and wire: not for a small child’s bed.', 'มีลวดและชิ้นส่วนเล็ก อย่าให้เด็กเล็กเอาเข้านอน'), b('If a worry stays for weeks, tell a person too.', 'ถ้าเรื่องนั้นค้างอยู่หลายสัปดาห์ เล่าให้คนฟังด้วย')],
      buying: [b('Families in Guatemala make them by hand and many shops sell factory copies. Look for a seller that names the makers.', 'หลายครอบครัวในกัวเตมาลาทำมือขาย แต่ของโรงงานก็มีมาก เลือกร้านที่บอกว่าใครเป็นคนทำ')],
      search: ['guatemala', 'trouble dolls', 'doll', 'dolls', 'anxiety', 'sleep', 'กัวเตมาลา', 'ตุ๊กตา', 'นอนไม่หลับ', 'คิดมาก'],
      sources: [
        { title: 'Muñecas quitapenas: historia, tradición y origen maya', by: 'Publinews Guatemala', year: 2026, url: 'https://www.publinews.gt/turismo/2026/11/13/munecas-quitapenas-historia-tradicion-y-origen-maya/' },
        { title: 'Worry doll', by: 'Wikipedia', url: 'https://en.wikipedia.org/wiki/Worry_doll' },
      ],
    },
    {
      id: 'balangandas',
      names: { en: 'Bunch of silver charms (Balangandãs)', th: 'พวงจี้เงินแห่งบาเยีย (บาลังกันดัน)', local: [local(b('Portuguese', 'โปรตุเกส'))('penca de balangandãs')] },
      origins: ['brazilian'],
      uses: ['protection', 'luck'],
      kept: 'worn',
      what: b('Silver charms, such as fruit, animals and coins, hung together on one big clasp.', 'จี้เงินรูปต่างๆ เช่น ผลไม้ สัตว์ และเหรียญ ร้อยรวมกันบนตะขออันใหญ่'),
      meaning: b('In the 1700s and 1800s, Black women in Bahia, many of them enslaved, bought the pieces one at a time with money they had earned. A full bunch was protection, savings and the hope of buying their freedom.', 'เมื่อราว 200 ถึง 300 ปีก่อน ผู้หญิงผิวดำในรัฐบาเยีย หลายคนเป็นทาส เก็บเงินที่หามาได้ซื้อจี้ทีละชิ้น พวงที่เต็มเป็นทั้งเครื่องคุ้มครอง เงินเก็บ และความหวังจะไถ่ตัวเป็นอิสระ'),
      place: [b('Most charms were hidden under clothes. This one was made to be seen.', 'เครื่องรางส่วนใหญ่สมัยนั้นซ่อนไว้ใต้เสื้อผ้า แต่พวงนี้ทำมาให้คนเห็น')],
      firstUse: [b('Each woman chose every charm for a reason of her own.', 'แต่ละคนเลือกจี้ทุกชิ้นด้วยเหตุผลของตัวเอง')],
      care: [b('Old ones are in the museums of Bahia, where you can see them.', 'ของเก่าอยู่ในพิพิธภัณฑ์ที่บาเยีย ไปชมได้')],
      taboos: [],
      buying: [b('Small copies are sold as souvenirs. If you want one, buy from a Black jeweller in Salvador, and know its story. Some bunches are still sacred objects in Afro-Brazilian houses of worship, and those are not for sale.', 'มีแบบจำลองชิ้นเล็กขายเป็นของฝาก ถ้าอยากได้ให้ซื้อจากช่างผิวดำในเมืองซัลวาดอร์และรู้เรื่องราวไว้ด้วย บางพวงยังเป็นของศักดิ์สิทธิ์ในศาสนาของชาวบราซิลเชื้อสายแอฟริกัน พวงแบบนั้นไม่ได้มีไว้ขาย')],
      search: ['brazil', 'bahia', 'silver', 'freedom', 'บราซิล', 'บาเยีย', 'จี้เงิน', 'อิสระ'],
      sources: [{ title: 'Balangandã, a jóia baiana que representava a sede por liberdade', by: 'Alma Preta, Brazil', url: 'https://almapreta.com.br/?p=2706' }],
    },
  ],
} satisfies Partial<WorldCharms>
