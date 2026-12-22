// The ancient Egyptian book of days (ROADMAP J109, docs/world-2026/arts/egypt/rules.md). Each day of the
// old Egyptian year is good or bad in the morning, at midday and in the evening. The marks are Papyrus Cairo
// 86637's; where it is damaged, Papyrus Sallier IV's. The lines are shortened from Chabas's French of 1870.
// Never add its birth lines, or those on death, illness, women to avoid and gods at war: they are left out on purpose.
import { addDays, type YMD } from '../../core/time/date.ts'
import type { Both, Source } from '../content.types.ts'

/** G is good and S is bad, for the morning, midday and evening. */
export type Marks = `${'G' | 'S'}${'G' | 'S'}${'G' | 'S'}`

/** Twelve months of thirty days, from the first of the flood season. A dash is a day the Cairo papyrus has lost. */
const CAIRO = [
  'G G GGS GGS G SSG G GGS G G S S GSS - GSS S S G G S G S S G GGS S G G SGG G',
  'G G G SGS S G S G G G G S G G GSS G G S G S SSG - - S S S S G G G',
  'G - G - - G G - S G G - S S S G - S S S G - S G G G G G G G',
  'G G S G G S S G G G G S G G - G - S S S SSG G GGS - - G GGS S S G',
  'G G G G GSS G S G G S S - G S G G S G S S G G G G G S G G G G',
  'G G - G G - G G G S G G S SGG - - G S GSS S - G G S G - - G S S',
  'G G - GSS G G S G G S G G G - S S S G - S - S G S - S S G G G',
  'G G S G S S G G - - S S S - G G S - G - - S - S S - S G G G',
  'G - G S - G G - G - - - - - - G G G G S S G G - G G - - G G',
  'G - G S G - S G G G S G G G S G S S S S SSG S G G G S S G G G',
  'G G S G S - S S G S S - - S G S - S S S G S S G GSG G S S G G',
  'G G S SSG G S - G G G S G G G S G G SSG G - G G S G G GSG S G G G',
].map((m) => m.split(' '))

/** Days lost in the Cairo papyrus and readable in Sallier IV, by month then day. */
const SALLIER: Record<number, string> = {
  222: 'S', 223: 'GGS', 302: 'G', 304: 'S', 305: 'S', 308: 'G', 317: 'S', 415: 'S', 417: 'SSG', 424: 'G', 512: 'S', 603: 'S', 606: 'S', 615: 'G', 616: 'G', 621: 'G', 626: 'G', 627: 'G',
  703: 'G', 714: 'S', 719: 'G', 721: 'G', 725: 'S', 809: 'S', 810: 'S', 814: 'S', 818: 'S', 820: 'S', 821: 'S', 823: 'SSG', 826: 'G', 905: 'S', 908: 'G', 910: 'S',
}

/** Days one papyrus calls good all day and the other bad all day. */
const DISAGREE = new Set([120, 226, 315, 318, 407, 610, 717, 802, 806])
/** Days on which the two differ in one or two parts. The Cairo papyrus is shown. */
const NEARLY = new Set([129, 204, 215, 221, 419, 505, 619, 629, 704])

export interface EgyptianDay {
  /** 1 to 12, or 0 for the five or six days that close the year. */
  month: number
  day: number
  marks: Marks | null
  /** `disagree` has no marks: the two books say the opposite. */
  from: 'both' | 'cairo' | 'sallier' | 'disagree' | 'lost' | 'none'
  /** The other papyrus differs in part of the day. */
  nearly: boolean
}

const num = (d: YMD) => Date.UTC(d.year, d.month - 1, d.day) / 86_400_000
/** A New Year of the calendar Egypt has counted by since Augustus: 12 September 2023. Three years of 365 days follow, then one of 366. */
const NEW_YEAR = num({ year: 2023, month: 9, day: 12 })

/** A date in the old Egyptian year, with its marks. The year starts on 11 September, or 12 September before a leap year. */
export function egyptianDay(date: YMD): EgyptianDay {
  const inFour = (((num(date) - NEW_YEAR) % 1461) + 1461) % 1461
  const since = inFour === 1460 ? 365 : inFour % 365
  const month = since >= 360 ? 0 : Math.floor(since / 30) + 1
  const day = since >= 360 ? since - 359 : (since % 30) + 1
  if (!month) return { month, day, marks: null, from: 'none', nearly: false }
  const key = month * 100 + day
  if (DISAGREE.has(key)) return { month, day, marks: null, from: 'disagree', nearly: false }
  const cairo = CAIRO[month - 1][day - 1]
  const mark = cairo === '-' ? SALLIER[key] : cairo
  if (!mark) return { month, day, marks: null, from: 'lost', nearly: false }
  // Sallier IV runs from day 18 of the first month to day 11 of the ninth.
  const inBoth = key >= 119 && key <= 910 && !SALLIER_LOST.has(key)
  return { month, day, marks: (mark.length === 1 ? mark.repeat(3) : mark) as Marks, from: cairo === '-' ? 'sallier' : inBoth ? 'both' : 'cairo', nearly: NEARLY.has(key) }
}
/** Days with no mark in Sallier IV that the Cairo papyrus has. */
const SALLIER_LOST = new Set([121, 306, 313, 612, 830])

/** The next day after a date that is good all day. */
export function nextGood(date: YMD): YMD {
  let d = addDays(date, 1)
  while (egyptianDay(d).marks !== 'GGG') d = addDays(d, 1)
  return d
}

const SEE: [string, string] = ['Whatever you see today will be good.', 'วันนี้เห็นอะไรก็เป็นเรื่องดี']
const HOME: [string, string] = ['Stay at home today.', 'วันนี้ให้อยู่บ้าน']
const NOTHING: [string, string] = ['Do no work at all today.', 'วันนี้ยังไม่ต้องทำงานอะไร']
const FEAST: [string, string] = ['Hold a feast at home.', 'จัดเลี้ยงที่บ้าน']

/** What the old book says of a day, where it has a kind or useful line. */
const LINES: Record<number, [string, string]> = {
  119: ['A festival in heaven and on earth, before the sun god Ra. People ate honey and figs and said: “Sweet is the truth.”', 'งานฉลองทั้งบนฟ้าและบนดินต่อหน้าสุริยเทพรา คนกินน้ำผึ้งกับมะเดื่อ แล้วพูดว่า “ความจริงนั้นหวาน”'],
  124: ['Ra sails with the wind from sunset to sunrise.', 'เทพราล่องเรือไปตามลมตั้งแต่พระอาทิตย์ตกจนพระอาทิตย์ขึ้น'],
  127: ['The gods Horus and Set, who are always fighting, make peace.', 'เทพโฮรัสกับเทพเซตที่สู้กันมาตลอดหยุดพักและคืนดีกัน'],
  128: ['The gods see the children of the sky goddess at peace. Whatever you see today will be good.', 'เหล่าเทพเห็นลูกๆ ของเทพีแห่งท้องฟ้าสงบสุข วันนี้เห็นอะไรก็เป็นเรื่องดี'],
  201: ['The great gods rejoice, and Ra’s heart is content.', 'เทพองค์ใหญ่ๆ ยินดี และเทพราทรงพอพระทัย'],
  203: SEE,
  205: HOME,
  206: ['A festival for Ra in the sky. The gods are at peace.', 'งานฉลองของเทพราบนฟ้า เหล่าเทพอยู่กันอย่างสงบ'],
  207: NOTHING,
  208: SEE,
  209: ['The gods hold a feast and are full of joy.', 'เหล่าเทพจัดงานฉลองและยินดีกันถ้วนหน้า'],
  211: ['A pair of horns is set on the front of Ra’s boat, with the signs of life and of all good things.', 'หัวเรือของเทพราได้ติดเขาคู่ พร้อมเครื่องหมายแห่งชีวิตและสิ่งดีๆ ทุกอย่าง'],
  213: ['The hearts of the great gods are at peace. Whatever you see today will be good.', 'เทพองค์ใหญ่ๆ มีใจสงบ วันนี้เห็นอะไรก็เป็นเรื่องดี'],
  214: ['Horus receives his crown. Remember your ancestors today.', 'เทพโฮรัสได้รับมงกุฎ วันนี้ให้ระลึกถึงบรรพบุรุษ'],
  216: ['A festival of Osiris at Abydos. Whatever you see today will be good.', 'งานฉลองของเทพโอซิริสที่เมืองอไบดอส วันนี้เห็นอะไรก็เป็นเรื่องดี'],
  217: ['A day for asking: the gods of your town listen to your words.', 'วันสำหรับขอพร เทพประจำเมืองของคุณฟังอยู่'],
  218: NOTHING,
  225: HOME,
  227: ['Stay at home, and do no work at sunset.', 'ให้อยู่บ้าน และไม่ทำงานตอนพระอาทิตย์ตก'],
  228: SEE,
  230: ['A festival of Nun, god of the first waters. The gods of the earth are at peace.', 'งานฉลองของเทพนูน เทพแห่งสายน้ำแรกของโลก เทพบนแผ่นดินอยู่กันอย่างสงบ'],
  301: ['A festival in the sky for Hathor, goddess of joy.', 'งานฉลองบนฟ้าของเทพีฮาธอร์ เทพีแห่งความยินดี'],
  303: ['The gods go to visit Osiris.', 'เหล่าเทพไปเยี่ยมเทพโอซิริส'],
  307: SEE,
  308: ['The goddess Isis is glad for her son Horus.', 'เทพีไอซิสยินดีกับเทพโฮรัสผู้เป็นลูก'],
  309: ['Stay at home, and keep out of the light of the setting sun.', 'ให้อยู่บ้าน และเลี่ยงแสงตอนพระอาทิตย์ตก'],
  311: SEE,
  319: ['There are whirlwinds in the sky. Stay off the river.', 'บนฟ้ามีลมหมุน อย่าล่องเรือในแม่น้ำ'],
  321: ['A festival of Shu, god of the air and son of Ra.', 'งานฉลองของเทพชู เทพแห่งอากาศ ลูกของเทพรา'],
  324: ['Isis and her sister Nephthys go out, happy to see Osiris.', 'เทพีไอซิสและเทพีเนฟทิสผู้เป็นน้องออกไปหาเทพโอซิริสด้วยความดีใจ'],
  325: ['Whatever you see today will be good, and will please the gods.', 'วันนี้เห็นอะไรก็เป็นเรื่องดี และเหล่าเทพก็พอใจ'],
  327: ['Horus and Set stop fighting. Horus is given Egypt, and Set the desert.', 'เทพโฮรัสกับเทพเซตเลิกสู้กัน เทพโฮรัสได้อียิปต์ ส่วนเทพเซตได้ทะเลทราย'],
  328: ['The gods rejoice at what has been given to Horus.', 'เหล่าเทพยินดีกับสิ่งที่เทพโฮรัสได้รับ'],
  329: ['The white crown is given to Horus and the red one to Set. Every god’s heart is at rest.', 'เทพโฮรัสได้มงกุฎขาว เทพเซตได้มงกุฎแดง เทพทุกองค์สบายใจ'],
  330: SEE,
  401: ['The first waters rest in the Nile, and the families of the gods hold a feast.', 'สายน้ำแรกของโลกมาอยู่ในแม่น้ำไนล์ และครอบครัวของเหล่าเทพจัดงานฉลอง'],
  402: ['Look at anything you like today. All the gods are feasting in the sky.', 'วันนี้มองอะไรก็ดี เทพทุกองค์กำลังฉลองกันบนฟ้า'],
  403: NOTHING,
  404: ['Offer incense at the temple door, and put sacred bread out at home.', 'จุดกำยานถวายที่ประตูวิหาร และวางขนมปังบูชาไว้ที่บ้าน'],
  405: ['The father of the gods holds a great feast.', 'บิดาของเหล่าเทพจัดงานฉลองใหญ่'],
  406: HOME,
  408: SEE,
  412: HOME,
  413: ['The white crown comes out in triumph, and the gods feast. Hold a feast at home today.', 'มงกุฎขาวออกมาอย่างสง่างาม และเหล่าเทพกำลังฉลอง วันนี้ให้จัดเลี้ยงที่บ้าน'],
  414: ['A calm day.', 'วันที่สงบ'],
  415: ['Don’t go out at night.', 'ไม่ต้องออกไปไหนตอนกลางคืน'],
  420: ['Stay at home, and light no oil lamp.', 'ให้อยู่บ้าน และไม่จุดตะเกียงน้ำมัน'],
  421: ['Stay in until the day is over. The evening is good.', 'ให้อยู่บ้านจนหมดกลางวัน ตอนเย็นเป็นเวลาที่ดี'],
  422: SEE,
  424: ['Thoth, god of writing, hands the red crown to Horus.', 'เทพทอธ เทพแห่งการเขียน มอบมงกุฎแดงให้เทพโฮรัส'],
  426: ['The gods who follow Horus hold a feast.', 'เหล่าเทพที่ติดตามเทพโฮรัสจัดงานฉลอง'],
  427: ['Look at anything you like at sunrise, and don’t go out at night.', 'ตอนพระอาทิตย์ขึ้นมองอะไรก็ดี ส่วนตอนกลางคืนไม่ต้องออกไปไหน'],
  428: ['Eat no fish today.', 'วันนี้งดกินปลา'],
  430: ['Whatever you see today will be good, and will please the gods.', 'วันนี้เห็นอะไรก็เป็นเรื่องดี และเหล่าเทพก็พอใจ'],
  501: ['Eating out in the fields with fruit in both hands: that is very good.', 'ได้นั่งกินกลางทุ่งโดยมีผลไม้อยู่เต็มสองมือ แบบนั้นดีมาก'],
  502: FEAST,
  504: ['Look at anything you like: it will be good.', 'วันนี้มองอะไรก็เป็นเรื่องดี'],
  506: SEE,
  508: ['Look at anything you like today.', 'วันนี้มองอะไรก็ดี'],
  509: ['The gods are full of joy. Bringing them bread pleases them.', 'เหล่าเทพยินดีกันทั่วหน้า และชอบให้นำขนมปังไปถวาย'],
  511: ['Keep away from open fire today.', 'วันนี้อย่าเข้าใกล้เปลวไฟ'],
  512: ['Don’t look at a rat, and don’t go near one at home.', 'อย่ามองหนู และอย่าเข้าใกล้หนูในบ้าน'],
  513: ['Maat, goddess of truth, arrives in the city.', 'เทพีมาอัต เทพีแห่งความจริง มาถึงเมือง'],
  514: ['Isis and Nephthys are thinking of Osiris. A day without cheerful songs.', 'เทพีไอซิสและเทพีเนฟทิสคิดถึงเทพโอซิริส วันนี้ไม่ฟังเพลงรื่นเริง'],
  515: SEE,
  516: ['Shu goes out and hears Ra counting the years.', 'เทพชูออกไปและได้ยินเทพรากำลังนับปี'],
  517: ['Don’t bathe in the river today.', 'วันนี้อย่าลงอาบน้ำในแม่น้ำ'],
  520: ['Do no work, and be home by sunset.', 'วันนี้ไม่ต้องทำงาน และกลับถึงบ้านก่อนพระอาทิตย์ตก'],
  522: SEE,
  524: ['Drink something with honey today.', 'วันนี้ให้ดื่มอะไรที่ผสมน้ำผึ้ง'],
  525: ['It is a happy day in heaven and on earth.', 'เป็นวันที่ดีทั้งบนฟ้าและบนดิน'],
  526: ['Stay at home at sunset.', 'ตอนพระอาทิตย์ตกให้อยู่บ้าน'],
  528: ['The whole land is feasting for Thoth. Make it a feast day at home too.', 'ทั้งแผ่นดินฉลองให้เทพทอธ ที่บ้านก็จัดเลี้ยงด้วย'],
  529: ['The gods’ hearts are happy. Look at anything you like: it will be good.', 'เหล่าเทพมีความสุข วันนี้มองอะไรก็เป็นเรื่องดี'],
  530: ['Don’t turn your back on the fields.', 'อย่าหันหลังให้ทุ่งนา'],
  601: ['A god lifts up the sky with his two arms, and the whole world feasts.', 'เทพองค์หนึ่งยกท้องฟ้าขึ้นด้วยสองแขน และทั้งโลกก็เฉลิมฉลอง'],
  602: ['The gods take heart again, and the world feasts.', 'เหล่าเทพมีกำลังใจขึ้นมาใหม่ และทั้งโลกเฉลิมฉลอง'],
  603: HOME,
  604: ['Turn your heart to the god of your town, and remember your ancestors.', 'ให้นึกถึงเทพประจำเมืองของคุณ และระลึกถึงบรรพบุรุษ'],
  605: SEE,
  606: NOTHING,
  607: ['Make an offering at home for your ancestors: it will be welcome.', 'ไหว้บรรพบุรุษที่บ้าน ท่านจะยินดีรับ'],
  608: ['The king holds a feast.', 'กษัตริย์จัดงานฉลอง'],
  609: ['The gods are kind in everything today.', 'วันนี้เหล่าเทพเมตตาในทุกเรื่อง'],
  611: ['A festival of the goddess Neith in her city, Sais.', 'งานฉลองของเทพีเนธที่เมืองซาอิส'],
  612: ['Look at anything you like: it will be good.', 'วันนี้มองอะไรก็เป็นเรื่องดี'],
  613: ['Stay at home today, above all at sunrise.', 'วันนี้ให้อยู่บ้าน โดยเฉพาะตอนพระอาทิตย์ขึ้น'],
  614: ['Don’t go out at sunrise. The rest of the day is good.', 'ไม่ต้องออกไปไหนตอนพระอาทิตย์ขึ้น หลังจากนั้นดีทั้งวัน'],
  619: ['Don’t set out by boat.', 'อย่าเพิ่งออกเดินทางทางเรือ'],
  622: SEE,
  623: SEE,
  624: ['Stay off the river today.', 'วันนี้อย่าล่องเรือในแม่น้ำ'],
  625: SEE,
  627: ['A festival of the god Sokar.', 'งานฉลองของเทพโซคาร์'],
  628: ['Osiris is triumphant, and is glad at his feast.', 'เทพโอซิริสได้ชัยชนะ และยินดีในงานฉลองของตัวเอง'],
  630: ['Don’t raise your voice to anyone today.', 'วันนี้อย่าขึ้นเสียงกับใคร'],
  701: ['The feast of going up into the sky. Whatever you see today will be good.', 'งานฉลองการขึ้นสู่ท้องฟ้า วันนี้เห็นอะไรก็เป็นเรื่องดี'],
  702: SEE,
  703: SEE,
  706: ['Osiris is full of joy and welcomes everyone.', 'เทพโอซิริสยินดีและต้อนรับทุกคน'],
  707: ['Stay at home at sunset.', 'ตอนพระอาทิตย์ตกให้อยู่บ้าน'],
  708: ['The gods are set free. Whatever you see today will be good.', 'เหล่าเทพได้รับอิสระ วันนี้เห็นอะไรก็เป็นเรื่องดี'],
  710: ['Don’t lose yourself in arguments.', 'อย่าหลงไปกับการโต้เถียง'],
  712: ['Thoth comes out in splendour. Whatever you see today will be good.', 'เทพทอธออกมาอย่างสง่างาม วันนี้เห็นอะไรก็เป็นเรื่องดี'],
  713: SEE,
  714: HOME,
  715: NOTHING,
  718: ['A festival of Nun, god of the first waters. Hold a feast at home.', 'งานฉลองของเทพนูน เทพแห่งสายน้ำแรกของโลก ให้จัดเลี้ยงที่บ้าน'],
  720: ['Stay at home, and out of the sun.', 'ให้อยู่บ้าน และหลบแดด'],
  721: SEE,
  723: ['A festival of Horus. Perfume is very good today.', 'งานฉลองของเทพโฮรัส วันนี้ใช้น้ำหอมดีมาก'],
  724: HOME,
  725: NOTHING,
  727: NOTHING,
  728: ['A festival of Osiris at Abydos.', 'งานฉลองของเทพโอซิริสที่เมืองอไบดอส'],
  729: SEE,
  801: ['A great festival in heaven and on earth.', 'งานฉลองใหญ่ทั้งบนฟ้าและบนดิน'],
  803: NOTHING,
  804: ['All the gods are at peace. Whatever you see today will be good.', 'เทพทุกองค์อยู่กันอย่างสงบ วันนี้เห็นอะไรก็เป็นเรื่องดี'],
  807: ['Burn incense, and scent your home with sweet myrrh.', 'จุดกำยาน และอบบ้านให้หอมด้วยมดยอบ'],
  808: ['The Eye of Horus is back in its place, with all it asked for.', 'ดวงตาของเทพโฮรัสกลับมาอยู่ที่เดิม และได้ทุกอย่างที่ขอ'],
  809: ['Don’t go out at night.', 'ไม่ต้องออกไปไหนตอนกลางคืน'],
  810: HOME,
  813: HOME,
  814: ['Don’t be proud today.', 'วันนี้อย่าถือตัว'],
  816: ['Khepri, the morning sun, comes out, and the whole land feasts.', 'เทพเคปรี พระอาทิตย์ยามเช้า ออกมา และทั้งแผ่นดินเฉลิมฉลอง'],
  818: ['Don’t bathe in the river today.', 'วันนี้อย่าลงอาบน้ำในแม่น้ำ'],
  819: ['The Eye of Ra holds a feast and is happy for ever.', 'ดวงตาของเทพราจัดงานฉลอง และมีความสุขตลอดกาล'],
  820: NOTHING,
  821: HOME,
  825: ['Eat nothing that comes from the water.', 'วันนี้งดกินของที่มาจากน้ำ'],
  826: SEE,
  828: SEE,
  901: ['A festival of Horus, son of Isis, and of the gods who follow him.', 'งานฉลองของเทพโฮรัส ลูกของเทพีไอซิส และเหล่าเทพที่ติดตาม'],
  903: SEE,
  904: HOME,
  906: ['The gods arrive in the city of the sun, full of joy. Whatever you see today will be good.', 'เหล่าเทพมาถึงเมืองแห่งดวงอาทิตย์ด้วยความยินดี วันนี้เห็นอะไรก็เป็นเรื่องดี'],
  908: SEE,
  909: SEE,
}

/** The line for a day, or null where the book has none that can be shown. */
export function egyptianLine({ month, day }: Pick<EgyptianDay, 'month' | 'day'>): Both | null {
  const line = LINES[month * 100 + day]
  return line ? { en: line[0], th: line[1] } : null
}
/** The days with a line, for the tests. */
export const EGYPT_LINE_DAYS = Object.keys(LINES).map(Number)

export const EGYPT_SOURCES: readonly Source[] = [
  { title: 'Did the ancient Egyptians record the period of the eclipsing binary Algol? Table 1: the marks of Papyrus Cairo 86637, after C. Leitz', by: 'L. Jetsu and others', year: 2013, url: 'https://arxiv.org/abs/1204.6206' },
  { title: 'Le calendrier des jours fastes et néfastes de l’année égyptienne: Papyrus Sallier IV in French, in Œuvres diverses, volume 4', by: 'François Chabas', year: 1905, url: 'https://archive.org/details/bibliothequeegyp12masp' },
  { title: 'Algol as Horus in the Cairo Calendar', by: 'S. Porceddu and others', year: 2018, url: 'https://arxiv.org/abs/1810.06412' },
  { title: 'A forgotten factor in the debate on the calendar in Augustan Egypt', by: 'T. C. Skeat', year: 2000, url: 'https://www.uni-koeln.de/phil-fak/ifa/zpe/downloads/2000/132pdf/132240.pdf' },
]
