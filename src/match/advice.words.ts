// Words for the compatibility advice: topic titles, what to do for each kind of bond, and roles.
import type { MatchTopic } from '../core/agree/types.ts'
import type { Bond, Topic } from './kinds.ts'
import type { Role } from './advice.types.ts'

export interface AdviceWords {
  works: string
  watch: string
  roles: string
  whatToDo: string
  seenIn: string
  topic: Record<Topic, string>
  tip: Record<Topic, Record<Bond, string>>
  /** How to use what goes well, by what it is about; 'all' when an art gives one overall mood. */
  use: Record<MatchTopic | 'all', Record<Bond, string>>
  useHead: string
  role: Record<Role, Record<Bond, string>>
  equal: string
  /** A role both people hold, as one line about the two of them. */
  bothRole: Record<Role, string>
  noRoles: string
  art: { bazi: string; ninestar: string; thai: string }
}

const EN: AdviceWords = {
  works: 'What works',
  watch: 'What to watch',
  roles: 'Who does what',
  whatToDo: 'What to do:',
  seenIn: 'Seen in',
  topic: {
    talk: 'How you talk to each other',
    money: 'Money and credit',
    pressure: 'Pressure and control',
    temper: 'Tempers and irritation',
    change: 'Sudden changes and opposite instincts',
    plans: 'Plans that come undone',
    space: 'Feeling crowded or drained',
    worry: 'A source of worry',
    home: 'Shared space at home or work',
    luck: 'Bad luck between your birth days',
    health: 'Health and children',
    pace: 'Different ways of doing things',
    feelings: 'Feelings and closeness',
  },
  tip: {
    talk: {
      love: 'Say what you need plainly and early, and criticise the problem, not the person. Save hard talks for a calm moment, not the middle of an argument.',
      work: 'Agree how you give each other feedback, and write decisions down so nothing rests on tone or memory.',
      kin: 'Keep teasing light and criticism private. When something stings, say so that day instead of letting it pile up.',
    },
    money: {
      love: 'Keep some money separate and agree a budget for shared costs. Talk before any big purchase.',
      work: 'Put shares, pay and who owns what in writing from the start, and give credit by name.',
      kin: 'Lend only what you could let go of, write down anything large, and share credit openly.',
    },
    pressure: {
      love: 'The stronger one should ask before deciding for both of you. Give each of you areas where you have the final say.',
      work: 'Agree who can direct whom and on what. Set deadlines together instead of handing them down.',
      kin: 'Offer advice instead of orders, and let the other choose even when you would choose differently.',
    },
    temper: {
      love: 'Take a break when tempers rise and come back to it within a day. Don’t bring up old fights.',
      work: 'Keep heated talk out of meetings. Wait a little, then sort it out one to one.',
      kin: 'Small irritations are normal for you two. Walk away before saying something you can’t take back, and make up quickly.',
    },
    change: {
      love: 'Expect to want different things at the same moment. Plan big changes together and leave room to adjust.',
      work: 'Agree a plan B in advance, and warn each other before changing course.',
      kin: 'Avoid springing surprises. Talk through moves, trips and big news before they happen.',
    },
    plans: {
      love: 'Confirm the details of plans, dates and promises, then keep them.',
      work: 'Write down who does what by when, and check on it.',
      kin: 'Settle the details ahead of time: dates, costs and who brings what.',
    },
    space: {
      love: 'Give each other time alone and interests of your own. Time apart keeps your time together good.',
      work: 'Split the work so you are not both pushing the same thing, and work apart some of the time.',
      kin: 'Short visits tend to go better than long ones. Leave room for time apart.',
    },
    worry: {
      love: 'This shows where worries in the relationship tend to start. Talk about that part of life early, before it grows.',
      work: 'Keep a closer eye than usual on the part of life named above.',
      kin: 'When the part of life named above comes up, talk about it openly.',
    },
    home: {
      love: 'Arrange shared rooms so each of you can face one of your own good directions, and give each of you a corner of your own.',
      work: 'Seat each person facing one of their own good directions, and avoid desks that face each other head on.',
      kin: 'If you share a home, point each person’s bed head and desk to one of their own good directions.',
    },
    luck: {
      love: 'Before big steps like moving in or marrying, use the Good days page to find dates that suit you both.',
      work: 'Before signing or launching anything together, use the Good days page to find dates that suit you both.',
      kin: 'Before family events or trips together, use the Good days page to find dates that suit you both.',
    },
    health: {
      love: 'This is an old rule about birth stars, not a medical one. Look after each other’s health, and ask a doctor about health or having children.',
      work: 'Watch each other’s stress and make sure both of you rest.',
      kin: 'Keep an eye on each other’s health and rest.',
    },
    pace: {
      love: 'You move through life at different speeds. Name the difference out loud and take turns setting the pace.',
      work: 'One of you starts fast and the other checks. Use it: let one begin and the other review.',
      kin: 'Accept that you do things differently, and split tasks so each of you can work your own way.',
    },
    feelings: {
      love: 'You show care in different ways. Ask how the other likes to be looked after, and do that.',
      work: 'Keep personal moods out of decisions, and ask now and then how the other is doing.',
      kin: 'Show care in a way the other notices, not only in the way that comes naturally to you.',
    },
  },
  useHead: 'Make the most of it:',
  use: {
    talking: {
      love: 'Talking comes easily, so settle plans and worries together while they are small.',
      work: 'You understand each other quickly, so take the planning and the difficult meetings together.',
      kin: 'You talk easily, so call or meet often, even without a reason.',
    },
    money: {
      love: 'You do well with practical things, so save for one shared goal and check on it together each month.',
      work: 'You are stronger earning together than apart, so set one shared target and split the result fairly.',
      kin: 'You help each other in practical ways, so ask for advice on work and money, and offer it back.',
    },
    family: {
      love: 'Home life suits you, so keep a small routine that belongs to the two of you, such as one meal a day together.',
      work: 'You look after each other well, so back each other up when one of you is busy.',
      kin: 'The bond is steady, so keep one regular thing you do together, such as a monthly meal.',
    },
    passion: {
      love: 'The attraction is strong, so keep making time for just the two of you when life gets busy.',
      work: 'You bring energy to each other, so start new things together and let someone else check the details.',
      kin: 'You are fond of each other, so say it now and then instead of assuming it is known.',
    },
    all: {
      love: 'You are in tune in general, so make big decisions together rather than one after the other.',
      work: 'You work in a similar way, so share a task from start to finish instead of handing it over.',
      kin: 'You are in tune in general, so make time for each other and share your news first-hand.',
    },
  },
  role: {
    lead: { love: 'takes the lead on big decisions and plans', work: 'sets the direction and makes the final call', kin: 'is the one the other turns to for decisions' },
    care: { love: 'looks after the other’s wellbeing and keeps home life warm', work: 'looks after people and keeps the team running', kin: 'looks after the other and keeps everyone in touch' },
    manage: { love: 'handles money and practical matters', work: 'runs the money, accounts and resources', kin: 'handles practical things like plans, costs and errands' },
    ideas: { love: 'brings new ideas and keeps life interesting', work: 'brings the ideas and skills, and should not be buried in admin', kin: 'brings fun and new things to try' },
    advise: { love: 'is the one to talk things through with', work: 'advises and plans in the background', kin: 'is the one to ask for advice' },
  },
  equal: 'You meet as equals, so split tasks by strength and decide big things together.',
  bothRole: {
    lead: 'Both of you want to lead, so agree who leads in which area.',
    care: 'You both look after the other, so let each other do it.',
    manage: 'You both look after money and daily matters, so agree who does which.',
    ideas: 'You both bring the ideas, so choose one at a time and see it through.',
    advise: 'You both give good advice, so ask each other before a big decision.',
  },
  noRoles: 'The arts don’t point to clear roles, so split tasks by what each of you does best.',
  art: { bazi: 'Bazi', ninestar: 'Nine Star Ki', thai: 'Thai' },
}

const TH: AdviceWords = {
  works: 'เรื่องที่ไปด้วยกันได้ดี',
  watch: 'เรื่องที่ต้องระวัง',
  roles: 'ใครเหมาะกับหน้าที่ไหน',
  whatToDo: 'ควรทำ',
  seenIn: 'เห็นใน',
  topic: {
    talk: 'วิธีพูดคุยกัน',
    money: 'เรื่องเงินและผลงาน',
    pressure: 'แรงกดดันและการควบคุม',
    temper: 'อารมณ์และความหงุดหงิด',
    change: 'ความเปลี่ยนแปลงกะทันหันและความคิดที่สวนทางกัน',
    plans: 'แผนที่ล่มกลางทาง',
    space: 'อยู่ด้วยกันแล้วอึดอัดหรือหมดแรง',
    worry: 'ต้นเหตุของความกังวล',
    home: 'การจัดที่อยู่หรือที่ทำงานร่วมกัน',
    luck: 'วันเกิดที่ให้โชคขัดกัน',
    health: 'สุขภาพและเรื่องลูก',
    pace: 'วิธีทำเรื่องต่าง ๆ ที่ไม่เหมือนกัน',
    feelings: 'ความรู้สึกและความใกล้ชิด',
  },
  tip: {
    talk: {
      love: 'บอกสิ่งที่ต้องการตรง ๆ และบอกแต่เนิ่น ๆ ติที่ปัญหา ไม่ใช่ที่ตัวคน เรื่องยากให้คุยตอนใจเย็น อย่าคุยกลางการทะเลาะ',
      work: 'ตกลงกันว่าจะติชมงานกันแบบไหน และจดสิ่งที่ตัดสินใจไว้ จะได้ไม่ต้องพึ่งน้ำเสียงหรือความจำ',
      kin: 'แซวกันแต่พอดี ถ้าจะติให้ติกันสองต่อสอง ถ้ามีเรื่องที่ทำให้เจ็บ บอกกันในวันนั้นเลย อย่าเก็บไว้จนสะสม',
    },
    money: {
      love: 'แยกเงินส่วนตัวไว้บ้าง และตกลงงบสำหรับค่าใช้จ่ายร่วมกัน ถ้าจะซื้อของชิ้นใหญ่ให้คุยกันก่อน',
      work: 'เขียนเรื่องหุ้น ค่าตอบแทน และใครเป็นเจ้าของอะไรไว้ตั้งแต่ต้น และให้เครดิตกันโดยเอ่ยชื่อ',
      kin: 'ให้ยืมเท่าที่เสียไปได้ ถ้าเป็นเงินก้อนใหญ่ให้จดไว้ และให้เครดิตกันอย่างเปิดเผย',
    },
    pressure: {
      love: 'ฝ่ายที่แรงกว่าควรถามก่อนตัดสินใจแทนทั้งคู่ และแบ่งให้ชัดว่าเรื่องไหนใครเป็นคนตัดสินใจขั้นสุดท้าย',
      work: 'ตกลงกันว่าใครสั่งงานใครได้ในเรื่องไหน เส้นตายควรตั้งด้วยกัน ไม่ใช่สั่งลงมา',
      kin: 'ให้คำแนะนำแทนคำสั่ง และปล่อยให้อีกฝ่ายเลือกเอง ถึงจะไม่ตรงกับที่คุณจะเลือกก็ตาม',
    },
    temper: {
      love: 'พอเริ่มมีอารมณ์ให้พักก่อน แล้วกลับมาคุยกันภายในวันเดียว อย่ารื้อเรื่องทะเลาะเก่าขึ้นมา',
      work: 'อย่าเถียงกันแรง ๆ ในที่ประชุม รอให้ใจเย็นลงแล้วคุยกันสองต่อสอง',
      kin: 'หงุดหงิดกันเล็ก ๆ น้อย ๆ เป็นเรื่องปกติของสองคนนี้ เดินออกมาก่อนจะพูดคำที่ถอนคืนไม่ได้ แล้วรีบคืนดีกัน',
    },
    change: {
      love: 'เตรียมใจไว้ว่าบางครั้งจะอยากได้คนละอย่างในเวลาเดียวกัน วางแผนเรื่องใหญ่ด้วยกันและเผื่อที่ให้ปรับ',
      work: 'ตกลงแผนสำรองไว้ล่วงหน้า และบอกกันก่อนจะเปลี่ยนทิศทาง',
      kin: 'อย่าทำให้อีกฝ่ายตั้งตัวไม่ทัน เรื่องย้ายบ้าน เดินทาง หรือข่าวใหญ่ ให้คุยกันก่อน',
    },
    plans: {
      love: 'ยืนยันรายละเอียดของแผน วันนัด และคำสัญญาให้ชัด แล้วทำตามที่ตกลงไว้',
      work: 'จดไว้ว่าใครทำอะไร เสร็จเมื่อไร แล้วคอยตามงานกัน',
      kin: 'ตกลงรายละเอียดไว้ล่วงหน้า ทั้งวันที่ ค่าใช้จ่าย และใครเตรียมอะไร',
    },
    space: {
      love: 'ให้เวลาส่วนตัวกันบ้าง และให้แต่ละคนมีเรื่องที่ชอบของตัวเอง ห่างกันบ้างแล้วเวลาที่อยู่ด้วยกันจะดีขึ้น',
      work: 'แบ่งงานไม่ให้สองคนดันเรื่องเดียวกัน และแยกกันทำงานบ้าง',
      kin: 'เจอกันสั้น ๆ มักราบรื่นกว่าอยู่ด้วยกันนาน ๆ เผื่อเวลาห่างกันไว้บ้าง',
    },
    worry: {
      love: 'ข้อนี้บอกว่าความกังวลในความสัมพันธ์มักเริ่มจากเรื่องไหน คุยเรื่องนั้นแต่เนิ่น ๆ ก่อนจะลุกลาม',
      work: 'จับตาเรื่องที่ระบุไว้ข้างบนมากกว่าปกติ',
      kin: 'เมื่อเรื่องที่ระบุไว้ข้างบนเกิดขึ้น ให้คุยกันตรง ๆ',
    },
    home: {
      love: 'จัดห้องที่ใช้ร่วมกันให้แต่ละคนหันไปทางทิศดีของตัวเองได้ และให้แต่ละคนมีมุมส่วนตัว',
      work: 'จัดที่นั่งให้แต่ละคนหันไปทางทิศดีของตัวเอง และอย่าวางโต๊ะหันหน้าชนกันตรง ๆ',
      kin: 'ถ้าอยู่บ้านเดียวกัน ให้แต่ละคนหันหัวเตียงและโต๊ะไปทางทิศดีของตัวเอง',
    },
    luck: {
      love: 'ก่อนก้าวสำคัญอย่างย้ายมาอยู่ด้วยกันหรือแต่งงาน เปิดหน้าหาฤกษ์ดูวันที่ดีกับทั้งคู่',
      work: 'ก่อนเซ็นสัญญาหรือเปิดตัวอะไรร่วมกัน เปิดหน้าหาฤกษ์ดูวันที่ดีกับทั้งคู่',
      kin: 'ก่อนงานครอบครัวหรือเดินทางด้วยกัน เปิดหน้าหาฤกษ์ดูวันที่ดีกับทั้งคู่',
    },
    health: {
      love: 'ข้อนี้เป็นกฎเก่าเรื่องดาวเกิด ไม่ใช่เรื่องทางการแพทย์ คอยดูแลสุขภาพของกันและกัน และถามหมอเรื่องสุขภาพหรือการมีลูก',
      work: 'คอยดูความเครียดของกันและกัน และให้ทั้งคู่ได้พักบ้าง',
      kin: 'คอยดูแลสุขภาพและการพักผ่อนของกันและกัน',
    },
    pace: {
      love: 'สองคนใช้ชีวิตด้วยจังหวะไม่เท่ากัน พูดถึงความต่างนี้ออกมาตรง ๆ แล้วผลัดกันเป็นคนกำหนดจังหวะ',
      work: 'คนหนึ่งเริ่มเร็ว อีกคนชอบตรวจ ใช้ข้อนี้ให้เป็นประโยชน์ ให้คนหนึ่งเริ่ม อีกคนตรวจ',
      kin: 'ยอมรับว่าทำอะไรไม่เหมือนกัน และแบ่งงานให้แต่ละคนทำในแบบของตัวเอง',
    },
    feelings: {
      love: 'สองคนแสดงความใส่ใจคนละแบบ ถามอีกฝ่ายว่าชอบให้ดูแลแบบไหน แล้วทำแบบนั้น',
      work: 'อย่าให้อารมณ์ส่วนตัวมีผลกับการตัดสินใจ และถามไถ่กันบ้างว่าเป็นอย่างไร',
      kin: 'แสดงความใส่ใจในแบบที่อีกฝ่ายรับรู้ได้ ไม่ใช่แค่แบบที่คุณถนัด',
    },
  },
  useHead: 'วิธีใช้ข้อดีนี้',
  use: {
    talking: {
      love: 'คุยกันง่าย มีแผนหรือเรื่องกังวลก็คุยกันตั้งแต่ยังเป็นเรื่องเล็ก',
      work: 'เข้าใจกันเร็ว งานวางแผนและประชุมยากๆ ให้ทำด้วยกัน',
      kin: 'คุยกันง่าย โทรหาหรือนัดเจอกันบ่อยๆ ไม่ต้องรอให้มีธุระ',
    },
    money: {
      love: 'เรื่องเงินและงานบ้านไปด้วยกันได้ดี ตั้งเป้าเก็บเงินร่วมกันสักเรื่อง แล้วดูด้วยกันทุกเดือน',
      work: 'หาเงินด้วยกันได้ดีกว่าแยกกันทำ ตั้งเป้าร่วมกันแล้วแบ่งผลให้ยุติธรรม',
      kin: 'ช่วยกันได้จริงในเรื่องงานและเงิน ขอคำแนะนำจากอีกฝ่ายได้ และช่วยกลับบ้าง',
    },
    family: {
      love: 'ใช้ชีวิตในบ้านด้วยกันได้ดี หาเรื่องเล็กๆ ที่ทำด้วยกันทุกวัน เช่น กินข้าวด้วยกันวันละมื้อ',
      work: 'ดูแลกันดี วันไหนคนหนึ่งงานเยอะ อีกคนช่วยรับไว้ก่อน',
      kin: 'ผูกพันกันมั่นคง หาเรื่องที่ทำด้วยกันเป็นประจำ เช่น กินข้าวด้วยกันเดือนละครั้ง',
    },
    passion: {
      love: 'ดึงดูดกันมาก ช่วงที่ยุ่งก็อย่าลืมหาเวลาอยู่กันแค่สองคน',
      work: 'อยู่ด้วยกันแล้วกระตือรือร้น เริ่มเรื่องใหม่ด้วยกันได้ดี แล้วให้คนอื่นช่วยตรวจรายละเอียด',
      kin: 'รักและเอ็นดูกันมาก บอกให้อีกฝ่ายรู้บ้าง อย่าคิดว่ารู้อยู่แล้ว',
    },
    all: {
      love: 'โดยรวมเข้ากันได้ดี เรื่องใหญ่ให้ตัดสินใจพร้อมกัน',
      work: 'ทำงานคล้ายกัน ทำงานชิ้นเดียวกันตั้งแต่ต้นจนจบได้ ไม่ต้องส่งต่อกันเป็นช่วง',
      kin: 'โดยรวมเข้ากันได้ดี หาเวลาเจอกัน และเล่าเรื่องสำคัญให้กันฟังเอง',
    },
  },
  role: {
    lead: { love: 'เป็นฝ่ายนำเรื่องการตัดสินใจและแผนใหญ่', work: 'กำหนดทิศทางและเป็นคนตัดสินใจขั้นสุดท้าย', kin: 'เป็นคนที่อีกฝ่ายหันมาถามเวลาต้องตัดสินใจ' },
    care: { love: 'ดูแลความเป็นอยู่ของอีกฝ่ายและทำให้บ้านอบอุ่น', work: 'ดูแลคนและทำให้ทีมเดินต่อได้', kin: 'ดูแลอีกฝ่ายและคอยติดต่อทุกคนไว้' },
    manage: { love: 'ดูแลเรื่องเงินและเรื่องในชีวิตประจำวัน', work: 'ดูแลเงิน บัญชี และทรัพยากร', kin: 'จัดการเรื่องในทางปฏิบัติ อย่างแผน ค่าใช้จ่าย และธุระต่าง ๆ' },
    ideas: { love: 'นำความคิดใหม่ ๆ มาทำให้ชีวิตไม่น่าเบื่อ', work: 'เป็นเจ้าของไอเดียและฝีมือ ไม่ควรให้จมอยู่กับงานเอกสาร', kin: 'ชวนทำเรื่องสนุกและเรื่องใหม่ ๆ' },
    advise: { love: 'เป็นคนที่ปรึกษาเรื่องต่าง ๆ ได้', work: 'เป็นที่ปรึกษาและวางแผนอยู่เบื้องหลัง', kin: 'เป็นคนที่ควรไปขอคำแนะนำ' },
  },
  equal: 'สองคนอยู่ในฐานะเท่ากัน แบ่งงานตามความถนัด และตัดสินใจเรื่องใหญ่ด้วยกัน',
  bothRole: {
    lead: 'ทั้งคู่อยากเป็นฝ่ายนำ จึงควรตกลงกันว่าใครนำเรื่องไหน',
    care: 'ทั้งคู่ชอบดูแลอีกฝ่าย ผลัดกันดูแลก็ได้',
    manage: 'ทั้งคู่ดูแลเรื่องเงินและเรื่องในชีวิตประจำวันได้ ตกลงกันว่าใครดูแลส่วนไหน',
    ideas: 'ทั้งคู่ไอเดียเยอะ เลือกทำทีละอย่างให้เสร็จ',
    advise: 'ทั้งคู่ให้คำปรึกษาเก่ง มีเรื่องใหญ่ก็ถามกันก่อน',
  },
  noRoles: 'ศาสตร์ต่าง ๆ ไม่ได้ชี้ชัดว่าใครควรทำหน้าที่ไหน แบ่งงานตามความถนัดของแต่ละคนได้เลย',
  art: { bazi: 'ดวงจีน', ninestar: 'ดาวเก้าดวง', thai: 'ดวงไทย' },
}

export const ADVICE_WORDS = { en: EN, th: TH }
