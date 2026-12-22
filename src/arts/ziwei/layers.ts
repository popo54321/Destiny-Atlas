// Zi Wei Dou Shu: birth, ten years and year read together, and the year's own twelve boxes (J84,
// docs/world-2026/core/ziwei-fengshui.md, rules 3 and 4). Facts only; the words are in layerWords.ts.
import { BRANCHES, type Branch, type Stem } from '../../core/ganzhi/index.ts'
import { PALACE_NAMES, palaceOf, type PalaceName, type ZiweiChart } from './chart.ts'
import { huaOf, judgeFlow, type Period } from './flow.ts'
import { mod, type Hua } from './stars.ts'

const B = (b: Branch) => BRANCHES.indexOf(b)

// ---------------------------------------------------------------- where the layers meet

/** Two layers meeting in one area of the birth chart (rule 3, step 2). */
export interface Overlap {
  id: 'doubleLu' | 'doubleJi' | 'jiOnLu' | 'jiOnJi'
  /** The area it is about: for jiOnLu the one that usually comes easily. */
  pos: number
  /** True when the ten years alone bring it, so it holds for all ten and is not news for this year. */
  allTen?: boolean
}

/** The ten-year palace's stem. Childhood years have no ten-year layer of their own. */
export const decadeStem = (c: ZiweiChart, per: Period): Stem | null => (per.decade && !per.decade.childhood ? c.palaces[per.decade.pos].stem : null)

const at = (c: ZiweiChart, stem: Stem, h: Hua) => huaOf(c, stem).find((x) => x.hua === h)!.pos

/** Everything that is true of a year, in the order it is told. */
export function overlaps(c: ZiweiChart, per: Period): Overlap[] {
  const out: Overlap[] = []
  const birth = c.input.yearStem
  const ten = decadeStem(c, per)
  const lu = at(c, per.yearStem, '祿')
  const ji = at(c, per.yearStem, '忌')
  if (ten && at(c, ten, '祿') === lu) out.push({ id: 'doubleLu', pos: lu })
  if (ten && at(c, ten, '忌') === ji) out.push({ id: 'doubleJi', pos: ji })
  for (const stem of ten ? [birth, ten] : [birth]) {
    const easy = at(c, stem, '祿')
    if ((ji === easy || ji === mod(easy + 6)) && !out.some((o) => o.id === 'jiOnLu' && o.pos === easy)) out.push({ id: 'jiOnLu', pos: easy })
  }
  const old = at(c, birth, '忌')
  if (ji === old || (ten && at(c, ten, '忌') === old)) out.push({ id: 'jiOnJi', pos: old, allTen: ji !== old })
  return out
}

/** What the ten years alone do to the birth chart: an old worry again, or a hold on what comes easily. */
export function decadeOverlaps(c: ZiweiChart, stem: Stem): Overlap[] {
  const ji = at(c, stem, '忌')
  const easy = at(c, c.input.yearStem, '祿')
  const old = at(c, c.input.yearStem, '忌')
  return [...(ji === easy || ji === mod(easy + 6) ? [{ id: 'jiOnLu' as const, pos: easy }] : []), ...(ji === old ? [{ id: 'jiOnJi' as const, pos: old }] : [])]
}

// ---------------------------------------------------------------- one word for the year

export type Rating = 'good' | 'hard'
export type YearWord = 'great' | 'good' | 'better' | 'fair' | 'even' | 'little' | 'careful' | 'help'

/** The eight-line table of ziwei.my: birth, ten years, year. */
const WORD: Record<string, { word: YearWord; term: string }> = {
  'good good good': { word: 'great', term: '大吉' },
  'good good hard': { word: 'even', term: '平運' },
  'good hard good': { word: 'fair', term: '小吉' },
  'good hard hard': { word: 'careful', term: '凶' },
  'hard good good': { word: 'better', term: '吉' },
  'hard good hard': { word: 'little', term: '小凶' },
  'hard hard good': { word: 'even', term: '平運' },
  'hard hard hard': { word: 'help', term: '大凶' },
}

/** The table's names for a hard year are "ill luck" and worse. They are never shown. */
export const kindTerm = (term: string): boolean => !term.includes('凶')

export interface YearVerdict {
  birth: Rating
  /** Null in childhood, when the birth rating stands in for it. */
  ten: Rating | null
  year: Rating
  word: YearWord
  term: string
}

/**
 * Each layer judged by its own palace and stem, as a month or a day is. A layer that comes out even
 * takes the rating of the layer above it, and an even birth counts as good (the app's own rule).
 */
export function judgeYear(c: ZiweiChart, per: Period): YearVerdict {
  const rate = (pos: number, stem: Stem, above: Rating): Rating => {
    const n = judgeFlow(c, pos, stem).score
    return n > 0 ? 'good' : n < 0 ? 'hard' : above
  }
  const birth = rate(c.ming, c.input.yearStem, 'good')
  const stem = decadeStem(c, per)
  const ten = stem ? rate(per.decade!.pos, stem, birth) : null
  const year = rate(per.year, per.yearStem, ten ?? birth)
  const line = WORD[`${birth} ${ten ?? birth} ${year}`]
  // Three good layers are nearly half of all years. "Push ahead" is kept for a year that is plainly good in
  // itself (the 2 points that make a good month or day), so no word covers more than about four years in ten.
  const plainly = judgeFlow(c, per.year, per.yearStem).feel === 'good'
  return { birth, ten, year, ...line, word: line.word === 'great' && !plainly ? 'good' : line.word }
}

/** The year's word on the three-step scale the rest of the app uses. */
export const wordTone = (w: YearWord): 'good' | 'mixed' | 'hard' => (w === 'great' || w === 'good' || w === 'better' || w === 'fair' ? 'good' : w === 'even' ? 'mixed' : 'hard')

/** 紫微斗數全書, 論行限分南北斗: the stars that work in the first half of a period, and in the second. */
const NORTH = new Set(['廉貞', '武曲', '貪狼', '巨門', '破軍', '祿存', '文曲', '左輔', '右弼', '擎羊', '陀羅'])
const SOUTH = new Set(['天機', '天同', '天府', '天相', '天梁', '七殺', '火星', '鈴星'])
const BOTH = new Set(['紫微', '太陽', '太陰', '文昌'])

/** Which half of a ten-year stretch, or of a small-limit (小限) year, comes first; null when the palace holds stars of both sides or none. */
export function halfOf(c: ZiweiChart, pos: number): 'first' | 'second' | null {
  const names = c.palaces[pos].stars.map((s) => s.name)
  const n = names.some((x) => NORTH.has(x))
  const s = names.some((x) => SOUTH.has(x))
  if (names.some((x) => BOTH.has(x)) || n === s) return null
  return n ? 'first' : 'second'
}

// ---------------------------------------------------------------- the year's own twelve boxes

/** The year's own box for an area: its Life box is the year's branch, and the rest run anticlockwise. */
export const yearBox = (per: Period, name: PalaceName): number => mod(per.year - PALACE_NAMES.indexOf(name))

export type MovingStar = '流祿' | '流羊' | '流陀' | '流魁' | '流鉞' | '流昌' | '流曲' | '流馬' | '流鸞' | '流喜' | '龍德' | '天德' | '小耗'

/** 流祿, 流羊, 流陀, 流魁, 流鉞, 流昌, 流曲 by the year's stem. */
const BY_STEM: Record<Stem, string> = {
  甲: '寅卯丑丑未巳酉', 乙: '卯辰寅子申午申', 丙: '巳午辰亥酉申午', 丁: '午未巳亥酉酉巳', 戊: '巳午辰丑未申午',
  己: '午未巳子申酉巳', 庚: '申酉未丑未亥卯', 辛: '酉戌申午寅子寅', 壬: '亥子戌卯巳寅子', 癸: '子丑亥卯巳卯亥',
}
const STEM_STARS: MovingStar[] = ['流祿', '流羊', '流陀', '流魁', '流鉞', '流昌', '流曲']
const HORSE: Branch[] = ['寅', '亥', '申', '巳'] // 申子辰, 巳酉丑, 寅午戌, 亥卯未

/** Where the year's moving stars fall, as places on the board. */
export function movingStars(yearStem: Stem, yearBranch: Branch): Record<MovingStar, number> {
  const y = B(yearBranch)
  const row = BY_STEM[yearStem]
  const luan = mod(3 - y)
  return {
    ...(Object.fromEntries(STEM_STARS.map((s, i) => [s, B(row[i] as Branch)])) as Record<MovingStar, number>),
    流馬: B(HORSE[y % 4]),
    流鸞: luan,
    流喜: mod(luan + 6),
    // The 歲前 round, the three that help or cost a little. They keep the same distance from the year's
    // branch, so they stand in the same yearly box every year and are only read against the birth boxes.
    小耗: mod(y + 5),
    龍德: mod(y + 7),
    天德: mod(y + 9),
  }
}

export type AreaFact =
  | 'lu' | 'luNear' | 'power' | 'fame' | 'helpers' | 'income' | 'senior' | 'study' | 'trip' | 'romance' | 'party'
  | 'ji' | 'jiNear' | 'rough' | 'sharp' | 'delay' | 'rest'
export type AreaMark = 'good' | 'fairly' | 'mixed' | 'slow' | 'care' | 'quiet'

export interface YearArea {
  name: PalaceName
  /** Place on the board of the year's own box. */
  pos: number
  mark: AreaMark
  good: AreaFact[]
  bad: AreaFact[]
}

/** What a moving star says of an area; undefined when it has nothing to say there. */
function movingFact(s: MovingStar, name: PalaceName): AreaFact | undefined {
  // Money, favours, trips and exams say nothing about health.
  if (name === '疾厄' && s !== '流羊') return undefined
  if (s === '流祿') return 'income'
  if (s === '流羊') return 'sharp'
  if (s === '流陀') return 'delay'
  if (s === '流魁' || s === '流鉞') return 'senior'
  if (s === '流馬') return 'trip'
  if (s === '流昌' || s === '流曲') return name === '官祿' || name === '父母' || name === '子女' ? 'study' : undefined
  if (s === '流鸞' || s === '流喜') return name === '夫妻' ? 'romance' : name === '田宅' || name === '子女' || name === '福德' ? 'party' : undefined
  return undefined
}

/**
 * One area in one year: the year's own box, judged like any other period, and the birth box of the same
 * name when the year's gain or snag lands on it, so that this never contradicts what the year says of
 * that area. The moving stars add words but no points.
 */
export function yearArea(c: ZiweiChart, per: Period, name: PalaceName): YearArea {
  const pos = yearBox(per, name)
  const natal = palaceOf(c, name).pos
  const v = judgeFlow(c, pos, per.yearStem)
  const why = v.why.filter((r) => r.kind !== 'ji-ming')
  const has = (k: (typeof why)[number]['kind']) => why.some((r) => r.kind === k)
  const luHome = at(c, per.yearStem, '祿') === natal
  const jiHome = at(c, per.yearStem, '忌') === natal
  let n = v.score + (v.why.length > why.length ? 2 : 0)
  if (luHome) n = Math.max(n + 2, -1)
  if (jiHome) n = Math.min(n - 2, 1)
  const stars = movingStars(per.yearStem, per.yearBranch)
  const moving = (Object.keys(stars) as MovingStar[]).filter((s) => stars[s] === pos).flatMap((s) => movingFact(s, name) ?? [])
  const isBad = (f: AreaFact) => f === 'sharp' || f === 'delay'
  const uniq = (xs: (AreaFact | false)[]) => [...new Set(xs.filter((x): x is AreaFact => !!x))]
  const health = name === '疾厄'
  const good = uniq([
    (luHome || has('lu-in')) && 'lu',
    ...moving.filter((f) => !isBad(f)),
    !health && why.some((r) => r.kind === 'hua-in' && r.hua === '權') && 'power',
    !health && why.some((r) => r.kind === 'hua-in' && r.hua === '科') && 'fame',
    has('lucky') && 'helpers',
    has('lu-near') && 'luNear',
  ])
  const strain = uniq([(jiHome || has('ji-in')) && 'ji', ...moving.filter(isBad), has('harsh') && 'rough', has('ji-near') && 'jiNear'])
  // Health gets one line on rest, never a warning that could sound like an illness.
  const bad: AreaFact[] = health && strain.length ? ['rest'] : strain
  const mark: AreaMark = n >= 2 ? 'good' : n <= -2 ? 'care' : good.length && bad.length ? 'mixed' : good.length ? 'fairly' : bad.length ? 'slow' : 'quiet'
  return { name, pos, mark, good, bad }
}

/** All the areas of a year but the person's own, which the year's one word already covers. */
export const yearAreas = (c: ZiweiChart, per: Period): YearArea[] => PALACE_NAMES.filter((n) => n !== '命宮').map((n) => yearArea(c, per, n))
