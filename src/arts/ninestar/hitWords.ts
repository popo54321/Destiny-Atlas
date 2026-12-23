// The words for what lands on your own star in a year or a month (hits.ts).
import type { Hit } from './hits.ts'
import type { Star } from './ninestar.ts'
import type { Lang } from '../../i18n/lang.ts'

export interface HitWords {
  /** What to look out for, and when it lifts (`end` is a date as the reader sees it). */
  plain: (o: { hits: Hit[]; end: string }) => string
  /** The same with the art's own terms. */
  detail: (o: { hits: Hit[]; month: boolean; end: string }) => string
  /** The short form in the list of months. */
  brief: (hits: Hit[]) => string
  visit: (s: Star) => string
  visitDetail: (s: Star, name: string) => string
}

const VISIT: Record<Star, string> = {
  1: 'quiet talks and some waiting',
  2: 'steady work and requests for your help',
  3: 'news, a surprise or a push to get started',
  4: 'introductions and people putting their trust in you',
  5: 'ups and downs, so let the small things go',
  6: 'support from people above you, who also ask more of you',
  7: 'treats and invitations, and more reasons to spend',
  8: 'changes around you that move your own plans',
  9: 'attention and things coming out into the open',
}

const advice = (hits: Hit[]) =>
  !hits.includes('clash')
    ? 'Trouble is more likely to come from other people, so get promises in writing and don’t rest a big decision on someone else’s word.'
    : hits.includes('outside')
      ? 'Trouble may come from other people and plans may break off or move, so get promises in writing and keep a spare date.'
      : 'Plans may break off or move, so keep a spare date.'
const terms = (hits: Hit[], month: boolean) => hits.map((h) => (h === 'outside' ? '暗剣殺' : month ? '月破' : '歳破')).join(' and ')

export const HIT_EN: HitWords = {
  plain: (o) => `${advice(o.hits)} This lifts on ${o.end}.`,
  detail: (o) => `Your own star is under ${terms(o.hits, o.month)}. ${advice(o.hits)} This lifts on ${o.end}.`,
  brief: (hits) => (hits.includes('outside') ? `Get promises in writing${hits.includes('clash') ? ' and keep a spare date' : ''}.` : 'Plans may move, so keep a spare date.'),
  visit: (s) => `From other people, expect ${VISIT[s]}.`,
  visitDetail: (s, name) => `What comes to you from others is read from the star visiting your own star’s home square (被同会). In this year it is ${name}: ${VISIT[s]}.`,
}

const VISIT_TH: Record<Star, string> = {
  1: 'มีเรื่องคุยกันเงียบๆ และต้องรอบ้าง',
  2: 'มีงานเข้ามาเรื่อยๆ และมีคนมาขอให้ช่วย',
  3: 'มีข่าว มีเรื่องไม่คาดคิด หรือมีคนมากระตุ้นให้เริ่ม',
  4: 'มีคนแนะนำให้รู้จักคนใหม่ และมีคนไว้ใจ',
  5: 'มีเรื่องขึ้นๆ ลงๆ เรื่องเล็กให้ปล่อยผ่าน',
  6: 'ผู้ใหญ่คอยช่วย แต่ก็ขอให้ทำมากขึ้นด้วย',
  7: 'มีคนเลี้ยงและชวนไปสนุก รายจ่ายก็เพิ่มด้วย',
  8: 'คนรอบตัวเปลี่ยนแปลง แผนของคุณเลยต้องขยับตาม',
  9: 'คนหันมาสนใจ และเรื่องที่ปิดไว้อาจมีคนรู้',
}

const adviceTh = (hits: Hit[]) =>
  !hits.includes('clash')
    ? 'ระวังปัญหาที่มาจากคนอื่น ตกลงอะไรให้เขียนไว้ และอย่าตัดสินใจเรื่องใหญ่จากคำพูดของคนอื่นอย่างเดียว'
    : hits.includes('outside')
      ? 'ระวังปัญหาที่มาจากคนอื่น และแผนอาจล้มหรือเลื่อน ตกลงอะไรให้เขียนไว้ แล้วเผื่อวันสำรองด้วย'
      : 'แผนอาจล้มหรือเลื่อน เผื่อวันสำรองไว้ด้วย'
const termsTh = (hits: Hit[], month: boolean) => hits.map((h) => (h === 'outside' ? '暗剣殺' : month ? '月破' : '歳破')).join(' และ ')

export const HIT_TH: HitWords = {
  plain: (o) => `${adviceTh(o.hits)} พ้นช่วงนี้วันที่ ${o.end}`,
  detail: (o) => `ดาวของคุณอยู่ในช่องที่เป็น ${termsTh(o.hits, o.month)} ${adviceTh(o.hits)} พ้นช่วงนี้วันที่ ${o.end}`,
  brief: (hits) => (hits.includes('outside') ? `ตกลงอะไรให้เขียนไว้${hits.includes('clash') ? ' และเผื่อวันสำรอง' : ''}` : 'แผนอาจเลื่อน เผื่อวันสำรองไว้'),
  visit: (s) => `ส่วนเรื่องที่มาจากคนอื่น ${VISIT_TH[s]}`,
  visitDetail: (s, name) => `เรื่องที่มาจากคนอื่นดูจากดาวที่มาอยู่ในบ้านประจำของดาวคุณ (被同会) ปีนั้นคือ ${name} ${VISIT_TH[s]}`,
}

export const HIT_WORDS: Record<Lang, HitWords> = { en: HIT_EN, th: HIT_TH }
