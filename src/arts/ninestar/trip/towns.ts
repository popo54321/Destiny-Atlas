// Towns the trip planner can name with no connection: the Thai ones the birth place search knows
// too (chart/engine/thaiTowns.ts), then the cities abroad people in Thailand visit most.
// Latitude and longitude, to a hundredth of a degree (about 1 km), are from GeoNames
// (geonames.org, CC BY 4.0), which the page names under its details.
import { THAI_TOWNS } from '../../../chart/engine/thaiTowns.ts'
import type { Lang } from '../../../i18n/langChoice.ts'
import { kmBetween, type Spot } from './bearing.ts'

export interface Town extends Spot {
  /** The English name, which is also its id. */
  id: string
  th: string
  /** The country in English and Thai, for a town outside Thailand. */
  abroad?: readonly [en: string, th: string]
}

const ABROAD: [en: string, th: string, countryEn: string, countryTh: string, latitude: number, longitude: number][] = [
  ['Vientiane', 'เวียงจันทน์', 'Laos', 'ลาว', 17.97, 102.6],
  ['Luang Prabang', 'หลวงพระบาง', 'Laos', 'ลาว', 19.89, 102.15],
  ['Pakse', 'ปากเซ', 'Laos', 'ลาว', 15.12, 105.8],
  ['Siem Reap', 'เสียมราฐ', 'Cambodia', 'กัมพูชา', 13.36, 103.86],
  ['Phnom Penh', 'พนมเปญ', 'Cambodia', 'กัมพูชา', 11.56, 104.92],
  ['Yangon', 'ย่างกุ้ง', 'Myanmar', 'เมียนมา', 16.81, 96.16],
  ['Mandalay', 'มัณฑะเลย์', 'Myanmar', 'เมียนมา', 21.97, 96.08],
  ['Hanoi', 'ฮานอย', 'Vietnam', 'เวียดนาม', 21.02, 105.84],
  ['Da Nang', 'ดานัง', 'Vietnam', 'เวียดนาม', 16.07, 108.22],
  ['Da Lat', 'ดาลัด', 'Vietnam', 'เวียดนาม', 11.95, 108.44],
  ['Ho Chi Minh City', 'โฮจิมินห์', 'Vietnam', 'เวียดนาม', 10.82, 106.63],
  ['Penang', 'ปีนัง', 'Malaysia', 'มาเลเซีย', 5.41, 100.34],
  ['Kuala Lumpur', 'กัวลาลัมเปอร์', 'Malaysia', 'มาเลเซีย', 3.14, 101.69],
  ['Singapore', 'สิงคโปร์', 'Singapore', 'สิงคโปร์', 1.29, 103.85],
  ['Bali', 'บาหลี', 'Indonesia', 'อินโดนีเซีย', -8.65, 115.22],
  ['Jakarta', 'จาการ์ตา', 'Indonesia', 'อินโดนีเซีย', -6.21, 106.85],
  ['Manila', 'มะนิลา', 'Philippines', 'ฟิลิปปินส์', 14.6, 120.98],
  ['Tokyo', 'โตเกียว', 'Japan', 'ญี่ปุ่น', 35.69, 139.69],
  ['Osaka', 'โอซาก้า', 'Japan', 'ญี่ปุ่น', 34.69, 135.5],
  ['Kyoto', 'เกียวโต', 'Japan', 'ญี่ปุ่น', 35.02, 135.75],
  ['Nagoya', 'นาโกย่า', 'Japan', 'ญี่ปุ่น', 35.18, 136.91],
  ['Fukuoka', 'ฟุกุโอกะ', 'Japan', 'ญี่ปุ่น', 33.6, 130.42],
  ['Sapporo', 'ซัปโปโร', 'Japan', 'ญี่ปุ่น', 43.07, 141.35],
  ['Okinawa', 'โอกินาวา', 'Japan', 'ญี่ปุ่น', 26.21, 127.68],
  ['Seoul', 'โซล', 'South Korea', 'เกาหลีใต้', 37.57, 126.98],
  ['Busan', 'ปูซาน', 'South Korea', 'เกาหลีใต้', 35.1, 129.03],
  ['Jeju', 'เชจู', 'South Korea', 'เกาหลีใต้', 33.51, 126.52],
  ['Taipei', 'ไทเป', 'Taiwan', 'ไต้หวัน', 25.05, 121.53],
  ['Kaohsiung', 'เกาสง', 'Taiwan', 'ไต้หวัน', 22.62, 120.31],
  ['Hong Kong', 'ฮ่องกง', 'Hong Kong', 'ฮ่องกง', 22.28, 114.17],
  ['Macau', 'มาเก๊า', 'Macau', 'มาเก๊า', 22.2, 113.55],
  ['Guangzhou', 'กว่างโจว', 'China', 'จีน', 23.12, 113.25],
  ['Shantou', 'ซัวเถา', 'China', 'จีน', 23.35, 116.68],
  ['Kunming', 'คุนหมิง', 'China', 'จีน', 25.04, 102.72],
  ['Chengdu', 'เฉิงตู', 'China', 'จีน', 30.67, 104.07],
  ['Shanghai', 'เซี่ยงไฮ้', 'China', 'จีน', 31.22, 121.46],
  ['Beijing', 'ปักกิ่ง', 'China', 'จีน', 39.91, 116.4],
  ['Delhi', 'เดลี', 'India', 'อินเดีย', 28.62, 77.21],
  ['Gaya (Bodh Gaya)', 'คยา (พุทธคยา)', 'India', 'อินเดีย', 24.8, 85.0],
  ['Kathmandu', 'กาฐมาณฑุ', 'Nepal', 'เนปาล', 27.7, 85.32],
  ['Colombo', 'โคลัมโบ', 'Sri Lanka', 'ศรีลังกา', 6.94, 79.85],
  ['Dubai', 'ดูไบ', 'United Arab Emirates', 'สหรัฐอาหรับเอมิเรตส์', 25.08, 55.31],
  ['London', 'ลอนดอน', 'United Kingdom', 'สหราชอาณาจักร', 51.51, -0.13],
  ['Paris', 'ปารีส', 'France', 'ฝรั่งเศส', 48.85, 2.35],
  ['Frankfurt', 'แฟรงก์เฟิร์ต', 'Germany', 'เยอรมนี', 50.12, 8.68],
  ['Zurich', 'ซูริก', 'Switzerland', 'สวิตเซอร์แลนด์', 47.37, 8.55],
  ['Rome', 'โรม', 'Italy', 'อิตาลี', 41.89, 12.51],
  ['Sydney', 'ซิดนีย์', 'Australia', 'ออสเตรเลีย', -33.87, 151.21],
  ['Melbourne', 'เมลเบิร์น', 'Australia', 'ออสเตรเลีย', -37.81, 144.96],
  ['Auckland', 'โอ๊คแลนด์', 'New Zealand', 'นิวซีแลนด์', -36.85, 174.76],
  ['New York', 'นิวยอร์ก', 'United States', 'สหรัฐอเมริกา', 40.71, -74.01],
  ['Los Angeles', 'ลอสแอนเจลิส', 'United States', 'สหรัฐอเมริกา', 34.05, -118.24],
  ['San Francisco', 'ซานฟรานซิสโก', 'United States', 'สหรัฐอเมริกา', 37.77, -122.42],
]

export const TOWNS: readonly Town[] = [
  ...THAI_TOWNS.map(([id, th, latitude, longitude]) => ({ id, th, latitude, longitude })),
  ...ABROAD.map(([id, th, en, cTh, latitude, longitude]) => ({ id, th, latitude, longitude, abroad: [en, cTh] as const })),
]

export const townName = (t: Town, lang: Lang) => (lang === 'th' ? t.th : t.id)

/** The listed town a birth place is in (within 15 km), or the birth place itself under the name it was saved with. */
export function homeTown(place: { name?: string; latitude?: number; longitude?: number }): Town | null {
  const { latitude, longitude, name } = place
  if (latitude === undefined || longitude === undefined) return null
  const here = { latitude, longitude }
  const near = TOWNS.map((t) => ({ t, km: kmBetween(here, t) })).sort((a, b) => a.km - b.km)[0]
  if (near.km <= 15) return near.t
  const label = name?.trim() || `${latitude.toFixed(1)}, ${longitude.toFixed(1)}`
  return { id: label, th: label, ...here }
}
