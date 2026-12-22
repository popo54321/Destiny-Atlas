// "What happened in it?" for the animal dreams (ROADMAP J32). Every choice is one that an opened
// source reads in its own way: the Chinese lines are in 周公解夢, the Western ones in Miller, and
// the Thai ones on the pages the dream already cites or on those named here.
import { THAIRATH_ANIMALS, thairath } from '../thaiPages.ts'
import { KHAN_FIRE, KHAN_PIG, KOREA_HERALD, AGNI, QURAN_COWS } from '../countries.ts'
import type { DreamChoices } from '../types.ts'
import { choice } from './make.ts'

const RUNNING = thairath('belief/2731177', 'รวมคำทำนาย "ฝันว่าวิ่ง" ในรูปแบบต่างๆ หมายความว่าอย่างไรบ้าง')
const CENTIPEDE_BITE = thairath('belief/2514387', 'เปิดตำราทำนาย "ฝันว่าตะขาบกัด" โชคดีหรือร้าย หมายความว่าอย่างไร')

export const ANIMAL_CHOICES: Readonly<Record<string, DreamChoices>> = {
  snake: {
    sources: [RUNNING, AGNI],
    choices: [
      choice('bitten', 'It bit you', 'โดนงูกัด', {
        thai: ['A nudge to be careful: someone may be working against you, or be friendly because they want something. Take care on the road too.', 'ให้ระวังตัวหน่อย อาจมีคนคิดไม่ดีหรือเข้ามาเพราะหวังผลประโยชน์ และให้ระวังเรื่องการเดินทางด้วย'],
        chinese: ['A lot of money is coming.', 'ว่าจะได้เงินก้อนใหญ่', '蛇蛟人主得大財'],
        western: ['Don’t let someone talk you into a bad choice, and keep an eye on your business.', 'อย่าให้ใครชวนไปในทางที่ไม่ดี และดูแลเรื่องงานให้รอบคอบ'],
      }),
      choice('came', 'It came towards you but didn’t bite', 'งูเลื้อยเข้ามาหา แต่ไม่กัด', {
        thai: ['A friend may turn out to want something from you, so choose your company with care.', 'เพื่อนบางคนอาจเข้ามาเพราะหวังผลประโยชน์ ช่วงนี้เลือกคบคนหน่อย'],
      }),
      choice('ran', 'You ran from a big black snake', 'วิ่งหนีงูใหญ่สีดำ', {
        thai: ['You will meet someone powerful and work goes well, but don’t trust people too quickly.', 'จะได้เจอคนมีอำนาจ การงานไปได้ดี แต่อย่าเพิ่งไว้ใจใครง่ายๆ'],
      }),
      choice('coiled', 'It coiled round you', 'โดนงูรัด', {
        thai: ['Single people will soon meet a partner. Round the neck means a partner with more money than you.', 'คนโสดจะเจอเนื้อคู่เร็วๆ นี้ ถ้ารัดคอว่าจะได้คู่ที่ฐานะดีกว่า'],
        chinese: ['A child who will do well.', 'ว่าจะได้ลูกที่เติบโตไปได้ดี', '蛇遶身者生貴子'],
      }),
      choice('killed', 'You killed it', 'ตีงูจนตาย', {
        thai: ['Someone will like you, though you may not be ready for love yet.', 'จะมีคนมาชอบ แต่ใจยังไม่พร้อมจะรักใคร'],
        western: ['You have made the most of your chances, and you will win over the people who oppose you.', 'ได้ใช้โอกาสอย่างเต็มที่แล้ว และจะเอาชนะคนที่คอยขัดขวางได้'],
        indian: ['Killing a snake is on its list of uneasy dreams. Its advice: go back to sleep, bathe in the morning and say a prayer.', 'ฝันว่าฆ่างูอยู่ในกลุ่มฝันที่ไม่ค่อยสบายใจ ตำราแนะนำให้นอนต่อ ตื่นเช้าค่อยอาบน้ำและสวดมนต์'],
      }),
      choice('caught', 'You caught it', 'จับงูได้', {
        thai: ['Good: some luck from a small gamble, or a child for a married couple.', 'ว่าดี จะมีโชคจากการเสี่ยงดวง คนที่แต่งงานแล้วว่าจะได้ลูก'],
      }),
      choice('house', 'It came into the house', 'งูเข้าบ้าน', {
        thai: ['Work moves ahead and a senior backs you. Look after your health a little.', 'การงานก้าวหน้า มีผู้ใหญ่คอยช่วย แต่ดูแลสุขภาพหน่อย'],
        chinese: ['Money is coming.', 'ว่าจะได้เงิน', '龍蛇入門主得財'],
      }),
      choice('many', 'There were many snakes', 'มีงูหลายตัว', {
        thai: ['If they left you alone, news is on its way from relatives far off or old friends. A huge number means get ready for a problem, and don’t lend money for now.', 'ถ้าไม่กัด ว่าจะได้ข่าวจากญาติที่อยู่ไกลหรือเพื่อนเก่า ถ้าเยอะมากให้เตรียมรับมือกับปัญหา และช่วงนี้อย่าเพิ่งให้ใครยืมเงิน'],
      }),
      choice('big', 'It was very big', 'งูตัวใหญ่มาก', {
        thai: ['Someone senior or higher up will help you, and there may be some money luck.', 'จะมีผู้ใหญ่คอยช่วย และอาจมีโชคเรื่องเงิน'],
      }),
      choice('green', 'It was green', 'งูสีเขียว', {
        thai: ['Single people will meet the partner they have waited for.', 'คนโสดจะเจอคนที่รอมานาน และจะเป็นรักที่ถูกใจมาก'],
        chinese: ['Lucky.', 'ว่าดี', '蛇赤黑口舌青吉'],
      }),
      choice('red-black', 'It was red or black', 'งูสีแดงหรือสีดำ', {
        chinese: ['Arguments, so mind your words.', 'ว่าจะมีปากเสียง ให้ระวังคำพูด', '蛇赤黑口舌青吉'],
      }),
      choice('white', 'It was white', 'งูสีขาวหรืองูเผือก', {
        thai: ['You will meet a good friend, or a workmate who has your back.', 'จะได้เจอเพื่อนดีๆ หรือเพื่อนร่วมงานที่คอยช่วยกัน'],
        chinese: ['Official papers or matters to deal with. The book says the same of a yellow one.', 'ว่าจะมีเรื่องต้องติดต่อราชการ งูสีเหลืองก็ว่าไว้แบบเดียวกัน', '蛇黃白主有官事'],
      }),
    ],
  },
  naga: {
    choices: [
      choice('rode', 'You rode it up to the sky', 'ขี่ขึ้นฟ้า', { chinese: ['Great rank and respect.', 'ว่าจะได้ตำแหน่งสูงและมีคนนับถือ', '乘龍上天大主貴'] }),
      choice('flew', 'It was flying', 'กำลังบิน', { chinese: ['A post, and a high one.', 'ว่าจะได้ตำแหน่งใหญ่โต', '龍飛有官位大貴'] }),
      choice('water', 'It was asleep in the water', 'นอนอยู่ในน้ำ', { chinese: ['What you are asking for will come.', 'ว่าสิ่งที่ขอไว้จะสำเร็จ', '龍眠水中求事遂'] }),
      choice('door', 'It was at your door', 'อยู่ที่หน้าประตูบ้าน', { chinese: ['Very lucky, and things will thrive.', 'ว่าดีมาก อะไรๆ จะเจริญขึ้น', '龍當門者大吉昌'] }),
      choice('dead', 'It was dead', 'ตายแล้ว', { chinese: ['A step down at work, so look after your position.', 'ว่าอาจเสียตำแหน่ง ให้ดูแลงานในมือให้ดี', '龍死亡主失貴位'] }),
    ],
  },
  tiger: {
    sources: [THAIRATH_ANIMALS, KHAN_FIRE],
    choices: [
      choice('bitten', 'It bit you', 'โดนเสือกัด', {
        western: ['An attack stands for a setback that gets you down for a while.', 'โดนเสือทำร้ายว่าจะมีเรื่องไม่เป็นไปตามหวังให้ท้อใจอยู่พักหนึ่ง'],
        korean: ['Good, surprisingly: you come under the care of someone powerful, and honour, money or a promotion follow.', 'กลับว่าดี จะได้อยู่ในความดูแลของคนมีอำนาจ แล้วได้ชื่อเสียง เงินทอง หรือเลื่อนตำแหน่ง'],
      }),
      choice('killed', 'You killed it or chased it off', 'ฆ่าหรือไล่เสือไปได้', {
        thai: ['Your bad luck is over.', 'ว่าหมดเคราะห์หมดโศก'],
        chinese: ['Great authority comes to you.', 'ว่าจะได้อำนาจหน้าที่ใหญ่', '殺虎豹主得重印'],
        western: ['You will do very well in everything you take on.', 'ทำอะไรก็จะสำเร็จดีมาก'],
      }),
      choice('ran', 'It ran away from you', 'เสือวิ่งหนี', { western: ['You will get past what stands in your way and move up.', 'จะผ่านอุปสรรคไปได้และก้าวหน้าขึ้น'] }),
      choice('rode', 'You rode it', 'ได้ขี่เสือ', { chinese: ['Nothing bad will happen.', 'ว่าจะไม่มีเรื่องร้าย', '騎虎行者無惡事'] }),
      choice('house', 'It came into the house', 'เสือเข้าบ้าน', { chinese: ['A bigger job.', 'ว่าจะได้งานที่ใหญ่ขึ้น', '虎入宅中官職重'] }),
      choice('roared', 'It roared', 'เสือคำราม', { chinese: ['A new post.', 'ว่าจะได้ตำแหน่งใหม่', '猛虎大吼主得官'] }),
      choice('caged', 'It was in a cage', 'เสืออยู่ในกรง', { western: ['You will get the better of your rivals.', 'จะเอาชนะคู่แข่งได้'] }),
    ],
  },
  dog: {
    sources: [THAIRATH_ANIMALS],
    choices: [
      choice('bitten', 'It bit you', 'โดนหมากัด', {
        thai: ['Someone close may bring you a worry.', 'คนใกล้ตัวอาจเอาเรื่องหนักใจมาให้'],
        western: ['A partner at home or at work who likes to argue.', 'คู่ชีวิตหรือหุ้นส่วนที่ชอบเถียง'],
      }),
      choice('friendly', 'It was friendly or licked you', 'หมามาคลอเคลียหรือเลีย', {
        thai: ['A rival becomes a friend.', 'คู่แข่งจะกลายเป็นมิตร'],
        western: ['A big gain, and friends you can count on.', 'จะได้กำไรก้อนใหญ่และมีเพื่อนที่ไว้ใจได้'],
      }),
      choice('barked', 'It barked', 'หมาเห่า', {
        chinese: ['A dog barking at its own owner: watch your money.', 'หมาเห่าเจ้าของว่าให้ระวังเรื่องเงิน', '犬吠主人失財凶'],
        western: ['News that isn’t what you hoped for.', 'จะได้ข่าวที่ไม่ค่อยถูกใจ'],
      }),
      choice('own', 'It was a fine dog of your own', 'เป็นหมาดีๆ ของตัวเอง', { western: ['Solid wealth.', 'ฐานะจะมั่นคง'] }),
      choice('small', 'It was a little dog', 'เป็นหมาตัวเล็ก', { western: ['Your mind is on light, fun things.', 'กำลังสนใจแต่เรื่องเบาๆ สนุกๆ'] }),
    ],
  },
  cat: {
    choices: [
      choice('scratched', 'It attacked or scratched you', 'โดนแมวข่วนหรือทำร้าย', { western: ['Someone may spoil a deal you have worked hard on, so keep your plans to yourself for now.', 'อาจมีคนมาทำให้งานที่ตั้งใจไว้เสีย ช่วงนี้อย่าเพิ่งเล่าแผนให้ใครฟัง'] }),
      choice('drove', 'You chased it away', 'ไล่แมวไปได้', { western: ['You get over big obstacles, and your fortune and good name grow.', 'จะผ่านอุปสรรคใหญ่ไปได้ แล้วเงินทองและชื่อเสียงจะดีขึ้น'] }),
      choice('mouse', 'It caught a mouse', 'แมวจับหนู', { chinese: ['A lot of money.', 'ว่าจะได้เงินก้อนใหญ่', '貓捕鼠者大得財'] }),
      choice('white', 'It was white', 'แมวสีขาว', { western: ['Something that looks harmless may turn into a tangle.', 'เรื่องที่ดูไม่มีอะไรอาจกลายเป็นเรื่องยุ่ง'] }),
      choice('meowed', 'It cried or meowed', 'แมวร้อง', { western: ['A friend may not be on your side.', 'เพื่อนบางคนอาจไม่ได้อยู่ข้างเดียวกัน'] }),
    ],
  },
  elephant: {
    sources: [RUNNING],
    choices: [
      choice('rode', 'You rode it', 'ได้ขี่ช้าง', { western: ['Solid wealth, and respect you wear well.', 'ฐานะมั่นคงและมีคนนับถือ'], indian: ['Lucky.', 'ว่าดี'] }),
      choice('fed', 'You fed it', 'ให้อาหารช้าง', { western: ['People look up to you for being kind.', 'คนจะนับถือเพราะความใจดี'] }),
      choice('fun', 'You ran from it, laughing', 'วิ่งหนีช้างแบบสนุก', { thai: ['A bigger business, and people with influence.', 'จะได้เริ่มธุรกิจที่ใหญ่ขึ้น และได้เจอคนมีอิทธิพล'] }),
      choice('afraid', 'You ran from it, scared', 'วิ่งหนีช้างแบบกลัว', { thai: ['A nudge to take care for a while.', 'ช่วงนี้ให้ระวังตัวหน่อย'] }),
      choice('white', 'It was white', 'ช้างเผือก', { thai: ['Big luck, or a fine child.', 'จะมีโชคใหญ่ หรือได้ลูกที่ดี'], chinese: ['Promotion.', 'ว่าจะได้เลื่อนตำแหน่ง', '白象江豬官位至'] }),
      choice('many', 'There were many', 'ช้างหลายตัว', { thai: ['Many people will back you.', 'จะมีคนคอยช่วยหลายคน'], western: ['Great success.', 'จะรุ่งเรืองมาก'] }),
      choice('one', 'There was just one', 'ช้างตัวเดียว', { western: ['A small life, but a solid one.', 'อยู่แบบพอมีพอกิน แต่มั่นคง'] }),
    ],
  },
  'cow-buffalo': {
    sources: [QURAN_COWS],
    choices: [
      choice('home', 'A cow came home', 'วัวเดินเข้าบ้าน', { chinese: ['Wealth for the family.', 'ว่าครอบครัวจะร่ำรวย', '黃牛來家主富貴'] }),
      choice('out', 'It walked out of the gate', 'เดินออกจากบ้าน', { chinese: ['Something good is about to happen.', 'ว่าเรื่องดีๆ กำลังจะมา', '牛出門好事立至'] }),
      choice('butted', 'It butted you', 'โดนขวิด', { chinese: ['Plans don’t work out for now, so take them slowly.', 'ช่วงนี้ทำอะไรอาจยังไม่สำเร็จ ค่อยๆ ทำไปก่อน', '牛觸人凡事不成'] }),
      choice('chased', 'It chased you', 'โดนวิ่งไล่', { western: ['Rivals at work may be jealous.', 'คู่แข่งเรื่องงานอาจอิจฉา'] }),
      choice('calf', 'It had a calf', 'ออกลูก', { chinese: ['You get what you ask for.', 'ว่าขออะไรก็ได้ตามที่ขอ', '牛生犢所求皆得'] }),
      choice('rode', 'You rode it into town', 'ได้ขี่เข้าเมือง', { chinese: ['Happy news.', 'ว่าจะมีข่าวดี', '騎牛入城有喜臨'] }),
      choice('uphill', 'You led it up a hill', 'จูงขึ้นเขา', { chinese: ['Riches.', 'ว่าจะร่ำรวย', '牽牛上山主富貴'] }),
      choice('white', 'It was a white bull', 'เป็นวัวตัวผู้สีขาว', { western: ['You grow in wisdom, and there is usually a gain.', 'จะคิดอะไรได้ลึกขึ้น และมักได้กำไรด้วย'] }),
      choice('fat-thin', 'Some were fat and some were thin', 'มีทั้งตัวอ้วนและตัวผอม', { islamic: ['The king’s dream in the Qur’an: good years, then hard ones. Put something aside while things are going well.', 'เหมือนฝันของกษัตริย์ในอัลกุรอาน ปีที่ดีมาก่อนแล้วตามด้วยปีที่ลำบาก ช่วงที่ยังดีอยู่ให้เก็บออมไว้บ้าง'] }),
    ],
  },
  horse: {
    choices: [
      choice('fast', 'You rode a fast horse', 'ขี่ม้าวิ่งเร็ว', { chinese: ['Lucky. A slow one is not.', 'ว่าดี แต่ถ้าม้าวิ่งช้าว่าไม่ค่อยดี', '乘馬快吉鈍主凶'] }),
      choice('runaway', 'It bolted with you', 'ม้าพาวิ่งเตลิด', { western: ['A friend or a boss makes a mistake that costs you.', 'เพื่อนหรือหัวหน้าทำพลาดแล้วกระทบมาถึงตัว'] }),
      choice('bitten', 'It bit you', 'โดนม้ากัด', { chinese: ['A post with good pay.', 'ว่าจะได้ตำแหน่งและรายได้ดี', '被馬咬有祿位至'] }),
      choice('white', 'It was white', 'ม้าสีขาว', { chinese: ['Riding a white horse: look after your health.', 'ขี่ม้าขาวว่าให้ดูแลสุขภาพ', '乘白馬者主疾病'], western: ['Good times and pleasant company.', 'เงินทองดีและมีเพื่อนที่คุยถูกคอ'] }),
      choice('black', 'It was black', 'ม้าสีดำ', { western: ['Money goes well, though you may not feel content.', 'เงินทองดี แต่ใจอาจยังไม่พอใจ'] }),
      choice('indoors', 'It danced in front of the house', 'ม้าเต้นอยู่หน้าบ้าน', { chinese: ['Bad things scatter and go.', 'ว่าเรื่องร้ายจะหายไป', '馬舞庭前凶事散'] }),
    ],
  },
  pig: {
    sources: [KOREA_HERALD, KHAN_PIG],
    choices: [
      choice('hugged', 'You hugged it, or it came to you', 'กอดหมู หรือหมูเดินเข้ามาหา', { korean: ['The best pig dream there is: money is on its way.', 'เป็นฝันเห็นหมูที่ดีที่สุด เงินทองกำลังจะมา'] }),
      choice('away', 'It ran off, or you drove it out', 'หมูหนีไป หรือไล่หมูออกไป', { korean: ['Money that nearly came may slip by, so check the details before you agree to anything.', 'เงินที่เกือบได้อาจหลุดไป ก่อนตกลงอะไรให้เช็กรายละเอียดก่อน'] }),
      choice('killed', 'You killed it', 'ฆ่าหมู', { thai: ['A busy, unsettled time at work.', 'งานจะยุ่งและวุ่นวายสักพัก'], chinese: ['Very lucky.', 'ว่าดีมาก', '殺豬豖者大吉利'] }),
      choice('fat', 'It was fat and healthy', 'หมูอ้วนแข็งแรง', { western: ['Things go reasonably well.', 'เรื่องต่างๆ ไปได้ดีพอสมควร'] }),
      choice('mud', 'It was rolling in mud', 'หมูนอนคลุกโคลน', { western: ['Choose your company with care.', 'ให้เลือกคบคนหน่อย'] }),
      choice('piglets', 'It had piglets', 'หมูมีลูกหลายตัว', { western: ['Plans move forward.', 'สิ่งที่ทำอยู่จะก้าวหน้า'] }),
      choice('ate', 'You ate pork', 'ได้กินหมู', { chinese: ['A nudge to look after your health.', 'ให้ดูแลสุขภาพ', '食豬肉主疾病至'] }),
    ],
  },
  fish: {
    choices: [
      choice('caught', 'You caught some', 'จับปลาได้', { chinese: ['Very lucky, with a net or a line.', 'ว่าดีมาก ทั้งใช้แหและใช้เบ็ด', '張網捕魚大吉利', '水中釣魚大吉利'], western: ['Money you earn through your own skill.', 'จะได้เงินจากฝีมือตัวเอง'] }),
      choice('none', 'You fished and caught nothing', 'ตกปลาแต่ไม่ได้สักตัว', { western: ['What you are after needs another plan.', 'สิ่งที่อยากได้ต้องลองเปลี่ยนวิธี'] }),
      choice('many', 'There was a whole shoal', 'ปลาว่ายเป็นฝูง', { chinese: ['Money.', 'ว่าจะได้เงิน', '群魚游水主有財'] }),
      choice('big', 'A big fish leapt', 'ปลาใหญ่กระโดด', { chinese: ['Your name gets known.', 'ว่าจะมีชื่อเสียง', '大魚揚動主聲名'] }),
      choice('carp', 'It was a carp', 'เป็นปลาคาร์ปหรือปลาไน', { chinese: ['A pregnancy in the family.', 'ว่าจะมีคนในบ้านตั้งท้อง', '鯉魚妻有孕大吉'] }),
      choice('dead', 'They were dead', 'ปลาตาย', { western: ['Take care of your money.', 'ให้ดูแลเรื่องเงินให้ดี'] }),
      choice('ate', 'You ate it', 'ได้กินปลา', { western: ['Warm friendships that last.', 'ได้ความผูกพันที่อบอุ่นและยืนยาว'] }),
    ],
  },
  bird: {
    choices: [
      choice('arms', 'It flew into your arms', 'นกบินเข้ามาในอ้อมแขน', { chinese: ['Lucky, whatever the bird.', 'ว่าดี ไม่ว่าจะเป็นนกอะไร', '飛鳥入懷皆主吉'] }),
      choice('caught', 'You caught it', 'จับนกได้', { chinese: ['News from far away.', 'ว่าจะได้ข่าวจากแดนไกล', '捉住飛鳥遠信至'], western: ['Not bad at all.', 'ถือว่าไม่เลวเลย'] }),
      choice('flying', 'It was flying', 'นกกำลังบิน', { western: ['Good times ahead: what bothers you fades away.', 'ช่วงดีๆ กำลังมา เรื่องกวนใจจะค่อยๆ หายไป'] }),
      choice('hurt', 'It was hurt', 'นกบาดเจ็บ', { western: ['Sadness over one of the children.', 'อาจมีเรื่องเสียใจเพราะลูกหลาน'] }),
      choice('squabbling', 'Birds were squabbling', 'นกส่งเสียงทะเลาะกัน', { chinese: ['Crows and sparrows squabbling: a meal with drinks.', 'กากับนกกระจอกทะเลาะกันว่าจะได้กินเลี้ยง', '鴉雀相噪主酒食'] }),
    ],
  },
  rat: {
    choices: [
      choice('killed', 'You caught or killed it', 'จับหรือฆ่าหนูได้', { western: ['You win, whatever the contest.', 'จะชนะไม่ว่าแข่งเรื่องอะไร'] }),
      choice('clothes', 'It bit your clothes', 'หนูกัดเสื้อผ้า', { chinese: ['You get what you ask for.', 'ว่าจะได้สิ่งที่ขอ', '鼠咬人衣所求得'] }),
      choice('white', 'It was white', 'หนูสีขาว', { thai: ['Money worries ease.', 'เรื่องเงินที่หนักใจจะเบาลง'], chinese: ['A white rat showing the way: someone will help you.', 'หนูขาวนำทางว่าจะมีคนช่วยเหลือ', '白鼠引路人提攜'] }),
      choice('ran', 'It ran past', 'หนูวิ่งผ่านไป', { chinese: ['Happy news.', 'ว่าจะมีข่าวดี', '鼠大走主有喜事'] }),
      choice('many', 'There were lots', 'หนูเยอะมาก', { thai: ['Unexpected luck.', 'จะมีโชคแบบไม่คาดคิด'] }),
    ],
  },
  spider: {
    choices: [
      choice('spinning', 'It was spinning a web', 'แมงมุมกำลังชักใย', { western: ['A happy, safe home.', 'บ้านจะมีความสุขและปลอดภัย'] }),
      choice('bitten', 'It bit you', 'โดนแมงมุมกัด', { western: ['Someone may let you down, so be careful whom you trust.', 'อาจมีคนทำให้ผิดหวัง ให้ดูว่าไว้ใจใครได้'] }),
      choice('killed', 'You killed it', 'ฆ่าแมงมุม', { western: ['A tiff with your partner.', 'อาจมีเรื่องงอนกับแฟน'] }),
      choice('many', 'There were many', 'มีแมงมุมหลายตัว', { thai: ['Bad turns to good, and a rival becomes a friend.', 'ร้ายจะกลายเป็นดี คู่แข่งจะกลายเป็นมิตร'], western: ['The best spider dream: luck, health and friends.', 'เป็นฝันเห็นแมงมุมที่ดีที่สุด ทั้งโชค สุขภาพ และเพื่อน'] }),
    ],
  },
  bees: {
    sources: [RUNNING],
    choices: [
      choice('stung', 'One stung you', 'โดนผึ้งต่อย', { chinese: ['On the foot: money and happy news.', 'โดนต่อยที่เท้าว่าจะได้เงินและมีข่าวดี', '蜂螫人腳有財喜'], western: ['A small loss through a friend.', 'อาจเสียอะไรเล็กน้อยเพราะเพื่อน'] }),
      choice('chased', 'They chased you', 'โดนผึ้งไล่', { thai: ['You meet new people, and good news comes about money and work. Any hitch is a small one.', 'จะได้เจอคนใหม่ๆ และมีข่าวดีเรื่องเงินและงาน ถ้าติดขัดก็แค่เล็กน้อย'] }),
    ],
  },
  centipede: {
    sources: [CENTIPEDE_BITE],
    choices: [
      choice('bitten', 'It bit you', 'โดนตะขาบกัด', { thai: ['Someone brings you luck, or a large sum of money.', 'จะมีคนนำโชคมาให้ หรือได้เงินก้อนโต'], chinese: ['A long life.', 'ว่าอายุยืน', '蜈蚣咬人壽命吉'] }),
      choice('big', 'It was big', 'ตะขาบตัวใหญ่', { thai: ['Days may not run smoothly for a while, so take them one at a time.', 'ช่วงนี้อาจไม่ค่อยราบรื่น ค่อยๆ แก้ไปทีละเรื่อง'] }),
      choice('small', 'It was small', 'ตะขาบตัวเล็ก', { thai: ['A little luck you didn’t expect.', 'จะมีโชคเล็กๆ แบบไม่คาดคิด'] }),
      choice('killed', 'You killed it', 'ฆ่าตะขาบ', { thai: ['Be careful with strangers who want something.', 'ให้ระวังคนแปลกหน้าที่เข้ามาหวังผลประโยชน์'] }),
    ],
  },
}
