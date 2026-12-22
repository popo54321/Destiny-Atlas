// Stones with an old belief outside Asia that a text or a museum shows (J103, docs/world-2026/sections/charms.md
// parts 5 and 6). Kunz, Budge and Pliny were opened and read on 22 December 2026; where a line comes from an
// older book it is as Kunz quotes it. The old books also promise cures. None is printed. The bracelet maker
// doesn't use these: its stones are the ones in ../data.ts.
import { wiki } from '../charmSources.ts'
import { b, LINE, SRC } from '../sources.ts'
import type { WorldCharms } from '../world.ts'

export default {
  stones: [
    {
      id: 'agate',
      names: { en: 'Agate', th: 'อาเกต (โมรา)' },
      origins: ['ancient-greek', 'iranian'],
      colours: ['brown', 'grey', 'white', 'red', 'green'],
      wishes: ['work', 'love', 'protection'],
      saidToHelp: b(
        'An old Greek poem about stones says that whoever wears agate will win people over and come home with what they asked for. In Iran people carry it against envious looks. Farmers once tied moss agate, which looks as if it has little trees inside, to their oxen for a good harvest.',
        'บทกวีกรีกเก่าเรื่องหินเล่าว่าใครใส่อาเกตจะพูดโน้มน้าวคนได้ และได้สิ่งที่ขอกลับบ้าน คนอิหร่านพกไว้กันสายตาอิจฉา ส่วนชาวนาสมัยก่อนผูกมอสอาเกตซึ่งมีลายเหมือนต้นไม้เล็กๆ ไว้กับวัว ขอให้เก็บเกี่ยวได้มาก',
      ),
      whatItIs: b('Quartz in fine bands, or with patterns like moss. Hard: 6.5 to 7 out of 10.', 'ควอตซ์ที่มีลายเป็นแถบละเอียดหรือลายเหมือนมอส แข็ง 6.5 ถึง 7 จาก 10'),
      wear: [LINE.beads],
      care: [LINE.soapy],
      caution: b('Bright pink, blue or purple agate is nearly always dyed. That is fine if the seller says so.', 'อาเกตสีชมพู น้ำเงิน หรือม่วงสดๆ เกือบทั้งหมดย้อมสี ถ้าคนขายบอกตรงๆ ก็ซื้อได้'),
      search: ['moss agate', 'eye agate', 'banded', 'iran', 'greece', 'โมรา', 'หินโมรา', 'มอสอาเกต', 'หินอาเกต', 'อิหร่าน', 'กรีก'],
      sources: [SRC.kunz, SRC.budge, { title: 'Čašm-zaḵm (the evil eye)', by: 'Encyclopaedia Iranica', url: 'https://www.iranicaonline.org/articles/casm-zakm' }, wiki('Agate', 'Agate')],
    },
    {
      id: 'jasper',
      names: { en: 'Jasper', th: 'แจสเปอร์' },
      origins: ['ancient-greek', 'ancient-egyptian'],
      colours: ['red', 'brown', 'yellow', 'green'],
      wishes: ['protection', 'luck'],
      saidToHelp: b(
        'The Greek poem on stones gives green jasper to farmers: the gods hear the wearer and send rain to a dry field. Egyptians cut red jasper into the knot of the goddess Isis and wore it to be under her care.',
        'บทกวีกรีกเรื่องหินให้ชาวนาใส่แจสเปอร์สีเขียว เทพเจ้าจะฟังคำขอและส่งฝนลงนาแล้ง ส่วนชาวอียิปต์โบราณแกะแจสเปอร์สีแดงเป็นปมของเทพีไอซิส ใส่ให้พระนางคุ้มครอง',
      ),
      whatItIs: b('A solid, opaque quartz coloured by other minerals. Hard: 6.5 to 7 out of 10.', 'ควอตซ์เนื้อทึบ สีต่างๆ มาจากแร่ที่ปนอยู่ แข็ง 6.5 ถึง 7 จาก 10'),
      wear: [LINE.beads],
      care: [LINE.soapy],
      search: ['red jasper', 'egypt', 'rain', 'isis', 'หินแจสเปอร์', 'อียิปต์', 'ขอฝน'],
      sources: [SRC.kunz, SRC.budge, wiki('Jasper', 'Jasper')],
    },
    {
      id: 'bloodstone',
      names: { en: 'Bloodstone (heliotrope)', th: 'บลัดสโตน' },
      origins: ['ancient-greek'],
      colours: ['green', 'red'],
      wishes: ['work', 'protection'],
      saidToHelp: b(
        'A Greek papyrus from Egypt says that whatever its wearer says will be believed, and that every door will open. Another old book adds respect and safety from being cheated. Some claimed it made you invisible, and the Roman writer Pliny laughed at that.',
        'กระดาษปาปิรุสภาษากรีกที่พบในอียิปต์บอกว่า ใครใส่หินนี้ พูดอะไรคนก็เชื่อ และทุกประตูจะเปิดให้ หนังสือเก่าอีกเล่มว่าทำให้คนนับถือและไม่ถูกหลอก บางคนถึงกับบอกว่าใส่แล้วหายตัวได้ เรื่องนี้พลินี นักเขียนชาวโรมัน หัวเราะเยาะไว้แล้ว',
      ),
      whatItIs: b('Dark green quartz with red spots of iron. Hard: 6.5 to 7 out of 10.', 'ควอตซ์สีเขียวเข้มมีจุดแดงจากแร่เหล็ก แข็ง 6.5 ถึง 7 จาก 10'),
      wear: [LINE.beads],
      care: [LINE.soapy],
      search: ['heliotrope', 'green stone', 'red spots', 'greece', 'interview', 'หินเลือด', 'เฮลิโอโทรป', 'หินสีเขียว', 'สัมภาษณ์งาน'],
      sources: [SRC.kunz, SRC.pliny37, wiki('Heliotrope (mineral)', 'Heliotrope_(mineral)')],
    },
    {
      id: 'jet',
      names: { en: 'Jet', th: 'เจ็ต' },
      origins: ['spanish', 'italian', 'sardinian'],
      colours: ['black'],
      wishes: ['protection'],
      saidToHelp: b(
        'Black, light and warm in the hand. Spaniards carved it into little fists, and Italians into beetles, to turn envious looks away.',
        'สีดำ เบา และจับแล้วไม่เย็นมือ คนสเปนแกะเป็นกำปั้นเล็กๆ คนอิตาลีแกะเป็นแมลงปีกแข็ง ใช้กันสายตาอิจฉา',
      ),
      whatItIs: b('Wood from ancient trees that turned to a kind of coal over some 180 million years. Soft: 2.5 to 4 out of 10.', 'ไม้จากต้นไม้โบราณที่กลายเป็นถ่านหินชนิดหนึ่ง ใช้เวลาราว 180 ล้านปี เนื้ออ่อน 2.5 ถึง 4 จาก 10'),
      wear: [b('As a pendant or earrings. Harder beads beside it would scratch it.', 'ทำเป็นจี้หรือต่างหู ถ้าร้อยติดกับหินที่แข็งกว่าจะเป็นรอย')],
      care: [LINE.wipeDry, LINE.storeApart, LINE.noHeat],
      caution: b('Much old “jet” is black glass. Glass feels cold and heavy.', 'ที่ขายว่าเจ็ตหลายชิ้นเป็นแก้วสีดำ แก้วจะเย็นและหนักกว่า'),
      search: ['black stone', 'whitby', 'spain', 'evil eye', 'fossil wood', 'หินดำ', 'หินสีดำ', 'ไม้กลายเป็นหิน', 'สเปน', 'สายตาอิจฉา'],
      sources: [SRC.budge, { title: 'Higa amulet in jet, Córdoba, 1865 to 1870', by: 'Victoria and Albert Museum', url: 'https://collections.vam.ac.uk/item/O383272/amulet-unknown' }, wiki('Jet (gemstone)', 'Jet_(gemstone)')],
    },
  ],
} satisfies Partial<WorldCharms>
