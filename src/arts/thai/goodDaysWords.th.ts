// Thai astrology's Good days words in Thai, normal and plain (see goodDaysWords.ts).
import { termOf, textOf, withTerm } from '../../calendar/gooddays/term.ts'
import { DAY_TH as DAY } from '../../calendar/gooddays/weekdays.ts'
import { thaiList as list } from '../../i18n/thai.ts'
import { DAY_PLANET_TH, S, type DayPlanet } from './thai.ts'
import { TH as THAI } from './words.th.ts'
import type { MoonWhen, ThaiGdWords } from './goodDaysWords.ts'

const reukText = (r: S.ReukGroup) => THAI.reuk[r].replace(/^ฤกษ์ของ\S+\s*/, '')

const at = (o: MoonWhen) => (!o ? 'วันนี้' : o.from ? (o.to ? `ช่วง ${o.from}–${o.to} น. ` : `ตั้งแต่ ${o.from} น. `) : `ก่อน ${o.to} น. `)
const CONTESTED = 'บางเว็บนับเป็นวันดีเพราะดูด้านดีก่อน แต่ตำราหลายเล่มให้เลี่ยง'

export const THAI_GD_TH: ThaiGdWords = {
  thongchai: 'วันธงชัย วันดีที่สุดของปีนี้สำหรับเริ่มงาน',
  athibodi: 'วันอธิบดี เหมาะกับการรับตำแหน่งและติดต่อผู้ใหญ่',
  ubatBlock: 'วันอุบาทว์ของปีนี้ ตำราให้เลี่ยงงานมงคล',
  ubat: 'วันอุบาทว์ของปีนี้',
  lokaBlock: 'วันโลกาวินาศ วันที่ต้องเลี่ยงที่สุดของปีนี้ถ้าจะเริ่มเรื่องใหม่',
  loka: 'วันโลกาวินาศของปีนี้',
  kalaBoth: (names) => `วันนี้เป็นทั้ง${names.join('และ')} งดงานมงคลไว้ก่อนดีกว่า ${CONTESTED}`,
  goodDithi: (names) => `ดิถีดี: ${list(names)}`,
  banBlock: (names) => `วันนี้ตำราให้เลี่ยงงานมงคล: ${list(names)}`,
  ban: (names) => `วันที่ตำราให้เลี่ยง: ${list(names)}`,
  badDithi: (names) => `ดิถีร้าย: ${list(names)}`,
  akkhaniroth: (th) => `ดิถีอัคนิโรธ วันนี้ตำราให้เลี่ยง${th}`,
  kalakiniBlock: (wd) => `${DAY[wd]}เป็นวันกาลกิณีของคุณตามทักษา เลี่ยงเรื่องสำคัญทุกอย่าง`,
  kalakini: (wd) => `${DAY[wd]}เป็นวันกาลกิณีของคุณ`,
  placeServes: (wd, place) => `${DAY[wd]}เป็นวัน${place}ของคุณ (${THAI.taksa[place].en}: ${THAI.taksa[place].text}) ช่วยเรื่องนี้ได้`,
  placeGood: (wd, place) => `${DAY[wd]}เป็นวัน${place}ของคุณ (${THAI.taksa[place].en})`,
  holyPrayer: 'วันพระ วันที่ดีที่สุดสำหรับทำบุญ สวดมนต์ และไปวัด',
  holyAvoid: 'วันพระ ธรรมเนียมเลี่ยงเรื่องนี้ในวันพระ เพราะพระสงฆ์มีกิจที่ต้องทำ',
  noWedWednesday: 'ธรรมเนียมให้เลี่ยงแต่งงานวันพุธ เพราะถือว่าดาวพุธเปลี่ยนง่าย ไม่เหมาะกับชีวิตคู่ที่อยากให้ยืนยาว',
  samrot7: (friday) => `สมรส 7: เลี่ยงแต่งงานวันขึ้นหรือแรม 7 ค่ำ${friday ? ' โดยเฉพาะถ้าตรงกับวันศุกร์' : ''}`,
  riangmon: 'ดิถีเรียงหมอน วันแต่งงานตามธรรมเนียม',
  noMoveSaturday: 'ธรรมเนียมให้เลี่ยงขึ้นบ้านใหม่วันเสาร์',
  noHaircutWednesday: 'ธรรมเนียมให้เลี่ยงตัดผมวันพุธ',
  noCremationFriday: 'ธรรมเนียมให้เลี่ยงงานฌาปนกิจวันศุกร์',
  phaophi15: 'เผาผี 15: เลี่ยงงานฌาปนกิจวัน 15 ค่ำ',
  reukSuits: (r, o) => `${at(o)}ดวงจันทร์อยู่${S.REUK_TH[r]} (${THAI.reuk[r]}) เหมาะกับเรื่องนี้`,
  reukInstalments: (o) => `${at(o)}ดวงจันทร์อยู่${S.REUK_TH.thalittho} (${THAI.reuk.thalittho}) เหมาะกับรถที่ซื้อแบบผ่อน ถ้าจ่ายสดก็ไม่ได้ช่วยอะไรเพิ่ม`,
  reukHarsh: (r, o) => `${at(o)}ดวงจันทร์อยู่${S.REUK_TH[r]} (${THAI.reuk[r]}) เป็นฤกษ์ที่ตำราให้เลี่ยง`,
  reukPlain: (r, o) => `${at(o)}ดวงจันทร์อยู่${S.REUK_TH[r]} (${THAI.reuk[r]})`,
  best: (o) => `${o.from}–${o.to} (ยาม${o.night ? 'กลางคืน' : 'กลางวัน'}ที่ ${o.index} ดาว${DAY_PLANET_TH[o.planet]}เป็นเจ้ายาม${o.why.length ? `: ${list(o.why)}` : ''})`,
  anyTime: (o) => (o.harsh ? `ดวงจันทร์อยู่ในตำแหน่งที่ไม่ค่อยดีเกือบทั้งวัน ถ้าจะทำวันนี้ ช่วงที่ดีที่สุดคือ ${o.from}–${o.to} น.` : `ไม่มีช่วงไหนเด่นกว่ากัน ถ้าจะทำวันนี้ ช่วง ${o.from}–${o.to} น. ใช้ได้เท่ากันหมด`),
  rahuNightBad: 'ตั้งแต่ 18:00 น. เป็นวันพุธกลางคืน เวลาของราหู ดาวกาลกิณีของคุณ เรื่องสำคัญทำให้เสร็จก่อนเวลานั้น',
  rahuNightGood: (place) => `ตั้งแต่ 18:00 น. เป็นวันพุธกลางคืน เวลาของราหู ดาว${place}ของคุณ คืนนี้เหมาะกับคุณ`,
  rahuTimeBad: 'พุธกลางคืน เวลาของราหู ดาวกาลกิณีของคุณ',
  rahuTime: (place) => `พุธกลางคืน เวลาของราหู ดาว${place}ของคุณ`,
  yourPlanet: (place) => `ดาว${place}ของคุณ`,
  kalakiniPlanet: 'ดาวกาลกิณีของคุณ',
  reukName: (r) => S.REUK_TH[r],
  harsh: (r) => `${S.REUK_TH[r]} ซึ่งเป็นฤกษ์ที่ควรเลี่ยง`,
  watchLabel: (o) => `ยาม${o.night ? 'กลางคืน' : 'กลางวัน'}ที่ ${o.index} (ดาว${DAY_PLANET_TH[o.planet as DayPlanet]})${o.prevWeekday !== null ? ` ของคืน${DAY[o.prevWeekday]}` : ''}`,
  slotsNote:
    'ยามอัฐกาล กลางวันแปดยามเริ่ม 06:00 กลางคืนแปดยามเริ่ม 18:00 ยามละชั่วโมงครึ่ง แต่ละยามมีดาวเป็นเจ้ายาม ยามไหนเข้ากับทักษาของคุณและฤกษ์ของดวงจันทร์จะได้คะแนนมาก ก่อน 06:00 ยังนับเป็นยามกลางคืนของวันก่อนตามแบบไทย',
}

export const THAI_GD_PLAIN_TH: ThaiGdWords = {
  ...THAI_GD_TH,
  thongchai: withTerm('วันในสัปดาห์ที่ดีที่สุดของปีนี้ เหมาะกับการเริ่มงาน', 'วันธงชัย'),
  athibodi: withTerm('เหมาะกับการรับตำแหน่ง และติดต่อหัวหน้าหรือผู้ใหญ่', 'วันอธิบดี'),
  ubatBlock: withTerm('วันที่ต้องเลี่ยงของปีนี้ อย่าจัดงานแต่ง เปิดกิจการ หรืองานมงคลอื่น', 'วันอุบาทว์'),
  ubat: withTerm('วันที่ต้องเลี่ยงของปีนี้', 'วันอุบาทว์'),
  lokaBlock: withTerm('วันที่ต้องเลี่ยงที่สุดของปีนี้ถ้าจะเริ่มเรื่องใหม่', 'วันโลกาวินาศ'),
  loka: withTerm('วันไม่ดีประจำปีนี้', 'วันโลกาวินาศ'),
  kalaBoth: (names) => withTerm('วันนี้ตำราว่ามีทั้งดีและไม่ดี งดงานมงคลไว้ก่อนดีกว่า ' + CONTESTED, names.join(' + ')),
  goodDithi: (names) => withTerm('ข้างขึ้นข้างแรมวันนี้ถือว่าดี', `ดิถี ${list(names)}`),
  banBlock: (names) => withTerm('ข้างขึ้นข้างแรมวันนี้ ตำราให้เลี่ยงงานมงคล', list(names)),
  ban: (names) => withTerm('ข้างขึ้นข้างแรมวันนี้ ตำราให้เลี่ยง', list(names)),
  badDithi: (names) => withTerm('ข้างขึ้นข้างแรมวันนี้ไม่ค่อยดี', `ดิถี ${list(names)}`),
  akkhaniroth: (th) => withTerm(`วันนี้ตำราให้เลี่ยง${th}`, 'ดิถีอัคนิโรธ'),
  kalakiniBlock: (wd) => withTerm(`${DAY[wd]}ไม่ถูกโฉลกกับคนที่เกิดวันเดียวกับคุณ เลี่ยงเรื่องสำคัญทุกอย่าง`, 'วันกาลกิณี ตามทักษา'),
  kalakini: (wd) => withTerm(`${DAY[wd]}ไม่ถูกโฉลกกับคุณ`, 'วันกาลกิณี'),
  placeServes: (wd, place) => withTerm(`${DAY[wd]}ดีกับคุณเรื่อง${THAI.taksa[place].text} ช่วยเรื่องนี้ได้`, `วัน${place} ตามทักษา`),
  placeGood: (wd, place) => withTerm(`${DAY[wd]}เป็นวันดีของคุณ (${THAI.taksa[place].en})`, `วัน${place} ตามทักษา`),
  samrot7: (friday) => withTerm(`เลี่ยงแต่งงานวันขึ้นหรือแรม 7 ค่ำ${friday ? ' โดยเฉพาะถ้าตรงกับวันศุกร์' : ''}`, 'สมรส 7'),
  riangmon: withTerm('วันแต่งงานตามธรรมเนียม', 'ดิถีเรียงหมอน'),
  phaophi15: withTerm('เลี่ยงงานฌาปนกิจวัน 15 ค่ำ', 'เผาผี 15'),
  reukSuits: (r, o) => withTerm(`${at(o)}ดวงจันทร์เหมาะกับเรื่องนี้ ${reukText(r)}`, S.REUK_TH[r]),
  reukInstalments: (o) => withTerm(`${at(o)}ดวงจันทร์เหมาะกับรถที่ซื้อแบบผ่อน ถ้าจ่ายสดก็ไม่ได้ช่วยอะไรเพิ่ม`, S.REUK_TH.thalittho),
  reukHarsh: (r, o) => withTerm(`${at(o)}ดวงจันทร์อยู่ในตำแหน่งที่ไม่ค่อยดี ${reukText(r)}`, `${S.REUK_TH[r]} ฤกษ์ร้าย`),
  reukPlain: (r, o) => withTerm(`${at(o)}ดวงจันทร์${reukText(r)}`, S.REUK_TH[r]),
  best: (o) =>
    withTerm(`${o.from}–${o.to}${o.why.length ? `: ${list(o.why.map(textOf))}` : ''}`, `ยามอัฐกาล ยาม${o.night ? 'กลางคืน' : 'กลางวัน'}ที่ ${o.index} ดาว${DAY_PLANET_TH[o.planet]}`, ...o.why.map(termOf)),
  rahuNightBad: withTerm('ตั้งแต่ 18:00 น. คืนนี้เป็นช่วงที่คุณต้องระวังที่สุดของสัปดาห์ เรื่องสำคัญทำให้เสร็จก่อนเวลานั้น', 'พุธกลางคืน ราหู กาลกิณี'),
  rahuNightGood: (place) => withTerm('ตั้งแต่ 18:00 น. คืนนี้เป็นช่วงดีของคุณ', `พุธกลางคืน ราหู ${place}`),
  rahuTimeBad: withTerm('คืนที่คุณต้องระวังที่สุดของสัปดาห์', 'พุธกลางคืน ราหู กาลกิณี'),
  rahuTime: (place) => withTerm('คืนนี้เป็นช่วงดีของคุณ', `พุธกลางคืน ราหู ${place}`),
  yourPlanet: (place) => withTerm(`ดาวประจำช่วงนี้ดีกับคุณ (${THAI.taksa[place].en})`, `ดาว${place}`),
  kalakiniPlanet: withTerm('ดาวประจำช่วงนี้ไม่ถูกโฉลกกับคุณ', 'ดาวกาลกิณี'),
  reukName: (r) => withTerm(`ดวงจันทร์${reukText(r).split(' ')[0]}`, S.REUK_TH[r]),
  harsh: (r) => withTerm('ดวงจันทร์อยู่ในตำแหน่งที่ไม่ค่อยดี', `${S.REUK_TH[r]} ฤกษ์ร้าย`),
  watchLabel: (o) =>
    withTerm(`ช่วง${o.night ? 'กลางคืน' : 'กลางวัน'}ที่ ${o.index}${o.prevWeekday !== null ? ` ของคืน${DAY[o.prevWeekday]}` : ''}`, `ยาม${o.night ? 'กลางคืน' : 'กลางวัน'} ดาว${DAY_PLANET_TH[o.planet]}`),
  slotsNote: withTerm(
    'แบ่งวันเป็นช่วงละชั่วโมงครึ่ง กลางวันแปดช่วงเริ่ม 06:00 กลางคืนแปดช่วงเริ่ม 18:00 ช่วงไหนเข้ากับวันเกิดของคุณและดวงจันทร์จะได้คะแนนมาก ก่อน 06:00 ยังนับเป็นคืนของวันก่อนตามแบบไทย',
    'ยามอัฐกาล ทักษา ฤกษ์',
  ),
}
