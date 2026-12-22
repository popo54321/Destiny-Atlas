// Every people an art, a festival, a charm or a sign can belong to, and the region of the world each
// is found under (J97, docs/world-2026/arts/app-fit.md part 1, sections/fit.md part 4). A leaf file:
// it imports types only.
//
// - A region is a heading for finding things. It is never saved, and never printed as the owner of a
//   belief: a card names its people.
// - Peoples, not countries or religions. An id never changes, even when a people gets a full art and
//   becomes a culture (CultureId) too.
// - Nothing shows the region names yet. The pages still group the six cultures by FAMILIES (groups.ts).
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
  { id: 'southseasia', name: { en: 'South and South-East Asia', th: 'เอเชียใต้และเอเชียตะวันออกเฉียงใต้' } },
  { id: 'highasia', name: { en: 'Tibet, Mongolia and Central Asia', th: 'ทิเบต มองโกเลีย และเอเชียกลาง' } },
  { id: 'mideastafrica', name: { en: 'The Middle East and Africa', th: 'ตะวันออกกลางและแอฟริกา' } },
  { id: 'west', name: { en: 'The West', th: 'ตะวันตก' } },
  { id: 'americaspacific', name: { en: 'The Americas and the Pacific', th: 'อเมริกาและแปซิฟิก' } },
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

export interface Origin {
  region: RegionId
  name: Both
  /** Its own name for itself, where a source gives one. */
  native?: string
  /** The cultures in "What to see" that show this people's entries too. A culture always shows its own. */
  withCultures: readonly CultureId[]
}

/** The peoples. A new one is one line here and one id above. */
export const ORIGINS: Record<OriginId, Origin> = {
  chinese: { region: 'east', name: { en: 'Chinese', th: 'จีน' }, native: '中國', withCultures: [] },
  korean: { region: 'east', name: { en: 'Korean', th: 'เกาหลี' }, native: '한국', withCultures: [] },
  japanese: { region: 'east', name: { en: 'Japanese', th: 'ญี่ปุ่น' }, native: '日本', withCultures: [] },
  thai: { region: 'southseasia', name: { en: 'Thai', th: 'ไทย' }, native: 'ไทย', withCultures: [] },
  indian: { region: 'southseasia', name: { en: 'Indian', th: 'อินเดีย' }, native: 'भारत', withCultures: [] },
  burmese: { region: 'southseasia', name: { en: 'Burmese', th: 'พม่า' }, withCultures: [] },
  javanese: { region: 'southseasia', name: { en: 'Javanese', th: 'ชวา' }, withCultures: [] },
  balinese: { region: 'southseasia', name: { en: 'Balinese', th: 'บาหลี' }, withCultures: [] },
  tibetan: { region: 'highasia', name: { en: 'Tibetan', th: 'ทิเบต' }, withCultures: [] },
  mongolian: { region: 'highasia', name: { en: 'Mongolian', th: 'มองโกเลีย' }, withCultures: [] },
  western: { region: 'west', name: { en: 'Western', th: 'ตะวันตก' }, native: 'Western', withCultures: [] },
  lithuanian: { region: 'west', name: { en: 'Lithuanian', th: 'ลิทัวเนีย' }, withCultures: ['western'] },
  latvian: { region: 'west', name: { en: 'Latvian', th: 'ลัตเวีย' }, withCultures: ['western'] },
  'ancient-greek': { region: 'west', name: { en: 'Ancient Greek', th: 'กรีกโบราณ' }, withCultures: ['western'] },
  'medieval-europe': { region: 'west', name: { en: 'Medieval European', th: 'ยุโรปยุคกลาง' }, withCultures: ['western'] },
  maya: { region: 'americaspacific', name: { en: 'Maya', th: 'มายา' }, withCultures: [] },
}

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
