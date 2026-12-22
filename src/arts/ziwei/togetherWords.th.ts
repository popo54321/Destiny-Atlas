// Zi Wei Dou Shu's Read together words in Thai (see togetherWords.ts). Palaces are named as the
// art's own Thai word set names them (words.th.ts). zwStars and tam are also used by the notes in
// systems/togetherWords.th.ts that compare Zi Wei with Bazi.
import type { PalaceName } from './chart.ts'
import type { ZiweiTogetherWords, ZwMains } from './togetherWords.ts'
import { TH as ZW } from './words.th.ts'
import { thaiList } from '../../i18n/thai.ts'

export const zwStars = (m: ZwMains) => (m.stars.length ? `${m.stars.join(' ')}${m.borrowed ? ' (ยืมจากตำหนักตรงข้าม)' : ''}` : 'ไม่มีดาวหลัก')
export const tam = (p: PalaceName) => ZW.palaceLabel(p)

const named = (m: ZwMains) => (m.stars.length ? `${thaiList(m.stars.map((s) => ZW.mainStar[s].en))}${m.borrowed ? ' ยืมจากช่องตรงข้าม' : ''}` : 'ไม่มีดาวหลัก')
const area = (p: PalaceName) => ZW.plainArea[p].short

export const ZIWEI_TOGETHER_TH: ZiweiTogetherWords = {
  noTime: 'จื่อเวยโต้วซู่ต้องใช้เวลาเกิด',
  stars: zwStars,
  life: 'ตัวคุณ (命宮)',
  lifeValue: (gz, m) => `${named(m)} (${m.stars.join(' ')} · ${gz})`,
  body: 'ช่วงหลังของชีวิตเน้นเรื่อง (身宮)',
  palace: (p) => `${area(p)} (${p})`,
  bureau: 'กลุ่มธาตุ (五行局)',
  bureauValue: (b) => `ธาตุ${ZW.bureau[b.n]} (${b.name})`,
  decade: 'สิบปีนี้เด่นเรื่อง (大限)',
  decadeValue: (o) => `${area(o.palace)}${o.start ? ` ช่วงอายุ ${o.start} ถึง ${o.end}` : ' ช่วงวัยเด็ก'} (${o.palace} ${o.m.stars.join(' ')})`,
  year: 'ปีนี้เด่นเรื่อง (流年)',
  yearValue: (gz, p) => `${area(p)} (${p} · ${gz})`,
}
