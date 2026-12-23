// The arts grouped by where they came from, so arts of one tradition are read
// together on one page. This file is the one place the groups are defined.
import { useEffect, useState } from 'react'
import { SYSTEMS } from './systems.ts'
import { ART_BASE, ORDER } from '../arts/base.ts'
import type { ArtId, CultureId } from '../arts/ids.ts'
import { getLang, type Lang, type Tr } from '../i18n/lang.ts'
import { GROUPS_TH } from './groups.th.ts'
import { KEYS, read, write, type StorageKey } from '../core/store/index.ts'

export type GroupId = CultureId

/** A culture's arts, in the registry's culture order. */
const artsOf = (g: GroupId): ArtId[] => ORDER.culture.filter((id) => ART_BASE[id].culture === g)

export interface GroupInfo {
  id: GroupId
  name: string
  native: string
  /** Arts in reading order, from the registry; the Calendar tab uses the same order. */
  arts: ArtId[]
  /** Where the group came from, in plain English. */
  origin: string
}

export const GROUPS: GroupInfo[] = [
  {
    id: 'chinese',
    name: 'Chinese',
    native: '中國',
    arts: artsOf('chinese'),
    origin:
      'Bazi, Zi Wei Dou Shu and Feng shui all grew from the same Chinese roots: yin and yang, the five elements, the Chinese calendar and the I Ching, the old Book of Changes. Bazi weighs the elements of the moment you were born, Zi Wei places stars in twelve areas of life, and Feng shui looks at your directions and your home. Masters have long used them side by side.',
  },
  {
    id: 'japanese',
    name: 'Japanese',
    native: '日本',
    arts: artsOf('japanese'),
    origin:
      'Nine Star Ki (九星気学) came to Japan with a Chinese calendar that gives each year, month and day one of nine stars. It was set in its modern form by Sonoda Shinjirō in the 1920s. It shares its nine stars with Chinese Feng shui but reads them for character, timing and lucky directions of travel.',
  },
  {
    id: 'korean',
    name: 'Korean',
    native: '한국',
    arts: artsOf('korean'),
    origin:
      'Saju (사주팔자, "four pillars, eight characters") is the Korean way of reading Chinese Bazi. It starts from the same eight characters, taken from your birth year, month, day and hour, but has rules of its own. It cares more about whether a chart is too hot or too cold, and it warns of three careful years that come round every twelve (삼재).',
  },
  {
    id: 'thai',
    name: 'Thai',
    native: 'ไทย',
    arts: artsOf('thai'),
    origin:
      'Thai astrology (โหราศาสตร์ไทย) came from India through the Khmer and Mon courts and was reshaped by Thai court astrologers. It measures the signs as India does and adds Thai rules of its own: lucky colours from the weekday you were born (ทักษา), and life chapters counted from that day (มหาทักษา).',
  },
  {
    id: 'indian',
    name: 'Indian',
    native: 'भारत',
    arts: artsOf('indian'),
    origin:
      'Indian astrology (ज्योतिष, Jyotish, often called Vedic astrology in English, "science of light") is one of six studies that go with the Vedas, India’s oldest scriptures. It measures the planets against the stars, gives the Moon and the 27 star groups it passes through (nakshatra) pride of place, and divides life into chapters ruled by planets (dasha). Thai astrology is its close cousin.',
  },
  {
    id: 'western',
    name: 'Western',
    native: 'Western',
    arts: artsOf('western'),
    origin:
      'Western astrology and numerology both come down from the ancient Greek world: Babylonian sky-watching met Greek geometry in Alexandria, and Pythagoras taught that numbers hold the pattern of things. Modern numerology was shaped in the early 20th century, and Cheiro linked each number to a planet, so the two are often read together.',
  },
  {
    id: 'burmese',
    name: 'Burmese',
    native: 'မြန်မာ',
    arts: artsOf('burmese'),
    origin:
      'Mahabote (မဟာဘုတ်) is a Buddhist Burmese way of reading a birthday from the day of the week and the Burmese year. Tradition credits Jivaka, the Buddha’s physician, but nobody has shown how old it is. The good and slow days come from the Burmese calendar.',
  },
  {
    id: 'tibetan',
    name: 'Tibetan',
    native: 'བོད',
    arts: artsOf('tibetan'),
    origin:
      'The art of the five elements (འབྱུང་རྩིས) belongs to the Tibetan people and is also used in Bhutan and Mongolia. The elements and the twelve animals came from China and the star calendar from India, and Tibetans joined them with older practices of their own.',
  },
  {
    id: 'javabali',
    name: 'Java and Bali',
    native: 'weton · dewasa',
    arts: artsOf('javabali'),
    origin:
      'In Java and in Bali each day has two names, one from the seven-day week and one from a five-day market week, and the pair comes back every 35 days. The two islands share the count and read it in their own ways, from sunset in Java and from sunrise in Bali. In Bali it is part of Hindu life.',
  },
]

export type FamilyId = 'east' | 'south' | 'west' | 'burmese' | 'tibetan' | 'javabali'

/**
 * The families the cultures belong to: the Chinese family, the Indian family, the West, and one for each later culture. A
 * later culture gets a family of its own, never a place in one of these: someone who chose "Indian and
 * Thai" would otherwise find their Readings page changed. (J99 lists the cultures by region instead.)
 */
export interface FamilyInfo {
  id: FamilyId
  name: Tr
  native: string
  /** Cultures in reading order. */
  groups: GroupId[]
  origin: Tr
}

export const FAMILIES: FamilyInfo[] = [
  {
    id: 'east',
    name: { en: 'East Asian', th: 'เอเชียตะวันออก' },
    native: '中 · 한 · 日',
    groups: ['chinese', 'korean', 'japanese'],
    origin: {
      en: 'Chinese, Korean and Japanese astrology share one root: yin and yang, the five elements and the Chinese calendar. Korea’s Saju and Japan’s Nine Star Ki took Chinese methods and added rules of their own.',
      th: 'โหราศาสตร์จีน เกาหลี และญี่ปุ่นมีรากเดียวกัน คือหยินหยาง ธาตุทั้งห้า และปฏิทินจีน ซาจูของเกาหลีและเก้าดาวของญี่ปุ่นรับวิธีของจีนไปแล้วเพิ่มกฎของตัวเอง',
    },
  },
  {
    id: 'south',
    name: { en: 'Indian and Thai', th: 'อินเดียและไทย' },
    native: 'भा · ไทย',
    groups: ['indian', 'thai'],
    origin: {
      en: 'Thai astrology came from India through the Khmer and Mon courts. Both measure the planets against the stars and watch the Moon closely. Thai astrologers added the weekday of birth, which gives your lucky colours and your life chapters.',
      th: 'โหราศาสตร์ไทยรับมาจากอินเดียผ่านราชสำนักเขมรและมอญ ทั้งสองตำราวัดตำแหน่งดาวเทียบกับดาวฤกษ์ และให้ความสำคัญกับดวงจันทร์ โหรไทยเพิ่มเรื่องวันเกิดในสัปดาห์ ซึ่งใช้ดูสีมงคล (ทักษา) และช่วงชีวิต (มหาทักษา)',
    },
  },
  {
    id: 'west',
    name: { en: 'Western', th: 'ตะวันตก' },
    native: '☉ · 1–9',
    groups: ['western'],
    origin: {
      en: 'Western astrology and numerology both come down from the Greek world of Alexandria.',
      th: 'โหราศาสตร์ตะวันตกและเลขศาสตร์สืบมาจากโลกกรีกที่เมืองอเล็กซานเดรีย',
    },
  },
  {
    id: 'burmese',
    name: { en: 'Burmese', th: 'พม่า' },
    native: 'မြန်မာ',
    groups: ['burmese'],
    origin: {
      en: 'Mahabote reads a birthday from the day of the week and the Burmese year. Burma and Thailand share the weekday planets and some pairs of birth days, and each counts in its own way.',
      th: 'มหาภูติดูดวงจากวันในสัปดาห์ที่เกิดกับปีเกิดแบบพม่า พม่ากับไทยใช้ดาวประจำวันเกิดและคู่วันเกิดบางคู่เหมือนกัน แต่ต่างมีวิธีนับของตัวเอง',
    },
  },
  {
    id: 'tibetan',
    name: { en: 'Tibetan', th: 'ทิเบต' },
    native: 'བོད',
    groups: ['tibetan'],
    origin: {
      en: 'Tibetan elements compare your birth year with each new year. The elements came from China and the star calendar from India, and Tibet made something different from both.',
      th: 'ธาตุแบบทิเบตเอาปีเกิดมาเทียบกับแต่ละปี ธาตุมาจากจีน ปฏิทินดวงดาวมาจากอินเดีย แล้วทิเบตพัฒนาจนต่างจากทั้งสองแห่ง',
    },
  },
  {
    id: 'javabali',
    name: { en: 'Java and Bali', th: 'ชวาและบาหลี' },
    native: 'weton · dewasa',
    groups: ['javabali'],
    origin: {
      en: 'In Java and in Bali each day has two names, one from the seven-day week and one from a five-day market week, and the pair comes back every 35 days. The two islands share the count and read it in their own ways, from sunset in Java and from sunrise in Bali. In Bali it is part of Hindu life.',
      th: 'ที่ชวาและบาหลี แต่ละวันมีสองชื่อ มาจากสัปดาห์ 7 วันและสัปดาห์ตลาดนัด 5 วัน คู่เดิมเวียนมาทุก 35 วัน สองเกาะนับรอบเดียวกันแต่อ่านคนละแบบ ชวาเริ่มวันตอนพระอาทิตย์ตก บาหลีเริ่มตอนพระอาทิตย์ขึ้น ที่บาหลีเป็นส่วนหนึ่งของชีวิตชาวฮินดู',
    },
  },
]

export const familyInfo = (id: FamilyId): FamilyInfo => FAMILIES.find((f) => f.id === id)!
/** The family a culture belongs to. */
export const familyOf = (g: GroupId): FamilyInfo => FAMILIES.find((f) => f.groups.includes(g))!
/** Every art of a family, culture by culture. */
export const familyArts = (f: FamilyInfo): ArtId[] => f.groups.flatMap((g) => GROUPS.find((x) => x.id === g)!.arts)

export const groupInfo = (id: GroupId): GroupInfo => GROUPS.find((g) => g.id === id)!

/** A culture's name and origin in the reader's language (the id, native name and arts stay the same). */
export const groupText = (g: GroupInfo, lang: Lang = getLang()): GroupInfo => {
  if (lang !== 'th') return g
  const t = GROUPS_TH[g.id]
  return { ...g, name: t.name, origin: t.origin }
}

/** The group an art belongs to. */
export function groupOfArt(id: ArtId): GroupId {
  return GROUPS.find((g) => g.arts.includes(id))!.id
}

/** Every ready art is in exactly one group (checked by the tests). */
export const ALL_GROUPED: ArtId[] = GROUPS.flatMap((g) => g.arts)
export const readyArts = (g: GroupInfo) => g.arts.filter((a) => SYSTEMS.find((s) => s.id === a)?.ready)

export interface GroupChoice {
  group: GroupId | null
  /** An art to open and scroll to once (from an old saved choice or the All systems page). */
  focus: ArtId | null
}

const isGroup = (v: string | null | undefined): v is GroupId => GROUPS.some((g) => g.id === v)

/** Reads the saved choice. An old saved art id still works: it opens that art's group at that art. */
/** The app's own storage (with the test version's prefix, see core/store/storage.ts); tests pass a stand-in. */
const APP_STORE = { getItem: (k: StorageKey) => read(k), setItem: (k: StorageKey, v: string) => write(k, v) }

export function loadGroupChoice(store: { getItem(key: StorageKey): string | null } | undefined = APP_STORE): GroupChoice {
  const v = store?.getItem(KEYS.group)
  if (v === 'all') return { group: null, focus: null }
  if (isGroup(v)) return { group: v, focus: null }
  // The older saved choice: a single art id.
  const old = store?.getItem(KEYS.system)
  const art = SYSTEMS.find((s) => s.id === old && s.ready)
  if (art) return { group: groupOfArt(art.id), focus: art.id }
  return { group: null, focus: null }
}

/** Saves a group to open next time the Readings tab opens (used by the culture buttons on the home page). */
export function saveGroupChoice(group: GroupId | null, store: { setItem(key: StorageKey, value: string): void } | undefined = APP_STORE): void {
  try {
    store?.setItem(KEYS.group, group ?? 'all')
  } catch {
    /* storage blocked */
  }
}

export function useGroupChoice(): [GroupChoice, (g: GroupId | null, focus?: ArtId | null) => void, () => void] {
  const [c, set] = useState<GroupChoice>(() => loadGroupChoice())
  useEffect(() => {
    write(KEYS.group, c.group ?? 'all')
  }, [c.group])
  const choose = (group: GroupId | null, focus: ArtId | null = null) => set({ group, focus })
  const clearFocus = () => set((x) => (x.focus ? { ...x, focus: null } : x))
  return [c, choose, clearFocus]
}

