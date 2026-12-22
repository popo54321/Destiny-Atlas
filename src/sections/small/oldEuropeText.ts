// The three other old European beliefs of ROADMAP J62: the moon of birth in Lithuania and Latvia, the
// days in Hesiod's poem, and where the unlucky dates come from. Rules and sources: docs/world-2026/
// arts/moonbook/. Unkind lines are left out, and so are Hesiod's birth lines for days 6 and 16, which
// say opposite things of boys and girls.
import type { Both, Source } from '../content.types.ts'
import type { BirthPhase } from './moonBook.ts'

export const BALTIC: Record<BirthPhase, { moon: Both; born: Both }> = {
  growing: { moon: { en: 'The Moon was growing when you were born.', th: 'คุณเกิดช่วงข้างขึ้น' }, born: { en: 'Cheerful, pleasant and a little shy, and stays young for years', th: 'ร่าเริง น่าคบ ขี้อายนิดหน่อย และดูอ่อนกว่าวัยไปอีกนาน' } },
  full: { moon: { en: 'The Moon was full when you were born.', th: 'คุณเกิดช่วงพระจันทร์เต็มดวง' }, born: { en: 'Good-natured, clever and happy', th: 'นิสัยดี ฉลาด และมีความสุข' } },
  shrinking: { moon: { en: 'The Moon was shrinking when you were born.', th: 'คุณเกิดช่วงข้างแรม' }, born: { en: 'Strong, thoughtful and unhurried', th: 'เข้มแข็ง ช่างคิด และไม่รีบร้อน' } },
}
/** With the shrinking moon's line beside it, "stays young" would tell the other line's reader what was left out. */
export const GROWING_BESIDE: Both = { en: 'Cheerful, pleasant and a little shy', th: 'ร่าเริง น่าคบ และขี้อายนิดหน่อย' }

/** The same for every reader, whatever moon they were born under. */
export const BALTIC_FARM: readonly { moon: Both; work: Both }[] = [
  { moon: { en: 'New crescent to half moon', th: 'พระจันทร์เสี้ยวแรกถึงครึ่งดวง' }, work: { en: 'Sowing grain, planting flowers, cutting hair', th: 'หว่านเมล็ด ปลูกดอกไม้ และตัดผม' } },
  { moon: { en: 'Half moon to full', th: 'ครึ่งดวงถึงเต็มดวง' }, work: { en: 'Nearly any work, such as planting vegetables or harvesting', th: 'ทำได้แทบทุกอย่าง เช่น ปลูกผักหรือเก็บเกี่ยว' } },
  { moon: { en: 'Full moon to the last half', th: 'เต็มดวงถึงครึ่งดวงข้างแรม' }, work: { en: 'Carrying on with work already begun', th: 'ทำงานที่เริ่มไว้แล้วต่อ' } },
  { moon: { en: 'Last crescent', th: 'พระจันทร์เสี้ยวสุดท้าย' }, work: { en: 'Starting work, preserving food, building', th: 'เริ่มงาน ถนอมอาหาร และก่อสร้าง' } },
  { moon: { en: 'No moon in the sky', th: 'คืนเดือนมืด' }, work: { en: 'Resting from farm work', th: 'พักงานไร่นา' } },
]

export const BALTIC_SOURCES: readonly Source[] = [
  { title: 'The Moon in Lithuanian Folk Tradition', by: 'J. Vaiškūnas, Folklore 32', year: 2006, url: 'https://www.folklore.ee/folklore/vol32/moon.pdf' },
  { title: 'Woman in Lithuanian Folklore', by: 'M. Paplauskas-Ramunas, University of Ottawa', year: 1952, url: 'https://ruor.uottawa.ca/bitstreams/e28261ef-34b2-416a-a44e-57bf07c02d30/download' },
  { title: 'Latviešu tautas ticējumi (Latvian folk beliefs)', by: 'P. Šmits, 1940–1941', url: 'http://valoda.ailab.lv/folklora/ticejumi/dzim.htm' },
]

/** Hesiod's birth days. The other days he names for births are left out, and the page doesn't mention it. */
export const HESIOD_BORN: Readonly<Record<number, Both>> = {
  9: { en: 'A good day for anyone to be born', th: 'เป็นวันเกิดที่ดีสำหรับทุกคน' },
  10: { en: 'A good day to be born', th: 'เป็นวันเกิดที่ดี' },
  14: { en: 'A good day to be born, and a very holy one', th: 'เป็นวันเกิดที่ดี และเป็นวันศักดิ์สิทธิ์มาก' },
  20: { en: 'A day when wise people are born', th: 'เป็นวันที่คนฉลาดเกิด' },
}

/** What the poem suits a day to. A day that is not here has no job in the poem. */
export const HESIOD_WORK: Readonly<Record<number, Both>> = {
  1: { en: 'A holy day in the poem', th: 'บทกวีนับเป็นวันศักดิ์สิทธิ์' },
  4: { en: 'A holy day, good for a wedding or starting to build a boat', th: 'วันศักดิ์สิทธิ์ เหมาะจะแต่งงานหรือเริ่มต่อเรือ' },
  6: { en: 'Good for building a sheep pen', th: 'เหมาะจะทำคอกแกะ' },
  7: { en: 'A holy day in the poem', th: 'บทกวีนับเป็นวันศักดิ์สิทธิ์' },
  8: { en: 'Good for work of every kind', th: 'เหมาะกับงานทุกอย่าง' },
  9: { en: 'Good for work of every kind', th: 'เหมาะกับงานทุกอย่าง' },
  11: { en: 'Good for harvesting and shearing sheep', th: 'เหมาะจะเก็บเกี่ยวและตัดขนแกะ' },
  12: { en: 'Very good for harvesting, and good for weaving', th: 'เหมาะมากกับเก็บเกี่ยว และเหมาะจะทอผ้า' },
  13: { en: 'Good for planting out seedlings', th: 'เหมาะจะลงต้นกล้า' },
  14: { en: 'A very holy day, good for training animals', th: 'วันศักดิ์สิทธิ์มาก เหมาะจะฝึกสัตว์' },
  17: { en: 'Good for threshing grain and cutting timber', th: 'เหมาะจะนวดข้าวและตัดไม้' },
  19: { en: 'Gets better towards evening', th: 'ยิ่งเย็นยิ่งดี' },
  24: { en: 'Best in the morning', th: 'ช่วงเช้าดีที่สุด' },
  27: { en: 'Good for launching a boat', th: 'เหมาะจะปล่อยเรือลงน้ำ' },
  30: { en: 'Good for checking work and sharing out supplies', th: 'เหมาะจะตรวจงานและแบ่งของ' },
}

export const HESIOD_SOURCES: readonly Source[] = [
  { title: 'Hesiod, Works and Days', by: 'translated by G. Nagy, Center for Hellenic Studies, Harvard', url: 'https://chs.harvard.edu/primary-source/hesiod-works-and-days-sb/' },
  { title: 'Hesiod, Works and Days (1914)', by: 'translated by H. G. Evelyn-White, Theoi', url: 'https://www.theoi.com/Text/HesiodWorksDays.html' },
  { title: 'Hesiod: The Poems and Fragments', by: 'A. W. Mair', year: 1908, url: 'https://archive.org/details/hesiodpoemsandf01mairgoog' },
]
