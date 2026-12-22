// What the rest of the world says of the signs the app has (J104). Lines about a death, an illness or an accident are
// left out, and so is every reading that needs a religion to explain it.
import type { OriginId } from '../../../systems/regions.ts'
import { from, type BookId } from '../../oldBooks.ts'
import type { SignTone } from '../types.ts'
import type { WorldSigns } from '../world.ts'

const say = (sign: string, tradition: OriginId, books: BookId[], tone: SignTone, en: string, th: string) => ({ sign, tradition, ...from(...books), tone, meaning: { en, th } })

export default {
  readings: [
    say('eye-twitch', 'greek', ['lawson', 'abbott'], 'mixed', 'The right eye means you will soon see a friend, the left eye someone you don’t get on with. It is the other way round from the Thai saying.', 'ตาขวากระตุกจะได้เจอเพื่อน ตาซ้ายกระตุกจะได้เจอคนที่ไม่ถูกกัน กลับกันกับที่คนไทยพูด'),
    say('eye-twitch', 'ekoi', ['talbot'], 'mixed', 'The right upper lid means you will see something fine, such as a dance. The left one is less welcome.', 'เปลือกตาบนขวากระตุก จะได้ดูอะไรดีๆ เช่น คนเต้นรำ ถ้าเป็นข้างซ้ายถือว่าไม่ค่อยดี'),
    say('eye-twitch', 'lamba', ['lamba'], 'good', 'The upper lid means that food is coming.', 'เปลือกตาบนกระตุก จะได้ของกิน'),
    say('eye-twitch', 'native-hawaiian', ['hawaii'], 'neutral', 'A visitor may be on the way.', 'อาจมีแขกมาหา'),
    say('eye-twitch', 'turkmen', ['turkmen'], 'good', 'A twitching right eyebrow means you will be happy.', 'คิ้วขวากระตุก จะมีเรื่องให้ยิ้ม'),

    say('itchy-palm', 'russian', ['dal', 'russia'], 'mixed', 'The right palm receives money, the left palm gives it away.', 'คันมือขวาได้เงิน คันมือซ้ายเสียเงิน'),
    say('itchy-palm', 'greek', ['lawson', 'abbott'], 'mixed', 'In much of Greece the right palm receives and the left one pays. In Greek villages of Macedonia it was the other way round.', 'ส่วนใหญ่ว่ามือขวาได้เงิน มือซ้ายจ่ายเงิน แต่หมู่บ้านกรีกในแคว้นมาซิโดเนียว่ากลับกัน'),
    say('itchy-palm', 'turkmen', ['turkmen'], 'good', 'An itch inside the right hand means that money is coming.', 'คันฝ่ามือขวา เงินกำลังจะมา'),
    say('itchy-palm', 'american', ['bergen', 'newMexico'], 'mixed', 'In New York: R for receive, L for let go. In New Mexico the right hand means you are about to meet somebody new.', 'คนนิวยอร์กว่ามือขวารับเงิน มือซ้ายจ่ายเงิน คนนิวเม็กซิโกว่าคันมือขวาจะได้รู้จักคนใหม่'),

    say('ears-burning', 'greek', ['lawson'], 'mixed', 'Somebody is talking about you: praise in the right ear, gossip in the left.', 'มีคนพูดถึง หูขวาคือคนชม หูซ้ายคือคนนินทา'),
    say('ears-burning', 'russian', ['dal'], 'mixed', 'Ringing in the right ear is good news, in the left bad. A burning ear means people are talking: the truth on the right, a lie on the left.', 'หูขวาอื้อจะได้ข่าวดี หูซ้ายอื้อข่าวไม่ค่อยดี ถ้าหูร้อนแปลว่ามีคนพูดถึง ข้างขวาพูดจริง ข้างซ้ายพูดไม่จริง'),
    say('ears-burning', 'american', ['newMexico'], 'good', 'A ringing ear means that a letter is coming.', 'หูอื้อ จะได้จดหมาย'),
    say('ears-burning', 'turkmen', ['turkmen'], 'mixed', 'A ringing ear means that somebody is saying your name. An itchy one means gossip.', 'หูอื้อแปลว่ามีคนเอ่ยชื่อเรา ถ้าคันหูแปลว่ามีคนนินทา'),
    say('ears-burning', 'native-hawaiian', ['hawaii'], 'bad', 'A ringing ear means that somebody is speaking ill of you.', 'หูอื้อแปลว่ามีคนพูดถึงเราไม่ดี'),

    say('sneeze', 'iranian', ['iranica'], 'mixed', 'One sneeze says stop and wait: sabr āmad, “patience has come”. A second one says hurry up.', 'จามครั้งเดียวให้หยุดรอก่อน เรียกว่า “ความอดทนมาแล้ว” ถ้าจามอีกครั้งให้รีบทำต่อได้'),
    say('sneeze', 'vietnamese', ['phanKeBinh'], 'mixed', 'As you set out or start something, one sneeze is a poor sign. Two or more are fine.', 'ตอนจะออกจากบ้านหรือเริ่มทำอะไร จามครั้งเดียวถือว่าไม่ดี จามสองครั้งขึ้นไปไม่เป็นไร'),
    say('sneeze', 'nahua', ['florentine'], 'neutral', 'Somebody far away is talking about you, well or badly.', 'มีคนอยู่ไกลๆ พูดถึงเรา จะดีหรือไม่ดีก็ได้'),
    say('sneeze', 'russian', ['dal'], 'good', 'Before breakfast, it goes by the day. Monday: a present. Tuesday: visitors. Wednesday: news. Thursday: praise. Friday: a meeting. Saturday: your wish comes true. Sunday: guests.', 'ถ้าจามก่อนกินข้าวเช้า ให้ดูวัน จันทร์ได้ของขวัญ อังคารมีคนมาหา พุธได้ข่าว พฤหัสฯ มีคนชม ศุกร์ได้เจอคน เสาร์สมหวัง อาทิตย์มีแขก'),
    say('sneeze', 'american', ['kentucky'], 'good', 'Another count by the day: “Sneeze on Monday for health, on Tuesday for wealth, on Wednesday for a letter, on Thursday for something better.”', 'นับตามวันเหมือนกัน จามวันจันทร์แข็งแรง วันอังคารรวย วันพุธได้จดหมาย วันพฤหัสฯ ได้ของที่ดีกว่านั้น'),
    say('sneeze', 'turkmen', ['turkmen'], 'good', 'Sneeze on a Friday and you will meet somebody.', 'จามวันศุกร์ จะได้เจอใครสักคน'),

    say('hiccups', 'greek', ['lawson'], 'neutral', 'Somebody is gossiping about you. Guess who, and the hiccups stop.', 'มีคนกำลังนินทา ถ้าเดาถูกว่าเป็นใคร ก็จะหายสะอึก'),

    say('tokay-call', 'khmer', ['cambodgemag'], 'good', 'People count the calls, half in fun, to hear about the person they will marry. Having a tokay in the house is mostly a good sign.', 'นับเสียงร้องเล่นๆ ว่าจะได้แต่งงานกับคนแบบไหน และส่วนใหญ่ถือว่ามีตุ๊กแกอยู่ในบ้านเป็นเรื่องดี'),
    say('crow', 'iranian', ['donaldson'], 'mixed', 'A crow cawing early brings news, or a traveller from far away. One crow in the morning is a poor sign, and two are good.', 'อีการ้องแต่เช้าจะได้ข่าวหรือมีคนเดินทางมาจากไกล ตอนเช้าเห็นตัวเดียวไม่ค่อยดี เห็นสองตัวดี'),
    say('magpie', 'greek', ['abbott'], 'good', 'A magpie chattering on the roof means that a friend or relative is coming home from abroad.', 'นกแม็กพายร้องบนหลังคา เพื่อนหรือญาติจะกลับจากต่างประเทศ'),
    say('magpie', 'uzbek', ['uzbek'], 'good', 'If it lands on the roof, a guest is coming. If it calls, there is news.', 'เกาะหลังคาจะมีแขก ถ้าร้องจะได้ข่าว'),
    say('black-cat', 'russian', ['dal'], 'good', 'One that lives with you is another matter: a black cat in the house was said to keep off storms and thieves.', 'ถ้าเลี้ยงไว้ในบ้านกลับถือว่าดี เชื่อกันว่าแมวดำช่วยกันพายุและขโมย'),
    say('black-cat', 'american', ['newMexico'], 'bad', 'Unlucky only if you see it at night.', 'โชคไม่ดีเฉพาะตอนที่เห็นตอนกลางคืน'),
    say('owl', 'russian', ['dal'], 'good', 'An owl calling near the house means a new baby. Another Russian saying is less kind and says it brings no good.', 'นกฮูกร้องใกล้บ้าน จะมีเด็กเกิดใหม่ แต่อีกคำพูดหนึ่งของรัสเซียว่าไม่ค่อยดี'),
    say('owl', 'iranian', ['donaldson'], 'mixed', 'A call from the roof is unwelcome, unless the owl seems to laugh: that means happiness.', 'ร้องบนหลังคาถือว่าไม่ค่อยดี แต่ถ้าเสียงเหมือนหัวเราะ จะมีความสุข'),
    say('moth-butterfly', 'filipino', ['demetrio'], 'neutral', 'A visitor is coming.', 'จะมีแขกมา'),
    say('spider', 'native-hawaiian', ['hawaii'], 'good', 'One dropping down right in front of you brings something good, or a visitor. At your side or behind you it means nothing.', 'ถ้าทิ้งตัวลงมาตรงหน้า จะได้ของดีหรือมีแขก ถ้าลงข้างๆ หรือข้างหลัง ไม่มีความหมายอะไร'),
    say('spider', 'vietnamese', ['phanKeBinh'], 'good', 'A spider dropping down in front of you means good news.', 'แมงมุมทิ้งตัวลงมาตรงหน้า จะได้ข่าวดี'),
    say('spider', 'american', ['newMexico'], 'good', 'Good luck.', 'โชคดี'),
    say('bee', 'vietnamese', ['phanKeBinh'], 'good', 'Bees nesting in the yard are a good sign.', 'ผึ้งมาทำรังในลานบ้านถือว่าดี'),
    say('ants-eggs', 'vietnamese', ['phanKeBinh'], 'neutral', 'Ants carrying their eggs up a tree mean that high water is coming, much as Thais say.', 'มดขนไข่ขึ้นต้นไม้ น้ำจะมาก คล้ายกับที่คนไทยพูด'),
    say('cat-face', 'greek', ['abbott'], 'good', 'A friend is coming, or rain. It agrees with Russia and Japan at once.', 'เพื่อนจะมาหาหรือฝนจะตก ตรงกับทั้งรัสเซียและญี่ปุ่น'),
    say('cat-face', 'american', ['newMexico', 'fogel'], 'neutral', 'Visitors, says New Mexico, from the way the cat is looking. The Pennsylvania Dutch expect visitors too.', 'จะมีแขก คนนิวเม็กซิโกว่าแขกมาจากทางที่แมวหันหน้าไป ชาวเพนซิลเวเนียดัตช์ก็ว่าจะมีแขก'),
    say('cat-face', 'filipino', ['demetrio'], 'neutral', 'A cat cleaning its face at the door means that a visitor is coming.', 'แมวล้างหน้าอยู่ตรงประตูบ้าน จะมีแขกมา'),

    say('spilled-salt', 'russian', ['dal', 'russia'], 'bad', 'A quarrel is on the way.', 'จะมีเรื่องทะเลาะกัน'),
    say('spilled-salt', 'american', ['newMexico'], 'bad', 'An argument in the family. Spilt sugar is better: a surprise.', 'คนในบ้านจะเถียงกัน แต่ถ้าทำน้ำตาลหก จะมีเรื่องเซอร์ไพรส์'),
    say('spilled-salt', 'greek', ['abbott'], 'mixed', 'Pepper is the one that brings a quarrel. Spilt wine means wealth.', 'ที่ทำให้ทะเลาะกันคือพริกไทยหก ส่วนไวน์หกหมายถึงร่ำรวย'),
    say('umbrella-indoors', 'american', ['kentucky'], 'bad', 'Children were told they would stop growing, and single people that they would never marry.', 'ผู้ใหญ่บอกเด็กว่าจะไม่โต และบอกคนโสดว่าจะไม่ได้แต่งงาน'),
    say('broken-dish', 'greek', ['abbott'], 'good', 'Some people comfort themselves that the breakage has used up the bad luck.', 'บางคนปลอบใจตัวเองว่าโชคร้ายหมดไปกับจานใบนั้นแล้ว'),
    say('number-thirteen', 'iranian', ['donaldson', 'iranica'], 'bad', 'Some people skip it when they count: “twelve, twelve and one, fourteen”.', 'บางคนนับข้ามเลขนี้ไปเลย “สิบสอง สิบสองกับหนึ่ง สิบสี่”'),
    say('dropped-cutlery', 'russian', ['russia'], 'neutral', 'A fork or a spoon means that a woman is coming, a knife a man.', 'ส้อมหรือช้อนตก ผู้หญิงจะมาหา มีดตก ผู้ชายจะมาหา'),
    say('dropped-cutlery', 'american', ['bergen', 'fogel', 'newMexico'], 'mixed', 'Pennsylvania and Alabama turn it round: a fork is a man and a knife a woman. In New Mexico a dropped fork means a tiff between husband and wife.', 'รัฐเพนซิลเวเนียและแอละแบมาว่ากลับกัน ส้อมคือผู้ชาย มีดคือผู้หญิง คนนิวเม็กซิโกว่าส้อมตกแล้วสามีภรรยาจะเถียงกัน'),
    say('dropped-cutlery', 'filipino', ['demetrio'], 'neutral', 'A spoon means a woman is coming to visit, a fork a man.', 'ช้อนตกจะมีแขกผู้หญิง ส้อมตกจะมีแขกผู้ชาย'),

    say('haircut-wednesday', 'khmer', ['kohSantepheap'], 'bad', 'In Cambodia too, Wednesday is the day to leave your hair alone: the luck on its way to you is said to melt away. Monday brings luck.', 'ที่กัมพูชาก็ไม่ให้ตัดผมวันพุธเหมือนกัน เพราะโชคที่กำลังจะมาจะหายไป ส่วนวันจันทร์ตัดแล้วโชคดี'),
    say('whistling-at-night', 'russian', ['russia'], 'bad', 'At any hour, but indoors: you whistle your money away.', 'ห้ามทุกเวลาถ้าอยู่ในบ้าน เพราะเงินจะหายไปกับเสียงผิวปาก'),
    say('pointing-at-rainbow', 'filipino', ['visayas'], 'bad', 'Your finger will go crooked.', 'นิ้วจะงอ'),
    say('pointing-at-rainbow', 'bolivian', ['bolivia'], 'bad', 'Nobody would point a finger at it, and people closed their mouths as they looked, so that their teeth wouldn’t go bad.', 'ไม่มีใครเอานิ้วชี้ และตอนมองต้องหุบปากไว้ ไม่อย่างนั้นฟันจะผุ'),
    say('sweeping-at-night', 'greek', ['abbott'], 'bad', 'Sweeping after dark sweeps the family’s prosperity away.', 'กวาดบ้านตอนมืด จะกวาดความมั่งมีของบ้านออกไป'),
    say('sweeping-at-night', 'american', ['bergen', 'fogel'], 'bad', 'Bad luck in Alabama and Virginia. The Pennsylvania Dutch say it sweeps the luck out.', 'รัฐแอละแบมาและเวอร์จิเนียว่าโชคไม่ดี ชาวเพนซิลเวเนียดัตช์ว่ากวาดโชคออกไป'),
  ],
} satisfies Partial<WorldSigns>
