// The nights of the moon in Hawaiʻi (ROADMAP J108, docs/world-2026/gaps/babylon-talmud-aztec-hawaii.md
// part 4). One list, Hawaiʻi island's. Planting is from Haleʻole (1862) and Kepelino (1869), the shore from
// Kepelino, the prayer nights from Malo: three Hawaiian writers. No birth reading, no birth month.
import { A } from '../../astro/ephemeris.ts'
import { addDays, HOUR_MS, type YMD } from '../../core/time/date.ts'
import type { Both, Source } from '../content.types.ts'

export interface HawaiianNight {
  name: string
  th: string
  /** What growers said of it. Null where the books say nothing. */
  plant: Both | null
  shore: Both | null
}

const night = (name: string, th: string, plant: [string, string] | null, shore: [string, string] | null): HawaiianNight => ({ name, th, plant: plant && { en: plant[0], th: plant[1] }, shore: shore && { en: shore[0], th: shore[1] } })
const GOOD: [string, string] = ['A good day for planting sweet potato, melon and banana', 'เหมาะจะปลูกมันเทศ แตง และกล้วย']
const FIBRE: [string, string] = ['Plants bear plenty, but the sweet potatoes are stringy', 'ได้ผลเยอะ แต่มันเทศจะมีเสี้ยน']
const TORCH: [string, string] = ['Rough by day. People fished by torchlight when it calmed', 'กลางวันคลื่นแรง พอคลื่นสงบคนก็จุดคบไฟหาปลา']

/** Night 1 to 30. */
export const HAWAIIAN_NIGHTS: readonly HawaiianNight[] = [
  night('Hilo', 'ฮิโล', GOOD, ['Low tide until morning. Women fished by hand and men by torchlight', 'น้ำลงจนถึงเช้า ผู้หญิงจับปลาด้วยมือ ผู้ชายจุดคบไฟหาปลา']),
  night('Hoaka', 'โฮอากา', GOOD, ['Low tide until morning', 'น้ำลงจนถึงเช้า']),
  night('Kūkahi', 'คูคาฮี', GOOD, ['A very low tide', 'น้ำลงมาก']),
  night('Kūlua', 'คูลัว', GOOD, ['Low tide with a choppy sea. Many went down to fish', 'น้ำลงแต่คลื่นถี่ คนลงไปหาปลากันมาก']),
  night('Kūkolu', 'คูโกลู', ['The books disagree: one calls it good for planting, the other says no to sweet potato, banana and gourd', 'ตำราพูดไม่ตรงกัน เล่มหนึ่งว่าเหมาะจะปลูก อีกเล่มว่าอย่าปลูกมันเทศ กล้วย และน้ำเต้า'], ['A good fishing day', 'เหมาะจะหาปลา']),
  night('Kūpau', 'คูเปา', GOOD, ['Low tide until the afternoon', 'น้ำลงจนถึงบ่าย']),
  night('ʻOlekūkahi', 'โอเลคูคาฮี', ['A rest day: farmers didn’t plant', 'วันพัก ชาวสวนไม่ปลูกอะไร'], ['Rough sea', 'คลื่นแรง']),
  night('ʻOlekūlua', 'โอเลคูลัว', ['A rest day: most farmers left planting alone', 'วันพัก ชาวสวนส่วนใหญ่ไม่ปลูกอะไร'], TORCH),
  night('ʻOlekūkolu', 'โอเลคูโกลู', ['A rest day: farmers thought little of it', 'วันพัก ชาวสวนไม่ค่อยใช้วันนี้'], TORCH),
  night('ʻOlepau', 'โอเลเปา', ['A productive day for growers', 'ปลูกอะไรก็ได้ผลดี'], ['The last rough day for now', 'วันสุดท้ายที่คลื่นแรงในช่วงนี้']),
  night('Huna', 'ฮูนา', ['Good for planting sweet potato', 'เหมาะจะปลูกมันเทศ'], ['Low tide and good fishing', 'น้ำลงและหาปลาได้ดี']),
  night('Mōhalu', 'โมฮาลู', ['A good day for farmers', 'เป็นวันดีของชาวสวน'], ['Low tide', 'น้ำลง']),
  night('Hua', 'ฮัว', ['Good for planting anything that bears fruit', 'เหมาะจะปลูกพืชที่ออกผล'], ['Low tide', 'น้ำลง']),
  night('Akua', 'อากัว', ['Sweet potato planted today gives a huge crop or nothing', 'ปลูกมันเทศวันนี้ ถ้าไม่ได้เยอะมากก็ไม่ได้เลย'], ['It may be rough, it may be calm', 'คลื่นอาจแรงหรืออาจสงบก็ได้']),
  night('Hoku', 'โฮกู', ['Farmers liked it. Crops are plentiful and large, though the taste may suffer', 'ชาวสวนชอบวันนี้ ได้ผลเยอะและลูกใหญ่ แต่รสอาจไม่ค่อยดี'], null),
  night('Māhealani', 'มาเฮอาลานี', ['Farmers liked it. Crops are plentiful and large, though the taste may suffer', 'ชาวสวนชอบวันนี้ ได้ผลเยอะและลูกใหญ่ แต่รสอาจไม่ค่อยดี'], ['Low tide', 'น้ำลง']),
  night('Kulu', 'คูลู', ['Farmers trusted it. Sweet potatoes grow long, though ridged', 'ชาวสวนเชื่อมือวันนี้ มันเทศจะหัวยาว แต่ผิวเป็นร่อง'], null),
  night('Lāʻaukūkahi', 'ลาเอาคูคาฮี', ['Not a day for planting: vines turn woody', 'ไม่เหมาะจะปลูก เพราะเถาจะแข็งเป็นไม้'], ['A moderate sea', 'คลื่นปานกลาง']),
  night('Lāʻaukūlua', 'ลาเอาคูลัว', FIBRE, ['Rough sea', 'คลื่นแรง']),
  night('Lāʻaupau', 'ลาเอาเปา', FIBRE, ['Rough sea', 'คลื่นแรง']),
  night('ʻOlekūkahi', 'โอเลคูคาฮี', ['Good for sweet potato slips, banana shoots and gourd seed', 'เหมาะจะปลูกยอดมันเทศ หน่อกล้วย และเมล็ดน้ำเต้า'], ['Rough sea. “Nothing is to be had from the sea”', 'คลื่นแรง มีคำพูดว่า “ทะเลไม่ให้อะไรเลย”']),
  night('ʻOlekūlua', 'โอเลคูลัว', ['A good day for planting', 'เหมาะจะปลูกพืช'], ['Rough sea', 'คลื่นแรง']),
  night('ʻOlepau', 'โอเลเปา', null, ['Rough sea', 'คลื่นแรง']),
  night('Kāloakūkahi', 'คาโลอาคูคาฮี', ['Plants run to stem and fruit slowly', 'ต้นจะยืดและออกผลช้า'], ['High sea, the last rough day for now', 'คลื่นสูง เป็นวันสุดท้ายที่คลื่นแรงในช่วงนี้']),
  night('Kāloakūlua', 'คาโลอาคูลัว', ['A good day for planting', 'เหมาะจะปลูกพืช'], null),
  night('Kāloapau', 'คาโลอาเปา', null, null),
  night('Kāne', 'คาเน', ['Good for planting sweet potato', 'เหมาะจะปลูกมันเทศ'], ['A very low tide, good for line fishing', 'น้ำลงมาก เหมาะจะตกปลาด้วยสายเบ็ด']),
  night('Lono', 'โลโน', ['A day for planting', 'ใช้ปลูกพืชได้'], ['Low tide and a calm sea', 'น้ำลงและคลื่นสงบ']),
  night('Mauli', 'เมาลี', ['A very good day for planting', 'เหมาะมากกับการปลูกพืช'], ['Low tide', 'น้ำลง']),
  night('Muku', 'มูกู', GOOD, ['Low tide. People fished with lines and gathered seaweed', 'น้ำลง คนตกปลาและเก็บสาหร่าย']),
]

/** The gods whose prayer nights these were, as David Malo gives them. */
export function prayerNight(n: number): { en: string; th: string } | null {
  if (n <= 3) return { en: 'Kū', th: 'คู' }
  if (n === 23 || n === 24) return { en: 'Kanaloa', th: 'คานาโลอา' }
  return n === 27 || n === 28 ? { en: 'Kāne', th: 'คาเน' } : null
}

const HONOLULU = new A.Observer(21.31, -157.86, 0)
const HST = 10 * HOUR_MS
/**
 * How high the Moon must stand at sunset in Honolulu for the month to begin that evening. Fitted by the
 * app to 38 month starts printed by the Western Pacific Regional Fishery Management Council for 2023,
 * 2024 and 2026: 36 fall on the same day and two are a day early or late.
 */
const HIGH = 8.3

function firstNight(newMoon: number): YMD {
  const t = new Date(newMoon - HST)
  let day: YMD = { year: t.getUTCFullYear(), month: t.getUTCMonth() + 1, day: t.getUTCDate() }
  for (; ; day = addDays(day, 1)) {
    const set = A.SearchRiseSet(A.Body.Sun, HONOLULU, -1, new Date(Date.UTC(day.year, day.month - 1, day.day, 22)), 1)!.date
    const at = A.Equator(A.Body.Moon, set, HONOLULU, true, true)
    if (A.Horizon(set, HONOLULU, at.ra, at.dec, 'normal').altitude >= HIGH) return day
  }
}

const DAY = 24 * HOUR_MS
const num = (d: YMD) => Date.UTC(d.year, d.month - 1, d.day) / DAY

/** The night of the moon, 1 to 30, on the evening of a date in Hawaiʻi. A short month leaves out Mauli, as the printed calendars do. `edge` is a night beside the change of month, where the count can be a day out. */
export function hawaiianNight(date: YMD): { n: number; edge: boolean } {
  let nm = A.SearchMoonPhase(0, new Date((num(date) - 34) * DAY), 40)!.date.getTime()
  let start = num(firstNight(nm))
  for (;;) {
    nm = A.SearchMoonPhase(0, new Date(nm + 20 * DAY), 20)!.date.getTime()
    const next = num(firstNight(nm))
    if (next > num(date)) {
      const n = num(date) - start + 1
      return { n: num(date) === next - 1 ? 30 : Math.min(n, 29), edge: n === 1 || num(date) === next - 1 }
    }
    start = next
  }
}

export const HAWAII_SOURCES: readonly Source[] = [
  { title: 'History of the Hawaiian Priesthood, section 52, in the Fornander Collection', by: 'S. N. Haleʻole', year: 1862, url: 'https://www.gutenberg.org/ebooks/74570' },
  { title: 'Lunar Days, with Kepelino’s notes', by: 'Dennis Kawaharada, Kapiʻolani Community College', url: 'https://guides.library.kapiolani.hawaii.edu/apdl/oahu/days' },
  { title: 'Ka Hana Lawaiʻa, pages 64 to 68, with Kepelino’s words', by: 'Kepā and Onaona Maly', url: 'https://www.kumupono.com/wp-content/uploads/2021/03/Ka-Hana_Lawaia_A_Me-Na_Koa.pdf' },
  { title: 'Hawaiian Antiquities, chapter 12', by: 'David Malo', url: 'https://hbs.bishopmuseum.org/pubs-online/pdf/sp2.pdf' },
  { title: 'Hawaiʻi lunar calendar 2026', by: 'Western Pacific Regional Fishery Management Council', url: 'https://www.wpcouncil.org/wp-content/uploads/2026/02/2026_HI-LunarCalendar_Classroom_Web.pdf' },
]
