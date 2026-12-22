// Zi Wei Dou Shu's Read together words in Thai (see togetherWords.ts). Palaces are named as the
// art's own Thai word set names them (words.th.ts). zwStars and tam are also used by the notes in
// systems/togetherWords.th.ts that compare Zi Wei with Bazi.
import type { PalaceName } from './chart.ts'
import type { ZiweiTogetherWords, ZwMains } from './togetherWords.ts'
import { TH as ZW } from './words.th.ts'
import { PLAIN_STAR_TH } from './plainTexts.th.ts'

export const zwStars = (m: ZwMains) => (m.stars.length ? `${m.stars.join(' ')}${m.borrowed ? ' (ยืมจากตำหนักตรงข้าม)' : ''}` : 'ไม่มีดาวหลัก')
export const tam = (p: PalaceName) => ZW.palaceLabel(p)

const area = (p: PalaceName) => ZW.plainArea[p].short

export const ZIWEI_TOGETHER_TH: ZiweiTogetherWords = {
  noTime: 'จื่อเวยโต้วซู่ต้องใช้เวลาเกิด',
  stars: zwStars,
  life: 'ดาวที่แทนตัวคุณ (命宮)',
  lifeValue: (_gz, m) => (m.stars.length ? `${m.stars.map((s) => `${ZW.mainStar[s].en} ดาวของ${PLAIN_STAR_TH[s].like}`).join(' และ')} (${m.stars.join(' ')}${m.borrowed ? ' ยืมจากช่องตรงข้าม' : ''})` : 'ไม่มีดาวหลัก'),
  body: 'ช่วงหลังของชีวิตเน้นเรื่อง (身宮)',
  palace: (p) => `${area(p)} (${p})`,
  bureau: 'รอบสิบปีของคุณเริ่มนับตอน (五行局)',
  bureauValue: (b) => `อายุ ${b.n} ปี (กลุ่มธาตุ${ZW.bureau[b.n]} ${b.name})`,
  decade: 'สิบปีนี้เด่นเรื่อง (大限)',
  decadeValue: (o) => `${area(o.palace)}${o.start ? ` ช่วงอายุ ${o.start} ถึง ${o.end}` : ' ช่วงวัยเด็ก'} (${o.palace} ${o.m.stars.join(' ')})`,
  year: 'ปีนี้เด่นเรื่อง (流年)',
  yearValue: (_gz, p) => `${area(p)} (${p})`,
}
