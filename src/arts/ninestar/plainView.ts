// Plain words for the Nine Star Ki chart card on the Readings page: what each
// number stands for, what the squares mean and why a direction is bad, so the
// card makes sense without knowing the art. The Japanese terms stay as small notes.
import type { Lang } from '../../i18n/lang.ts'
import { thaiYear } from '../../i18n/thai.ts'
import type { CycleKind, DirectionInfo } from './ninestar.ts'
import { yearIn } from '../../i18n/years.ts'

export interface PlainNineStarView {
  intro: string
  /** [plain label, small term] for each number. */
  main: [string, string]
  month: [string, string]
  day: [string, string]
  tilt: [string, string]
  boards: string
  birthYear: (y: number) => string
  birthMonth: string
  thisYear: (y: number) => string
  thisMonth: string
  status: Record<DirectionInfo['status'], string>
  you: string
  good: string
  avoid: string
  /** The lighter bad marks: better to pick another, though teachers differ. */
  mild: string
  noGood: string
  /** Why a direction is bad, keyed by the term at the start of the reason. */
  why: Record<string, string>
  /** The 9-year strip. */
  cycle: {
    title: [string, string]
    intro: string
    kind: Record<CycleKind, string>
    legend: Record<CycleKind, string>
    now: (year: number, short: string) => string
    next: (kind: CycleKind, year: number) => string
    step: (n: number) => string
    yearStart: string
  }
}

const EN: PlainNineStarView = {
  intro:
    'This Japanese art gives everyone a number from one to nine for the year, the month and the day they were born. Each number has its own character. The year starts on 4 February, so a birthday in January or early February counts in the year before.',
  main: ['How others see you', 'birth-year star 本命星'],
  month: ['Your inner side', 'birth-month star 月命星'],
  day: ['Your daily habits', 'birth-day star 日命星'],
  tilt: ['What drives you underneath', 'tilt palace 傾斜宮'],
  boards:
    'Each square below is a direction, with south at the top as on Japanese charts. The number in a square is the star sitting in that direction. Your own number has a gold outline. On the boards for this year and this month, green squares are good directions for trips or a move, red squares are directions to avoid, and yellow squares are not so good: some teachers avoid them and some don’t.',
  birthYear: (y) => `The year you were born (${yearIn(y, 'en')})`,
  birthMonth: 'The month you were born',
  thisYear: (y) => `This year (from 4 February ${yearIn(y, 'en')})`,
  thisMonth: 'This month',
  status: { best: 'best', good: 'good', bad: 'avoid', mild: 'not so good', neutral: '' },
  you: 'you',
  good: 'Good directions',
  avoid: 'Avoid',
  mild: 'Not so good, pick another if you can (teachers differ)',
  noGood: 'none',
  why: {
    五黄殺: 'the worst direction',
    暗剣殺: 'trouble from other people',
    本命殺: 'trouble you bring on yourself',
    本命的殺: 'plans go off target',
    歳破: 'clashes with the year',
    月破: 'clashes with the month',
    日破: 'clashes with the day',
    月命殺: 'your birth-month star is there',
    月命的殺: 'opposite your birth-month star',
    定位対冲: 'the star there is opposite its own home',
  },
  cycle: {
    title: ['Your nine-year round', '九星 nine-year cycle, 運気'],
    intro: 'Your star moves to a new square every year and is back where it started after nine years. The round opens with a resting year. Each year here starts around 4 February.',
    kind: { good: 'Good', rest: 'Rest', care: 'Care' },
    legend: { good: 'good years, for pushing ahead', rest: 'resting years, for slowing down and planning', care: 'years of change, to take carefully' },
    now: (y, short) => `This year (${yearIn(y, 'en')}) is ${short}.`,
    next: (k, y) => (k === 'good' ? `Your next good year after this one is ${yearIn(y, 'en')}.` : `Your next resting year is ${yearIn(y, 'en')}.`),
    step: (n) => `year ${n} of 9`,
    yearStart: 'year from 立春',
  },
}

const TH: PlainNineStarView = {
  intro:
    'ศาสตร์ญี่ปุ่นนี้ดูจากเลขหนึ่งถึงเก้าที่ได้จากปี เดือน และวันเกิด เลขแต่ละตัวมีนิสัยของตัวเอง ปีเริ่มวันที่ 4 กุมภาพันธ์ คนที่เกิดเดือนมกราคมหรือต้นกุมภาพันธ์จึงนับเป็นปีก่อนหน้า',
  main: ['คนอื่นเห็นคุณแบบไหน', 'ดาวปีเกิด 本命星'],
  month: ['นิสัยข้างใน', 'ดาวเดือนเกิด 月命星'],
  day: ['นิสัยในชีวิตประจำวัน', 'ดาววันเกิด 日命星'],
  tilt: ['นิสัยข้างในที่คนไม่ค่อยเห็น', 'วังเอียง 傾斜宮'],
  boards:
    'แต่ละช่องด้านล่างคือทิศ ทิศใต้อยู่ด้านบนเหมือนผังของญี่ปุ่น เลขในช่องคือดาวที่อยู่ทิศนั้น เลขของคุณมีกรอบสีทอง ในผังปีนี้และเดือนนี้ ช่องสีเขียวคือทิศที่ดีสำหรับเดินทางหรือย้ายบ้าน ช่องสีแดงคือทิศที่ควรเลี่ยง ช่องสีเหลืองคือทิศที่ไม่ค่อยดี ครูบางคนเลี่ยง บางคนไม่ถือ',
  birthYear: (y) => `ปีที่คุณเกิด (${thaiYear(y)})`,
  birthMonth: 'เดือนที่คุณเกิด',
  thisYear: (y) => `ปีนี้ (ตั้งแต่ 4 กุมภาพันธ์ ${thaiYear(y)})`,
  thisMonth: 'เดือนนี้',
  status: { best: 'ดีมาก', good: 'ดี', bad: 'เลี่ยง', mild: 'ไม่ค่อยดี', neutral: '' },
  you: 'คุณ',
  good: 'ทิศที่ดี',
  avoid: 'ควรเลี่ยง',
  mild: 'ไม่ค่อยดี ถ้าเลือกได้ไปทางอื่นดีกว่า (ครูแต่ละคนเห็นไม่ตรงกัน)',
  noGood: 'ไม่มี',
  why: {
    五黄殺: 'ทิศที่ต้องระวังที่สุด',
    暗剣殺: 'ระวังเรื่องไม่ดีจากคนอื่น',
    本命殺: 'ระวังปัญหาจากตัวเอง',
    本命的殺: 'แผนอาจไม่เป็นไปตามคิด',
    歳破: 'ชงกับปี',
    月破: 'ชงกับเดือน',
    日破: 'ชงกับวัน',
    月命殺: 'ดาวเดือนเกิดของคุณอยู่ทิศนี้',
    月命的殺: 'ตรงข้ามดาวเดือนเกิดของคุณ',
    定位対冲: 'ดาวในทิศนี้อยู่ตรงข้ามบ้านของตัวเอง',
  },
  cycle: {
    title: ['รอบเก้าปีของคุณ', '九星 รอบเก้าปี 運気'],
    intro: 'ดาวของคุณย้ายไปช่องใหม่ทุกปี และกลับมาที่เดิมเมื่อครบเก้าปี รอบเริ่มจากปีพัก แต่ละปีเริ่มราววันที่ 4 กุมภาพันธ์',
    kind: { good: 'ดี', rest: 'พัก', care: 'ระวัง' },
    legend: { good: 'ปีดี เดินหน้าได้', rest: 'ปีพัก ผ่อนลงและวางแผน', care: 'ปีเปลี่ยน ทำอะไรให้รอบคอบ' },
    now: (y, short) => `ปีนี้ (${thaiYear(y)}) เป็น${short}`,
    next: (k, y) => (k === 'good' ? `ปีดีถัดไปคือปี ${thaiYear(y)}` : `ปีพักถัดไปคือปี ${thaiYear(y)}`),
    step: (n) => `ปีที่ ${n} จาก 9`,
    yearStart: 'ปีนับจาก 立春',
  },
}

export const PLAIN_NS_VIEW: Record<Lang, PlainNineStarView> = { en: EN, th: TH }

/** A bad direction's reasons in plain words, from the term each reason starts with. */
export const plainWhy = (d: DirectionInfo, w: PlainNineStarView) => d.reasons.map((r) => w.why[r.split(' ')[0]] ?? r)
