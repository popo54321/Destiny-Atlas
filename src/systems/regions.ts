// Every people an art, a festival, a charm or a sign can belong to, and the region of the world each
// is found under (J97, docs/world-2026/arts/app-fit.md part 1, sections/fit.md part 4). A leaf file:
// it imports types only.
//
// - A region is a heading for finding things. It is never saved, and never printed as the owner of a
//   belief: a card names its people.
// - Peoples, not countries or religions. An id never changes, even when a people gets a full art and
//   becomes a culture (CultureId) too.
// - The region names show in the "What to see" panel (shared/lens/LensPanel.tsx, J99). The pages still group
//   the cultures by FAMILIES (groups.ts).
import type { CultureId } from '../arts/ids.ts'

export type RegionId = 'east' | 'southseasia' | 'highasia' | 'mideastafrica' | 'west' | 'americaspacific'

interface Both {
  en: string
  th: string
}

export interface Region {
  id: RegionId
  name: Both
}

/** The regions, in the order they are listed. One with no people in the app is left out by regionsWith. */
export const REGIONS: readonly Region[] = [
  { id: 'east', name: { en: 'East Asia', th: 'เอเชียตะวันออก' } },
  { id: 'southseasia', name: { en: 'South and South-East Asia', th: 'เอเชียใต้และอาเซียน' } },
  { id: 'highasia', name: { en: 'Tibet, Mongolia and Central Asia', th: 'ทิเบต มองโกเลีย และเอเชียกลาง' } },
  { id: 'mideastafrica', name: { en: 'The Middle East and Africa', th: 'ตะวันออกกลางและแอฟริกา' } },
  { id: 'west', name: { en: 'The West', th: 'ตะวันตก' } },
  { id: 'americaspacific', name: { en: 'The Americas and the Pacific', th: 'อเมริกาและหมู่เกาะแปซิฟิก' } },
]

/** A people. The six cultures are peoples too; the rest have no full art, so they can't be ticked in "What to see". */
export type OriginId =
  | CultureId
  | 'burmese'
  | 'javanese'
  | 'balinese'
  | 'tibetan'
  | 'mongolian'
  | 'lithuanian'
  | 'latvian'
  | 'ancient-greek'
  | 'medieval-europe'
  | 'maya'
  | 'turkish'
  | 'greek'
  | 'iranian'
  // Named in the research of 22 December 2026 (J100), so that a new entry needs no edit here.
  | 'mon'
  | 'khmer'
  | 'lao'
  | 'vietnamese'
  | 'malay'
  | 'dayak'
  | 'filipino'
  | 'sri-lankan'
  | 'nepali'
  | 'bhutanese'
  | 'newar'
  | 'kazakh'
  | 'kyrgyz'
  | 'uzbek'
  | 'turkmen'
  | 'afghan'
  | 'tatar'
  | 'sakha'
  | 'turkic'
  | 'kurdish'
  | 'azerbaijani'
  | 'georgian'
  | 'armenian'
  | 'zoroastrian'
  | 'vainakh'
  | 'assyrian'
  | 'iraqi'
  | 'ancient-mesopotamian'
  | 'ancient-egyptian'
  | 'egyptian'
  | 'amazigh'
  | 'tuareg'
  | 'mauritanian'
  | 'ethiopian'
  | 'oromo'
  | 'sidama'
  | 'somali'
  | 'swahili'
  | 'rwandan'
  | 'akan'
  | 'asante'
  | 'akuapem'
  | 'ga'
  | 'igbo'
  | 'yoruba'
  | 'fon'
  | 'hueda'
  | 'aawambo'
  | 'merina'
  | 'lamba'
  | 'ila'
  | 'ekoi'
  | 'xhosa'
  | 'ancient-roman'
  | 'norse'
  | 'irish'
  | 'scottish'
  | 'welsh'
  | 'manx'
  | 'english'
  | 'icelandic'
  | 'norwegian'
  | 'swedish'
  | 'danish'
  | 'german'
  | 'belgian'
  | 'dutch'
  | 'french'
  | 'spanish'
  | 'basque'
  | 'portuguese'
  | 'italian'
  | 'sardinian'
  | 'maltese'
  | 'polish'
  | 'hungarian'
  | 'slavic'
  | 'ukrainian'
  | 'russian'
  | 'bulgarian'
  | 'romanian'
  | 'north-macedonian'
  | 'roma'
  | 'american'
  | 'canadian'
  | 'african-american'
  | 'gullah'
  | 'pennsylvania-dutch'
  | 'mexican'
  | 'nahua'
  | 'haitian'
  | 'cuban'
  | 'surinamese'
  | 'brazilian'
  | 'ecuadorian'
  | 'peruvian'
  | 'bolivian'
  | 'quechua'
  | 'aymara'
  | 'chilean'
  | 'mapuche'
  | 'native-hawaiian'
  | 'maori'
  | 'tahitian'
  | 'kanak'
  | 'australian'

export interface Origin {
  region: RegionId
  name: Both
  /** Its own name for itself, where a source gives one. */
  native?: string
  /** The cultures in "What to see" that show this people's entries too. A culture always shows its own. */
  withCultures: readonly CultureId[]
}

/**
 * The peoples. A new one is one line here and one id above. Their order here is the order every page
 * lists them in: the six the app began with, Thai first, then the rest.
 */
export const ORIGINS: Record<OriginId, Origin> = {
  thai: { region: 'southseasia', name: { en: 'Thai', th: 'ไทย' }, native: 'ไทย', withCultures: [] },
  chinese: { region: 'east', name: { en: 'Chinese', th: 'จีน' }, native: '中國', withCultures: [] },
  japanese: { region: 'east', name: { en: 'Japanese', th: 'ญี่ปุ่น' }, native: '日本', withCultures: [] },
  korean: { region: 'east', name: { en: 'Korean', th: 'เกาหลี' }, native: '한국', withCultures: [] },
  indian: { region: 'southseasia', name: { en: 'Indian', th: 'อินเดีย' }, native: 'भारत', withCultures: [] },
  western: { region: 'west', name: { en: 'Western', th: 'ตะวันตก' }, native: 'Western', withCultures: [] },
  burmese: { region: 'southseasia', name: { en: 'Burmese', th: 'พม่า' }, native: 'မြန်မာ', withCultures: [] },
  javabali: { region: 'southseasia', name: { en: 'Java and Bali', th: 'ชวาและบาหลี' }, native: 'weton · dewasa', withCultures: [] },
  javanese: { region: 'southseasia', name: { en: 'Javanese', th: 'ชวา' }, withCultures: ['javabali'] },
  balinese: { region: 'southseasia', name: { en: 'Balinese', th: 'บาหลี' }, withCultures: ['javabali'] },
  tibetan: { region: 'highasia', name: { en: 'Tibetan', th: 'ทิเบต' }, native: 'བོད', withCultures: [] },
  mongolian: { region: 'highasia', name: { en: 'Mongolian', th: 'มองโกเลีย' }, withCultures: [] },
  lithuanian: { region: 'west', name: { en: 'Lithuanian', th: 'ลิทัวเนีย' }, withCultures: ['western'] },
  latvian: { region: 'west', name: { en: 'Latvian', th: 'ลัตเวีย' }, withCultures: ['western'] },
  'ancient-greek': { region: 'west', name: { en: 'Ancient Greek', th: 'กรีกโบราณ' }, withCultures: ['western'] },
  'medieval-europe': { region: 'west', name: { en: 'Medieval European', th: 'ยุโรปยุคกลาง' }, withCultures: ['western'] },
  turkish: { region: 'mideastafrica', name: { en: 'Turkish', th: 'ตุรกี' }, withCultures: [] },
  greek: { region: 'west', name: { en: 'Greek', th: 'กรีก' }, withCultures: ['western'] },
  iranian: { region: 'mideastafrica', name: { en: 'Iranian', th: 'อิหร่าน' }, withCultures: [] },
  maya: { region: 'americaspacific', name: { en: 'Maya', th: 'ชาวมายา' }, withCultures: [] },
  // From here on, peoples named in docs/world-2026/ for the topics' world files (J100). One with no entry yet shows nowhere.
  mon: { region: 'southseasia', name: { en: 'Mon', th: 'มอญ' }, withCultures: [] },
  khmer: { region: 'southseasia', name: { en: 'Khmer', th: 'กัมพูชา' }, withCultures: [] },
  lao: { region: 'southseasia', name: { en: 'Lao', th: 'ลาว' }, withCultures: [] },
  vietnamese: { region: 'southseasia', name: { en: 'Vietnamese', th: 'เวียดนาม' }, withCultures: [] },
  malay: { region: 'southseasia', name: { en: 'Malay', th: 'มลายู' }, withCultures: [] },
  dayak: { region: 'southseasia', name: { en: 'Dayak', th: 'ดายัก' }, withCultures: [] },
  filipino: { region: 'southseasia', name: { en: 'Filipino', th: 'ฟิลิปปินส์' }, withCultures: [] },
  'sri-lankan': { region: 'southseasia', name: { en: 'Sri Lankan', th: 'ศรีลังกา' }, withCultures: [] },
  nepali: { region: 'southseasia', name: { en: 'Nepali', th: 'เนปาล' }, withCultures: [] },
  bhutanese: { region: 'southseasia', name: { en: 'Bhutanese', th: 'ภูฏาน' }, withCultures: [] },
  newar: { region: 'southseasia', name: { en: 'Newar', th: 'เนวาร์ (เนปาล)' }, withCultures: [] },
  kazakh: { region: 'highasia', name: { en: 'Kazakh', th: 'คาซัค' }, withCultures: [] },
  kyrgyz: { region: 'highasia', name: { en: 'Kyrgyz', th: 'คีร์กีซ' }, withCultures: [] },
  uzbek: { region: 'highasia', name: { en: 'Uzbek', th: 'อุซเบก' }, withCultures: [] },
  turkmen: { region: 'highasia', name: { en: 'Turkmen', th: 'เติร์กเมน' }, withCultures: [] },
  afghan: { region: 'highasia', name: { en: 'Afghan', th: 'อัฟกานิสถาน' }, withCultures: [] },
  tatar: { region: 'highasia', name: { en: 'Tatar', th: 'ตาตาร์' }, withCultures: [] },
  sakha: { region: 'highasia', name: { en: 'Sakha', th: 'ซาฮา' }, withCultures: [] },
  turkic: { region: 'highasia', name: { en: 'Turkic', th: 'ชาวเติร์ก' }, withCultures: [] },
  kurdish: { region: 'mideastafrica', name: { en: 'Kurdish', th: 'เคิร์ด' }, withCultures: [] },
  azerbaijani: { region: 'mideastafrica', name: { en: 'Azerbaijani', th: 'อาเซอร์ไบจาน' }, withCultures: [] },
  georgian: { region: 'mideastafrica', name: { en: 'Georgian', th: 'จอร์เจีย' }, withCultures: [] },
  armenian: { region: 'mideastafrica', name: { en: 'Armenian', th: 'อาร์เมเนีย' }, withCultures: [] },
  zoroastrian: { region: 'mideastafrica', name: { en: 'Zoroastrian', th: 'โซโรอัสเตอร์' }, withCultures: [] },
  vainakh: { region: 'mideastafrica', name: { en: 'Chechen and Ingush', th: 'เชเชนและอินกุช' }, withCultures: [] },
  assyrian: { region: 'mideastafrica', name: { en: 'Assyrian', th: 'อัสซีเรีย' }, withCultures: [] },
  iraqi: { region: 'mideastafrica', name: { en: 'Iraqi', th: 'อิรัก' }, withCultures: [] },
  'ancient-mesopotamian': { region: 'mideastafrica', name: { en: 'Ancient Mesopotamian', th: 'เมโสโปเตเมียโบราณ' }, withCultures: [] },
  'ancient-egyptian': { region: 'mideastafrica', name: { en: 'Ancient Egyptian', th: 'อียิปต์โบราณ' }, withCultures: [] },
  egyptian: { region: 'mideastafrica', name: { en: 'Egyptian', th: 'อียิปต์' }, withCultures: [] },
  amazigh: { region: 'mideastafrica', name: { en: 'Amazigh', th: 'อามาซิก' }, withCultures: [] },
  tuareg: { region: 'mideastafrica', name: { en: 'Tuareg', th: 'ทัวเร็ก' }, withCultures: [] },
  mauritanian: { region: 'mideastafrica', name: { en: 'Mauritanian', th: 'มอริเตเนีย' }, withCultures: [] },
  ethiopian: { region: 'mideastafrica', name: { en: 'Ethiopian', th: 'เอธิโอเปีย' }, withCultures: [] },
  oromo: { region: 'mideastafrica', name: { en: 'Oromo', th: 'โอโรโม' }, withCultures: [] },
  sidama: { region: 'mideastafrica', name: { en: 'Sidama', th: 'ซิดามา' }, withCultures: [] },
  somali: { region: 'mideastafrica', name: { en: 'Somali', th: 'โซมาลี' }, withCultures: [] },
  swahili: { region: 'mideastafrica', name: { en: 'Swahili', th: 'สวาฮีลี' }, withCultures: [] },
  rwandan: { region: 'mideastafrica', name: { en: 'Rwandan', th: 'รวันดา' }, withCultures: [] },
  akan: { region: 'mideastafrica', name: { en: 'Akan', th: 'อาคัน (กานา)' }, withCultures: [] },
  asante: { region: 'mideastafrica', name: { en: 'Asante', th: 'อาซันตี' }, withCultures: [] },
  akuapem: { region: 'mideastafrica', name: { en: 'Akuapem', th: 'อากัวเปม' }, withCultures: [] },
  ga: { region: 'mideastafrica', name: { en: 'Ga', th: 'กา (กานา)' }, withCultures: [] },
  igbo: { region: 'mideastafrica', name: { en: 'Igbo', th: 'อิกโบ' }, withCultures: [] },
  yoruba: { region: 'mideastafrica', name: { en: 'Yoruba', th: 'โยรูบา' }, withCultures: [] },
  fon: { region: 'mideastafrica', name: { en: 'Fon', th: 'ฟอน (เบนิน)' }, withCultures: [] },
  hueda: { region: 'mideastafrica', name: { en: 'Hueda', th: 'ฮูเอดา (เบนิน)' }, withCultures: [] },
  aawambo: { region: 'mideastafrica', name: { en: 'Aawambo', th: 'โอวัมโบ' }, withCultures: [] },
  merina: { region: 'mideastafrica', name: { en: 'Merina', th: 'เมรินา (มาดากัสการ์)' }, withCultures: [] },
  lamba: { region: 'mideastafrica', name: { en: 'Lamba', th: 'ลัมบา (แซมเบีย)' }, withCultures: [] },
  ila: { region: 'mideastafrica', name: { en: 'Ila', th: 'อีลา (แซมเบีย)' }, withCultures: [] },
  ekoi: { region: 'mideastafrica', name: { en: 'Ekoi', th: 'เอโคย (ไนจีเรีย)' }, withCultures: [] },
  xhosa: { region: 'mideastafrica', name: { en: 'Xhosa', th: 'โคซา (แอฟริกาใต้)' }, withCultures: [] },
  'ancient-roman': { region: 'west', name: { en: 'Ancient Roman', th: 'โรมันโบราณ' }, withCultures: ['western'] },
  norse: { region: 'west', name: { en: 'Norse', th: 'นอร์สโบราณ' }, withCultures: ['western'] },
  irish: { region: 'west', name: { en: 'Irish', th: 'ไอร์แลนด์' }, withCultures: ['western'] },
  scottish: { region: 'west', name: { en: 'Scottish', th: 'สกอตแลนด์' }, withCultures: ['western'] },
  welsh: { region: 'west', name: { en: 'Welsh', th: 'เวลส์' }, withCultures: ['western'] },
  manx: { region: 'west', name: { en: 'Manx', th: 'เกาะแมน' }, withCultures: ['western'] },
  english: { region: 'west', name: { en: 'English', th: 'อังกฤษ' }, withCultures: ['western'] },
  icelandic: { region: 'west', name: { en: 'Icelandic', th: 'ไอซ์แลนด์' }, withCultures: ['western'] },
  norwegian: { region: 'west', name: { en: 'Norwegian', th: 'นอร์เวย์' }, withCultures: ['western'] },
  swedish: { region: 'west', name: { en: 'Swedish', th: 'สวีเดน' }, withCultures: ['western'] },
  danish: { region: 'west', name: { en: 'Danish', th: 'เดนมาร์ก' }, withCultures: ['western'] },
  german: { region: 'west', name: { en: 'German', th: 'เยอรมนี' }, withCultures: ['western'] },
  belgian: { region: 'west', name: { en: 'Belgian', th: 'เบลเยียม' }, withCultures: ['western'] },
  dutch: { region: 'west', name: { en: 'Dutch', th: 'เนเธอร์แลนด์' }, withCultures: ['western'] },
  french: { region: 'west', name: { en: 'French', th: 'ฝรั่งเศส' }, withCultures: ['western'] },
  spanish: { region: 'west', name: { en: 'Spanish', th: 'สเปน' }, withCultures: ['western'] },
  basque: { region: 'west', name: { en: 'Basque', th: 'บาสก์' }, withCultures: ['western'] },
  portuguese: { region: 'west', name: { en: 'Portuguese', th: 'โปรตุเกส' }, withCultures: ['western'] },
  italian: { region: 'west', name: { en: 'Italian', th: 'อิตาลี' }, withCultures: ['western'] },
  sardinian: { region: 'west', name: { en: 'Sardinian', th: 'ซาร์ดิเนีย' }, withCultures: ['western'] },
  maltese: { region: 'west', name: { en: 'Maltese', th: 'มอลตา' }, withCultures: ['western'] },
  polish: { region: 'west', name: { en: 'Polish', th: 'โปแลนด์' }, withCultures: ['western'] },
  hungarian: { region: 'west', name: { en: 'Hungarian', th: 'ฮังการี' }, withCultures: ['western'] },
  slavic: { region: 'west', name: { en: 'Slavic', th: 'สลาฟ' }, withCultures: ['western'] },
  ukrainian: { region: 'west', name: { en: 'Ukrainian', th: 'ยูเครน' }, withCultures: ['western'] },
  russian: { region: 'west', name: { en: 'Russian', th: 'รัสเซีย' }, withCultures: ['western'] },
  bulgarian: { region: 'west', name: { en: 'Bulgarian', th: 'บัลแกเรีย' }, withCultures: ['western'] },
  romanian: { region: 'west', name: { en: 'Romanian', th: 'โรมาเนีย' }, withCultures: ['western'] },
  'north-macedonian': { region: 'west', name: { en: 'North Macedonian', th: 'มาซิโดเนียเหนือ' }, withCultures: ['western'] },
  roma: { region: 'west', name: { en: 'Roma', th: 'โรมา' }, withCultures: ['western'] },
  american: { region: 'americaspacific', name: { en: 'American', th: 'สหรัฐอเมริกา' }, withCultures: ['western'] },
  canadian: { region: 'americaspacific', name: { en: 'Canadian', th: 'แคนาดา' }, withCultures: ['western'] },
  'african-american': { region: 'americaspacific', name: { en: 'African American', th: 'แอฟริกันอเมริกัน' }, withCultures: [] },
  gullah: { region: 'americaspacific', name: { en: 'Gullah Geechee', th: 'กัลลากีชี (สหรัฐอเมริกา)' }, withCultures: [] },
  'pennsylvania-dutch': { region: 'americaspacific', name: { en: 'Pennsylvania Dutch', th: 'เพนซิลเวเนียดัตช์' }, withCultures: ['western'] },
  mexican: { region: 'americaspacific', name: { en: 'Mexican', th: 'เม็กซิโก' }, withCultures: [] },
  nahua: { region: 'americaspacific', name: { en: 'Nahua', th: 'นาวา (เม็กซิโก)' }, withCultures: [] },
  haitian: { region: 'americaspacific', name: { en: 'Haitian', th: 'เฮติ' }, withCultures: [] },
  cuban: { region: 'americaspacific', name: { en: 'Cuban', th: 'คิวบา' }, withCultures: [] },
  surinamese: { region: 'americaspacific', name: { en: 'Surinamese', th: 'ซูรินาม' }, withCultures: [] },
  brazilian: { region: 'americaspacific', name: { en: 'Brazilian', th: 'บราซิล' }, withCultures: [] },
  ecuadorian: { region: 'americaspacific', name: { en: 'Ecuadorian', th: 'เอกวาดอร์' }, withCultures: [] },
  peruvian: { region: 'americaspacific', name: { en: 'Peruvian', th: 'เปรู' }, withCultures: [] },
  bolivian: { region: 'americaspacific', name: { en: 'Bolivian', th: 'โบลิเวีย' }, withCultures: [] },
  quechua: { region: 'americaspacific', name: { en: 'Quechua', th: 'เกชัว' }, withCultures: [] },
  aymara: { region: 'americaspacific', name: { en: 'Aymara', th: 'ไอมารา' }, withCultures: [] },
  chilean: { region: 'americaspacific', name: { en: 'Chilean', th: 'ชิลี' }, withCultures: [] },
  mapuche: { region: 'americaspacific', name: { en: 'Mapuche', th: 'มาปูเช' }, withCultures: [] },
  'native-hawaiian': { region: 'americaspacific', name: { en: 'Native Hawaiian', th: 'ฮาวายดั้งเดิม' }, withCultures: [] },
  maori: { region: 'americaspacific', name: { en: 'Māori', th: 'เมารี' }, withCultures: [] },
  tahitian: { region: 'americaspacific', name: { en: 'Tahitian', th: 'ตาฮีตี' }, withCultures: [] },
  kanak: { region: 'americaspacific', name: { en: 'Kanak', th: 'คานัก' }, withCultures: [] },
  australian: { region: 'americaspacific', name: { en: 'Australian', th: 'ออสเตรเลีย' }, withCultures: ['western'] },
}

/** The six the app began with. An entry of any other people comes from "the rest of the world" in the look-things-up topics. */
export const FIRST_SIX: readonly OriginId[] = ['thai', 'chinese', 'japanese', 'korean', 'indian', 'western']
/** Whether an entry belongs to none of the first six. */
export const fromElsewhere = (origins: readonly OriginId[]): boolean => origins.length > 0 && !origins.some((o) => FIRST_SIX.includes(o))

const IDS = Object.keys(ORIGINS) as OriginId[]

/** Each people's name by its id, for the pages' words files. */
export const ORIGIN_NAMES: Readonly<Record<'en' | 'th', Readonly<Record<OriginId, string>>>> = {
  en: Object.fromEntries(IDS.map((id) => [id, ORIGINS[id].name.en])) as Record<OriginId, string>,
  th: Object.fromEntries(IDS.map((id) => [id, ORIGINS[id].name.th])) as Record<OriginId, string>,
}

/** The peoples a list of entries has, each once, in the table's order. A page's filter offers these, so no page keeps a list of its own. */
export function originsIn(ids: Iterable<OriginId>): OriginId[] {
  const has = new Set(ids)
  return IDS.filter((id) => has.has(id))
}

/** Whose an entry is. */
export interface Owned {
  /** Its peoples, its home first. Named on the card. */
  origins: OriginId[]
  /** Cultures in "What to see" that show it too, beside those its peoples bring (`withCultures` in the table). Never named as its owner. */
  withCultures?: CultureId[]
}

/** Every people and culture whose filter shows an entry of these peoples. */
export const shownWith = ({ origins, withCultures = [] }: Owned): OriginId[] => [...new Set<OriginId>([...origins, ...origins.flatMap((o) => ORIGINS[o]?.withCultures ?? []), ...withCultures])]

/**
 * Whose choice puts a festival on Today, Home, the Calendar and in the reminders. A list to look things
 * up in can grow without harm, but a notice on somebody's phone can't: so a festival of a new people comes only
 * to those who follow that people or have ticked it as a culture, never to everybody on Western or on
 * the old Everything because `withCultures` names one of the first six (J100).
 */
export const toldWith = (e: Owned): OriginId[] => shownWith(e).filter((o) => e.origins.includes(o) || !FIRST_SIX.includes(o))

/** Where a people stands in the table; one it doesn't have comes last. */
export const originRank = (id: OriginId): number => (IDS.includes(id) ? IDS.indexOf(id) : IDS.length)

/** The regions that hold any of these peoples, each with its own of them, in the order given. */
export const regionsWith = (ids: readonly OriginId[]): { region: Region; origins: OriginId[] }[] =>
  REGIONS.map((region) => ({ region, origins: ids.filter((id) => ORIGINS[id].region === region.id) })).filter((r) => r.origins.length)

/**
 * What a family of cultures meant when it could be a saved choice (`family:south` in "What to see",
 * `group:south` on Good days, until December 2026). This table never changes, so a culture added to a
 * region later never joins a choice somebody made before it came.
 */
export const OLD_FAMILIES: Readonly<Record<string, readonly CultureId[] | undefined>> = {
  east: ['chinese', 'korean', 'japanese'],
  south: ['indian', 'thai'],
  west: ['western'],
}
