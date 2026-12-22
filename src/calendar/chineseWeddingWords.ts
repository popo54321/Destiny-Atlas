// The words of ChineseWedding.tsx (J82), in both languages.
import { thaiList } from '../i18n/thai.ts'

interface Words {
  monthTitle: string
  monthWhat: string
  bride: (name: string, animal: string, months: string[]) => string
  month: (month: number, from: string, to: string) => string
  pair: (animals: string[], months: [number, number]) => string
  parentTitle: string
  parentHelp: string
  clash: (animal: string, days: string[]) => string
  clear: (animal: string) => string
}

const EN: Words = {
  monthTitle: 'The month, by the bride’s birth animal',
  monthWhat: 'Some Chinese families choose one of two months of the Chinese calendar by the year the bride was born in. The scholars of the Qing court didn’t accept this rule, so it is told here as a custom and counts for nothing in the days above.',
  bride: (n, a, ms) => `${n}, born in the year of the ${a}: ${ms.join(', or ')}.`,
  month: (m, f, t) => `month ${m} (${f} to ${t})`,
  pair: (as, [a, b]) => `${as.join(' or ')}: months ${a} and ${b}`,
  parentTitle: 'Check your parents too',
  parentHelp: 'Many families avoid a day that clashes with a parent’s birth animal. Choose the animals of both sets of parents to see which of the good days clash with them. This doesn’t change the days above.',
  clash: (a, ds) => `Clashes with the ${a}: ${ds.join(', ')}.`,
  clear: (a) => `None of the good days found clash with the ${a}.`,
}

const TH: Words = {
  monthTitle: 'เลือกเดือนตามปีเกิดของเจ้าสาว',
  monthWhat: 'บางครอบครัวจีนเลือกเดือนแต่งงานจากปีนักษัตรของเจ้าสาว ปีละสองเดือนตามปฏิทินจีน นักปราชญ์ในราชสำนักชิงไม่ยอมรับวิธีนี้ แอปจึงเล่าไว้เป็นธรรมเนียม ไม่ได้เอาไปคิดในวันข้างบน',
  bride: (n, a, ms) => `${n} เกิดปี${a}: ${ms.join(' หรือ ')}`,
  month: (m, f, t) => `เดือน ${m} (${f} ถึง ${t})`,
  pair: (as, [a, b]) => `ปี${as.join('และปี')}: เดือน ${a} และเดือน ${b}`,
  parentTitle: 'เช็กปีเกิดของพ่อแม่ด้วย',
  parentHelp: 'หลายครอบครัวเลี่ยงวันที่ขัดกับปีเกิดของพ่อแม่ เลือกปีนักษัตรของพ่อแม่ทั้งสองฝ่าย แล้วดูว่าวันดีที่หาได้มีวันไหนขัดบ้าง วันข้างบนยังเหมือนเดิม',
  clash: (a, ds) => `วันที่ขัดกับปี${a}: ${thaiList(ds)}`,
  clear: (a) => `วันดีที่หาได้ไม่มีวันไหนขัดกับปี${a}`,
}

export const CHINESE_WEDDING_WORDS = { en: EN, th: TH }
