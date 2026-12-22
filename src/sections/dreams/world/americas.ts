// What North America, Mexico, the Andes, Suriname and Hawaiʻi say of the dreams the app has (J104). One reading a
// people: the United States' joins several collections, and the text names the place. No
// line about a death, an illness or a race, though the old lists have many.
import type { OriginId } from '../../../systems/regions.ts'
import { from, type BookId } from '../../oldBooks.ts'
import type { WorldDreams } from '../world.ts'

const say = (dream: string, tradition: OriginId, books: BookId[], en: string, th: string) => ({ dream, tradition, ...from(...books), says: { en, th } })
const usa = (dream: string, books: BookId[], en: string, th: string) => say(dream, 'american', books, en, th)
const canada = (dream: string, en: string, th: string) => say(dream, 'canadian', ['bergen'], en, th)
const bolivia = (dream: string, en: string, th: string) => say(dream, 'bolivian', ['bolivia'], en, th)
const suriname = (dream: string, en: string, th: string) => say(dream, 'surinamese', ['suriname'], en, th)
const hawaii = (dream: string, en: string, th: string) => say(dream, 'native-hawaiian', ['hawaii'], en, th)

export default {
  readings: [
    usa('snake', ['kentucky'], 'Someone is against you. Kill the snake and you win.', 'มีคนไม่หวังดี ถ้าฆ่างูได้ เราจะชนะ'),
    usa('water', ['boston', 'kentucky', 'fogel'], 'Clear water is good luck, and the Pennsylvania Dutch add good news. Muddy water in Kentucky means your best friend is cross with you. In Boston, swimming with your head above water means that what you are trying to do goes well.', 'น้ำใสคือโชคดี ชาวเพนซิลเวเนียดัตช์ว่าจะได้ข่าวดีด้วย ส่วนน้ำขุ่น คนเคนทักกีว่าเพื่อนสนิทกำลังโกรธ คนบอสตันว่าถ้าว่ายน้ำแล้วหัวพ้นน้ำ เรื่องที่ทำอยู่จะไปได้ดี'),
    usa('flying', ['boston', 'kentucky'], 'An excellent sign in Boston: you rise in life. In Kentucky you are climbing upward, and something pleasant happens the next day.', 'คนบอสตันว่าดีมาก ชีวิตจะสูงขึ้น คนเคนทักกีว่ากำลังไต่ขึ้นไป และวันรุ่งขึ้นจะเจอเรื่องดี'),
    usa('falling', ['kentucky'], 'A bit of bad luck. The Paris booklet says the exact opposite, so take your pick.', 'โชคไม่ค่อยดีนิดหน่อย แต่หนังสือของปารีสว่าตรงข้ามเลย เลือกเชื่อได้ตามชอบ'),
    usa('gold', ['bergen', 'kentucky'], 'In Boston gold and silver are good and paper money is bad. In Kentucky large coins, silver and paper money are good and small coins are not.', 'คนบอสตันว่าทองและเงินแท่งดี ธนบัตรไม่ดี คนเคนทักกีว่าเหรียญใหญ่ เหรียญเงิน และธนบัตรดี เหรียญเล็กไม่ดี'),
    usa('dead-person', ['bergen'], 'You will hear from the living, perhaps in a letter the next day.', 'จะได้ข่าวจากคนที่ยังอยู่ อาจเป็นจดหมายในวันรุ่งขึ้น'),
    usa('fish', ['kentucky'], 'Catching large fish means prosperity.', 'จับปลาตัวใหญ่ได้ จะมั่งมี'),
    usa('cat', ['newMexico', 'fogel'], 'In New Mexico a black cat, or a black dog, means that someone who is against you is near. The Pennsylvania Dutch say cats mean a quarrel.', 'คนนิวเม็กซิโกว่าฝันเห็นแมวดำหรือหมาดำ แปลว่าคนที่ไม่หวังดีอยู่ใกล้ๆ ชาวเพนซิลเวเนียดัตช์ว่าฝันเห็นแมวจะทะเลาะกัน'),
    usa('horse', ['kentucky', 'boston', 'fogel'], 'A bay, grey or sorrel horse is good luck in Kentucky. In Boston your life changes for the better. For the Pennsylvania Dutch a black horse brings a letter, though some counties say a quarrel.', 'คนเคนทักกีว่าม้าสีน้ำตาลหรือสีเทาโชคดี คนบอสตันว่าชีวิตจะเปลี่ยนไปในทางดี ชาวเพนซิลเวเนียดัตช์ว่าม้าดำจะได้จดหมาย แต่บางที่ว่าจะทะเลาะกัน'),
    usa('cow-buffalo', ['boston'], 'Cattle feeding mean great prosperity.', 'เห็นวัวกินหญ้า จะมั่งมีมาก'),
    usa('lion', ['boston'], 'You will meet important people and be promoted.', 'จะได้พบคนสำคัญและได้เลื่อนตำแหน่ง'),
    usa('bees', ['boston'], 'Bees at work mean you succeed by your own hard work.', 'เห็นผึ้งกำลังทำงาน จะสำเร็จเพราะความขยันของตัวเอง'),
    usa('fire', ['kentucky', 'bergen'], 'In Kentucky, enjoyment, or a relative coming home. In Alabama a big blaze means money you did not expect.', 'คนเคนทักกีว่าจะได้สนุก หรือญาติจะกลับบ้าน คนแอละแบมาว่าถ้าไฟลุกใหญ่ จะได้เงินที่ไม่ได้คาดไว้'),
    usa('sun-moon', ['boston', 'kentucky'], 'In Boston the moon means sudden joy, and someone loves you. The Kentucky book says the moon is good luck in one line and bad luck in the next.', 'คนบอสตันว่าฝันเห็นพระจันทร์จะเจอเรื่องดีกะทันหัน และมีคนรักเราอยู่ ส่วนตำราเคนทักกีบรรทัดหนึ่งว่าโชคดี บรรทัดถัดมาว่าโชคไม่ดี'),
    usa('rainbow', ['boston'], 'Travel, a change of fortune and sudden good news.', 'จะได้เดินทาง ดวงจะเปลี่ยน และได้ข่าวดีกะทันหัน'),
    usa('tree', ['boston'], 'Trees in blossom mean a happy marriage. Climbing one means you do well in life.', 'ต้นไม้ออกดอก ชีวิตคู่จะมีความสุข ถ้าปีนขึ้นไป ชีวิตจะก้าวหน้า'),
    usa('fruit', ['kentucky'], 'Perfect fruit means prosperity. The rhyme goes: “Dream of fruit out of season, you’ll have trouble out of reason.”', 'ผลไม้สวยไม่มีตำหนิ จะมั่งมี แต่มีคำคล้องจองว่า ถ้าฝันเห็นผลไม้ผิดฤดู จะมีเรื่องยุ่งแบบไม่มีเหตุผล'),
    usa('eggs', ['kentucky', 'fogel'], 'In Kentucky many eggs mean much money, and broken ones mean your troubles are over. The Pennsylvania Dutch say eggs mean a quarrel.', 'คนเคนทักกีว่าไข่เยอะจะได้เงินมาก ถ้าไข่แตก เรื่องลำบากผ่านไปแล้ว ชาวเพนซิลเวเนียดัตช์ว่าฝันเห็นไข่จะทะเลาะกัน'),
    usa('stairs', ['boston'], 'Climbing a ladder means life gets better.', 'ปีนบันได ชีวิตจะดีขึ้น'),
    usa('mountain', ['boston', 'kentucky'], 'Reach the top and you succeed. In Kentucky, being on a very high place is good luck.', 'ขึ้นถึงยอดได้ จะสำเร็จ คนเคนทักกีว่าแค่อยู่บนที่สูงมากก็โชคดีแล้ว'),
    usa('bathing', ['boston'], 'Bathing in clear water means prosperity and luck in love.', 'อาบน้ำใสๆ จะมั่งมีและโชคดีเรื่องความรัก'),
    usa('shoes', ['boston'], 'New shoes mean success, and you get the better of your rivals.', 'รองเท้าใหม่หมายถึงสำเร็จ และชนะคู่แข่ง'),

    canada('fish', 'Catching a fish means money, or a good bargain as big as the fish.', 'จับปลาได้ จะได้เงินหรือได้ของดีราคาถูก ปลายิ่งใหญ่ยิ่งคุ้ม'),
    canada('dog', 'In New Brunswick, dogs and horses are good luck.', 'ที่รัฐนิวบรันสวิก ฝันเห็นหมาหรือม้าถือว่าโชคดี'),
    canada('cat', 'In New Brunswick a cat is an opponent. Get the better of the cat and you get the better of them.', 'ที่รัฐนิวบรันสวิก แมวคือคู่แข่ง ถ้าเอาชนะแมวได้ ก็ชนะคนนั้นได้'),
    canada('horse', 'In Miramichi, New Brunswick, it means a letter.', 'ที่เมืองมิรามิชี รัฐนิวบรันสวิก ว่าจะได้จดหมาย'),
    canada('bird', 'In Cape Breton, catching a bird means a letter.', 'ที่เกาะเคปเบรตัน ฝันว่าจับนกได้ จะได้จดหมาย'),
    canada('rain', 'In Newfoundland, a fisherman who dreams of rain will have a good catch.', 'ที่เกาะนิวฟันด์แลนด์ ชาวประมงที่ฝันเห็นฝนจะจับปลาได้เยอะ'),
    canada('eggs', 'In Newfoundland eggs mean anger, but broken ones mean it is over already. In Cape Breton a bird on a full nest means something new for you.', 'ที่เกาะนิวฟันด์แลนด์ว่าจะมีเรื่องโกรธกัน แต่ถ้าไข่แตกแปลว่าหายโกรธแล้ว ที่เกาะเคปเบรตัน เห็นนกกกไข่เต็มรัง จะได้ของใหม่'),
    canada('dead-person', 'You will hear from the living, as people in Newfoundland and Prince Edward Island said.', 'จะได้ข่าวจากคนที่ยังอยู่ คนเกาะนิวฟันด์แลนด์และเกาะพรินซ์เอดเวิร์ดว่าไว้อย่างนี้'),

    say('crying', 'maya', ['toor'], 'Happy, laughing people are a sign of good things. Weeping people are the opposite, so here the Maya disagree with the Thai, Chinese and Indian books.', 'เห็นคนหัวเราะมีความสุข จะมีเรื่องดี ถ้าเห็นคนร้องไห้ ให้อ่านตรงข้าม ข้อนี้ชาวมายาว่าไม่ตรงกับตำราไทย จีน และอินเดีย'),
    say('rice', 'maya', ['toor'], 'Young maize plants are good, and much maize in the house means wealth.', 'เห็นต้นข้าวโพดอ่อนถือว่าดี มีข้าวโพดเต็มบ้านจะร่ำรวย'),
    say('rice', 'peruvian', ['ayacucho'], 'Maize means money.', 'ฝันเห็นข้าวโพดหมายถึงเงิน'),

    bolivia('teeth', 'Pulling out a tooth can mean that money is coming.', 'ฝันว่าถอนฟัน อาจได้เงิน'),
    bolivia('dead-person', 'Money is on its way.', 'เงินกำลังจะมา'),
    bolivia('dog', 'If a dog bites you, somebody may take something of yours, so lock up.', 'ถ้าหมากัด ระวังมีคนหยิบของไป ปิดบ้านล็อกประตูให้ดี'),
    bolivia('cow-buffalo', 'Llamas or sheep mean that a piece of business falls through.', 'ฝันเห็นลามะหรือแกะ ธุรกิจที่คิดไว้อาจไม่สำเร็จ'),
    bolivia('bird', 'A condor means that what you plan will succeed.', 'ฝันเห็นนกคอนดอร์ เรื่องที่วางแผนไว้จะสำเร็จ'),
    bolivia('fire', 'Worries. Many other peoples take a fire the other way, as money or a wedding.', 'จะมีเรื่องกลุ้มใจ แต่อีกหลายชาติว่าฝันเห็นไฟจะได้เงินหรือมีงานแต่ง'),
    bolivia('baby', 'A chubby child means money.', 'ฝันเห็นเด็กอ้วนจ้ำม่ำ จะได้เงิน'),

    suriname('snake', 'You have a rival.', 'มีคู่แข่ง'),
    suriname('water', 'A creek with fish and clear water means that what you are about to do will turn out well.', 'เห็นลำธารน้ำใสมีปลา เรื่องที่กำลังจะทำจะออกมาดี'),
    suriname('naked', 'You will feel embarrassed about something.', 'จะมีเรื่องให้อาย'),
    suriname('fish', 'Catching a fish on a hook means a baby. China and Korea say much the same of a carp.', 'ตกปลาได้ จะมีลูก คล้ายกับที่จีนและเกาหลีว่าถ้าฝันเห็นปลาคาร์ป'),
    suriname('fire', 'Trouble. Many other peoples take a fire the other way.', 'จะมีเรื่องยุ่ง แต่อีกหลายชาติว่าฝันเห็นไฟเป็นเรื่องดี'),
    suriname('boat', 'A ship means a message. If you are on it, the message asks you to go somewhere.', 'เห็นเรือใหญ่จะได้ข่าว ถ้าเราอยู่บนเรือ ข่าวนั้นจะเรียกให้เดินทาง'),
    suriname('shoes', 'New shoes mean a new love.', 'ได้รองเท้าใหม่ จะมีรักใหม่'),
    suriname('excrement', 'Your whole body covered in it means money.', 'ฝันว่าเปื้อนทั้งตัว จะได้เงิน'),

    hawaii('boat', 'People disagreed. For most, a canoe meant you wouldn’t get what you wanted that day. Launching one yourself and filling it with goods meant gain.', 'แต่ละคนว่าไม่ตรงกัน ส่วนใหญ่ว่าฝันเห็นเรือแคนู วันนั้นจะไม่ได้อย่างที่หวัง แต่ถ้าฝันว่าเข็นเรือลงน้ำและขนของขึ้นจนเต็ม จะได้กำไร'),
    hawaii('fruit', 'Bananas meant no luck that day, and people put off a fishing trip because of them.', 'ฝันเห็นกล้วย วันนั้นจะไม่มีโชค บางคนถึงกับเลื่อนไปหาปลาวันอื่น'),
    hawaii('water', 'Fresh water was a good sign.', 'ฝันเห็นน้ำจืดถือว่าดี'),
    hawaii('fire', 'A house on fire meant talk or a complaint the next day. If the fire went out, it was settled at home.', 'ไฟไหม้บ้าน พรุ่งนี้จะมีเรื่องให้พูดถึงหรือมีคนมาต่อว่า ถ้าไฟดับ เรื่องจะจบกันเองในบ้าน'),
  ],
} satisfies Partial<WorldDreams>
