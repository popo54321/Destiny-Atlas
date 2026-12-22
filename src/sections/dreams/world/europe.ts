// What Greece, France, Ireland and the Slavic peoples say of the dreams the app has (J104). Retold in plain,
// mild words: every line about a death, an illness, blood or prison is left out, and
// Artemidorus's separate readings for enslaved people too.
import type { OriginId } from '../../../systems/regions.ts'
import { from, type BookId } from '../../oldBooks.ts'
import type { Both } from '../../content.types.ts'
import type { WorldDreams } from '../world.ts'

const say = (dream: string, tradition: OriginId, books: BookId[], en: string, th: string, where?: Both) => ({ dream, tradition, ...from(...books), ...(where ? { where } : {}), says: { en, th } })
const greece = (dream: string, en: string, th: string) => say(dream, 'ancient-greek', ['artemidorus'], en, th)
const paris = (dream: string, en: string, th: string) => say(dream, 'french', ['paris'], en, th)
const place = (en: string, th: string): Both => ({ en, th })

export default {
  readings: [
    greece('snake', 'A big snake that comes near gently, gives you something or speaks kindly is great good luck. A snake also stands for wealth, because snakes were said to guard treasure. An ordinary one is somebody who is against you.', 'งูตัวใหญ่ที่เข้ามาใกล้อย่างสงบ เอาของมาให้ หรือพูดจาดีด้วย ถือว่าโชคดีมาก และหมายถึงทรัพย์ด้วย เพราะเชื่อกันว่างูเฝ้าสมบัติ ส่วนงูธรรมดาคือคนที่ไม่หวังดี'),
    greece('teeth', 'Losing teeth that are black or bad means getting rid of every worry. A trader whose teeth fall out sells his goods fast. Ivory teeth are lucky for everyone.', 'ถ้าฟันที่หลุดเป็นฟันดำหรือฟันผุ เรื่องกวนใจจะหมดไป ถ้าเป็นคนค้าขาย ของจะขายออกเร็ว ส่วนฟันงาช้างถือว่าดีกับทุกคน'),
    greece('water', 'A clear river flowing calmly is good if you plan a journey. A muddy, rushing one says wait a little.', 'แม่น้ำใสไหลเอื่อยๆ ถือว่าดีสำหรับคนที่จะเดินทาง ถ้าน้ำขุ่นและเชี่ยว ให้รออีกหน่อย'),
    greece('flying', 'Flying upright, not too high above the ground, is lucky. Having wings is good for everyone. Flying among birds means living among people from other countries.', 'บินตัวตั้งตรงสูงจากพื้นไม่มาก ถือว่าโชคดี มีปีกยิ่งดีกับทุกคน ถ้าบินไปกับฝูงนก จะได้อยู่กับคนต่างชาติ'),
    greece('gold', 'Finding a small treasure is better than finding a big one, because a lot of money brings a lot of worry.', 'เจอสมบัติเล็กน้อยดีกว่าเจอก้อนใหญ่ เพราะเงินมากก็ห่วงมาก'),
    greece('wedding', 'Good for anyone starting something new or hoping for help. For others it means a fuss, because no wedding happens without one.', 'ดีสำหรับคนที่กำลังเริ่มอะไรใหม่หรือรอให้มีคนช่วย คนอื่นๆ จะมีเรื่องวุ่น เพราะไม่มีงานแต่งไหนไม่วุ่น'),
    greece('fish', 'Catching many big fish brings profit. Little ones are a let-down.', 'จับปลาตัวใหญ่ได้หลายตัว จะได้กำไร ถ้าได้แต่ปลาตัวเล็กๆ จะไม่ได้อย่างที่หวัง'),
    greece('dog', 'Your own dogs, well fed and wagging their tails, mean that your home and belongings are safe. Strange dogs that fawn on you are false friends.', 'หมาของเราเองอ้วนท้วนกระดิกหาง แปลว่าบ้านและข้าวของปลอดภัย ถ้าเป็นหมาคนอื่นมาคลอเคลีย ให้ระวังเพื่อนที่ไม่จริงใจ'),
    greece('horse', 'Riding a horse that listens to you is good for everyone.', 'ได้ขี่ม้าที่เชื่อง ถือว่าดีกับทุกคน'),
    greece('cow-buffalo', 'Working oxen are good for everyone. A whole herd means noise and confusion.', 'วัวที่กำลังทำงานถือว่าดีกับทุกคน ถ้าเห็นทั้งฝูง จะมีเรื่องวุ่นวาย'),
    greece('bird', 'An eagle sitting on a rock or in a high tree is good for anyone about to begin something. A stork is good for people who hope for children.', 'นกอินทรีเกาะบนหินหรือต้นไม้สูง ดีสำหรับคนที่กำลังจะเริ่มทำอะไร นกกระสาดีสำหรับคนที่อยากมีลูก'),
    greece('lion', 'A tame lion that comes up wagging its tail means help from someone powerful. A cub is good for everyone.', 'สิงโตเชื่องๆ กระดิกหางเข้ามาหา จะมีผู้ใหญ่ช่วย ถ้าเป็นลูกสิงโตถือว่าดีกับทุกคน'),
    greece('bees', 'Good for farmers and beekeepers. For most others the buzzing means commotion, but catching a swarm is lucky.', 'ดีสำหรับชาวนาและคนเลี้ยงผึ้ง คนอื่นจะมีเรื่องวุ่นวาย แต่ถ้าจับผึ้งได้ทั้งฝูงถือว่าโชคดี'),
    greece('fire', 'A house burning with a clear flame, and not falling down, brings money to the poor and a high post to the rich.', 'บ้านไฟไหม้แต่เปลวไฟใสและบ้านไม่พัง คนที่เงินน้อยจะมีเงิน คนที่รวยอยู่แล้วจะได้ตำแหน่งสูง'),
    greece('rain', 'Rain with no wind or storm is good for everyone except travellers and people who work outdoors.', 'ฝนตกเบาๆ ไม่มีลมพายุ ถือว่าดีกับทุกคน ยกเว้นคนเดินทางและคนที่ทำงานกลางแจ้ง'),
    greece('sun-moon', 'A bright, clear sunrise is good for everyone, since it wakes people and sets them to work. The moon stands for money, trade and journeys.', 'พระอาทิตย์ขึ้นสว่างใสถือว่าดีกับทุกคน เพราะปลุกให้คนตื่นไปทำงาน ส่วนพระจันทร์หมายถึงเงิน การค้า และการเดินทาง'),
    greece('stars', 'Many clear, bright stars are good for travel, for business and for keeping a secret.', 'เห็นดาวสว่างใสเต็มฟ้า ดีกับการเดินทาง การค้า และเรื่องที่อยากเก็บเป็นความลับ'),
    greece('tree', 'An oak is a well-off person, or someone who has lived long.', 'ต้นโอ๊กหมายถึงคนมีฐานะ หรือคนที่อายุยืน'),
    greece('fruit', 'Sweet, ripe apples mean love. Sour ones mean a quarrel.', 'แอปเปิลสุกหวานหมายถึงความรัก ถ้าเปรี้ยวจะทะเลาะกัน'),
    greece('flowers', 'A wreath of flowers is good if they are in season, and not so good if they aren’t.', 'พวงมาลัยดอกไม้ถือว่าดีถ้าเป็นดอกไม้ตามฤดู ถ้าผิดฤดูถือว่าไม่ค่อยดี'),
    greece('eggs', 'A few eggs mean gain. A great many mean worry.', 'เห็นไข่ไม่กี่ฟองจะได้กำไร ถ้าเยอะมากจะมีเรื่องให้คิด'),
    greece('ring', 'A gold ring with a stone is lucky, and a solid one is best. A hollow one is a promise with nothing in it.', 'แหวนทองมีหัวถือว่าโชคดี ถ้าเป็นทองตันยิ่งดี ถ้าข้างในกลวง หมายถึงคำสัญญาที่ไม่มีอะไรจริง'),
    greece('mirror', 'Seeing yourself as you really look is good for anyone who wants to marry, and for anyone who is sad: people look in mirrors once their troubles are over.', 'เห็นหน้าตัวเองตรงตามจริง ดีสำหรับคนที่อยากแต่งงานและคนที่กำลังเศร้า เพราะคนเราจะส่องกระจกก็ตอนหมดทุกข์แล้ว'),
    greece('boat', 'Sailing calmly is good for everyone, and a big ship with a solid load is best.', 'แล่นเรือไปอย่างราบรื่นถือว่าดีกับทุกคน ถ้าเป็นเรือใหญ่บรรทุกของเต็มลำยิ่งดี'),
    greece('stairs', 'A ladder is a journey, and its rungs are your progress.', 'บันไดคือการเดินทาง แต่ละขั้นคือความคืบหน้า'),
    greece('mountain', 'Better to find the path, cross over and come down to the plain than to wake up while still at the top.', 'ถ้าหาทางเจอ ข้ามเขา แล้วลงมาถึงที่ราบได้ ดีกว่าตื่นตอนที่ยังอยู่บนเขา'),
    greece('bathing', 'A bath in a fine, bright bath house means comfort and things going well.', 'อาบน้ำในโรงอาบน้ำสวยๆ สว่างๆ จะสบายและทุกอย่างราบรื่น'),
    greece('crying', 'Weeping means joy is coming, just as fine weather follows a storm.', 'ร้องไห้แปลว่าเรื่องดีกำลังจะมา เหมือนฟ้าใสหลังพายุ'),
    greece('baby', 'Babies mean cares, since nobody brings one up without them.', 'เด็กทารกหมายถึงเรื่องที่ต้องห่วง เพราะไม่มีใครเลี้ยงลูกโดยไม่ห่วง'),
    greece('hair', 'Long, beautiful hair that you are proud of is good, above all for women.', 'ผมยาวสวยที่เราภูมิใจ ถือว่าดี โดยเฉพาะกับผู้หญิง'),
    greece('ants', 'Worker ants are good for farmers, because ants come only where there is seed, and for anyone who earns a living from crowds.', 'มดงานดีสำหรับชาวนา เพราะมดมาเฉพาะที่มีเมล็ดพืช และดีสำหรับคนที่หากินกับคนจำนวนมาก'),

    say('gold', 'greek', ['abbott'], 'It goes by opposites: a pot of gold tells you to watch your spending, and lice mean wealth.', 'ให้อ่านกลับกัน ฝันเห็นหม้อทองให้ระวังรายจ่าย ฝันเห็นเหากลับหมายถึงร่ำรวย'),

    paris('snake', 'Killing a snake is a great victory.', 'ฆ่างูได้ จะชนะเรื่องใหญ่'),
    paris('falling', 'The booklet has one word for a fall: happiness. Falling off a roof is another matter, so look before you leap.', 'เล่มนี้เขียนเรื่องการตกไว้คำเดียวว่า “ความสุข” แต่ถ้าตกจากหลังคา ให้คิดดีๆ ก่อนตัดสินใจ'),
    paris('fish', 'Fish in a river are pleasures on the way. Catching them means trade does well.', 'ปลาในแม่น้ำคือเรื่องสนุกที่กำลังจะมา ถ้าจับได้ ค้าขายจะดี'),
    paris('bees', 'Gain and profit.', 'ได้เงินได้กำไร'),
    paris('rain', 'Plenty of riches coming to you.', 'เงินทองมากมายกำลังมาหา'),
    paris('tree', 'Trees in flower mean success. Climbing one means a new job.', 'ต้นไม้ออกดอกหมายถึงสำเร็จ ถ้าปีนขึ้นไป จะได้งานใหม่'),
    paris('fruit', 'Ripe figs are a certain profit.', 'มะเดื่อสุกแปลว่าได้กำไรแน่นอน'),
    paris('flowers', 'Fresh flowers are growing fortune.', 'ดอกไม้สดหมายถึงโชคที่กำลังเพิ่มขึ้น'),
    paris('ring', 'A match is being planned.', 'กำลังจะมีการหมั้นหมาย'),
    paris('stairs', 'Going up a ladder, people respect you. Coming down is a let-down.', 'ปีนบันไดขึ้น คนจะนับถือ ถ้าเดินลง จะผิดหวังนิดหน่อย'),
    paris('shoes', 'Hard work and good business.', 'งานหนักแต่ค้าขายดี'),

    say('horse', 'irish', ['wilde'], 'Exceedingly lucky.', 'โชคดีมากๆ'),

    say('water', 'slavic', ['gura'], 'Clear water is joy, and muddy water is a quarrel.', 'น้ำใสคือความสุข น้ำขุ่นคือเรื่องทะเลาะ', place('dream sayings of several Slavic peoples', 'คำทำนายฝันของชาวสลาฟหลายกลุ่ม')),
    say('fish', 'slavic', ['gura'], 'Rain is near.', 'ฝนใกล้จะตก', place('the Kashubs, northern Poland', 'ชาวคาชูเบีย ทางเหนือของโปแลนด์')),
    say('fire', 'slavic', ['gura'], 'If you can see the flames, you will soon be invited to a wedding.', 'ถ้าเห็นเปลวไฟ อีกไม่นานจะมีคนเชิญไปงานแต่ง', place('the Sorbs, eastern Germany', 'ชาวซอร์บ ทางตะวันออกของเยอรมนี')),
    say('rain', 'slavic', ['gura'], 'Rain in a dream means tears, and tears in a dream mean rain.', 'ฝันเห็นฝนแปลว่าน้ำตา ฝันเห็นน้ำตาแปลว่าฝน', place('told by many Slavic peoples', 'ชาวสลาฟหลายกลุ่มพูดเหมือนกัน')),
    say('fire', 'bulgarian', ['gura'], 'A house on fire is good: there will be a wedding.', 'ไฟไหม้บ้านถือว่าดี จะมีงานแต่ง', place('near Teteven', 'แถบเมืองเตเตเวน')),
    say('wedding', 'north-macedonian', ['gura'], 'See yourself at a wedding and you will have a squabble with someone.', 'ฝันว่าตัวเองอยู่ในงานแต่ง จะมีเรื่องเถียงกับใครสักคน', place('Prilep, 1892', 'เมืองปรีเลป ค.ศ. 1892')),
    say('sun-moon', 'ukrainian', ['gura'], 'The sun means that someone has fallen in love with you.', 'ฝันเห็นพระอาทิตย์ แปลว่ามีคนแอบรัก', place('the Rivne region', 'แคว้นรีฟเน')),
    say('bathing', 'ukrainian', ['gura'], 'Wash yourself in a dream and you will soon be washing and cleaning the whole house.', 'ฝันว่าล้างตัว อีกไม่นานจะได้ซักล้างทำความสะอาดทั้งบ้าน', place('the Rivne region', 'แคว้นรีฟเน')),
  ],
} satisfies Partial<WorldDreams>
