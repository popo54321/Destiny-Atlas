// Plain words for the ten-year periods (luck pillars) and the years inside them,
// so the chart's luck section reads without any Bazi terms. The technical
// reasons stay available under "Details".
import type { FlowAssessment } from './flow.ts'
import type { PillarKey } from './pillars.ts'
import type { StrengthResult } from './strength.ts'
import type { Element, TenGod } from '../../core/ganzhi/index.ts'
import type { Lang } from '../../i18n/lang.ts'
import { thaiYear } from '../../i18n/thai.ts'
import { BAZI_WORDS } from './words.ts'

type Tone = 'good' | 'bad' | null

/** What a year or period does to the chart, in kinds that plain words can carry. */
type EventKind = 'shake' | 'change' | 'friction' | 'hurt' | 'break' | 'disagree' | 'self' | 'repeat' | 'help'

interface PlainEvent {
  kind: EventKind
  areas: PillarKey[]
}

export interface PlainFacts {
  stemGod: TenGod
  branchGod: TenGod
  stemTone: Tone
  branchTone: Tone
  events: PlainEvent[]
  /** A clash that a combination takes the edge off. */
  settles: boolean
  /** A year that clashes with the ten years around it, or has the same pillar. */
  turns: boolean
  repeats: boolean
  behind?: FlowAssessment['behind']
}

const KIND_OF: Record<string, EventKind> = {
  'fan-yin': 'shake',
  clash: 'change',
  punishment: 'friction',
  'full-punishment': 'friction',
  harm: 'hurt',
  destruction: 'break',
  'stem-clash': 'disagree',
  'self-punishment': 'self',
  'fu-yin': 'repeat',
}

/** Most serious first, help last. */
const ORDER: EventKind[] = ['shake', 'change', 'friction', 'hurt', 'break', 'disagree', 'self', 'repeat', 'help']
const AREA_ORDER: PillarKey[] = ['day', 'month', 'year', 'hour']

export function plainFacts(f: FlowAssessment, s: StrengthResult): PlainFacts {
  const tone = (el: Element): Tone => (s.favourable.includes(el) ? 'good' : s.unfavourable.includes(el) ? 'bad' : null)
  const byKind = new Map<EventKind, Set<PillarKey>>()
  const shaken = new Set(f.relations.filter((r) => r.type === 'fan-yin').flatMap((r) => r.with))
  for (const r of f.relations) {
    const kind = KIND_OF[r.type] ?? (r.tone === 'harmony' && (r.type === 'six-combine' || !s.unfavourable.includes(r.note as Element)) ? 'help' : undefined)
    if (!kind) continue
    // A full stem-and-branch clash already says it all for that pillar.
    const areas = (r.with as PillarKey[]).filter((k) => kind === 'shake' || !(shaken.has(k) && (kind === 'change' || kind === 'disagree')))
    if (!areas.length) continue
    const set = byKind.get(kind) ?? new Set<PillarKey>()
    areas.forEach((k) => set.add(k))
    byKind.set(kind, set)
  }
  const events = ORDER.filter((k) => byKind.has(k)).map((kind) => ({ kind, areas: AREA_ORDER.filter((a) => byKind.get(kind)!.has(a)) }))
  return { stemGod: f.stemTenGod, branchGod: f.branchTenGod, stemTone: tone(f.stemElement), branchTone: tone(f.branchElement), events, settles: !!f.eased?.length, turns: !!f.turns, repeats: !!f.repeats, behind: f.behind }
}

export interface PlainLuckWords {
  /** A ten god as one or two everyday words, for the luck strip. */
  godShort: Record<TenGod, string>
  /** A twelve-stage name as the feel of a ten-year period. */
  phase: Record<string, string>
  area: Record<PillarKey, string>
  /** One year in plain words. */
  year: (f: PlainFacts) => string
  /** One ten-year period in plain words. */
  period: (f: PlainFacts, o: { from: number; to: number; mid: number }) => string
  /** What to watch and where help comes from, without the theme: used for one day on the calendar. */
  events: (f: PlainFacts) => string
}

const list = (xs: string[], and: string) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} ${and} ${xs[xs.length - 1]}`)
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1)

const EN_AREA: Record<PillarKey, string> = { year: 'family', month: 'work', day: 'home life', hour: 'future plans' }

type Bad = Exclude<EventKind, 'help' | 'self'>
const EN_BAD: Record<Bad, string> = {
  shake: 'a big upheaval',
  change: 'changes',
  friction: 'arguments or red tape',
  hurt: 'hurt feelings',
  break: 'setbacks',
  disagree: 'disagreements',
  repeat: 'old issues coming back',
}

/** Why a year or month is better or harder than its own two halves say: the ten years, or the year, behind it. */
export const BEHIND: Record<'en' | 'th', (b: NonNullable<PlainFacts['behind']>) => string> = {
  en: (b) => `${b.what === 'ten' ? 'The ten years around it' : 'The year as a whole'} ${b.good ? (b.what === 'ten' ? 'help' : 'helps') : `${b.what === 'ten' ? 'are' : 'is'} harder, so go step by step`}.`,
  th: (b) => `${b.what === 'ten' ? 'ช่วงสิบปีนี้' : 'ทั้งปีนี้'}${b.good ? 'ช่วยหนุนอยู่ด้วย' : 'ไม่ค่อยเอื้อ ค่อยๆ ทำไปทีละขั้น'}`,
}

/** The year's troubles grouped by area of life, then where help comes from. */
function byArea(f: PlainFacts): { bad: { area: PillarKey; kinds: Bad[] }[]; help: PillarKey[]; self: boolean } {
  const bad = AREA_ORDER.map((area) => ({ area, kinds: f.events.filter((e) => e.kind !== 'help' && e.kind !== 'self' && e.areas.includes(area)).map((e) => e.kind as Bad) })).filter((x) => x.kinds.length)
  return { bad: bad.slice(0, 3), help: f.events.find((e) => e.kind === 'help')?.areas ?? [], self: f.events.some((e) => e.kind === 'self') }
}

function enEvents(f: PlainFacts): string {
  const g = byArea(f)
  const out: string[] = []
  if (g.bad.length) out.push(`Take care with ${list(g.bad.map((b) => `${EN_AREA[b.area]} (${b.kinds.map((k) => EN_BAD[k]).join(', ')})`), 'and')}.`)
  if (f.behind && !f.turns) out.push(BEHIND.en(f.behind))
  if (f.settles) out.push('The change settles down in time.')
  if (f.turns) out.push('Plans may change direction this year.')
  if (f.repeats) out.push('This year repeats the theme of these ten years, so old matters may come up again.')
  if (g.self) out.push('Try not to be too hard on yourself.')
  if (g.help.length) out.push(`Help comes through ${list(g.help.map((k) => EN_AREA[k]), 'and')}.`)
  return out.join(' ')
}

const enTone = (t: Tone) => (t === 'good' ? ', and it goes your way' : t === 'bad' ? ', and it needs care' : '')
const enBoth = (t: Tone) => (t === 'good' ? 'Both halves go your way.' : 'Both halves need care.')

/** "First … Second …", saying the shared tone once when both halves agree. */
function enHalves(a: string, b: string, ta: Tone, tb: Tone, first: string, second: string): string {
  if (ta && ta === tb) return `${first}: ${a}. ${second}: ${b}. ${enBoth(ta)}`
  return `${first}: ${a}${enTone(ta)}. ${second}: ${b}${enTone(tb)}.`
}

const EN: PlainLuckWords = {
  godShort: {
    比肩: 'friends', 劫财: 'rivals', 食神: 'talent', 伤官: 'new ideas', 偏财: 'opportunity',
    正财: 'steady money', 七杀: 'pressure', 正官: 'position', 偏印: 'special skills', 正印: 'support',
  },
  phase: {
    长生: 'a fresh start', 沐浴: 'trying things out', 冠带: 'getting ready', 临官: 'standing firm', 帝旺: 'at full strength',
    衰: 'slowing down', 病: 'low energy', 死: 'standing still', 墓: 'saving up', 绝: 'cutting loose', 胎: 'new seeds', 养: 'quiet growth',
  },
  area: EN_AREA,
  events: enEvents,
  year: (f) => {
    const theme = BAZI_WORDS.en.rolePlain
    const a = theme[f.stemGod].theme
    const b = theme[f.branchGod].theme
    const head = a === b ? `All year: ${a}${enTone(f.stemTone ?? f.branchTone)}.` : enHalves(a, b, f.stemTone, f.branchTone, 'First half', 'Second half')
    return [head, enEvents(f)].filter(Boolean).join(' ')
  },
  period: (f, o) => {
    const theme = BAZI_WORDS.en.rolePlain
    const a = theme[f.stemGod].theme
    const b = theme[f.branchGod].theme
    const head = a === b ? `${o.from} to ${o.to}: ${a}${enTone(f.stemTone ?? f.branchTone)}.` : enHalves(a, b, f.stemTone, f.branchTone, `${o.from} to ${o.mid - 1}`, `${o.mid} to ${o.to}`)
    return [cap(head), enEvents(f)].filter(Boolean).join(' ')
  },
}

const TH_AREA: Record<PillarKey, string> = { year: 'ครอบครัวและผู้ใหญ่', month: 'งาน', day: 'บ้านและชีวิตคู่', hour: 'ลูกและแผนข้างหน้า' }

const TH_BAD: Record<Bad, string> = {
  shake: 'อาจเปลี่ยนแปลงครั้งใหญ่',
  change: 'อาจเปลี่ยนแปลง',
  friction: 'อาจเถียงกันหรือติดเรื่องเอกสาร',
  hurt: 'อาจน้อยใจกัน',
  break: 'แผนอาจสะดุด',
  disagree: 'อาจเห็นไม่ตรงกัน',
  repeat: 'เรื่องเก่าอาจกลับมา',
}

const thList = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(' ')} และ${xs[xs.length - 1]}`)

function thEvents(f: PlainFacts): string {
  const g = byArea(f)
  const out: string[] = []
  if (g.bad.length) out.push(`ระวัง${thList(g.bad.map((b) => `เรื่อง${TH_AREA[b.area]} (${b.kinds.map((k) => TH_BAD[k]).join(' ')})`))}`)
  if (f.behind && !f.turns) out.push(BEHIND.th(f.behind))
  if (f.settles) out.push('เรื่องที่เปลี่ยนจะค่อยๆ ลงตัว')
  if (f.turns) out.push('ปีนี้แผนอาจเปลี่ยนกลางทาง')
  if (f.repeats) out.push('ปีนี้เด่นเรื่องเดียวกับช่วงสิบปีนี้ เรื่องเก่าจึงอาจกลับมาอีก')
  if (g.self) out.push('อย่ากดดันตัวเองมากไป')
  if (g.help.length) out.push(`มีคนช่วยเรื่อง${thList(g.help.map((k) => TH_AREA[k]))}`)
  return out.join(' ')
}

const thTone = (t: Tone) => (t === 'good' ? ' และไปได้ดี' : t === 'bad' ? ' แต่ต้องเหนื่อยกว่าปกติ' : '')
const thBoth = (t: Tone) => (t === 'good' ? 'ทั้งสองช่วงไปได้ดี' : 'ทั้งสองช่วงต้องเหนื่อยกว่าปกติ')

function thHalves(a: string, b: string, ta: Tone, tb: Tone, first: string, second: string): string {
  if (ta && ta === tb) return `${first}เด่นเรื่อง${a} ${second}เด่นเรื่อง${b} ${thBoth(ta)}`
  return `${first}เด่นเรื่อง${a}${thTone(ta)} ${second}เด่นเรื่อง${b}${thTone(tb)}`
}

const TH: PlainLuckWords = {
  godShort: {
    比肩: 'เพื่อน', 劫财: 'คู่แข่ง', 食神: 'ฝีมือ', 伤官: 'ไอเดียใหม่', 偏财: 'โอกาส',
    正财: 'เงินประจำ', 七杀: 'แรงกดดัน', 正官: 'ตำแหน่ง', 偏印: 'ความรู้เฉพาะ', 正印: 'คนช่วย',
  },
  phase: {
    长生: 'เริ่มต้นใหม่', 沐浴: 'ลองผิดลองถูก', 冠带: 'เตรียมพร้อม', 临官: 'ยืนได้มั่น', 帝旺: 'แรงเต็มที่',
    衰: 'เริ่มผ่อนลง', 病: 'แรงน้อย', 死: 'นิ่ง', 墓: 'เก็บสะสม', 绝: 'ตัดของเก่า', 胎: 'เริ่มก่อตัว', 养: 'ค่อยๆ โต',
  },
  area: TH_AREA,
  events: thEvents,
  year: (f) => {
    const theme = BAZI_WORDS.th.rolePlain
    const a = theme[f.stemGod].theme
    const b = theme[f.branchGod].theme
    const head = a === b ? `ทั้งปีเด่นเรื่อง${a}${thTone(f.stemTone ?? f.branchTone)}` : thHalves(a, b, f.stemTone, f.branchTone, 'ครึ่งปีแรก', 'ครึ่งปีหลัง')
    return [head, thEvents(f)].filter(Boolean).join(' ')
  },
  period: (f, o) => {
    const theme = BAZI_WORDS.th.rolePlain
    const a = theme[f.stemGod].theme
    const b = theme[f.branchGod].theme
    const head = a === b ? `ปี ${thaiYear(o.from)} ถึง ${thaiYear(o.to)} เด่นเรื่อง${a}${thTone(f.stemTone ?? f.branchTone)}` : thHalves(a, b, f.stemTone, f.branchTone, `ปี ${thaiYear(o.from)} ถึง ${thaiYear(o.mid - 1)} `, `ส่วนปี ${thaiYear(o.mid)} ถึง ${thaiYear(o.to)} `)
    return [head, thEvents(f)].filter(Boolean).join(' ')
  },
}

export const PLAIN_LUCK: Record<Lang, PlainLuckWords> = { en: EN, th: TH } as Record<Lang, PlainLuckWords>
