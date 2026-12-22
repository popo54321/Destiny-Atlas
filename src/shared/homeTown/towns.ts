// The built-in towns by their Thai names: the list to pick from when there is no internet. Their positions
// and time zones are the ones the birth place form already has (chart/engine/places.ts).
import { BUILT_IN_PLACES } from '../../chart/engine/places.ts'

const TH: Record<string, string> = {
  Bangkok: 'กรุงเทพฯ',
  'Chiang Mai': 'เชียงใหม่',
  Phuket: 'ภูเก็ต',
  'Khon Kaen': 'ขอนแก่น',
  'Hat Yai': 'หาดใหญ่',
  Beijing: 'ปักกิ่ง',
  Shanghai: 'เซี่ยงไฮ้',
  Guangzhou: 'กว่างโจว',
  Shantou: 'ซัวเถา',
  'Hong Kong': 'ฮ่องกง',
  Taipei: 'ไทเป',
  Singapore: 'สิงคโปร์',
  'Kuala Lumpur': 'กัวลาลัมเปอร์',
  'Ho Chi Minh City': 'โฮจิมินห์',
  Vientiane: 'เวียงจันทน์',
  Tokyo: 'โตเกียว',
  Seoul: 'โซล',
  London: 'ลอนดอน',
  'New York': 'นิวยอร์ก',
  'San Francisco': 'ซานฟรานซิสโก',
  Sydney: 'ซิดนีย์',
}

export const townName = (name: string, lang: 'en' | 'th'): string => (lang === 'th' ? (TH[name] ?? name) : name)
export const TOWNS = BUILT_IN_PLACES
