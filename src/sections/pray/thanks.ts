// What people do when a wish comes true, for the places with no custom of their own on
// record (ROADMAP J43). The common way of each faith, from these pages:
// Thailand: Thairath on keeping a vow late (vowThairath). Chinese temples: TVBS on thanking
// Yue Lao (yuelaoThanks). Shinto: National Geographic on ema, Wikipedia on omamori.
import type { Both, Source } from '../content.types.ts'
import { MORE_SRC } from './sourcesMore.ts'
import type { Place } from './types.ts'

const b = (en: string, th: string): Both => ({ en, th })

const VOW = b(
  'If you promised something when you asked, come back and give exactly that. If you forgot, people say it is not too late: bring it, say sorry and do it now.',
  'ถ้าบนอะไรไว้ ให้กลับมาแก้บนตามที่บอกไว้ ถ้าลืมไปก็ยังไม่สาย นำของที่บนไว้มา กล่าวขอขมา แล้วแก้บนได้เลย',
)
const NO_VOW = b('If you promised nothing, you owe nothing. Many people come back to pay their respects or give to the temple.', 'ถ้าไม่ได้บนไว้ก็ไม่มีอะไรต้องแก้ หลายคนกลับมาไหว้หรือทำบุญตามศรัทธา')

const CHINESE = b('Go back with flowers, fruit and sweets, tell the god that the wish came true and say thank you. If you promised something, bring that too.', 'กลับไปไหว้พร้อมดอกไม้ ผลไม้ และขนมหวาน บอกว่าได้ตามที่ขอแล้วและขอบคุณเทพ ถ้าเคยสัญญาอะไรไว้ก็ทำตามนั้นด้วย')
const SHINTO = b('Go back and thank the god at the shrine. Some people hang a second wooden wish plaque (ema) to say thank you.', 'กลับไปไหว้ขอบคุณเทพที่ศาลเจ้าเดิม บางคนแขวนแผ่นไม้ขอพร (เอมะ) อีกแผ่นเพื่อขอบคุณ')
const CHARM = b('Take an old charm back to the shrine you got it from, usually after about a year.', 'เครื่องรางเก่าให้นำกลับไปคืนศาลเจ้าที่ได้มา ปกติราวหนึ่งปีหลังจากได้มา')
const PROMISE = b('If you promised something, come back and do it. If not, a prayer of thanks is enough, and a gift is up to you.', 'ถ้าเคยสัญญาอะไรไว้ก็กลับไปทำตามนั้น ถ้าไม่ได้สัญญาไว้ แค่สวดขอบคุณก็พอ จะทำบุญหรือไม่ก็ตามศรัทธา')

/** The kinds these ways are known to suit. */
const KNOWN: readonly string[] = ['buddhist-temple', 'hindu-shrine', 'chinese-shrine', 'shinto-shrine', 'spirit-shrine', 'city-pillar', 'royal-shrine', 'sikh-temple']

/**
 * What to do when the wish comes true: the place's own custom, else the common way of its kind. No
 * lines for a kind not named here: nobody is told to keep a promise in a way its people may not have (J99).
 */
export function thanksOf(p: Pick<Place, 'thanks' | 'kind' | 'country'>): { lines: Both[]; common: boolean; sources: Source[] } {
  if (p.thanks?.length) return { lines: p.thanks, common: false, sources: [] }
  if (!KNOWN.includes(p.kind)) return { lines: [], common: false, sources: [] }
  if (p.kind === 'shinto-shrine') return { lines: [SHINTO, CHARM], common: true, sources: [MORE_SRC.emaThanks, MORE_SRC.omamori] }
  if (p.country === 'thailand') return { lines: [VOW, NO_VOW], common: true, sources: [MORE_SRC.vowThairath] }
  if (p.kind === 'chinese-shrine') return { lines: [CHINESE], common: true, sources: [MORE_SRC.yuelaoThanks] }
  return { lines: [PROMISE], common: true, sources: [] }
}
