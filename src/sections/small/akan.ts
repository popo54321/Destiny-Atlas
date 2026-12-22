// The weekday of birth among the Akan of Ghana and Côte d'Ivoire (ROADMAP J108, docs/world-2026/gaps/
// africa-arts.md part 3). Po's rule: the traits only, never a day name, a praise name or a soul's title.
// Each day has one kind line and one testing line of about the same length.
import type { Both, Source } from '../content.types.ts'

export interface AkanDay {
  head: Both
  kind: Both
  test: Both
}

/** Sunday first, as Date counts. */
export const AKAN_DAYS: readonly AkanDay[] = [
  { head: { en: 'The protector', th: 'คนที่คอยปกป้อง' }, kind: { en: 'You look after people and like to lead.', th: 'ชอบดูแลคนอื่นและเป็นผู้นำ' }, test: { en: 'Your curiosity can pull you many ways.', th: 'อยากรู้อยากเห็นจนไขว้เขวง่าย' } },
  { head: { en: 'The peacemaker', th: 'คนที่ทำให้เรื่องสงบ' }, kind: { en: 'You stay calm and settle quarrels.', th: 'ใจเย็น และช่วยให้คนเลิกทะเลาะกัน' }, test: { en: 'You are slow to take advice.', th: 'ไม่ค่อยฟังคำแนะนำของคนอื่น' } },
  { head: { en: 'The warm heart', th: 'คนใจดีที่กล้าหาญ' }, kind: { en: 'You have courage and make friends easily.', th: 'กล้า และเป็นมิตรกับคนง่าย' }, test: { en: 'Pride can get in the way.', th: 'บางครั้งถือตัวจนเสียเรื่อง' } },
  { head: { en: 'The champion', th: 'คนที่สู้เพื่อคนอื่น' }, kind: { en: 'You stand up for others and don’t give up.', th: 'ออกหน้าแทนคนอื่น และไม่ยอมแพ้ง่ายๆ' }, test: { en: 'Your words can be sharp.', th: 'บางครั้งพูดแรงไป' } },
  { head: { en: 'The brave one', th: 'คนกล้า' }, kind: { en: 'You face what others avoid.', th: 'กล้าทำเรื่องที่คนอื่นเลี่ยง' }, test: { en: 'You keep your guard up.', th: 'ระวังตัวมาก ไม่ค่อยเปิดใจ' } },
  { head: { en: 'The traveller', th: 'นักเดินทาง' }, kind: { en: 'You have drive and like new places.', th: 'กระตือรือร้น และชอบไปที่ใหม่ๆ' }, test: { en: 'It can be hard to settle on one thing.', th: 'ตัดสินใจเลือกอย่างเดียวได้ยาก' } },
  { head: { en: 'The problem-solver', th: 'คนที่หาทางออกเก่ง' }, kind: { en: 'You are talented and find a way through.', th: 'มีความสามารถ และหาทางแก้ปัญหาได้' }, test: { en: 'You may be too ready to argue.', th: 'บางครั้งพร้อมจะเถียงเร็วไป' } },
]

export const AKAN_SOURCES: readonly Source[] = [
  { title: 'Naming Africans (chapter with a table of the seven days)', by: 'Kwasi Konadu', url: 'https://kwasi-konadu.squarespace.com/s/Konadu-7_Chapter_Naming-Africans.pdf' },
  { title: 'The Sociolinguistic of Akan Personal Names, Nordic Journal of African Studies 15(2)', by: 'Kofi Agyekum', year: 2006, url: 'https://njas.fi/njas/article/download/24/16' },
  { title: 'Akan Death-Prevention Names, Names 46(3), note 2', by: 'Samuel Gyasi Obeng', year: 1998, url: 'https://scholarworks.iu.edu/iuswrrest/api/core/bitstreams/eab541dc-cc42-460e-98df-fc7541d50352/content' },
  { title: 'On personal names among the Nzema (in Italian)', by: 'Vinigi Grottanelli', url: 'https://rosa.uniroma1.it/rosa03/uomo/article/download/15546/14966/29650' },
]
