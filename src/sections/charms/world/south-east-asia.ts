// Charms of Burma, Bali and Vietnam (J103, docs/world-2026/sections/charms.md). Each source was opened
// and read on 22 December 2026. Lines that no source gives (what to buy, how to stay safe) are ours.
import { CLINE, local } from '../charmSources.ts'
import { b } from '../sources.ts'
import type { WorldCharms } from '../world.ts'

const my = local(b('Burmese', 'พม่า'))
const SILVERKRIS = { title: 'The future of traditional toys in Myanmar', by: 'SilverKris, Singapore Airlines', url: 'https://silverkris.singaporeair.com/inspiration/arts-culture/heritage/future-traditional-toys-myanmar/' }

export default {
  charms: [
    {
      id: 'pyit-taing-htaung',
      names: { en: 'The doll that always gets up (Pyit taing htaung)', th: 'ตุ๊กตาล้มลุกพม่า', local: [my('ပစ်တိုင်းထောင်')] },
      origins: ['burmese'],
      uses: ['luck', 'work', 'calm'],
      kept: 'home',
      what: b('An egg-shaped paper doll with a smile and clay in its base. Knock it over and it stands up again.', 'ตุ๊กตากระดาษทรงไข่หน้ายิ้ม ถ่วงดินไว้ที่ก้น ผลักล้มแล้วลุกขึ้นมาเอง'),
      meaning: b('In Burma it stands for getting back on your feet, however hard life knocks you.', 'คนพม่าใช้แทนใจที่ล้มแล้วลุกได้ ไม่ว่าจะเจอเรื่องหนักแค่ไหน'),
      place: [b('On your desk, where you can give it a push on a bad day.', 'วางบนโต๊ะทำงาน วันไหนเหนื่อยก็ผลักดูสักที')],
      firstUse: [CLINE.noRite],
      care: [b('It is paper, so keep it dry.', 'ตัวตุ๊กตาเป็นกระดาษ อย่าให้โดนน้ำ')],
      taboos: [],
      buying: [b('Plastic ones have pushed the paper ones out. A handmade one shows its brush marks and weighs very little.', 'แบบพลาสติกมีขายมากกว่าแล้ว แบบทำมือจะเห็นรอยพู่กันและเบามาก')],
      search: ['doll', 'toy', 'roly poly', 'myanmar', 'resilience', 'ตุ๊กตา', 'ล้มลุก', 'เมียนมา', 'ให้กำลังใจ'],
      sources: [
        { title: 'pyit taing daung', by: 'Thailex', url: 'https://thailex.info/THAILEX/THAILEXENG/LEXICON/Lexicon%20-%20pyit%20taing%20daung.htm' },
        { title: 'Pyit Tine Htaung: The Spirit of Resilience', by: 'Parami University, Myanmar', url: 'https://pyittainghtaung-resilience.parami.edu.mm' },
        SILVERKRIS,
      ],
    },
    {
      id: 'zee-kwet',
      names: { en: 'Pair of golden owls (Zee kwet)', th: 'นกฮูกทองคู่พม่า', local: [my('ဇီးကွက်')] },
      origins: ['burmese'],
      uses: ['luck', 'money'],
      kept: 'home',
      what: b('Two round gold owls of papier-mâché, one male and one female.', 'นกฮูกกระดาษตัวกลมสีทอง 1 คู่ ตัวผู้กับตัวเมีย'),
      meaning: b('Kept in the house to bring the family luck and prosperity. Many Thais worry when they hear an owl. In Burma this one is good news.', 'คนพม่าตั้งไว้ในบ้านให้ครอบครัวมีโชคมีเงิน คนไทยหลายคนไม่สบายใจเวลาได้ยินเสียงนกฮูก แต่ที่พม่านกฮูกคู่นี้เป็นของมงคล'),
      place: [b('Side by side on a shelf. Don’t split them up.', 'ตั้งคู่กันบนชั้น อย่าแยกจากกัน')],
      firstUse: [CLINE.noRite],
      care: [b('Dust them with a dry brush. Paper and damp don’t mix.', 'ปัดฝุ่นด้วยแปรงแห้ง อย่าให้ชื้นเพราะเป็นกระดาษ')],
      taboos: [],
      buying: [b('They come in wood, lacquer and clay too. Stalls by Burmese pagodas sell them.', 'มีแบบไม้ เครื่องเขิน และดินเผาด้วย ขายกันตามร้านหน้าเจดีย์ในพม่า')],
      search: ['owl', 'owls', 'myanmar', 'golden owl', 'นกฮูก', 'นกเค้าแมว', 'เมียนมา'],
      sources: [{ title: 'zee kwet', by: 'Thailex', url: 'https://thailex.info/THAILEX/THAILEXENG/LEXICON/Lexicon%20-%20zee%20kwet.htm' }, SILVERKRIS],
    },
    {
      id: 'tridatu',
      names: { en: 'Three-colour thread (Tridatu)', th: 'ด้ายสามสีบาหลี (ตรีดาตู)', local: [local(b('Balinese', 'บาหลี'))('tridatu')] },
      origins: ['balinese'],
      uses: ['protection'],
      kept: 'worn',
      what: b('Red, white and black threads twisted into one bracelet.', 'ด้ายสีแดง ขาว และดำ ฟั่นเป็นกำไลเส้นเดียว'),
      meaning: b('The colours stand for Brahma, Shiva and Vishnu, the three great gods of Balinese Hindus. It protects the wearer and is a reminder of God.', 'สามสีแทนพระพรหม พระศิวะ และพระวิษณุของชาวฮินดูบาหลี ช่วยคุ้มครองคนใส่และเตือนใจให้นึกถึงเทพเจ้า'),
      place: [b('On the right wrist.', 'ผูกข้อมือขวา')],
      firstUse: [b('Some temples in Bali give one after prayers. It has been through a ceremony first.', 'บางวัดในบาหลีผูกให้หลังไหว้เสร็จ เป็นด้ายที่ผ่านพิธีมาแล้ว')],
      care: [b('Leave it on until it wears through and falls off by itself.', 'ใส่ไปเรื่อยๆ จนด้ายเปื่อยและหลุดเอง')],
      taboos: [b('Not on the left wrist, and people don’t take it off on purpose.', 'ไม่ผูกข้อมือซ้าย และไม่ตั้งใจถอดออก')],
      buying: [b('Balinese writers say visitors may wear one, with respect. Those in souvenir shops are only thread, so don’t pay more for a “blessed” one.', 'คนบาหลีเขียนไว้ว่านักท่องเที่ยวก็ใส่ได้ ขอให้ใส่ด้วยความเคารพ แบบในร้านของฝากเป็นด้ายธรรมดา อย่าจ่ายแพงเพราะคนขายบอกว่าผ่านพิธีแล้ว')],
      search: ['bali', 'thread', 'string', 'bracelet', 'indonesia', 'ด้าย', 'กำไล', 'ผูกข้อมือ', 'บาหลี', 'อินโดนีเซีย'],
      sources: [
        { title: 'Gelang Tridatu, Jimat Pelindungnya Orang Bali', by: 'detikBali', year: 2023, url: 'https://www.detik.com/bali/berita/d-6694162/gelang-tridatu-jimat-pelindungnya-orang-bali' },
        { title: 'Tridatu: The Colours of Bali’s Holy Trinity', by: 'NOW! Bali', url: 'https://www.nowbali.co.id/tridatu-the-colours-of-balis-holy-trinity/' },
      ],
    },
    {
      id: 'mulberry-bracelet',
      names: { en: 'Mulberry-twig bracelet (Vòng dâu tằm)', th: 'กำไลกิ่งหม่อนเวียดนาม', local: [local(b('Vietnamese', 'เวียดนาม'))('vòng dâu tằm')] },
      origins: ['vietnamese'],
      uses: ['protection', 'luck'],
      kept: 'worn',
      what: b('Short pieces of mulberry twig threaded on a string, sometimes with a small bell.', 'กิ่งหม่อนตัดเป็นท่อนสั้นๆ ร้อยเชือก บางเส้นมีกระดิ่งเล็กๆ'),
      meaning: b('Folk belief says mulberry wood keeps bad things away, so families give one to a child. Thirteen pieces are thought best. Adults wear one for luck.', 'เชื่อกันว่าไม้หม่อนกันสิ่งไม่ดีได้ ครอบครัวจึงทำให้เด็กใส่ นิยมร้อย 13 ท่อน ผู้ใหญ่ก็ใส่เอาโชค'),
      place: [b('On an adult’s wrist, or hung on a wall for a child.', 'ผู้ใหญ่ใส่ข้อมือ ถ้าทำให้เด็กเล็กให้แขวนผนังไว้แทน')],
      firstUse: [b('In the north of Vietnam people say it works best when the mother makes it herself.', 'ทางเหนือของเวียดนามว่าแม่ต้องเหลาและร้อยเองถึงจะดี')],
      care: [b('Keep it dry, and throw it out if it goes mouldy.', 'เก็บให้แห้ง ถ้าขึ้นราให้ทิ้ง')],
      taboos: [],
      safety: [b('Don’t put it on a baby or a small child. The pieces can come loose and choke, and a string round the neck is dangerous.', 'อย่าใส่ให้ทารกหรือเด็กเล็ก ท่อนไม้หลุดเข้าปากติดคอได้ และเชือกคล้องคออันตราย'), b('Sellers say that it helps a baby sleep or cures things. There is no proof of that.', 'คนขายบอกว่าช่วยให้เด็กหลับหรือรักษาโรคได้ เรื่องนี้ไม่มีหลักฐาน')],
      search: ['vietnam', 'bracelet', 'wood', 'child', 'baby', 'เวียดนาม', 'กำไล', 'ไม้หม่อน', 'เด็ก'],
      sources: [
        { title: 'Có nên đeo vòng dâu tằm cho trẻ theo quan niệm dân gian?', by: 'Sức khỏe+', year: 2016, url: 'https://suckhoecong.vn/tu-lam-vong-dau-tam-cho-con-theo-quan-niem-dan-gian-d42599.html' },
        { title: 'Ý nghĩa vòng dâu tằm', by: 'Hoàng Hà Mobile', url: 'https://hoanghamobile.com/tin-tuc/y-nghia-vong-dau-tam/' },
      ],
    },
  ],
} satisfies Partial<WorldCharms>
