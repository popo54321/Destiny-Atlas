// Towns the trip planner can name with no connection: a town in every Thai province and the Thai
// holiday spots people drive or fly to, then the cities abroad people in Thailand visit most.
// Latitude and longitude, to a hundredth of a degree (about 1 km), are from GeoNames
// (geonames.org, CC BY 4.0), which the page names under its details.
import type { Lang } from '../../../i18n/langChoice.ts'
import { kmBetween, type Spot } from './bearing.ts'

export interface Town extends Spot {
  /** The English name, which is also its id. */
  id: string
  th: string
  /** The country in English and Thai, for a town outside Thailand. */
  abroad?: readonly [en: string, th: string]
}

const TH: [en: string, th: string, latitude: number, longitude: number][] = [
  ['Bangkok', 'กรุงเทพฯ', 13.75, 100.5],
  ['Nonthaburi', 'นนทบุรี', 13.86, 100.51],
  ['Samut Prakan', 'สมุทรปราการ', 13.6, 100.6],
  ['Pathum Thani', 'ปทุมธานี', 14.01, 100.53],
  ['Samut Sakhon', 'สมุทรสาคร', 13.55, 100.27],
  ['Samut Songkhram', 'สมุทรสงคราม', 13.41, 100.0],
  ['Nakhon Pathom', 'นครปฐม', 13.82, 100.04],
  ['Ayutthaya', 'พระนครศรีอยุธยา', 14.35, 100.58],
  ['Ang Thong', 'อ่างทอง', 14.59, 100.45],
  ['Lopburi', 'ลพบุรี', 14.8, 100.65],
  ['Sing Buri', 'สิงห์บุรี', 14.89, 100.4],
  ['Chai Nat', 'ชัยนาท', 15.19, 100.12],
  ['Saraburi', 'สระบุรี', 14.53, 100.92],
  ['Suphan Buri', 'สุพรรณบุรี', 14.47, 100.12],
  ['Kanchanaburi', 'กาญจนบุรี', 14.0, 99.55],
  ['Ratchaburi', 'ราชบุรี', 13.54, 99.82],
  ['Phetchaburi', 'เพชรบุรี', 13.11, 99.94],
  ['Prachuap Khiri Khan', 'ประจวบคีรีขันธ์', 11.82, 99.78],
  ['Hua Hin', 'หัวหิน', 12.57, 99.96],
  ['Nakhon Nayok', 'นครนายก', 14.2, 101.21],
  ['Prachin Buri', 'ปราจีนบุรี', 14.05, 101.37],
  ['Sa Kaeo', 'สระแก้ว', 13.81, 102.07],
  ['Chachoengsao', 'ฉะเชิงเทรา', 13.69, 101.07],
  ['Chonburi', 'ชลบุรี', 13.36, 100.98],
  ['Pattaya', 'พัทยา', 12.93, 100.88],
  ['Rayong', 'ระยอง', 12.68, 101.26],
  ['Chanthaburi', 'จันทบุรี', 12.61, 102.1],
  ['Trat', 'ตราด', 12.24, 102.52],
  ['Nakhon Sawan', 'นครสวรรค์', 15.7, 100.14],
  ['Uthai Thani', 'อุทัยธานี', 15.38, 100.02],
  ['Kamphaeng Phet', 'กำแพงเพชร', 16.48, 99.52],
  ['Tak', 'ตาก', 16.87, 99.13],
  ['Mae Sot', 'แม่สอด', 16.72, 98.57],
  ['Sukhothai', 'สุโขทัย', 17.01, 99.82],
  ['Phitsanulok', 'พิษณุโลก', 16.82, 100.26],
  ['Phichit', 'พิจิตร', 16.44, 100.35],
  ['Phetchabun', 'เพชรบูรณ์', 16.42, 101.16],
  ['Uttaradit', 'อุตรดิตถ์', 17.63, 100.09],
  ['Phrae', 'แพร่', 18.15, 100.14],
  ['Nan', 'น่าน', 18.78, 100.78],
  ['Lampang', 'ลำปาง', 18.29, 99.49],
  ['Lamphun', 'ลำพูน', 18.58, 99.01],
  ['Chiang Mai', 'เชียงใหม่', 18.79, 98.98],
  ['Chiang Rai', 'เชียงราย', 19.91, 99.83],
  ['Phayao', 'พะเยา', 19.19, 99.88],
  ['Mae Hong Son', 'แม่ฮ่องสอน', 19.3, 97.97],
  ['Nakhon Ratchasima', 'นครราชสีมา', 14.97, 102.1],
  ['Chaiyaphum', 'ชัยภูมิ', 15.81, 102.03],
  ['Buriram', 'บุรีรัมย์', 14.99, 103.1],
  ['Surin', 'สุรินทร์', 14.88, 103.49],
  ['Si Sa Ket', 'ศรีสะเกษ', 15.11, 104.33],
  ['Ubon Ratchathani', 'อุบลราชธานี', 15.24, 104.85],
  ['Yasothon', 'ยโสธร', 15.79, 104.15],
  ['Amnat Charoen', 'อำนาจเจริญ', 15.86, 104.63],
  ['Roi Et', 'ร้อยเอ็ด', 16.06, 103.65],
  ['Maha Sarakham', 'มหาสารคาม', 16.18, 103.3],
  ['Kalasin', 'กาฬสินธุ์', 16.43, 103.51],
  ['Khon Kaen', 'ขอนแก่น', 16.45, 102.83],
  ['Udon Thani', 'อุดรธานี', 17.42, 102.79],
  ['Nong Bua Lamphu', 'หนองบัวลำภู', 17.2, 102.44],
  ['Loei', 'เลย', 17.49, 101.73],
  ['Nong Khai', 'หนองคาย', 17.88, 102.74],
  ['Bueng Kan', 'บึงกาฬ', 18.36, 103.65],
  ['Sakon Nakhon', 'สกลนคร', 17.16, 104.15],
  ['Nakhon Phanom', 'นครพนม', 17.41, 104.78],
  ['Mukdahan', 'มุกดาหาร', 16.55, 104.72],
  ['Chumphon', 'ชุมพร', 10.5, 99.18],
  ['Ranong', 'ระนอง', 9.97, 98.63],
  ['Surat Thani', 'สุราษฎร์ธานี', 9.14, 99.33],
  ['Ko Samui', 'เกาะสมุย', 9.54, 99.94],
  ['Phang Nga', 'พังงา', 8.45, 98.53],
  ['Phuket', 'ภูเก็ต', 7.89, 98.4],
  ['Krabi', 'กระบี่', 8.07, 98.91],
  ['Nakhon Si Thammarat', 'นครศรีธรรมราช', 8.43, 99.97],
  ['Trang', 'ตรัง', 7.56, 99.61],
  ['Phatthalung', 'พัทลุง', 7.62, 100.08],
  ['Satun', 'สตูล', 6.62, 100.07],
  ['Songkhla', 'สงขลา', 7.2, 100.6],
  ['Hat Yai', 'หาดใหญ่', 7.01, 100.48],
  ['Pattani', 'ปัตตานี', 6.87, 101.25],
  ['Yala', 'ยะลา', 6.54, 101.28],
  ['Betong', 'เบตง', 5.77, 101.07],
  ['Narathiwat', 'นราธิวาส', 6.43, 101.82],
]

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
  ...TH.map(([id, th, latitude, longitude]) => ({ id, th, latitude, longitude })),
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
