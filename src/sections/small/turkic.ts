// The Turkic animal year (ROADMAP J108, docs/world-2026/gaps/persia-turkic.md part 2). The same twelve
// animals as the Chinese ones, but the year begins at the spring equinox. The birth lines are the kind
// ones of two old texts, with nothing invented; the year forecasts of war and sickness are left out.
import { A } from '../../astro/ephemeris.ts'
import type { ChartResult } from '../../chart/engine/chart.ts'
import { localToUtc } from '../../chart/engine/time.ts'
import type { Both, Source } from '../content.types.ts'

export interface TurkicAnimal {
  name: Both
  born: Both
  /** What the same texts say to watch, or that they disagree. */
  mind?: Both
}

const RIVALS: Both = { en: 'May have rivals', th: 'อาจมีคู่แข่ง' }

/** Mouse first. */
export const TURKIC_ANIMALS: readonly TurkicAnimal[] = [
  { name: { en: 'Mouse', th: 'หนู' }, born: { en: 'Well-mannered, clever and understanding', th: 'มารยาทดี ฉลาด และเข้าใจอะไรง่าย' } },
  { name: { en: 'Ox', th: 'วัว' }, born: { en: 'Playful and cheerful, and other people are better off for knowing them', th: 'ขี้เล่น ร่าเริง และมีประโยชน์กับคนรอบตัว' }, mind: { en: 'Slow to forget a wrong', th: 'ใครทำไม่ดีด้วยแล้วลืมยาก' } },
  { name: { en: 'Tiger', th: 'เสือ' }, born: { en: 'Good-looking, sociable and lucky', th: 'หน้าตาดี เข้ากับคนง่าย และมีโชค' } },
  { name: { en: 'Hare', th: 'กระต่าย' }, born: { en: 'Clever, good-natured and talkative', th: 'ฉลาด นิสัยดี และช่างคุย' } },
  { name: { en: 'Dragon', th: 'มังกร' }, born: { en: 'Mild and gentle', th: 'ใจเย็นและอ่อนโยน' }, mind: { en: 'The old books disagree about this year. This line is from a poem of 1752, which says it of people born in the middle of the year.', th: 'ปีนี้ตำราเก่าพูดไม่ตรงกัน คำนี้มาจากบทกวี ค.ศ. 1752 ซึ่งพูดถึงคนที่เกิดช่วงกลางปี' } },
  { name: { en: 'Snake', th: 'งู' }, born: { en: 'Likes the company of important people', th: 'ชอบอยู่ใกล้ผู้ใหญ่และคนสำคัญ' } },
  { name: { en: 'Horse', th: 'ม้า' }, born: { en: 'Clever, and respected by people in power', th: 'ฉลาด และผู้ใหญ่ให้ความนับถือ' } },
  { name: { en: 'Sheep', th: 'แกะ' }, born: { en: 'Well read, and does the right thing', th: 'มีความรู้ และทำสิ่งที่ถูกต้อง' }, mind: RIVALS },
  { name: { en: 'Monkey', th: 'ลิง' }, born: { en: 'Does the right thing', th: 'เป็นคนมีคุณธรรม ทำสิ่งที่ถูกต้อง' } },
  { name: { en: 'Hen', th: 'ไก่' }, born: { en: 'A good person, and good-looking', th: 'เป็นคนดี และหน้าตาดี' }, mind: RIVALS },
  { name: { en: 'Dog', th: 'หมา' }, born: { en: 'Fortunate, and loved by others', th: 'มีบุญ และมีคนรัก' }, mind: RIVALS },
  { name: { en: 'Pig', th: 'หมู' }, born: { en: 'Does the right thing', th: 'เป็นคนมีคุณธรรม ทำสิ่งที่ถูกต้อง' }, mind: { en: 'The old books disagree about this year. This is the kinder of the two.', th: 'ปีนี้ตำราเก่าพูดไม่ตรงกัน คำนี้มาจากเล่มที่พูดถึงในทางดี' } },
]

/**
 * The animal of a birth, 0 for the mouse. `before` is a birth before that year's equinox, which belongs
 * to the year before. `next` is the animal some old books already give from 1 March. With no birth time
 * the day of the equinox itself counts as before it, and `next` then names the other one.
 */
export function turkicYear({ date, time, timeZone }: Pick<ChartResult['input'], 'date' | 'time' | 'timeZone'>): { animal: number; before: boolean; next: number | null } {
  const at = localToUtc({ ...date, ...(time ?? { hour: 0, minute: 0 }) }, timeZone)
  const before = at < A.Seasons(date.year).mar_equinox.date.getTime()
  const animal = (((date.year - (before ? 1 : 0) - 4) % 12) + 12) % 12
  return { animal, before, next: before && date.month === 3 ? (animal + 1) % 12 : null }
}

export const TURKIC_SOURCES: readonly Source[] = [
  { title: 'A Yearbook Written in Khorezmian Turkic Language (with an English translation)', by: 'Ayşegül Sertkaya', year: 2021, url: 'https://profdraysegulsertkaya.com/pdf/a-yearbook-written-in-khorezmian.pdf' },
  { title: 'Article on a 17th-century Turkish animal calendar in Vienna, Keshif 3/3 (with an English translation)', by: 'Csaba Göncöl', year: 2025, url: 'https://journals.univie.ac.at/index.php/keshif/article/view/9729' },
  { title: '12 Hayvanlı Türk Takvimi ve Kehanet (the twelve-animal Turkic calendar and its forecasts)', by: 'Şeref Boyraz, Atatürk Supreme Council', url: 'https://www.ayk.gov.tr/wp-content/uploads/2015/01/BOYRAZ-%C5%9Eeref-12-HAYVANLI-T%C3%9CRK-TAKV%C4%B0M%C4%B0-VE-KEHANET.pdf' },
  { title: 'Takvîm-i Tatar (an old Turkish booklet that starts the year on 1 March)', by: 'Mustafa Balcı', year: 2010, url: 'https://dergipark.org.tr/tr/download/article-file/990053' },
]
