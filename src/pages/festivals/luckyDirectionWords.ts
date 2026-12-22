// The words around the arrow for the year's lucky direction (LuckyDirection.tsx), in both languages.
export interface LuckyDirectionWords {
  title: (year: string) => string
  term: (local: string, degrees: number) => string
  how: string
  dial: (direction: string) => string
  sides: readonly [string, string, string, string]
  start: string
  startNote: string
  asking: string
  waiting: string
  denied: string
  none: string
  hold: string
  right: string
  left: string
  there: string
  calibrate: string
  file: (year: string, direction: string) => string
}

const EN: LuckyDirectionWords = {
  title: (y) => `Which way to face in ${y}`,
  term: (local, d) => `恵方 (ehō), the year’s lucky direction: ${local}, about ${d}°`,
  how: 'Make a wish in your head and eat the whole roll without cutting it or talking. Any time of day will do.',
  dial: (d) => `An arrow pointing ${d} on a compass with north at the top`,
  sides: ['N', 'E', 'S', 'W'],
  start: 'Find it with my phone',
  startNote: 'The arrow then turns with you.',
  asking: 'Your phone will ask whether this app may use motion and orientation. Choose Allow.',
  waiting: 'Reading the compass…',
  denied: 'The phone didn’t allow the compass. A map with north at the top will show you the way too.',
  none: 'This device can’t tell the app where north is. Open a map with north at the top and face the way the arrow points.',
  hold: 'Hold the phone flat, screen up, and turn yourself until the arrow points straight ahead.',
  right: 'Turn to the right',
  left: 'Turn to the left',
  there: 'This is it. Stay facing this way and enjoy the roll.',
  calibrate: 'The compass isn’t sure. Move the phone slowly in a figure of eight, away from metal.',
  file: (y, d) => `The lucky direction to face in ${y}: ${d}.`,
}

const TH: LuckyDirectionWords = {
  title: (y) => `ปี ${y} หันไปทางไหน`,
  term: (local, d) => `恵方 (เอโฮ) ทิศมงคลของปี ${local} ราว ${d}°`,
  how: 'อธิษฐานในใจ แล้วกินทั้งแท่งโดยไม่ตัดและไม่พูด กินเวลาไหนของวันก็ได้',
  dial: (d) => `ลูกศรชี้ไป${d} บนเข็มทิศที่ทิศเหนืออยู่ด้านบน`,
  sides: ['น.', 'ตอ.', 'ต.', 'ตต.'],
  start: 'ใช้เข็มทิศในโทรศัพท์',
  startNote: 'ลูกศรจะหมุนตามเวลาหันตัว',
  asking: 'โทรศัพท์จะถามว่าให้แอปนี้ใช้การเคลื่อนไหวและทิศทางได้ไหม ให้กดอนุญาต (Allow)',
  waiting: 'กำลังอ่านค่าเข็มทิศ…',
  denied: 'โทรศัพท์ไม่อนุญาตให้ใช้เข็มทิศ เปิดแผนที่ที่ทิศเหนืออยู่ด้านบนแล้วดูทิศแทนได้',
  none: 'เครื่องนี้บอกแอปไม่ได้ว่าทิศเหนืออยู่ไหน ให้เปิดแผนที่ที่ทิศเหนืออยู่ด้านบน แล้วหันไปทางที่ลูกศรชี้',
  hold: 'วางโทรศัพท์ราบบนฝ่ามือ หงายหน้าจอขึ้น แล้วหมุนตัวจนลูกศรชี้ตรงไปข้างหน้า',
  right: 'หมุนตัวไปทางขวา',
  left: 'หมุนตัวไปทางซ้าย',
  there: 'ตรงนี้แหละ หันไปทางนี้แล้วกินให้อร่อย',
  calibrate: 'เข็มทิศยังไม่นิ่ง ลองหมุนโทรศัพท์ช้าๆ เป็นรูปเลขแปด และอยู่ห่างจากโลหะ',
  file: (y, d) => `ทิศมงคลที่ต้องหันไปในปี ${y} คือ${d}`,
}

export const LUCKY_DIRECTION_WORDS = { en: EN, th: TH }
