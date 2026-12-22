// Thai astrology's Year ahead words in Thai (see yearAheadWords.ts).
import { MONTHS_TH, shortDate } from '../../i18n/dates.ts'
import { thaiList as list } from '../../i18n/thai.ts'
import type { YMD } from '../../core/time/index.ts'
import { PLAIN_MAHA_TH as MAHA, TH as THAI_TH } from './words.th.ts'
import type { DayPlanet } from './thai.ts'
import type { ThaiPoint, ThaiYaWords } from './yearAheadWords.ts'

const date = (d: YMD) => shortDate(d, 'th')
/** The planet's name with a space after its numeral, for a word that follows. */
const planet = (p: DayPlanet) => `${THAI_TH.dayPlanetName(p)} `
const dayMonth = (d: YMD) => `${d.day} ${MONTHS_TH[d.month - 1]}`
const thaiPoint = (x: ThaiPoint) => (x === 'ascendant' ? 'ลัคนา' : THAI_TH.body(x))
const days = (t: { from: YMD; to: YMD }) => (t.from.month === t.to.month ? `${t.from.day} ถึง ${date(t.to)}` : `${date(t.from)} ถึง ${date(t.to)}`)

export const THAI_YA_TH: ThaiYaWords = {
  title: (p) => `ช่วงนี้เด่นเรื่อง${MAHA[p].theme}`,
  period: (p, tone) => `${tone === 'good' ? 'เรื่องพวกนี้มักไปได้ดี' : tone === 'hard' ? 'เรื่องพวกนี้ต้องระวังกว่าปกติ ค่อยๆ ทำ อย่าทำให้ยุ่งยาก' : 'ดวงช่วงนี้กลางๆ'} ${MAHA[p].tip}`,
  before: (p, until) => `จนถึงวันที่ ${dayMonth(until)} ยังเป็นเรื่อง${MAHA[p].theme}`,
  after: (p, from) => `ตั้งแต่วันที่ ${dayMonth(from)} เปลี่ยนเป็นเรื่อง${MAHA[p].theme}`,
  periodTerm: (p, place) => `อนุทักษา: ช่วงของ${THAI_TH.dayPlanetName(p)} ซึ่งเป็น${place}ของคุณ`,
  yearTitle: (f) => `อายุย่างปีใหม่ ปีนี้เด่นเรื่อง${MAHA[f.planet].theme}`,
  yearText: (f) => `${MAHA[f.planet].tip} เรื่องที่มักไปได้ดีในปีนี้คือ${MAHA[f.sri].theme} ส่วนที่ควรระวังคือ${MAHA[f.bad].theme}`,
  yearTerm: (f) => `ทักษาจร อายุย่าง ${f.age} ปี: ${planet(f.planet)}เป็นบริวารจร ${planet(f.sri)}เป็นศรีจร ${planet(f.bad)}เป็นกาลกิณีจร`,
  lifeTitle: (p) => `ชีวิตเข้าช่วงใหม่ เด่นเรื่อง${MAHA[p].theme}`,
  lifeText: (p, end) => `ช่วงนี้ไปจนถึง ${date(end)} ${MAHA[p].tip}`,
  lifeTerm: (p) => `${planet(p)}เข้าเสวยอายุ (มหาทักษา)`,
  trigger: (t) => `${days(t)} ให้ใส่ใจ${t.houses.length > 4 ? 'หลายเรื่องในชีวิต เช่น ' : 'เรื่อง'}${list((t.houses.length > 4 ? t.houses.slice(0, 3) : t.houses).map((h) => THAI_TH.houseLower(h))).replace(/^เรื่อง/, '')} อาจมีข่าวหรือมีอะไรเปลี่ยน`,
  term: (t) => {
    const hits = [
      { verb: 'กุม', pts: t.joins.map(thaiPoint) },
      { verb: 'เล็ง', pts: t.faces.map(thaiPoint) },
    ]
      .filter((g) => g.pts.length)
      .map((g) => `${g.verb}${list(g.pts)}ของคุณ`)
    return `ดาวจร: ${THAI_TH.body(t.body)}ใน${THAI_TH.sign(t.sign)} ${hits.join(' และ')}`
  },
  join: (xs) => [...new Set(xs)].join(' '),
  joinTerms: (xs) => xs.join(' '),
}
