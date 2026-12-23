// The Thai pages the dreams cite. Each was opened while writing (22 December 2026),
// and every set of lucky numbers names the page it was read on.
import type { Both, Source } from '../content.types.ts'
import type { LuckyNumbers } from './types.ts'

export const FROM = {
  thairath: { en: 'Thairath', th: 'ไทยรัฐ' },
  wongnai: { en: 'Wongnai', th: 'วงใน' },
  sanook: { en: 'Sanook', th: 'สนุก' },
  amarin: { en: 'Amarin TV', th: 'อมรินทร์ทีวี' },
} as const satisfies Record<string, Both>

/** One page's lucky numbers, written in a row: nums('thairath', '14 37 460'). */
export const nums = (from: keyof typeof FROM, digits: string): LuckyNumbers => ({ digits: digits.split(' '), from: FROM[from] })

/** A Thairath horoscope page. */
export const thairath = (path: string, title: string): Source => ({ title, by: 'Thairath (ไทยรัฐ)', url: `https://www.thairath.co.th/horoscope/${path}` })
/** A Sanook horoscope page. */
export const sanook = (n: number, title: string): Source => ({ title, by: 'Sanook (สนุก)', url: `https://www.sanook.com/horoscope/${n}/` })

export const THAIRATH_30 = thairath('belief/2627380', 'ทำนายฝันรวม 30 ความฝัน เตือนสติบอกเหตุลางร้ายหรือมีโชค พร้อมเลขเด็ด')
export const THAIRATH_15 = thairath('belief/1964380', 'วันนี้รวย! กับ 15 ความฝันสุดแม่น ทำนายเลขเด็ด')
export const THAIRATH_ANIMALS = thairath('belief/1992575', '14 ฝันเห็นสัตว์ ทำนายแม่นๆ พร้อมเลขมงคล')
export const WONGNAI: Source = { title: '150 คำทำนายฝัน 2568 พร้อมเลขมงคล ฝันแบบไหนถึงเรียกว่ามีโชค!', by: 'Wongnai (วงใน)', url: 'https://www.wongnai.com/beauty-tips/dream-interpretations' }
export const AMARIN_30: Source = { title: 'ทำนายฝัน รวม 30 ฝันร้าย ที่หลายคุณอาจเคยฝันถึง พร้อมแชร์เลขเด็ด', by: 'Amarin TV (อมรินทร์ทีวี)', url: 'https://www.amarintv.com/horoscope/dream/66301' }
export const CENTRAL_100: Source = { title: 'รวมคำทำนายฝันเห็นสัตว์ 100 ชนิด หมายความว่าอะไร?', by: 'Central (เซ็นทรัล)', year: 2026, url: 'https://www.central.co.th/e-shopping/a-compilation-of-dream-interpretations-involving-100-types-of-animalswhat-do-they-mean' }
export const AMARIN_DREAMS: Source = { title: 'ทำนายฝัน ฉบับรวม 30 คำทำนายฝันที่คนชอบฝัน และตีเลขเด็ด ไปเสี่ยงโชค!', by: 'Amarin TV (อมรินทร์ทีวี)', url: 'https://www.amarintv.com/horoscope/dream/66146' }
export const PPTV: Source = { title: 'ทำนายฝัน ฝันเห็นงู ฝันเห็นคนตาย หมายถึงอะไร ตีเป็นเลขเด็ดงวดนี้', by: 'PPTV', url: 'https://www.pptvhd36.com/news/%E0%B9%84%E0%B8%A5%E0%B8%9F%E0%B9%8C%E0%B8%AA%E0%B9%84%E0%B8%95%E0%B8%A5%E0%B9%8C/274315' }
export const THAIRATH_MONKS: Source = { title: '"ฝันเห็นพระ" รวม 15 คำทำนายฝันเห็นพระสงฆ์ พระพุทธรูป พระเครื่อง พร้อมเลขนำโชค', by: 'Thairath (ไทยรัฐ)', url: 'https://www.thairath.co.th/lifestyle/life/2045885' }
