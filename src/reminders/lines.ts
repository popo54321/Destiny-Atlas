// The words of the notices themselves, in the reader's language when they were planned.
interface Lines {
  or: string
  vowHead: string
  /** Null: the day is the one the notice speaks of. */
  vow: (on: string | null) => string
  /** `long`: it lasts several days, and this is the first of them. `plain`: nothing to get ready. */
  festival: (name: string, on: string | null, long: boolean, plain: boolean) => string
  /** `who`: a name, when the person may not be the reader. */
  birthYearHead: (who: string | null) => string
  birthYear: (on: string, who: string | null) => string
  holyDayHead: string
  holyDay: string
  goodDayHead: string
  /** `art`: the one art it was read by, when several are chosen but not combined. */
  goodDay: (on: string, purpose: string, very: boolean, art: string | null) => string
  colourHead: string
  /** With a single choice of colour, what it is for goes unsaid. */
  colour: (wear: { colour: string; what: string }[], skip: string[]) => string
  /** On the last notice planned: the app must be opened now and then to plan more. */
  last: string
  /** The name of the reminders in the phone's own settings. */
  channel: string
}

const low = (s: string) => s.charAt(0).toLowerCase() + s.slice(1)

export const REMINDER_LINES: { en: Lines; th: Lines } = {
  en: {
    or: ' or ',
    vowHead: 'A promise to keep',
    vow: (on) => (on ? `The day you set to give thanks for a promise is ${on}.` : 'This is the day you set to give thanks for a promise.'),
    festival: (name, on, long, plain) => (on ? `${name} ${long ? 'starts' : 'is'} on ${on}.${plain ? '' : ' There is still time to get things ready.'}` : `${name} ${long ? 'starts' : 'is'} on this day.`),
    birthYearHead: (who) => `${who ? `${who}’s` : 'Your'} birthday is coming`,
    birthYear: (on, who) => (who ? `${who}’s birthday is ${on}. A new year starts for ${who} then. See what it is about.` : `Your birthday is ${on}. A new year of your own starts then. See what it is about.`),
    holyDayHead: 'Buddhist holy day',
    holyDay: 'Buddhist holy day (wan phra): a good day to visit a temple or give alms.',
    goodDayHead: 'A good day is coming',
    goodDay: (on, purpose, very, art) => `${on} is a ${very ? 'very good' : 'good'} day for: ${low(purpose)}.${art ? ` Read by: ${art}.` : ''}`,
    colourHead: 'Colours to wear',
    colour: (wear, skip) => `Wear ${wear.map((x) => wear.length > 1 ? `${x.colour} (${low(x.what)})` : x.colour).join(', or ')}.${skip.length ? ` Skip ${skip.join(' and ')}.` : ''}`,
    last: 'Open Holy Moo to plan the next reminders.',
    channel: 'Reminders',
  },
  th: {
    or: 'หรือ',
    vowHead: 'ถึงเวลาแก้บน',
    vow: (on) => (on ? `กำหนดแก้บนที่ตั้งไว้คือ${on}` : 'ครบกำหนดแก้บนที่ตั้งไว้'),
    festival: (name, on, long, plain) => (on ? `${name} ${long ? 'เริ่ม' : 'ตรงกับ'}${on}${plain ? '' : ' ยังมีเวลาเตรียมของ'}` : long ? `วันแรกของ${name}` : `ตรงกับ${name}`),
    birthYearHead: (who) => (who ? `ใกล้วันเกิดของ ${who} แล้ว` : 'ใกล้วันเกิดคุณแล้ว'),
    birthYear: (on, who) => `วันเกิด${who ? `ของ ${who} ` : 'คุณ'}คือ${on} ปีใหม่ของ${who ? ` ${who} ` : 'คุณ'}เริ่มวันนั้น มาดูกันว่าปีนี้เด่นเรื่องอะไร`,
    holyDayHead: 'วันพระ',
    holyDay: 'ตรงกับวันพระ เหมาะกับการเข้าวัดหรือใส่บาตร',
    goodDayHead: 'ใกล้ถึงวันดี',
    goodDay: (on, purpose, very, art) => `${on} เป็นวัน${very ? 'ดีมาก' : 'ดี'}สำหรับ${purpose.startsWith('เรื่อง') ? '' : 'เรื่อง'}${purpose}${art ? ` (ดูแบบ${art})` : ''}`,
    colourHead: 'สีที่ควรใส่',
    colour: (wear, skip) => `ใส่สี${wear.map((x) => wear.length > 1 ? `${x.colour} (${x.what})` : x.colour).join(' หรือสี')}${skip.length ? ` เลี่ยงสี${skip.join('และสี')}` : ''}`,
    last: 'เปิดแอป Holy Moo เพื่อให้แจ้งเตือนต่อ',
    channel: 'แจ้งเตือน',
  },
}
