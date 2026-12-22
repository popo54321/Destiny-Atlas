// นางสงกรานต์, the Songkran lady (ROADMAP J66): which of seven sisters brings in the Thai New Year. She
// goes by the weekday on which the Sun enters Aries, worked out by the old Thai almanac (สุริยยาตร์),
// and her pose goes by the hour. The rules and sources are in docs/world-2026/arts/thaimore/ (rules.md
// section 5, calculation.md section 5, sources.md section 7). No source gives her a character, so no
// text here may. Her food, weapons and forecasts, and the name กาฬกิณีเทวี, are left out on purpose.
import { fromJdn, thaloengSokSeconds, eraYear } from 'suriyayatra'
import type { YMD } from '../../core/time/date.ts'
import type { Both, Source } from '../content.types.ts'
import { b } from './sources.ts'

/** 0 Sunday to 6 Saturday. */
export interface Lady {
  name: Both
  /** What she rides and the flower in her hair, to follow a verb. */
  rides: Both
  flower: Both
}
export const LADIES: readonly Lady[] = [
  { name: b('Thungsa Thewi', 'ทุงสะเทวี'), rides: b('a Garuda', 'ครุฑ'), flower: b('a pomegranate flower', 'ดอกทับทิม') },
  { name: b('Khorakha Thewi', 'โคราคะเทวี'), rides: b('a tiger', 'เสือ'), flower: b('tree jasmine', 'ดอกปีบ') },
  { name: b('Raksot Thewi', 'รากษสเทวี'), rides: b('a boar', 'หมู'), flower: b('a lotus', 'ดอกบัวหลวง') },
  { name: b('Montha Thewi', 'มณฑาเทวี'), rides: b('a donkey', 'ลา'), flower: b('a champak flower', 'ดอกจำปา') },
  { name: b('Kirini Thewi', 'กิริณีเทวี'), rides: b('an elephant', 'ช้าง'), flower: b('a magnolia', 'ดอกมณฑา') },
  { name: b('Kimitha Thewi', 'กิมิทาเทวี'), rides: b('a buffalo', 'ควาย'), flower: b('a water lily', 'ดอกจงกลนี') },
  { name: b('Mahothon Thewi', 'มโหธรเทวี'), rides: b('a peacock', 'นกยูง'), flower: b('a water hyacinth', 'ดอกสามหาว') },
]

export type Pose = 'stand' | 'sit' | 'eyesOpen' | 'eyesClosed'

/**
 * The palace's own notices (ประกาศสงกรานต์), by Western year, as opened for J66: the Sun's time in Thai
 * time where the page printed one it can be trusted with, and the pose. Its minutes are up to 37 off the
 * sum below, nearly always earlier, and nobody has published its method. In 2004 and 2008 its pose is
 * not the sum's. The lady is the sum's own in every one of them. The 2017 page gives a worked-out time,
 * not the palace's, so 2017 is not here.
 */
export const NOTICES: Record<number, { time?: string; pose: Pose }> = {
  1999: { time: '10:58:58', pose: 'stand' },
  2004: { time: '17:36:00', pose: 'sit' },
  2006: { time: '06:30:31', pose: 'stand' },
  2008: { time: '18:24:00', pose: 'sit' },
  2009: { time: '01:13:14', pose: 'eyesClosed' },
  2010: { time: '07:19:19', pose: 'stand' },
  2011: { time: '13:25:25', pose: 'sit' },
  2012: { time: '19:46:12', pose: 'eyesOpen' },
  2013: { pose: 'eyesClosed' },
  2014: { pose: 'stand' },
  2015: { time: '14:14:14', pose: 'sit' },
  2016: { time: '20:00:00', pose: 'eyesOpen' },
  2018: { time: '08:56:57', pose: 'stand' },
  2020: { pose: 'eyesOpen' }, // the page's time is a misprint
  2021: { time: '03:39:40', pose: 'eyesClosed' },
  2022: { time: '09:45:46', pose: 'stand' },
  2023: { time: '16:01:02', pose: 'sit' },
  2024: { time: '22:24:00', pose: 'eyesOpen' },
  2025: { time: '04:28:28', pose: 'eyesClosed' },
  2026: { time: '10:34:35', pose: 'stand' },
}

/** The Thai lunar calendar the sum rests on covers these years. */
export const LADY_YEARS = { from: 1889, to: 2237 } as const

const DAY = 86_400
/** The Sun enters Aries 2 days, 3 hours, 57 minutes and 36 seconds before the era changes (วันเถลิงศก). */
const BEFORE_ERA = 187_056
const DAWN = 6 * 3600
/** How far off the palace's clock can be: nearer than this to a change of pose, the pose is left out. */
const NEAR = 40 * 60

export interface SongkranLady {
  /** The Western year whose Songkran she brings in. */
  year: number
  /** Two only when the Sun crosses on the very second the old day changes, as in 1975. */
  ladies: { weekday: number; lady: Lady }[]
  /** Missing when it can't be told for sure. */
  pose?: Pose
  /** The day and second of the day, Thai time, that the Sun enters Aries. */
  date: YMD
  second: number
  /** From the palace's notice, and whether the time is its own too. */
  notice: boolean
  exact: boolean
  /** The Sun crosses before 06:00, when the old day has not changed yet: she is the lady of the day before. */
  beforeDawn: boolean
}

const secondOf = (hms: string) => hms.split(':').reduce((s, x) => s * 60 + Number(x), 0)
const poseAt = (s: number): Pose => (s < DAWN ? 'eyesClosed' : s < DAY / 2 ? 'stand' : s < DAY * 0.75 ? 'sit' : 'eyesOpen')

/** The lady of one Songkran, or null outside the calendar's years. */
export function songkranLady(year: number): SongkranLady | null {
  if (!Number.isInteger(year) || year < LADY_YEARS.from || year > LADY_YEARS.to) return null
  const cs = year - 638
  const at = eraYear(cs).thaloengSokJdn * DAY + thaloengSokSeconds(cs) - BEFORE_ERA
  const jdn = Math.floor(at / DAY)
  const sum = at - jdn * DAY
  const notice = NOTICES[year]
  const second = notice?.time ? secondOf(notice.time) : sum
  // Julian day numbers count from a Monday; the old day begins at 06:00.
  const weekdayOf = (s: number) => (jdn + 1 + (s < DAWN ? -1 : 0)) % 7
  const own = weekdayOf(second)
  const days = second === DAWN && !notice ? [own, (own + 6) % 7] : [own]
  const edge = [0, DAWN, DAY / 2, DAY * 0.75, DAY].some((x) => Math.abs(sum - x) <= NEAR)
  const pose = notice?.pose ?? (edge ? undefined : poseAt(sum))
  return {
    year,
    ladies: days.map((weekday) => ({ weekday, lady: LADIES[weekday] })),
    ...(pose ? { pose } : {}),
    date: fromJdn(jdn),
    second,
    notice: !!notice,
    exact: !!notice?.time,
    beforeDawn: second < DAWN,
  }
}

const num = (d: YMD) => d.year * 10_000 + d.month * 100 + d.day

/**
 * The ladies looking after the year when someone was born: one, or both when the birth is on the day
 * the Sun crosses and its time is not known. `second` is the birth's second of the day in Thai time.
 */
export function ladiesAtBirth(birth: YMD, second: number | null): SongkranLady[] {
  const own = songkranLady(birth.year)
  const before = songkranLady(birth.year - 1)
  if (!own || !before) return []
  const gap = num(birth) - num(own.date)
  if (gap !== 0) return [gap < 0 ? before : own]
  if (second === null) return [before, own]
  return [second < own.second ? before : own]
}

const s = (title: string, by: string, url: string): Source => ({ title, by, url })
export const LADY_SOURCES: Source[] = [
  s('ประกาศสงกรานต์ 2569', 'Thai PBS', 'https://www.thaipbs.or.th/news/content/503327'),
  s('ประกาศสงกรานต์ 2567', 'กรมประชาสัมพันธ์', 'https://nbtchiangmai.prd.go.th/th/content/category/detail/id/2010/iid/275047'),
  s('ประกาศสงกรานต์ 2549', 'MGR Online', 'https://mgronline.com/qol/detail/9490000047938'),
  s('นางสงกรานต์ 2551–2561', 'Kapook', 'https://hilight.kapook.com/view/21050'),
  s('อิริยาบถของนางสงกรานต์', 'Thai PBS', 'https://www.thaipbs.or.th/news/content/338336'),
]
