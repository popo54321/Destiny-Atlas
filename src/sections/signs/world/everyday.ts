// Signs the app didn't have, from the rest of the world (J104), and three ways to turn bad luck round. The signs many
// peoples share come first in each topic. Lines about a death, an illness or a religion are
// left out. A sign that India or Thailand has too says so under "known": only a people beyond
// the first six can have a reading in a world file.
import type { OriginId } from '../../../systems/regions.ts'
import { from, type BookId } from '../../oldBooks.ts'
import type { Both } from '../../content.types.ts'
import type { Sign, SignReading, SignTone, SignTopic } from '../types.ts'
import type { WorldSigns } from '../world.ts'

type Said = { r: SignReading; books: BookId[] }
const say = (tradition: OriginId, books: BookId[], tone: SignTone, en: string, th: string): Said => {
  const { where } = from(...books)
  return { r: { tradition, ...(where ? { where } : {}), tone, meaning: { en, th } }, books }
}
const both = (en: string, th: string): Both => ({ en, th })
const sign = (id: string, topic: SignTopic, names: Both, search: string[], said: Said[], known?: Both, more: BookId[] = []): Sign => ({
  id, topic, names, search, readings: said.map((s) => s.r), ...(known ? { known } : {}), sources: from(...new Set([...said.flatMap((s) => s.books), ...more])).sources,
})

export default {
  signs: [
    // ---------- Your own body ----------
    sign('itchy-foot', 'body', both('The sole of your foot itches', 'คันฝ่าเท้า'), ['itchy foot', 'itchy feet', 'foot itches', 'sole', 'คันเท้า', 'คันฝ่าเท้า', 'คันตีน', 'เท้าคัน'], [
      say('greek', ['lawson'], 'good', 'You are going on a journey, a good one if it is the right foot.', 'จะได้เดินทาง ถ้าเป็นเท้าขวาจะเป็นทริปที่ดี'),
      say('turkmen', ['turkmen'], 'good', 'You will set out on a journey.', 'จะได้ออกเดินทาง'),
      say('american', ['bergen', 'kentucky'], 'neutral', 'You will walk on ground you have never walked on before.', 'จะได้ไปเหยียบที่ที่ไม่เคยไป'),
    ], both('Dry skin is the usual reason. See a doctor if the itch stays or comes with a rash.', 'ส่วนใหญ่เป็นเพราะผิวแห้ง ถ้าคันไม่หายหรือมีผื่น ให้ไปหาหมอ')),
    sign('itchy-nose', 'body', both('Your nose itches', 'คันจมูก'), ['itchy nose', 'nose itches', 'nose', 'คันจมูก', 'จมูกคัน', 'จมูก'], [
      say('russian', ['dal', 'russia'], 'good', 'An itch inside the nose is good news. An itch at the tip means a drink with friends.', 'คันข้างในจมูกจะได้ข่าวดี คันปลายจมูกจะได้ไปดื่มกับเพื่อน'),
      say('american', ['bergen', 'kentucky', 'fogel'], 'neutral', 'Visitors: a man if it is the right side, a woman if it is the left. The Pennsylvania Dutch also say a letter, or a kiss.', 'จะมีแขก ข้างขวาเป็นผู้ชาย ข้างซ้ายเป็นผู้หญิง ชาวเพนซิลเวเนียดัตช์ว่าจะได้จดหมายหรือมีคนมาจูบด้วย'),
      say('turkmen', ['turkmen'], 'neutral', 'If the outside of the nose itches, news will come from far away.', 'คันด้านนอกของจมูก จะได้ข่าวจากที่ไกล'),
    ]),
    sign('itchy-elbow', 'body', both('Your elbow itches', 'คันข้อศอก'), ['itchy elbow', 'elbow', 'คันศอก', 'คันข้อศอก', 'ข้อศอก'], [
      say('irish', ['wilde'], 'neutral', 'You will be changing beds.', 'จะได้เปลี่ยนที่นอน'),
      say('russian', ['dal'], 'neutral', 'You will sleep in a new place.', 'จะได้ไปนอนที่ใหม่'),
      say('american', ['bergen'], 'neutral', 'In Boston too, you will be sleeping somewhere new.', 'คนบอสตันก็ว่าจะได้ไปนอนที่ใหม่เหมือนกัน'),
    ]),
    sign('itchy-lips', 'body', both('Your lips itch', 'คันริมฝีปาก'), ['itchy lips', 'lips', 'kiss', 'คันปาก', 'คันริมฝีปาก', 'ริมฝีปาก', 'จูบ'], [
      say('russian', ['russia'], 'good', 'Somebody will kiss you soon.', 'อีกไม่นานจะมีคนมาจูบ'),
      say('turkmen', ['turkmen'], 'good', 'You will be kissing somebody.', 'จะได้จูบกับใครสักคน'),
      say('american', ['bergen'], 'good', 'Boston says the same: a kiss.', 'คนบอสตันก็ว่าจะมีคนมาจูบ'),
    ]),
    sign('white-nail-spots', 'body', both('White spots on your nails', 'จุดขาวบนเล็บ'), ['white spots', 'nail spots', 'fingernail', 'nails', 'จุดขาว', 'เล็บมีจุดขาว', 'ดอกเล็บ', 'เล็บ'], [
      say('russian', ['dal'], 'good', 'Something new, a present, or a change in your life.', 'จะได้ของใหม่ ได้ของขวัญ หรือชีวิตจะเปลี่ยน'),
      say('american', ['bergen', 'kentucky', 'newMexico'], 'mixed', 'In Boston it means a present, which arrives when the spot has grown out. In New Mexico and Kentucky it is less flattering: one spot for each fib you have told.', 'คนบอสตันว่าจะได้ของขวัญเมื่อจุดนั้นเลื่อนไปถึงปลายเล็บ ส่วนนิวเม็กซิโกและเคนทักกีแซวว่ามีกี่จุดก็โกหกไปเท่านั้นเรื่อง'),
    ]),
    sign('bitten-lip', 'body', both('You bite your lip or tongue, or choke on your food', 'กัดปาก กัดลิ้น หรือสำลักอาหาร'), ['bite my lip', 'bit my tongue', 'choking', 'กัดปาก', 'กัดลิ้น', 'สำลัก', 'สำลักน้ำ', 'สำลักข้าว'], [
      say('filipino', ['visayas'], 'bad', 'If you bite your lip by accident, somebody is talking against you.', 'ถ้าเผลอกัดริมฝีปาก แปลว่ามีคนว่าเราอยู่'),
      say('turkmen', ['turkmen'], 'bad', 'If you bite your tongue, somebody is cross with you or gossiping about you.', 'ถ้ากัดลิ้น แปลว่ามีคนโกรธหรือนินทา'),
      say('greek', ['lawson'], 'neutral', 'If you choke on food or drink, somebody is gossiping about you.', 'ถ้าสำลักอาหารหรือน้ำ แปลว่ามีคนนินทา'),
      say('russian', ['dal'], 'good', 'If something goes down the wrong way at dinner, a guest is in a hurry to reach you.', 'ถ้าสำลักตอนกินข้าว แปลว่ามีแขกกำลังรีบมาหา'),
    ], both('Cough it up first. If someone can’t breathe or speak, call for help at once.', 'ให้ไอออกมาก่อน ถ้าใครหายใจหรือพูดไม่ออก ให้เรียกคนช่วยทันที')),
    sign('tingling-foot', 'body', both('Your foot throbs or has pins and needles', 'เท้าเต้นตุบๆ หรือเป็นเหน็บ'), ['pins and needles', 'throbbing foot', 'numb foot', 'เหน็บ', 'เหน็บชา', 'เท้าชา', 'เท้าเต้น'], [
      say('native-hawaiian', ['hawaii'], 'neutral', 'You will move to another place sooner than you think, or a visitor will come.', 'จะได้ย้ายที่อยู่เร็วกว่าที่คิด หรือไม่ก็มีแขกมา'),
      say('lamba', ['lamba'], 'neutral', 'Pins and needles in the feet mean that visitors are coming.', 'เท้าเป็นเหน็บ จะมีแขกมา'),
    ]),
    sign('stubbed-toe', 'body', both('You stub your toe on the way', 'เดินสะดุดนิ้วเท้าระหว่างทาง'), ['stub toe', 'stubbed my toe', 'trip', 'stumble', 'สะดุด', 'เดินสะดุด', 'นิ้วเท้า', 'เตะขอบโต๊ะ'], [
      say('native-hawaiian', ['hawaii'], 'bad', 'You won’t get what you set out for.', 'จะไม่ได้สิ่งที่ตั้งใจไปเอา'),
    ]),

    // ---------- Animals ----------
    sign('hare-crosses', 'animals', both('A hare or rabbit runs across your path', 'กระต่ายวิ่งตัดหน้า'), ['hare', 'rabbit', 'rabbit crossed the road', 'กระต่าย', 'กระต่ายป่า', 'กระต่ายตัดหน้า'], [
      say('greek', ['abbott'], 'bad', 'A poor sign for a trip. Travellers turned back.', 'เดินทางวันนั้นไม่ค่อยดี คนสมัยก่อนถึงกับหันกลับ'),
      say('irish', ['wilde'], 'bad', 'Bad luck on the road.', 'เดินทางแล้วโชคไม่ดี'),
      say('russian', ['dal', 'russia'], 'bad', 'Bad luck, above all for a hunter.', 'โชคไม่ดี โดยเฉพาะกับคนล่าสัตว์'),
    ], both('South India said the same: whoever sees a hare on the way won’t get what they set out for (Thurston, 1912).', 'อินเดียใต้ก็ว่าแบบเดียวกัน เจอกระต่ายป่าระหว่างทางแล้วจะไม่ได้อย่างที่ตั้งใจไป (ธูร์สตัน ค.ศ. 1912)'), ['thurston']),
    sign('swallow-nest', 'animals', both('Swallows nest at your house', 'นกนางแอ่นทำรังที่บ้าน'), ['swallow', 'swallows', 'bird nest', 'nest', 'นกนางแอ่น', 'รังนก', 'นกทำรัง', 'นกทำรังในบ้าน'], [
      say('greek', ['abbott'], 'good', 'A sign of wealth. Destroying the nest brings trouble.', 'จะร่ำรวย ห้ามรื้อรัง ไม่อย่างนั้นจะมีเรื่อง'),
      say('uzbek', ['uzbek'], 'good', 'The family is delighted, and nobody may break the nest.', 'คนในบ้านดีใจ และไม่มีใครยอมให้รื้อรัง'),
      say('russian', ['dal'], 'good', 'Leave the nest alone. Children are told that whoever breaks it will get freckles.', 'อย่าไปยุ่งกับรัง ผู้ใหญ่ขู่เด็กว่าใครรื้อรังนก หน้าจะตกกระ'),
      say('american', ['fogel'], 'good', 'Lightning won’t strike a building where swallows have nested.', 'ฟ้าจะไม่ผ่าบ้านที่นกนางแอ่นทำรัง'),
    ]),
    sign('first-cuckoo', 'animals', both('You hear the first cuckoo of spring', 'ได้ยินนกคัคคูร้องครั้งแรกของฤดูใบไม้ผลิ'), ['cuckoo', 'first cuckoo', 'นกคัคคู', 'นกกาเหว่า', 'คัคคู'], [
      say('latvian', ['ludza', 'laima'], 'good', 'Have money in your pocket when you hear it, and you will have some all year.', 'ถ้าตอนนั้นมีเงินอยู่ในกระเป๋า จะมีเงินใช้ทั้งปี'),
      say('lithuanian', ['laima'], 'good', 'The same: money in your pocket then means money all year.', 'เหมือนกัน มีเงินในกระเป๋าตอนนั้น จะมีเงินตลอดปี'),
      say('russian', ['dal'], 'good', 'Jingle your coins as it calls, so that you always have some.', 'เขย่าเหรียญในกระเป๋าตอนนกร้อง จะได้มีเงินไม่ขาด'),
    ]),
    sign('stray-comes', 'animals', both('A stray dog or cat turns up at your door', 'หมาหรือแมวจรมาหาที่บ้าน'), ['stray dog', 'stray cat', 'stray', 'หมาจร', 'แมวจร', 'หมาหลง', 'แมวหลง', 'แมวมาหา', 'หมามาหา'], [
      say('vietnamese', ['phanKeBinh'], 'mixed', 'A dog that comes to you brings wealth. A cat means a leaner time.', 'หมามาหาจะร่ำรวย แมวมาหาจะต้องประหยัดหน่อย'),
    ], both('The writer who noted it down in Vietnam about 1915 thought such signs were only chance.', 'คนเวียดนามที่จดเรื่องนี้ไว้ราว 110 ปีก่อนบอกเองว่าเป็นแค่ความบังเอิญ')),

    // ---------- At home ----------
    sign('guest-coming', 'home', both('Signs that a guest is on the way', 'ลางบอกว่าจะมีแขกมา'), ['guest', 'guests', 'visitor', 'visitors', 'company coming', 'แขก', 'แขกจะมา', 'มีคนมาหา', 'แขกมาบ้าน'], [
      say('russian', ['dal'], 'neutral', 'A spoon forgotten on the table, a log that rolls off the pile, a candle put out by accident, or hens fighting.', 'ลืมช้อนไว้บนโต๊ะ ฟืนกลิ้งตกจากกอง เผลอทำเทียนดับ หรือไก่ตีกัน'),
      say('greek', ['abbott'], 'good', 'A slice that drops off the loaf as you cut it, or a bar of soap that falls: a friend is coming home from abroad.', 'หั่นขนมปังแล้วแผ่นหนึ่งหล่น หรือสบู่ตกพื้น เพื่อนที่อยู่ต่างประเทศจะกลับมา'),
      say('nahua', ['florentine'], 'neutral', 'A tortilla that folds over on the griddle. The visitor has kicked it over on the way.', 'แผ่นตอร์ติยาพับเองบนกระทะ เชื่อว่าแขกที่กำลังมาเตะมันพลิก'),
      say('lamba', ['lamba'], 'neutral', 'Soot falling from the roof. The visitors will come that very day.', 'เขม่าร่วงจากหลังคา แขกจะมาถึงวันนั้นเลย'),
      say('bolivian', ['bolivia'], 'neutral', 'A little sparrow singing on the roof.', 'นกกระจอกตัวเล็กร้องบนหลังคา'),
      say('vietnamese', ['phanKeBinh'], 'neutral', 'A dove cooing by the house.', 'นกพิราบร้องใกล้บ้าน'),
      say('american', ['bergen', 'fogel'], 'neutral', 'A dropped dishcloth, a broom that falls across the door, or a tea stalk floating in your cup.', 'ผ้าเช็ดจานตก ไม้กวาดล้มขวางประตู หรือมีก้านชาลอยในถ้วย'),
    ]),
    sign('full-bucket', 'home', both('You meet someone carrying water as you go out', 'ออกจากบ้านแล้วเจอคนหิ้วน้ำ'), ['bucket', 'buckets', 'empty bucket', 'water carrier', 'ถังน้ำ', 'ถังเปล่า', 'หาบน้ำ', 'คนหิ้วน้ำ'], [
      say('russian', ['dal'], 'mixed', 'A girl with full buckets is a good meeting. Empty buckets are not.', 'เจอผู้หญิงหิ้วน้ำเต็มถังถือว่าดี ถ้าถังเปล่าถือว่าไม่ดี'),
      say('vietnamese', ['phanKeBinh'], 'good', 'Meeting a water carrier at the end of your lane is a good sign.', 'เจอคนหาบน้ำตรงปากซอยถือว่าดี'),
    ], both('In South India too, a full pot of water was a good thing to see as you set out, and an empty one was not (Thurston, 1912).', 'อินเดียใต้ก็ถือเหมือนกัน ออกจากบ้านเจอหม้อน้ำเต็มถือว่าดี เจอหม้อเปล่าไม่ดี (ธูร์สตัน ค.ศ. 1912)'), ['thurston']),
    sign('coffee-bubbles', 'home', both('Bubbles on your coffee', 'ฟองบนกาแฟ'), ['coffee', 'bubbles', 'foam', 'กาแฟ', 'ฟองกาแฟ', 'ฟอง'], [
      say('american', ['bergen', 'fogel'], 'good', 'They mean money. Spoon them up before they burst and it is yours.', 'หมายถึงเงิน ถ้าใช้ช้อนตักทันก่อนฟองแตก เงินนั้นเป็นของเรา'),
      say('greek', ['abbott'], 'good', 'A friend or relative is coming home from abroad. One bubble alone in the middle means you have one true friend.', 'เพื่อนหรือญาติจะกลับจากต่างประเทศ ถ้ามีฟองเดียวตรงกลาง แปลว่ามีเพื่อนแท้หนึ่งคน'),
    ]),
    sign('shared-glass-towel', 'home', both('You share a glass or a towel', 'ใช้แก้วหรือผ้าเช็ดมือร่วมกัน'), ['share a glass', 'same glass', 'towel', 'same towel', 'แก้วเดียวกัน', 'กินน้ำแก้วเดียวกัน', 'ผ้าเช็ดมือ', 'ผ้าขนหนู'], [
      say('greek', ['abbott'], 'mixed', 'Finish somebody’s glass and you learn their secrets. Dry your hands on one towel at the same time and you will quarrel.', 'ดื่มน้ำต่อจนหมดแก้วจะรู้ความลับของเจ้าของแก้ว เช็ดมือผ้าผืนเดียวกันพร้อมกันจะทะเลาะกัน'),
      say('american', ['newMexico', 'kentucky', 'fogel'], 'mixed', 'New Mexico says both. In Kentucky one towel means a quarrel. The Pennsylvania Dutch have the way out: the second person turns the towel over.', 'คนนิวเม็กซิโกพูดเหมือนกันทั้งสองข้อ คนเคนทักกีว่าเช็ดมือผ้าเดียวกันจะทะเลาะกัน ชาวเพนซิลเวเนียดัตช์มีทางแก้ ให้คนที่สองพลิกผ้าอีกด้าน'),
    ]),
    sign('first-star', 'home', both('The first star of the evening, or a shooting star', 'ดาวดวงแรกของคืน หรือดาวตก'), ['first star', 'shooting star', 'falling star', 'meteor', 'wish', 'star', 'ดาวตก', 'ดาวดวงแรก', 'ผีพุ่งไต้', 'อธิษฐาน', 'ดาว'], [
      say('american', ['bergen', 'kentucky'], 'good', 'Wish on the first star of the evening: “Star light, star bright”. When you see a shooting star, make your wish before it goes, or say “money” as many times as you can.', 'เห็นดาวดวงแรกของคืนให้ขอพร ถ้าเห็นดาวตกให้รีบขอก่อนดาวหาย หรือพูดคำว่า “เงิน” ให้ได้หลายครั้งที่สุด'),
    ]),
    sign('new-moon', 'home', both('You see the new moon', 'เห็นพระจันทร์เสี้ยวข้างขึ้น'), ['new moon', 'crescent', 'thin moon', 'moon', 'พระจันทร์', 'พระจันทร์เสี้ยว', 'จันทร์เสี้ยว', 'เดือนเสี้ยว', 'ข้างขึ้น'], [
      say('russian', ['dal'], 'mixed', 'Don’t show it an empty purse, or the purse stays empty.', 'อย่าเอากระเป๋าเงินเปล่าๆ ให้พระจันทร์เห็น ไม่อย่างนั้นกระเป๋าจะว่างไปตลอด'),
      say('american', ['fogel'], 'good', 'Have money in your hand when you first see it over your left shoulder, and you will have more.', 'ถ้าเห็นครั้งแรกข้ามไหล่ซ้ายตอนที่มีเงินอยู่ในมือ จะมีเงินเพิ่ม'),
      say('xhosa', ['starlore'], 'good', 'The dark nights before it are a time to start nothing new. When the crescent comes back, people are glad.', 'คืนเดือนมืดก่อนหน้านั้นไม่เริ่มอะไรใหม่ พอเห็นพระจันทร์เสี้ยวกลับมา ทุกคนก็ดีใจ'),
      say('somali', ['galaal'], 'mixed', 'If it leans north, the north gets rain and plenty. If it leans south, the south does.', 'ถ้าเอียงไปทางเหนือ ทางเหนือจะมีฝนและอุดมสมบูรณ์ ถ้าเอียงไปทางใต้ ทางใต้จะได้'),
      say('lamba', ['lamba'], 'good', 'If it lies evenly on its back, they say “the moon is standing well”.', 'ถ้าพระจันทร์หงายเสมอกันทั้งสองข้าง เขาพูดกันว่า “พระจันทร์วางตัวดี”'),
    ], both('The tilt follows the season and is the same for everyone nearby.', 'พระจันทร์จะเอียงแค่ไหนขึ้นอยู่กับฤดู ทุกคนแถวนั้นเห็นเหมือนกัน')),
    sign('digging-stars', 'home', both('A small cluster of stars comes back before dawn', 'กระจุกดาวลูกไก่กลับมาก่อนฟ้าสาง'), ['pleiades', 'seven sisters', 'star cluster', 'isilimela', 'ดาวลูกไก่', 'กระจุกดาว'], [
      say('xhosa', ['sisters', 'starlore'], 'good', 'Around June the “digging stars”, isiLimela, rise again just before the sun: time to prepare the soil and begin the year’s work.', 'ราวเดือนมิถุนายน “ดาวขุดดิน” จะขึ้นก่อนพระอาทิตย์อีกครั้ง ถึงเวลาเตรียมดินและเริ่มงานของปี'),
    ], both('These are the Pleiades, which Thais call ดาวลูกไก่, the chicks.', 'ทั่วโลกเห็นดาวกลุ่มนี้เหมือนกัน แต่ละที่ตั้งชื่อไม่เหมือนกัน')),
    sign('water-behind-traveller', 'home', both('Pouring water behind someone who is leaving', 'เทน้ำตามหลังคนที่ออกเดินทาง'), ['pour water', 'throw water', 'goodbye', 'journey', 'exam', 'เทน้ำ', 'สาดน้ำ', 'ออกเดินทาง', 'ส่งคนเดินทาง', 'ไปสอบ'], [
      say('turkish', ['akgonul'], 'good', 'The host pours a bucket of water after you: “su gibi git, su gibi gel”, go like water, come back like water.', 'เจ้าบ้านเทน้ำหนึ่งถังตามหลัง หมายความว่า “ไปเหมือนน้ำ กลับเหมือนน้ำ”'),
      say('iranian', ['water'], 'good', 'The same is done for a traveller, so that the journey runs smoothly.', 'ทำให้คนที่ออกเดินทางเหมือนกัน การเดินทางจะได้ราบรื่น'),
    ], both('Wikipedia lists the custom from Serbia, Bosnia and Bulgaria to Armenia, Azerbaijan, Iraq and Afghanistan too, also before an exam or a job interview.', 'วิกิพีเดียบอกว่าทำกันตั้งแต่เซอร์เบีย บอสเนีย บัลแกเรีย ไปจนถึงอาร์เมเนีย อาเซอร์ไบจาน อิรัก และอัฟกานิสถาน ทำก่อนไปสอบหรือสัมภาษณ์งานด้วย'), ['water']),
    sign('inside-out', 'home', both('You put your clothes on inside out', 'ใส่เสื้อกลับด้าน'), ['inside out', 'shirt inside out', 'clothes', 'ใส่เสื้อกลับ', 'เสื้อกลับด้าน', 'เสื้อกลับตะเข็บ', 'ใส่เสื้อผิดด้าน'], [
      say('greek', ['abbott'], 'good', 'A coat worn inside out protects you from envious looks.', 'ใส่เสื้อคลุมกลับด้านจะกันสายตาคนอิจฉาได้'),
      say('american', ['kentucky', 'fogel'], 'good', 'Lucky, if you did it by accident and don’t change. For the Pennsylvania Dutch, a present is on the way.', 'ถ้าไม่ได้ตั้งใจและไม่ถอดเปลี่ยน ถือว่าโชคดี ชาวเพนซิลเวเนียดัตช์ว่าจะได้ของขวัญ'),
      say('russian', ['dal', 'russia'], 'bad', 'You will get a beating, so a friend gives you a playful tap first to get it over with.', 'ว่ากันว่าจะโดนตี เพื่อนเลยแตะเบาๆ แก้เคล็ดให้ก่อน'),
    ]),
    sign('broom-feet', 'home', both('Someone sweeps over your feet', 'มีคนกวาดโดนเท้า'), ['broom', 'sweep my feet', 'sweeping feet', 'ไม้กวาด', 'กวาดโดนเท้า', 'กวาดเท้า'], [
      say('american', ['newMexico', 'kentucky'], 'neutral', 'People tease that you will stay single.', 'คนชอบแซวว่าจะไม่ได้แต่งงาน'),
    ]),
    sign('first-customer', 'home', both('The first visitor of the year, or the first customer of the day', 'แขกคนแรกของปี หรือลูกค้าคนแรกของวัน'), ['first visitor', 'first customer', 'first guest', 'new year visitor', 'ลูกค้าคนแรก', 'แขกคนแรก', 'ประเดิม', 'ลูกค้าประเดิม'], [
      say('greek', ['abbott'], 'mixed', 'Whoever comes in first at New Year brings the luck for twelve months, and carries in a stone for strength or a green twig. The first customer of the morning sets the day’s trade.', 'คนแรกที่เข้าบ้านในวันปีใหม่นำโชคมาให้ทั้งปี และจะถือก้อนหินหรือกิ่งไม้เขียวเข้ามาด้วย ส่วนลูกค้าคนแรกตอนเช้าบอกว่าวันนั้นจะขายดีไหม'),
      say('american', ['fogel'], 'mixed', 'At market, don’t let the first customer leave without buying, or the rest won’t sell.', 'ไปขายของที่ตลาด อย่าให้ลูกค้าคนแรกเดินไปมือเปล่า ไม่อย่างนั้นของจะขายไม่ออก'),
    ]),
    sign('singing-fire', 'home', both('The cooking fire hisses and sings', 'ไฟในเตาดังฟู่ๆ'), ['fire', 'stove', 'cooking fire', 'ไฟเตา', 'เตาไฟ', 'ไฟในเตา', 'ขายดี'], [
      say('vietnamese', ['phanKeBinh'], 'good', 'Trade will be good.', 'จะค้าขายดี'),
    ]),

    // ---------- Dos and don'ts ----------
    sign('turning-back', 'taboos', both('Going back for something you forgot', 'ออกจากบ้านแล้วกลับไปเอาของที่ลืม'), ['turn back', 'forgot something', 'going back', 'forgot my keys', 'ลืมของ', 'กลับไปเอาของ', 'ลืมกุญแจ', 'ย้อนกลับ'], [
      say('greek', ['abbott'], 'bad', 'Unlucky once you have left the house. The writer notes that England and Scotland said the same.', 'ออกจากบ้านแล้วกลับเข้าไปถือว่าไม่ดี คนเขียนบอกว่าอังกฤษและสกอตแลนด์ก็ถือเหมือนกัน'),
      say('american', ['bergen'], 'bad', 'In New York there was a way round it: sit down for a moment before you leave again.', 'คนนิวยอร์กมีวิธีแก้ ให้นั่งพักสักครู่ก่อนออกไปใหม่'),
      say('canadian', ['bergen'], 'bad', 'Unlucky on Prince Edward Island too, once you have set out.', 'ที่เกาะพรินซ์เอดเวิร์ดก็ถือว่าไม่ดีถ้าออกเดินทางไปแล้ว'),
    ]),
    sign('called-back', 'taboos', both('Calling after someone who has just set out', 'เรียกคนที่เพิ่งออกเดินทาง'), ['called from behind', 'calling after', 'called my name', 'เรียกจากข้างหลัง', 'เรียกชื่อ', 'ทักจากข้างหลัง'], [
      say('native-hawaiian', ['hawaii'], 'bad', 'A call from behind spoils the trip. So people told those they met where they were going, and said goodbye first.', 'ถูกเรียกจากข้างหลังแล้วทริปนั้นจะไม่ได้ผล คนเลยบอกคนที่เจอว่าจะไปไหนและลากันให้เรียบร้อยก่อน'),
    ]),
    sign('under-ladder', 'taboos', both('Walking under a ladder', 'เดินลอดบันได'), ['ladder', 'under a ladder', 'ลอดบันได', 'เดินลอดบันได', 'บันไดพาด'], [
      say('canadian', ['bergen'], 'bad', 'Unlucky. In Newfoundland, somebody counted 127 girls coming to a ladder across the pavement: six went under it, and the rest walked round through the mud.', 'โชคไม่ดี ที่เกาะนิวฟันด์แลนด์เคยมีคนนับผู้หญิง 127 คนที่เดินมาเจอบันไดพาดขวางทาง มีแค่ 6 คนที่ลอดไป ที่เหลือยอมเดินลุยโคลนอ้อม'),
    ], both('Whoever is on the ladder will thank you too.', 'คนที่อยู่บนบันไดก็คงอยากให้เดินอ้อมเหมือนกัน')),
    sign('bread-on-ground', 'taboos', both('Stepping on bread or grain', 'เหยียบขนมปังหรือเมล็ดข้าว'), ['bread', 'maize', 'corn', 'grain', 'food on the floor', 'ขนมปัง', 'ข้าวโพด', 'เหยียบข้าว', 'อาหารตกพื้น', 'ข้าวหก'], [
      say('greek', ['abbott'], 'neutral', 'Never step on a piece of bread. Pick it up and leave it where the birds can reach it.', 'ห้ามเหยียบขนมปัง ให้เก็บขึ้นมาวางไว้ที่ที่นกกินได้'),
      say('nahua', ['abbott'], 'neutral', 'In 16th-century Mexico, whoever saw maize lying on the ground was to pick it up.', 'ในเม็กซิโกเมื่อศตวรรษที่ 16 ใครเห็นข้าวโพดตกอยู่บนพื้นต้องเก็บขึ้นมา'),
    ]),
    sign('pointing-at-moon', 'taboos', both('Pointing at the moon', 'ชี้พระจันทร์'), ['point at the moon', 'moon', 'ชี้พระจันทร์', 'ชี้ดวงจันทร์', 'ชี้เดือน'], [
      say('lithuanian', ['lithuania'], 'bad', 'Don’t point at the moon with your finger, or the finger will suffer for it.', 'อย่าเอานิ้วชี้พระจันทร์ ไม่อย่างนั้นนิ้วจะเดือดร้อน'),
    ], both('Thais say much the same about a rainbow.', 'คล้ายกับที่คนไทยห้ามชี้รุ้ง')),
    sign('hair-washing-days', 'taboos', both('Washing your hair on certain days', 'สระผมบางวัน'), ['wash hair', 'hair washing', 'shampoo', 'สระผม', 'วันสระผม', 'ห้ามสระผม'], [
      say('burmese', ['burman'], 'bad', 'Monday, Friday and Saturday were the days to leave it alone.', 'วันจันทร์ วันศุกร์ และวันเสาร์ไม่ควรสระผม'),
    ], both('Thais have a day of the week for haircuts in the same way.', 'คล้ายกับที่คนไทยเลือกวันตัดผม')),
  ],
  undo: [
    { id: 'nahua-chillies', tradition: 'nahua', names: both('Chillies for slow sales', 'พริกแก้ของขายไม่ออก'), what: both('In 16th-century Mexico, cloth sellers who had sold nothing gave their goods a meal of chillies overnight, so that they would sell the next day.', 'ในเม็กซิโกเมื่อศตวรรษที่ 16 คนขายผ้าที่ขายไม่ได้เลยจะให้ผ้า “กินพริก” ข้ามคืน พรุ่งนี้จะได้ขายออก'), how: [both('At home that night, put two or three chillies among the cloths.', 'คืนนั้นพอกลับถึงบ้าน เอาพริกสองสามเม็ดวางไว้ในกองผ้า')], sources: from('florentine').sources },
    { id: 'iranian-owl', tradition: 'iranian', names: both('Telling the owl about a wedding', 'บอกนกฮูกว่ามีงานแต่ง'), what: both('In Iran in the 1930s, people answered an unwelcome owl on the roof with good news.', 'ในอิหร่านเมื่อราว 90 ปีก่อน ถ้านกฮูกมาร้องบนหลังคา คนจะตอบกลับด้วยข่าวดี'), how: [both('Call up to it: “You are welcome, there is a wedding here.”', 'ตะโกนบอกว่า “ยินดีต้อนรับ บ้านนี้มีงานแต่ง”')], sources: from('donaldson').sources },
    { id: 'hawaiian-bananas', tradition: 'native-hawaiian', names: both('Touching the bananas', 'แตะกล้วย'), what: both('In old Hawaiʻi, meeting somebody carrying bananas meant you wouldn’t get what you were going for. Some people had a way round it.', 'ในฮาวายสมัยก่อน ถ้าเดินไปแล้วเจอคนถือกล้วย จะไม่ได้สิ่งที่ตั้งใจไปเอา แต่บางคนมีวิธีแก้'), how: [both('Touch the bananas, or lift them a little, and walk on without looking back.', 'แตะกล้วยหรือยกขึ้นนิดหนึ่ง แล้วเดินต่อโดยไม่หันกลับไปมอง')], sources: from('hawaii').sources },
  ],
} satisfies Partial<WorldSigns>
