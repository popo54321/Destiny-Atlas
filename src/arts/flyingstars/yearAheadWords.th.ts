// Feng shui's Year ahead words in Thai (see yearAheadWords.ts).
import { MONTHS_TH } from '../../i18n/dates.ts'
import { thaiList as list, thaiYear } from '../../i18n/thai.ts'
import type { Palace } from './flyingstars.ts'
import { TH as FS_TH } from './words.th.ts'
import type { FlyingStarsYaWords, FsBest, GoodStar } from './yearAheadWords.ts'

const part = (p: Palace) => (p === 'C' ? 'กลางบ้าน' : `ทิศ${FS_TH.palace[p]}ของบ้าน`)
const short = (p: Palace) => (p === 'C' ? 'กลางผัง' : `ทิศ${FS_TH.palace[p]}`)
const GOOD: Record<GoodStar, string> = {
  1: 'เรื่องงาน การเรียนรู้ และการเจอคนใหม่ๆ',
  4: 'การเรียน งานเขียน และการสอบ',
  6: 'การเลื่อนตำแหน่งและเรื่องที่ต้องให้ผู้ใหญ่ช่วย',
  8: 'การเก็บเงินและเรื่องบ้านที่ดิน',
  9: 'งานฉลองและข่าวดี',
}
const bestLine = (b: FsBest, when: string) => `${part(b.palace)}ดีเป็นพิเศษ${when} โดยเฉพาะ${GOOD[b.star]} ใช้ให้มากขึ้นได้${b.mine ? ' และยังเป็นทิศดีประจำตัวของคุณด้วย' : ''}`
const health = (p: Palace) => `${part(p)}ให้สว่าง อากาศถ่ายเท และเก็บให้เรียบร้อย เพื่อสุขภาพของคนในบ้าน`

export const FLYINGSTARS_YA_TH: FlyingStarsYaWords = {
  monthTitle: (f) => `${part(f.five)}ให้เงียบไว้${f.best ? ` แล้วใช้${short(f.best.palace)}ให้มากขึ้น` : ''}`,
  monthText: (f) =>
    [
      `อย่าเพิ่งเจาะหรือต่อเติม${part(f.five)}${f.five === f.yearFive ? ' ตรงนี้ต้องให้เงียบทั้งปีอยู่แล้ว' : f.yearFive === 'C' ? '' : ` รวมถึง${short(f.yearFive)}ที่ต้องให้เงียบทั้งปี`}`,
      health(f.two),
      f.best ? bestLine(f.best, 'เดือนนี้') : '',
    ]
      .filter(Boolean)
      .join(' '),
  monthTerm: (f) =>
    `ดาวเหินประจำเดือน (流月) เริ่มราววันที่ ${f.from.day} ${MONTHS_TH[f.from.month - 1]} ดาว ${f.centre} อยู่กลางผัง 五黃 (5) อยู่${short(f.five)} 二黑 (2) อยู่${short(f.two)}${f.best ? ` ดาว ${f.best.star} อยู่${short(f.best.palace)}` : ''}`,
  yearTitle: (f) => `ขึ้นปีใหม่ของฮวงจุ้ย ${part(f.five)}ให้เงียบไว้`,
  yearText: (f) =>
    [
      `ไปจนถึงต้นเดือนกุมภาพันธ์ ${thaiYear(f.year + 1)} อย่าเจาะหรือต่อเติม${part(f.five)}${f.noBuilding.length ? ` รวมถึง${list(f.noBuilding.map(short))}` : ''} ถ้ามีอะไรเสียก็ซ่อมได้ แค่ทำให้เสร็จเร็วๆ`,
      health(f.two),
      f.best ? bestLine(f.best, 'ทั้งปี') : '',
    ]
      .filter(Boolean)
      .join(' '),
  yearTerm: (f) => `ดาวเหินประจำปี ${thaiYear(f.year)} (流年) นับจาก 立春 ดาว ${f.centre} อยู่กลางผัง 五黃 (5) อยู่${short(f.five)} 二黑 (2) อยู่${short(f.two)}${f.best ? ` ดาว ${f.best.star} อยู่${short(f.best.palace)}` : ''}`,
}
