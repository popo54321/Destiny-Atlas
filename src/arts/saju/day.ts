// The first two parts of the Korean reading (ROADMAP J87): the birth day's portrait, then the marker
// stars told both ways, strongest first. The words are in dayWords.ts and portraits.ts.
import { pick, type Lang } from '../../i18n/lang.ts'
import type { ReadingSection } from '../../reading/types.ts'
import { STEM_INFO } from '../../core/ganzhi/index.ts'
import { BRANCH_KO, STEM_KO, charKo, gzKo, mainQi } from './korean.ts'
import { DAY_WORDS } from './dayWords.ts'
import { SIXTY } from './portraits.ts'
import type { SajuChart } from './chart.types.ts'
import type { StarPlace } from './dayWords.types.ts'
import type { SajuWords } from './words.types.ts'

/** Stars that belong to the day's own two signs, whatever the rest of the chart holds. */
export const starsInDay = (c: SajuChart): string[] => c.shinsal.filter((h) => h.pillars.includes('day') && ['day-stem', 'pillar', 'day-pillar'].includes(h.basis.by)).map((h) => h.ko)

export function daySection(c: SajuChart, w: SajuWords, lang: Lang): ReadingSection {
  const d = pick(DAY_WORDS, lang)
  const day = c.pillars.find((p) => p.key === 'day')!
  const gz = day.stem + day.branch
  const name = d.name(day.stem, day.branch)
  const born = c.base.input.date
  const t = c.time?.time
  const moved = !!t && (t.day !== born.day || t.month !== born.month)
  return {
    id: 'birthday',
    title: d.title,
    native: `일주 ${gzKo(day.stem, day.branch)}`,
    paragraphs: [
      d.detail.p1({ gz: gzKo(day.stem, day.branch), number: SIXTY.indexOf(gz) + 1 }),
      d.detail.seat({ branch: charKo(day.branch), stem: charKo(mainQi(day.branch)), god: day.branchGod, text: w.spousePalace[day.branchGod] }),
      d.detail.stage({ stage: day.stage, text: w.stageText[day.stage] }),
      d.detail.stars(starsInDay(c)),
      d.detail.source,
    ],
    plainTitle: d.plainTitle({ name, element: STEM_INFO[day.stem].element, branch: day.branch }),
    plain: d.portrait(d.portraits[gz]),
    note: [d.note({ name, hangul: STEM_KO[day.stem] + BRANCH_KO[day.branch] }), ...(moved ? [d.moved(t!)] : []), ...(t ? [] : [d.noTime])].join(' '),
  }
}

/** Which star to name first when two are felt alike: the kindest first. */
const STAR_ORDER = ['천을귀인', '문창귀인', '연살', '역마살', '화개살', '홍염살', '현침살', '괴강살', '양인살', '백호살', '귀문관살', '원진살']
const PLACES: StarPlace[] = ['strong', 'work', 'light']

/** The chart's marker stars and how strongly each is felt: in the day (or, for a pair, beside it), in the month, or elsewhere. */
export function markerStars(c: SajuChart): { ko: string; at: StarPlace }[] {
  const best = new Map<string, StarPlace>()
  const add = (ko: string, at: StarPlace) => {
    const was = best.get(ko)
    if (!was || PLACES.indexOf(at) < PLACES.indexOf(was)) best.set(ko, at)
  }
  for (const h of c.shinsal) {
    if (h.basis.by === 'year-stem') continue // a secondary base: details only
    const strong = h.basis.by === 'pair' ? h.noteId === 'near-day' : h.pillars.includes('day')
    add(h.ko, strong ? 'strong' : h.pillars.includes('month') ? 'work' : 'light')
  }
  for (const p of c.pillars) for (const ko of [p.byYear, p.byDay]) if (STAR_ORDER.includes(ko)) add(ko, p.key === 'day' ? 'strong' : p.key === 'month' ? 'work' : 'light')
  return [...best].map(([ko, at]) => ({ ko, at })).sort((a, b) => PLACES.indexOf(a.at) - PLACES.indexOf(b.at) || STAR_ORDER.indexOf(a.ko) - STAR_ORDER.indexOf(b.ko))
}

/** Plain words for the marker stars and the empty spots: at most three paragraphs. */
export function starsPlain(c: SajuChart, w: SajuWords, lang: Lang): string[] {
  const d = pick(DAY_WORDS, lang)
  const stars = markerStars(c)
  const hits = [...new Set(c.gongmang.hits.map((h) => h.pillar))]
  const full = stars.length + (hits.length ? 1 : 0) <= 3 ? stars : stars.slice(0, 2)
  const rest = stars.slice(full.length)
  const last = [...(rest.length ? [d.moreStars(rest.map((s) => d.stars[s.ko]))] : []), ...(hits.length ? [w.shinsal.plainEmpty(hits)] : [])]
  const out = [...full.map((s) => d.star(d.stars[s.ko], s.at)), ...(last.length ? [last.join(' ')] : [])]
  return out.length ? out : [w.shinsal.plainNone]
}
