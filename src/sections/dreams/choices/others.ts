// "What happened in it?" for the dreams that are not about animals (ROADMAP J32). The rules are
// those of animals.ts: a choice is here only because an opened source reads it in its own way.
import { thairath } from '../thaiPages.ts'
import { AGNI, JOONGANG, KOREA_HERALD } from '../countries.ts'
import type { DreamChoices } from '../types.ts'
import { choice } from './make.ts'

const RUNNING = thairath('belief/2731177', 'รวมคำทำนาย "ฝันว่าวิ่ง" ในรูปแบบต่างๆ หมายความว่าอย่างไรบ้าง')

export const OTHER_CHOICES: Readonly<Record<string, DreamChoices>> = {
  teeth: {
    sources: [JOONGANG],
    choices: [
      choice('upper', 'The top ones came out', 'ฟันบนหลุด', { thai: ['Two top teeth: go easy on each other, or you and your partner may argue.', 'หลุดสองซี่บนให้ใจเย็นกับแฟน ระวังมีปากเสียงกัน'] }),
      choice('lower', 'The bottom ones came out', 'ฟันล่างหลุด', { thai: ['Two bottom teeth: someone older than you takes a liking to you.', 'หลุดสองซี่ล่างว่าจะมีคนอายุมากกว่ามาชอบ'] }),
      choice('no-blood', 'There was no blood', 'ฟันหลุดแต่ไม่มีเลือด', { thai: ['Work starts to change for the better.', 'การงานเริ่มเปลี่ยนไปในทางที่ดี'] }),
      choice('broken', 'They broke', 'ฟันหักหรือฟันแตก', { thai: ['A small falling-out at home. Be extra kind to the older people there.', 'คนในบ้านอาจผิดใจกันเล็กน้อย ช่วงนี้ดูแลน้ำใจผู้ใหญ่ในบ้านให้มากหน่อย'] }),
      choice('grew', 'New ones grew', 'ฟันงอกใหม่', { chinese: ['Children and grandchildren who do well.', 'ว่าลูกหลานจะรุ่งเรือง', '齒落更生子孫興'] }),
      choice('rotten', 'It was a bad tooth', 'เป็นฟันผุ', { korean: ['Something that has bothered you gets settled.', 'เรื่องที่กวนใจมานานจะคลี่คลาย'] }),
      choice('filled', 'You had them filled', 'ไปอุดฟัน', { western: ['You get back something valuable you had lost.', 'จะได้ของมีค่าที่หายไปคืนมา'] }),
      choice('cleaned', 'You brushed or washed them', 'แปรงฟันหรือล้างฟัน', { chinese: ['No illness.', 'ว่าจะไม่เจ็บป่วย', '刷牙者病患不生'], western: ['It takes effort to keep what you have.', 'ต้องลงแรงหน่อยถึงจะรักษาสิ่งที่มีไว้ได้'] }),
    ],
  },
  hair: {
    sources: [AGNI],
    choices: [
      choice('cut', 'It was cut', 'ตัดผม', { thai: ['Life gets better, at work and in love.', 'ชีวิตจะดีขึ้น ทั้งการงานและความรัก'], chinese: ['Things may be tense at home, so be gentle with each other.', 'ในบ้านอาจมีเรื่องตึงเครียด ใจเย็นๆ กันไว้', '剃頭剪髮家內凶'] }),
      choice('combed', 'You combed it', 'หวีผม', { chinese: ['All your worries go.', 'ว่าเรื่องกลุ้มใจจะหายไปหมด', '梳頭洗面百憂去'], western: ['Neat, well-combed hair: your fortune improves.', 'ผมหวีเรียบร้อยว่าอะไรๆ จะดีขึ้น'] }),
      choice('grey', 'It turned grey or white', 'ผมหงอก', { chinese: ['A long life.', 'ว่าอายุยืน', '頭白主長命大吉'], western: ['Worry about a relative or a friend. Give them a call.', 'อาจเป็นห่วงญาติหรือเพื่อน ลองโทรหาดู'], indian: ['Lucky.', 'ว่าดี'] }),
      choice('grew', 'It grew back', 'ผมงอกใหม่', { chinese: ['A long life.', 'ว่าอายุยืน', '頭鬚再生主長命'] }),
      choice('shaved', 'Your head was shaved', 'โกนหัว', { indian: ['On its list of uneasy dreams. Its advice: go back to sleep, bathe in the morning and say a prayer.', 'อยู่ในกลุ่มฝันที่ไม่ค่อยสบายใจ ตำราแนะนำให้นอนต่อ ตื่นเช้าค่อยอาบน้ำและสวดมนต์'] }),
    ],
  },
  blood: {
    choices: [
      choice('cut', 'You cut yourself', 'โดนของมีคมบาด', { chinese: ['A meal with drinks. Cutting yourself by accident is very lucky.', 'ว่าจะได้กินเลี้ยง และถ้าพลาดไปโดนมีดเองว่าดีมาก', '刀傷出血主酒食', '刀斧自傷主大吉'] }),
      choice('hands', 'It was on your hands', 'เลือดเปื้อนมือ', { chinese: ['On hands or feet: very lucky.', 'เลือดที่มือหรือเท้าว่าดีมาก', '手足膿血出大吉'], western: ['Look after yourself and your own affairs for now.', 'ช่วงนี้ดูแลตัวเองและเรื่องของตัวเองก่อน'] }),
      choice('clothes', 'It was on your clothes', 'เลือดเปื้อนเสื้อผ้า', { western: ['Someone may envy how well your work is going, so be careful with new friends.', 'อาจมีคนอิจฉาที่งานกำลังไปได้ดี ให้ระวังเพื่อนที่เพิ่งรู้จัก'] }),
    ],
  },
  baby: {
    choices: [
      choice('newborn', 'It had just been born', 'เด็กเพิ่งเกิด', { chinese: ['Very lucky, boy or girl.', 'ว่าดีมาก ไม่ว่าชายหรือหญิง', '新生男女主大吉'] }),
      choice('held', 'You were holding it', 'อุ้มเด็ก', { chinese: ['Gossip or a small argument.', 'อาจมีคนนินทาหรือเถียงกันเล็กน้อย', '抱小兒女主口舌'] }),
      choice('smiling', 'It was bright and clean', 'เด็กน่ารักสดใส', { western: ['Your love is returned, and you have many warm friends.', 'รักใครเขาก็รักตอบ และมีเพื่อนดีๆ หลายคน'] }),
      choice('crying', 'It was crying', 'เด็กร้องไห้', { western: ['A let-down, or feeling run-down. Get some rest.', 'อาจมีเรื่องผิดหวังหรือร่างกายไม่ค่อยแข็งแรง พักผ่อนให้พอ'] }),
      choice('walking', 'It walked by itself', 'เด็กเดินได้เอง', { western: ['You stand on your own feet.', 'พึ่งพาตัวเองได้'] }),
    ],
  },
  'dead-person': {
    sources: [JOONGANG],
    choices: [
      choice('parent', 'It was a parent or an elder of yours', 'เป็นพ่อแม่หรือผู้ใหญ่ในบ้านที่ล่วงลับไปแล้ว', { chinese: ['Very lucky.', 'ว่าดีมาก', '見先亡尊長大吉'], western: ['Think twice before you sign anything, and listen to the advice.', 'ก่อนเซ็นอะไรให้คิดดีๆ และลองฟังคำแนะนำนั้น'], korean: ['A good sign. Lottery winners often tell of it.', 'เป็นลางดี คนที่ถูกลอตเตอรี่มักเล่าว่าฝันแบบนี้'] }),
      choice('stranger', 'It was someone you didn’t know', 'เป็นคนที่ไม่รู้จัก', { thai: ['A windfall, or good news from far away.', 'จะได้ลาภลอย หรือมีข่าวดีจากแดนไกล'] }),
      choice('smiled', 'They smiled', 'เขายิ้มให้', { thai: ['They have come to bring you luck.', 'เขามาให้โชค'] }),
      choice('sad', 'They looked sad', 'เขาดูเศร้า', { thai: ['They may want you to make merit for them.', 'เขาอาจอยากให้ทำบุญไปให้'] }),
      choice('food', 'They asked for food', 'เขามาขอกินข้าว', { chinese: ['Lucky.', 'ว่าดี', '先祖考言求食吉'] }),
      choice('cried', 'They cried in your arms', 'เขากอดแล้วร้องไห้', { chinese: ['Money is coming.', 'ว่าจะได้เงิน', '死人哭懷者得財'] }),
      choice('alive', 'They came back to life', 'เขาฟื้นขึ้นมา', { chinese: ['News is on its way.', 'ว่าจะมีข่าวส่งมา', '死人復活主有信'] }),
    ],
  },
  ghost: {
    choices: [
      choice('fought', 'You fought it', 'สู้กับผี', { chinese: ['A longer life.', 'ว่าอายุจะยืนขึ้น', '與鬼鬥者主延壽'] }),
      choice('ran', 'You ran away from it', 'วิ่งหนีผี', { thai: ['Bad luck is ending and luck is coming.', 'กำลังจะหมดเคราะห์และมีโชคเข้ามา'] }),
      choice('spoke', 'It spoke to you', 'ผีพูดด้วย', { western: ['Don’t let people talk you into things.', 'อย่าให้ใครชวนไปทำอะไรง่ายๆ'] }),
    ],
  },
  water: {
    sources: [KOREA_HERALD, JOONGANG, AGNI],
    choices: [
      choice('clear', 'It was clear', 'น้ำใส', { chinese: ['Very lucky.', 'ว่าดีมาก', '大水澄清大吉利'], western: ['Good times, and things go well.', 'จะมีความสุขและอะไรๆ ก็ราบรื่น'], indian: ['Lucky.', 'ว่าดี'] }),
      choice('muddy', 'It was muddy', 'น้ำขุ่น', { western: ['A gloomy patch, so go carefully.', 'ช่วงนี้อาจไม่ค่อยสดใส ทำอะไรให้ระวังหน่อย'], korean: ['Not a good sign, the opposite of clear water.', 'ว่าไม่ค่อยดี ตรงข้ามกับน้ำใส'], indian: ['On its list of uneasy dreams. Its advice: go back to sleep, bathe in the morning and say a prayer.', 'อยู่ในกลุ่มฝันที่ไม่ค่อยสบายใจ ตำราแนะนำให้นอนต่อ ตื่นเช้าค่อยอาบน้ำและสวดมนต์'] }),
      choice('waterfall', 'It was a waterfall', 'น้ำตก', { korean: ['A good sign that lottery winners tell of.', 'เป็นลางดี คนที่ถูกลอตเตอรี่เคยเล่าว่าฝันเห็น'] }),
      choice('flowing', 'It was flowing, wide and strong', 'น้ำไหลกว้างและแรง', { chinese: ['A wedding.', 'ว่าจะมีงานแต่ง', '水流洋洋有新婚'] }),
      choice('drank', 'You drank it', 'ดื่มน้ำ', { chinese: ['Gain. Drinking on and on means a lot of money.', 'ว่าจะได้กำไร ถ้าดื่มไม่หยุดว่าจะได้เงินก้อนใหญ่', '食水者主得大利', '飲水不休得大財'], western: ['Clear water: what you hope for comes true.', 'ถ้าน้ำใส สิ่งที่หวังไว้จะเป็นจริง'] }),
      choice('house', 'It came into the house', 'น้ำท่วมเข้าบ้าน', { western: ['A hard patch to stand up to. If the water goes down again, so does the trouble.', 'จะมีช่วงที่ต้องอดทน ถ้าน้ำลดในฝัน ปัญหาก็จะลดด้วย'] }),
      choice('walked', 'You walked on it', 'เดินบนน้ำ', { chinese: ['Very lucky.', 'ว่าดีมาก', '水上行者主大吉'] }),
    ],
  },
  fire: {
    sources: [AGNI],
    choices: [
      choice('own', 'Your own house was burning', 'ไฟไหม้บ้านตัวเอง', { thai: ['Two answers: some say luck and a good name, others say a worry. Just take care.', 'ว่าไว้สองแบบ บ้างว่าจะมีโชคและมีชื่อเสียง บ้างว่าอาจมีเรื่องร้อนใจ ช่วงนี้อย่าประมาทก็พอ'], chinese: ['The home will thrive.', 'ว่าบ้านจะเจริญรุ่งเรือง', '火燒自屋主興旺'], western: ['A loving partner and children who listen.', 'คู่ชีวิตรักใคร่และลูกๆ เชื่อฟัง'], indian: ['Lucky.', 'ว่าดี'] }),
      choice('other', 'Someone else’s house was burning', 'ไฟไหม้บ้านคนอื่น', { thai: ['Lots to pay for just now, so save where you can.', 'ช่วงนี้รายจ่ายเยอะ ประหยัดไว้หน่อย'] }),
      choice('smoke', 'Smoke was pouring out', 'มีควันออกมา', { thai: ['Good: a hard spell ends and you start afresh.', 'ว่าดี เรื่องหนักๆ จะจบและได้เริ่มต้นใหม่'], chinese: ['Black smoke: look after your health.', 'ควันดำว่าให้ดูแลสุขภาพ', '火煙黑色主疾病'] }),
      choice('inside', 'You were in the fire', 'ตัวเองอยู่ในกองไฟ', { chinese: ['Someone important helps you.', 'ว่าจะมีผู้ใหญ่คอยช่วย', '身在火中貴人扶'] }),
      choice('big', 'The flames were huge', 'ไฟลุกโชน', { chinese: ['Money.', 'ว่าจะได้เงิน', '火焰炎炎主發財'] }),
      choice('hills', 'A field or hill was burning', 'ไฟไหม้ทุ่งหรือภูเขา', { chinese: ['Great success.', 'ว่าจะรุ่งเรืองมาก', '火燒山野大顯達'] }),
      choice('lit', 'You lit it', 'เป็นคนจุดไฟเอง', { western: ['Pleasant surprises, and a visit to friends far away.', 'จะมีเรื่องดีๆ ให้แปลกใจ และได้ไปหาเพื่อนที่อยู่ไกล'] }),
    ],
  },
  falling: {
    choices: [
      choice('unhurt', 'You were scared but not hurt', 'ตกใจแต่ไม่เจ็บ', { western: ['A hard struggle that ends in success.', 'ต้องเหนื่อยหนักก่อน แล้วจะสำเร็จ'] }),
      choice('hurt', 'You were hurt', 'ตกแล้วเจ็บ', { western: ['A hard patch, and maybe a friend who drifts away.', 'อาจมีช่วงลำบาก และเพื่อนบางคนอาจห่างกันไป'] }),
      choice('mountain', 'You fell off a mountain', 'ตกจากภูเขา', { chinese: ['Your place at work may change, so do your job with care.', 'ตำแหน่งงานอาจเปลี่ยน ทำงานให้รอบคอบ', '昇山落地主失位'] }),
    ],
  },
  flying: {
    choices: [
      choice('sky', 'You flew right up into the sky', 'บินขึ้นไปถึงฟ้า', { chinese: ['Wealth and honour.', 'ว่าจะร่ำรวยและมีเกียรติ', '飛上天富貴大吉'] }),
      choice('wings', 'You had wings', 'มีปีกงอกออกมา', { chinese: ['Very lucky.', 'ว่าดีมาก', '身生羽翼飛大吉'], western: ['White wings over green trees: success in work and love. Black wings: a let-down.', 'ปีกขาวเหนือต้นไม้เขียวว่าการงานและความรักจะสำเร็จ ปีกดำว่าจะมีเรื่องผิดหวัง'] }),
      choice('low', 'You flew low', 'บินต่ำๆ', { western: ['Feeling run-down, and then getting better.', 'ร่างกายอาจไม่ค่อยแข็งแรง แล้วจะดีขึ้น'] }),
      choice('fell', 'You fell but woke up first', 'กำลังตกแล้วตื่นก่อน', { western: ['You put right something that went wrong.', 'จะแก้เรื่องที่พลาดไปได้'] }),
    ],
  },
  crying: {
    choices: [
      choice('loud', 'You cried out loud', 'ร้องไห้โฮ', { chinese: ['Joy is on its way.', 'ว่าความสุขกำลังจะมา', '放聲大哭歡樂至'] }),
      choice('together', 'You cried with someone', 'ร้องไห้กับคนอื่น', { chinese: ['Something to celebrate.', 'ว่าจะมีเรื่องให้ฉลอง', '與人哭泣有慶賀'] }),
      choice('others', 'Someone else was crying', 'คนอื่นร้องไห้', { western: ['Someone may ask for your help. People who fell out come together again.', 'อาจมีคนมาขอให้ช่วย และคนที่ผิดใจกันจะกลับมาดีกัน'] }),
    ],
  },
  gold: {
    choices: [
      choice('found', 'You found it', 'เก็บได้', { chinese: ['Picking up money is very lucky.', 'เก็บเงินได้ว่าดีมาก', '拾得錢物皆大吉'], western: ['Your skill puts you ahead of others.', 'ความสามารถจะพาให้ก้าวหน้ากว่าคนอื่น'] }),
      choice('lost', 'You lost it', 'ทำหาย', { western: ['Don’t let a good chance pass through carelessness.', 'อย่าเผลอปล่อยโอกาสดีๆ ให้หลุดไป'] }),
      choice('lots', 'There was a great pile', 'ทองกองใหญ่', { thai: ['A long hard spell ends, and luck and a fresh start follow.', 'เรื่องหนักๆ ที่เจอมานานจะจบ แล้วมีโชคและได้เริ่มต้นใหม่'] }),
      choice('held', 'You held it', 'ได้จับทอง', { thai: ['Someone senior brings you luck, and what you hope for works out.', 'จะได้โชคจากผู้ใหญ่ และสิ่งที่หวังไว้จะสำเร็จ'], western: ['You do unusually well in all you try.', 'ทำอะไรก็สำเร็จดีเป็นพิเศษ'] }),
      choice('broke', 'A gold chain broke', 'สร้อยทองขาด', { thai: ['Be patient with your partner, and careful with things you treasure.', 'ใจเย็นกับแฟน และดูแลของรักให้ดี'] }),
    ],
  },
  ring: {
    choices: [
      choice('given', 'You were given one', 'มีคนให้แหวน', { thai: ['Single people meet a partner, and there is some lottery luck.', 'คนโสดจะเจอเนื้อคู่ และมีโชคจากการเสี่ยงดวง'], chinese: ['A child who will do well.', 'ว่าจะได้ลูกที่เติบโตไปได้ดี', '得金玉環生貴子'], western: ['A young woman can stop worrying about her partner’s love.', 'ผู้หญิงที่กังวลเรื่องแฟนจะเลิกกังวลได้'] }),
      choice('wearing', 'You were wearing it', 'ใส่แหวนอยู่', { western: ['Something new that you succeed in.', 'จะเริ่มทำเรื่องใหม่แล้วสำเร็จ'] }),
      choice('broken', 'It broke', 'แหวนหัก', { western: ['Couples may argue, so talk things through.', 'คนมีคู่อาจเถียงกัน มีอะไรให้คุยกันดีๆ'] }),
    ],
  },
  rain: {
    sources: [RUNNING],
    choices: [
      choice('cleared', 'It stopped and the sky cleared', 'ฝนหยุดและฟ้าใส', { chinese: ['All your worries go.', 'ว่าเรื่องกลุ้มใจจะหายไปหมด', '天晴雨散百憂去'] }),
      choice('road', 'It rained on you on the road', 'เจอฝนระหว่างทาง', { chinese: ['A meal with drinks.', 'ว่าจะได้กินเลี้ยง', '行路逢雨有酒食'] }),
      choice('ran', 'You ran through it', 'วิ่งตากฝน', { thai: ['More responsibility at work, and money you lent may come back.', 'จะได้รับผิดชอบงานที่ใหญ่ขึ้น และอาจได้เงินที่ให้ยืมคืน'] }),
      choice('window', 'You watched from indoors', 'นั่งดูฝนอยู่ในบ้าน', { western: ['Money, and a love that is returned.', 'จะมีเงินทองและรักที่สมหวัง'] }),
      choice('roof', 'You heard it on the roof', 'ได้ยินเสียงฝนบนหลังคา', { western: ['A happy home, and a little luck.', 'บ้านจะมีความสุขและมีโชคเล็กๆ'] }),
    ],
  },
  'sun-moon': {
    choices: [
      choice('rose', 'It was just rising', 'กำลังขึ้น', { chinese: ['The family does well.', 'ว่าครอบครัวจะเจริญ', '日月初出家道昌'], western: ['Happy news and good times.', 'จะมีข่าวดีและช่วงเวลาดีๆ'] }),
      choice('shone', 'It shone on you', 'แสงส่องมาที่ตัว', { chinese: ['A high position.', 'ว่าจะได้ตำแหน่งสูง', '日月照身得重位'] }),
      choice('held', 'You held it in your arms', 'ได้กอดไว้', { chinese: ['Great honour.', 'ว่าจะได้เกียรติสูงมาก', '負抱日月貴侯王'] }),
      choice('clouds', 'It came out from the clouds', 'โผล่ออกมาจากเมฆ', { western: ['Your troubles are letting go of you.', 'ปัญหาต่างๆ กำลังจะผ่านไป'] }),
      choice('set', 'It was setting', 'กำลังตก', { chinese: ['The book worries about your parents. Go and see them, or give them a call.', 'ตำราเป็นห่วงเรื่องพ่อแม่ ลองแวะไปหาหรือโทรหาบ้าง', '日月落憂沒父母'], western: ['Look after what you have built.', 'ให้ดูแลสิ่งที่สร้างมาให้ดี'] }),
    ],
  },
  boat: {
    choices: [
      choice('crossed', 'You crossed a river', 'นั่งเรือข้ามฟาก', { thai: ['Promotion, or a move to a bigger job.', 'จะได้เลื่อนตำแหน่ง หรือย้ายไปทำงานที่ใหญ่ขึ้น'], chinese: ['A new post.', 'ว่าจะได้ตำแหน่งใหม่', '乘船渡江河得官'] }),
      choice('rowed', 'You rowed it yourself', 'พายเรือเอง', { thai: ['It takes work, and you will be happy with the result.', 'ต้องเหนื่อยสักหน่อย แต่ผลจะเป็นที่น่าพอใจ'] }),
      choice('sank', 'It sank', 'เรือล่ม', { thai: ['A plan may not work out, so take your time before you decide anything.', 'แผนที่วางไว้อาจไม่เป็นตามหวัง ช่วงนี้อย่ารีบตัดสินใจ'] }),
      choice('leaked', 'There was water in it', 'มีน้ำอยู่ในเรือ', { chinese: ['Money.', 'ว่าจะได้เงิน', '船中有水主得財'] }),
      choice('big', 'It was a big ship', 'เป็นเรือลำใหญ่', { thai: ['Work and money may feel heavy for a while. It passes, and it ends well.', 'ช่วงนี้อาจมีเรื่องให้เครียด แต่จะผ่านไปได้ด้วยดี'], western: ['Honour, and a rise you didn’t expect.', 'จะได้เกียรติและก้าวหน้าแบบไม่คาดคิด'] }),
      choice('wind', 'It sailed with the wind', 'เรือแล่นตามลม', { chinese: ['Very lucky.', 'ว่าดีมาก', '乘船風帆大吉利'] }),
    ],
  },
  tree: {
    choices: [
      choice('climbed', 'You climbed it', 'ปีนต้นไม้', { chinese: ['Your name gets known.', 'ว่าจะมีชื่อเสียง', '登大樹名利顯揚'], western: ['You rise fast.', 'จะก้าวหน้าเร็ว'] }),
      choice('planted', 'You planted one', 'ปลูกต้นไม้', { chinese: ['Very lucky.', 'ว่าดีมาก', '種植樹木大吉昌'] }),
      choice('cut', 'You cut it down', 'ตัดต้นไม้', { chinese: ['A lot of money.', 'ว่าจะได้เงินก้อนใหญ่', '砍伐大樹多得財'], western: ['Don’t waste your energy and money.', 'อย่าใช้แรงและเงินไปกับเรื่องที่ไม่คุ้ม'] }),
      choice('flowered', 'A dead tree flowered', 'ต้นไม้แห้งกลับออกดอก', { chinese: ['Children and grandchildren who do well.', 'ว่าลูกหลานจะรุ่งเรือง', '枯木開花子孫興'] }),
      choice('under', 'You stood under it', 'ยืนใต้ต้นไม้', { chinese: ['Someone important looks after you.', 'ว่าจะมีผู้ใหญ่คอยดูแล', '立樹下貴人庇蔭'] }),
    ],
  },
  mirror: {
    choices: [
      choice('broken', 'It broke', 'กระจกแตก', { thai: ['Try to keep the peace at home, and be careful about lending money.', 'เลี่ยงเรื่องทะเลาะในบ้าน และระวังเรื่องให้ยืมเงิน'], chinese: ['Couples may drift apart, so make time for each other.', 'คนมีคู่อาจห่างกัน หาเวลาให้กันหน่อย', '鏡破主夫妻離別'] }),
      choice('found', 'You found it', 'เก็บกระจกได้', { chinese: ['A good partner.', 'ว่าจะได้คู่ที่ดี', '拾得鏡者招好妻'] }),
      choice('looked', 'You looked at yourself', 'ส่องกระจก', { chinese: ['A letter or news from far away.', 'ว่าจะได้ข่าวจากแดนไกล', '將鏡自照遠信至'], western: ['A few let-downs, so rest and look after yourself.', 'อาจมีเรื่องไม่สมหวังบ้าง พักผ่อนและดูแลตัวเอง'] }),
      choice('bright', 'It was clear and bright', 'กระจกใส', { chinese: ['Lucky. A dark one is not.', 'ว่าดี แต่ถ้ากระจกมัวว่าไม่ค่อยดี', '明鏡者吉暗者凶'] }),
    ],
  },
  'being-chased': {
    choices: [
      choice('escaped', 'You got away', 'หนีรอด', { chinese: ['An illness leaves you.', 'ว่าจะหายป่วย', '身逃去得脫病去'], western: ['You rise step by step through your own work.', 'จะก้าวหน้าไปทีละขั้นด้วยการทำงาน'] }),
      choice('police', 'It was the police', 'โดนตำรวจไล่', { thai: ['Work and money go well, and money may come from far away. Mind your words.', 'การงานและการเงินไปได้ดี อาจได้เงินจากที่ไกล แต่ให้ระวังคำพูด'] }),
      choice('giant', 'It was a giant', 'โดนยักษ์ไล่', { thai: ['Your business grows, or you move to a new post.', 'ธุรกิจจะขยาย หรือได้ย้ายตำแหน่ง'] }),
      choice('snake', 'It was a big black snake', 'โดนงูใหญ่สีดำไล่', { thai: ['You will meet someone powerful, but don’t trust people too quickly.', 'จะได้เจอคนมีอำนาจ แต่อย่าเพิ่งไว้ใจใครง่ายๆ'] }),
      choice('bees', 'It was bees', 'โดนผึ้งไล่', { thai: ['New people, and good news about money and work.', 'จะได้เจอคนใหม่ๆ และมีข่าวดีเรื่องเงินและงาน'] }),
      choice('elephant', 'It was an elephant', 'โดนช้างไล่', { thai: ['If it was fun, a bigger business. If you were scared, take care for a while.', 'ถ้าหนีแบบสนุกว่าจะได้ทำธุรกิจที่ใหญ่ขึ้น ถ้าหนีแบบกลัวให้ระวังตัวหน่อย'] }),
    ],
  },
  'car-crash': {
    choices: [
      choice('fine', 'Nobody was hurt', 'ไม่มีใครเป็นอะไร', { thai: ['Good news about money, a new job or a promotion.', 'จะมีข่าวดีเรื่องเงิน ย้ายงาน หรือเลื่อนตำแหน่ง'] }),
      choice('wrecked', 'The car was a wreck', 'รถพังยับ', { thai: ['Good news from relatives or friends far away, and more money than usual.', 'จะได้ข่าวดีจากญาติหรือเพื่อนที่อยู่ไกล และมีเงินเข้ามากกว่าปกติ'] }),
      choice('blood', 'There was blood', 'มีเลือดออก', { thai: ['Someone senior brings you luck. Be careful about lending money.', 'จะได้โชคจากผู้ใหญ่ แต่ให้ระวังเรื่องให้คนยืมเงิน'] }),
      choice('flipped', 'The car rolled over', 'รถคว่ำ', { thai: ['Small slips are possible, so keep an eye on your things. A long trip or a new friend may come too.', 'อาจพลาดเรื่องเล็กๆ ให้ดูแลของสำคัญ และอาจได้เดินทางไกลหรือเจอเพื่อนใหม่'] }),
      choice('front', 'It was head-on', 'ชนด้านหน้า', { thai: ['A small hurdle that you get past, and maybe a large sum of money.', 'อาจมีอุปสรรคเล็กน้อยแต่ผ่านไปได้ และอาจได้เงินก้อนโต'] }),
      choice('behind', 'It was from behind', 'ชนท้าย', { thai: ['Extra things to pay for, so watch your spending.', 'อาจมีรายจ่ายเพิ่ม ให้ระวังเรื่องใช้เงิน'] }),
      choice('many', 'Many cars crashed', 'รถชนกันหลายคัน', { thai: ['Work changes for the better.', 'การงานจะเปลี่ยนไปในทางที่ดีขึ้น'] }),
    ],
  },
  thief: {
    choices: [
      choice('stolen', 'Your money was stolen', 'โดนขโมยเงิน', { thai: ['A bad spell is ending.', 'กำลังจะหมดช่วงที่ไม่ดี'] }),
      choice('caught', 'You caught or chased the thief', 'ไล่จับขโมยได้', { western: ['You get the better of the people against you.', 'จะเอาชนะคนที่คอยขัดขวางได้'] }),
      choice('was', 'You were the thief', 'ตัวเองเป็นขโมย', { chinese: ['You get what you want.', 'ว่าจะได้สิ่งที่อยากได้', '己身作賊所求得'], western: ['If you were chased for it, go carefully with money and friends.', 'ถ้าโดนไล่จับ ให้ระวังเรื่องเงินและเรื่องเพื่อน'] }),
      choice('walked', 'You walked along with a thief', 'เดินไปกับขโมย', { chinese: ['Very lucky.', 'ว่าดีมาก', '與賊同行大吉利'] }),
    ],
  },
  drowning: {
    choices: [
      choice('rescued', 'You were saved', 'มีคนช่วยไว้ได้', { western: ['You rise to money and honour.', 'จะได้ทั้งเงินทองและเกียรติ'] }),
      choice('helped', 'You helped someone', 'ได้ช่วยคนจมน้ำ', { western: ['You help a friend go far, and you are happy for it.', 'จะช่วยให้เพื่อนได้ดี แล้วตัวเองก็มีความสุขไปด้วย'] }),
      choice('swam', 'You were fine in the water', 'อยู่ในน้ำได้สบาย', { chinese: ['Very lucky.', 'ว่าดีมาก', '自在水中大吉利'] }),
    ],
  },
  toilet: {
    choices: [
      choice('fell', 'You fell in and got out', 'ตกส้วมแล้วขึ้นมาได้', { chinese: ['Lucky.', 'ว่าดี', '落廁出吉不出凶'] }),
      choice('overflowed', 'It overflowed', 'ส้วมล้น', { chinese: ['Very lucky.', 'ว่าดีมาก', '廁中屎溢大吉利'] }),
      choice('dry', 'It was dry', 'ส้วมแห้ง', { chinese: ['Spend less for now, so the family doesn’t run short.', 'ช่วงนี้ประหยัดหน่อย บ้านจะได้ไม่ขัดสน', '廁中乾者主家破'] }),
    ],
  },
  coffin: {
    choices: [
      choice('hall', 'It stood in the house', 'โลงตั้งอยู่ในบ้าน', { chinese: ['Peace and comfort.', 'ว่าจะอยู่อย่างสบายใจ', '堂上有棺身安樂'] }),
      choice('carried', 'It was carried into the house', 'มีคนหามโลงเข้าบ้าน', { chinese: ['A post with good pay.', 'ว่าจะได้ตำแหน่งและรายได้ดี', '抬棺入宅祿位至'] }),
      choice('water', 'It was on water', 'โลงลอยน้ำ', { chinese: ['A lot of money.', 'ว่าจะได้เงินก้อนใหญ่', '見棺水上大得財'] }),
    ],
  },
  mountain: {
    sources: [KOREA_HERALD, AGNI],
    choices: [
      choice('up', 'You were going up', 'กำลังขึ้นเขา', { western: ['A green, pleasant way up: you rise fast.', 'ถ้าทางขึ้นร่มรื่นว่าจะก้าวหน้าเร็ว'], korean: ['Good.', 'ว่าดี'], indian: ['Lucky.', 'ว่าดี'] }),
      choice('down', 'You were going down', 'กำลังลงเขา', { korean: ['Less good than going up, so go steadily.', 'ว่าไม่ดีเท่าขึ้นเขา ค่อยๆ ทำไป'] }),
      choice('live', 'You lived up there', 'อยู่บนเขา', { chinese: ['Happy news.', 'ว่าจะมีข่าวดี', '居住高山有喜事'] }),
      choice('money', 'You found money on the way', 'เจอเงินระหว่างทาง', { chinese: ['Lucky.', 'ว่าดี', '山行得財有福緣'] }),
      choice('stuck', 'You couldn’t reach the top', 'ขึ้นไปไม่ถึงยอด', { western: ['Setbacks to work on, one at a time.', 'ยังมีเรื่องต้องแก้ ค่อยๆ แก้ไปทีละเรื่อง'] }),
    ],
  },
}
