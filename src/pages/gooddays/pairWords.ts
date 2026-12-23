// The words for Good days for two people (ROADMAP J38), English and Thai.

interface PairWords {
  /** The choice of a second person, in Adjust and next to the answer. */
  alsoFor: string
  justOne: (name: string) => string
  addOther: string
  addOtherButton: string
  missing: (name: string) => string
  searchFor: (a: string, b: string) => string
  title: (a: string, b: string) => string
  goodForBoth: string
  goodForOne: (good: string, other: string, avoid: boolean) => string
  plain: string
  avoid: string
  nothingSpecial: string
  oneTitle: string
  noneButNear: (days: number) => string
  none: (days: number) => string
  found: (both: number, days: number) => string
  hours: (text: string) => string
  noHours: string
  showDetail: string
  hideDetail: string
  forPerson: (name: string) => string
  howItWorks: string
  /** While the days are read for the two, a few at a time. */
  working: (days: number) => string
  customs: string
  customsLines: Record<'thai' | 'bazi' | 'vedic' | 'ninestar' | 'javabali', string>
  customsNorth: string
}

const EN: PairWords = {
  alsoFor: 'Check the days for a second person too',
  justOne: (name) => `No, only ${name}`,
  addOther: 'This is usually a day for two. Add the other person’s birth details and each day is checked for both of you.',
  addOtherButton: 'Add a person',
  missing: (name) => `${name}'s birth details are not complete, so these days are for one person only.`,
  searchFor: (a, b) => `for ${a} and ${b}`,
  title: (a, b) => `The best days for ${a} and ${b}`,
  goodForBoth: 'Good for both of you.',
  goodForOne: (good, other, avoid) => (avoid ? `Good for ${good}, but needs care for ${other}.` : `Good for ${good}, only mixed for ${other}.`),
  plain: 'Usable for both of you, but not a strong day.',
  avoid: 'Better to pick another day.',
  nothingSpecial: 'Little in its favour.',
  oneTitle: 'Good for one of you only',
  noneButNear: (days) => `No day in these ${days} days is good for both of you. These come closest. For more to choose from, press Adjust and search more days.`,
  none: (days) => `No day in these ${days} days works for both of you. Press Adjust to search more days.`,
  found: (both, days) => `${both} of the ${days} days searched ${both === 1 ? 'is' : 'are'} good for both of you.`,
  hours: (text) => `Best hours for both: ${text}`,
  noHours: 'No daytime hours are good for both of you, so choose the time that is easiest for everyone.',
  showDetail: 'Show each person’s reasons and hours',
  hideDetail: 'Hide each person’s reasons and hours',
  forPerson: (name) => `For ${name}`,
  howItWorks: 'Each day is read for both of you, then marked by the one it suits less. A day either of you should avoid is never offered as a best day.',
  working: (days) => `Checking ${days} days for both of you…`,
  customs: 'Wedding customs to talk over with your families',
  customsNorth: 'Northern calendars also advise an even northern month, and waiting until Buddhist Lent is over. That isn’t counted here.',
  customsLines: {
    thai: 'Thai: Wednesdays, Buddhist holy days (วันพระ) and the lunar days kept for couples (ดิถีเรียงหมอน) are already counted in each day.',
    bazi: 'Chinese: many families also avoid a day that clashes with the animal year of either set of parents, which you can check below, or that falls on a parent’s birthday. The odd lunar months from the 1st to the 9th are chosen less often, above all the 7th, the ghost month.',
    vedic: 'Indian: family astrologers check the day against the birth Moon of both partners, as this page does when you choose two people. The rainy-season months and the weeks when Venus or Jupiter is too close to the Sun are avoided too, and are already counted.',
    ninestar: 'Japanese: a day that is good for only part of the day can still be used. Hold the ceremony inside its good hours, which are listed for each day.',
    javabali: 'Java: many families choose the date with a sum of their own. Each village does it differently, so the app doesn’t offer one.',
  },
}

const TH: PairWords = {
  alsoFor: 'ดูวันให้อีกคนด้วย',
  justOne: (name) => `ไม่ ดูให้ ${name} คนเดียว`,
  addOther: 'เรื่องนี้มักเป็นวันของสองคน ใส่ข้อมูลวันเกิดของอีกคน แล้วจะดูให้ว่าวันไหนดีกับทั้งคู่',
  addOtherButton: 'เพิ่มคน',
  missing: (name) => `ข้อมูลวันเกิดของ ${name} ยังไม่ครบ ตอนนี้จึงดูให้คนเดียวก่อน`,
  searchFor: (a, b) => `สำหรับ ${a} และ ${b}`,
  title: (a, b) => `วันที่ดีที่สุดของ ${a} และ ${b}`,
  goodForBoth: 'ดีกับทั้งคู่',
  goodForOne: (good, other, avoid) => (avoid ? `ดีกับ ${good} แต่ ${other} ต้องระวังวันนี้` : `ดีกับ ${good} ส่วน ${other} กลางๆ`),
  plain: 'ใช้ได้ทั้งคู่ แต่ไม่ใช่วันเด่น',
  avoid: 'เลือกวันอื่นดีกว่า',
  nothingSpecial: 'ไม่มีอะไรช่วยเสริมมากนัก',
  oneTitle: 'วันที่ดีกับคนเดียว',
  noneButNear: (days) => `ใน ${days} วันนี้ไม่มีวันที่ดีกับทั้งคู่ วันข้างล่างนี้ใกล้เคียงที่สุด ถ้าอยากได้วันเลือกมากขึ้น กด “เปลี่ยนตัวเลือก” แล้วค้นให้หลายวันขึ้น`,
  none: (days) => `ใน ${days} วันนี้ไม่มีวันที่เหมาะกับทั้งคู่ กด “เปลี่ยนตัวเลือก” เพื่อค้นให้หลายวันขึ้น`,
  found: (both, days) => `ค้น ${days} วัน มีวันที่ดีกับทั้งคู่ ${both} วัน`,
  hours: (text) => `เวลาที่ดีกับทั้งคู่ ${text}`,
  noHours: 'ช่วงกลางวันไม่มีเวลาที่ดีตรงกันทั้งคู่ เลือกเวลาที่ทุกคนสะดวกได้เลย',
  showDetail: 'ดูเหตุผลและเวลาของแต่ละคน',
  hideDetail: 'ซ่อนเหตุผลและเวลาของแต่ละคน',
  forPerson: (name) => `ของ ${name}`,
  howItWorks: 'ดูแต่ละวันให้ทั้งสองคน แล้วให้ผลตามคนที่วันนั้นเหมาะน้อยกว่า วันที่คนใดคนหนึ่งควรเลี่ยงจะไม่อยู่ในวันที่ดีที่สุด',
  working: (days) => `กำลังดู ${days} วันให้ทั้งสองคน…`,
  customs: 'ธรรมเนียมแต่งงานที่ควรคุยกับครอบครัว',
  customsNorth: 'ปฏิทินเหนือยังแนะนำให้แต่งในเดือนคู่แบบเหนือ และรอให้ออกพรรษาก่อน ข้อนี้ไม่ได้คิดรวมไว้',
  customsLines: {
    thai: 'ไทย วันพุธ วันพระ และดิถีเรียงหมอน (วันทางจันทรคติที่ถือว่าดีกับคู่แต่งงาน) คิดรวมไว้ในแต่ละวันแล้ว',
    bazi: 'จีน หลายครอบครัวเลี่ยงวันที่ชงกับปีเกิดของพ่อแม่ทั้งสองฝ่าย (เช็กได้ข้างล่าง) และเลี่ยงวันเกิดของพ่อแม่ด้วย เดือนคี่ตามปฏิทินจีนตั้งแต่เดือน 1 ถึงเดือน 9 มีคนเลือกน้อยกว่า โดยเฉพาะเดือน 7 ซึ่งคนจีนเรียกว่าเดือนผี',
    vedic: 'อินเดีย โหรประจำครอบครัวจะเทียบวันกับดวงจันทร์ตอนเกิดของทั้งคู่ หน้านี้ก็ดูแบบเดียวกันเมื่อเลือกไว้สองคน ส่วนช่วงเดือนหน้าฝนและช่วงที่ดาวศุกร์หรือดาวพฤหัสบดีอยู่ใกล้ดวงอาทิตย์เกินไปก็ควรเลี่ยง ซึ่งคิดรวมไว้แล้ว',
    ninestar: 'ญี่ปุ่น วันที่ดีแค่บางช่วงก็ยังใช้ได้ จัดพิธีในช่วงเวลาที่ดีของวันนั้น ดูเวลาได้ในแต่ละวัน',
    javabali: 'ชวา หลายครอบครัวเลือกวันแต่งด้วยสูตรของตัวเอง แต่ละหมู่บ้านคิดไม่เหมือนกัน แอปจึงไม่มีส่วนนี้',
  },
}

export const PAIR_WORDS = { en: EN, th: TH }
