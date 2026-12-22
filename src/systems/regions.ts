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
  burmese: { region: 'southseasia', name: { en: 'Burmese', th: 'พม่า' }, withCultures: [] },
  javanese: { region: 'southseasia', name: { en: 'Javanese', th: 'ชวา' }, withCultures: [] },
  balinese: { region: 'southseasia', name: { en: 'Balinese', th: 'บาหลี' }, withCultures: [] },
  tibetan: { region: 'highasia', name: { en: 'Tibetan', th: 'ทิเบต' }, withCultures: [] },
  mongolian: { region: 'highasia', name: { en: 'Mongolian', th: 'มองโกเลีย' }, withCultures: [] },
  lithuanian: { region: 'west', name: { en: 'Lithuanian', th: 'ลิทัวเนีย' }, withCultures: ['western'] },
  latvian: { region: 'west', name: { en: 'Latvian', th: 'ลัตเวีย' }, withCultures: ['western'] },
  'ancient-greek': { region: 'west', name: { en: 'Ancient Greek', th: 'กรีกโบราณ' }, withCultures: ['western'] },
  'medieval-europe': { region: 'west', name: { en: 'Medieval European', th: 'ยุโรปยุคกลาง' }, withCultures: ['western'] },
  turkish: { region: 'mideastafrica', name: { en: 'Turkish', th: 'ตุรกี' }, withCultures: [] },
  greek: { region: 'west', name: { en: 'Greek', th: 'กรีก' }, withCultures: ['western'] },
  iranian: { region: 'mideastafrica', name: { en: 'Iranian', th: 'อิหร่าน' }, withCultures: [] },
  maya: { region: 'americaspacific', name: { en: 'Maya', th: 'มายา' }, withCultures: [] },
}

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
