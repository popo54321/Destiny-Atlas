// The countries of Places to pray: one line each, and nothing else needs an edit for a new one (J102). The
// name in both languages, and the words people type for it. In the order the country filter lists them:
// Thailand first, then South-East Asia, East Asia, South Asia, and west round the world.
interface CountryName {
  en: string
  th: string
  /** For the search, with commas between them. */
  words: string
}

export const COUNTRY_TABLE = {
  thailand: { en: 'Thailand', th: 'ไทย', words: 'thailand, thai, ไทย, ประเทศไทย, เมืองไทย' },
  myanmar: { en: 'Myanmar', th: 'เมียนมา', words: 'myanmar, burma, burmese, เมียนมา, พม่า, ประเทศพม่า' },
  laos: { en: 'Laos', th: 'ลาว', words: 'laos, lao, ลาว, ประเทศลาว' },
  cambodia: { en: 'Cambodia', th: 'กัมพูชา', words: 'cambodia, khmer, กัมพูชา, เขมร' },
  vietnam: { en: 'Vietnam', th: 'เวียดนาม', words: 'vietnam, vietnamese, เวียดนาม' },
  malaysia: { en: 'Malaysia', th: 'มาเลเซีย', words: 'malaysia, มาเลเซีย, มาเล' },
  singapore: { en: 'Singapore', th: 'สิงคโปร์', words: 'singapore, สิงคโปร์' },
  indonesia: { en: 'Indonesia', th: 'อินโดนีเซีย', words: 'indonesia, bali, อินโดนีเซีย, บาหลี' },
  philippines: { en: 'Philippines', th: 'ฟิลิปปินส์', words: 'philippines, manila, ฟิลิปปินส์, มะนิลา' },
  china: { en: 'China', th: 'จีน', words: 'china, จีน, เมืองจีน, ประเทศจีน' },
  'hong-kong': { en: 'Hong Kong', th: 'ฮ่องกง', words: 'hong kong, hongkong, ฮ่องกง' },
  macau: { en: 'Macau', th: 'มาเก๊า', words: 'macau, macao, มาเก๊า' },
  taiwan: { en: 'Taiwan', th: 'ไต้หวัน', words: 'taiwan, ไต้หวัน' },
  japan: { en: 'Japan', th: 'ญี่ปุ่น', words: 'japan, japanese, ญี่ปุ่น' },
  korea: { en: 'Korea', th: 'เกาหลี', words: 'korea, korean, เกาหลี, เกาหลีใต้' },
  india: { en: 'India', th: 'อินเดีย', words: 'india, indian, อินเดีย, ประเทศอินเดีย' },
  nepal: { en: 'Nepal', th: 'เนปาล', words: 'nepal, เนปาล' },
  'sri-lanka': { en: 'Sri Lanka', th: 'ศรีลังกา', words: 'sri lanka, ceylon, ศรีลังกา' },
  bhutan: { en: 'Bhutan', th: 'ภูฏาน', words: 'bhutan, ภูฏาน' },
  mongolia: { en: 'Mongolia', th: 'มองโกเลีย', words: 'mongolia, mongolian, มองโกเลีย' },
  egypt: { en: 'Egypt', th: 'อียิปต์', words: 'egypt, อียิปต์' },
  benin: { en: 'Benin', th: 'เบนิน', words: 'benin, เบนิน' },
  ireland: { en: 'Ireland', th: 'ไอร์แลนด์', words: 'ireland, irish, ไอร์แลนด์' },
  'isle-of-man': { en: 'Isle of Man', th: 'เกาะแมน', words: 'isle of man, manx, เกาะแมน' },
  lithuania: { en: 'Lithuania', th: 'ลิทัวเนีย', words: 'lithuania, ลิทัวเนีย' },
  germany: { en: 'Germany', th: 'เยอรมนี', words: 'germany, german, เยอรมนี, เยอรมัน, ประเทศเยอรมัน' },
  belgium: { en: 'Belgium', th: 'เบลเยียม', words: 'belgium, เบลเยียม' },
  hungary: { en: 'Hungary', th: 'ฮังการี', words: 'hungary, ฮังการี' },
  italy: { en: 'Italy', th: 'อิตาลี', words: 'italy, italian, อิตาลี' },
  usa: { en: 'United States', th: 'สหรัฐอเมริกา', words: 'usa, united states, america, อเมริกา, สหรัฐ, สหรัฐอเมริกา' },
  canada: { en: 'Canada', th: 'แคนาดา', words: 'canada, แคนาดา' },
  mexico: { en: 'Mexico', th: 'เม็กซิโก', words: 'mexico, เม็กซิโก' },
  brazil: { en: 'Brazil', th: 'บราซิล', words: 'brazil, บราซิล' },
  australia: { en: 'Australia', th: 'ออสเตรเลีย', words: 'australia, ออสเตรเลีย' },
} as const satisfies Record<string, CountryName>

export type Country = keyof typeof COUNTRY_TABLE
export const COUNTRIES = Object.keys(COUNTRY_TABLE) as Country[]

const inLang = (lang: 'en' | 'th') => Object.fromEntries(COUNTRIES.map((c) => [c, COUNTRY_TABLE[c][lang]])) as Record<Country, string>
/** Each country's name by its id, for the page's words. */
export const COUNTRY_NAMES = { en: inLang('en'), th: inLang('th') }
