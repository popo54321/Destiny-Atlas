// Compatibility: two saved people compared in every art, for a couple, work, friends or family,
// with a plain summary of where the arts agree.
import { pick, tr, type Lang } from '../i18n/lang.ts'
import { MATCH_WORDS } from './words.ts'
import type { ArtMatch, MatchPerson, MatchPoint, MatchTone, Purpose } from './types.ts'
import { safeOr } from '../core/text/index.ts'
import { MATCH_TONE_WORD } from '../core/tone/index.ts'
import { combineRow, MATCH_TOPICS, type ArtScore, type MatchTopic, type RowResult, type TraditionId, type Verdict } from '../core/agree/index.ts'
import { ARTS, ART_BASE, FIRST_NINE, ORDER } from '../arts/registry.ts'
import { systemText } from '../systems/systems.ts'
import { note, overallScore, say } from './types.ts'
import type { ArtId } from '../arts/ids.ts'

interface Highlight extends MatchPoint {
  art: string
}

export interface Match {
  purpose: Purpose
  arts: ArtMatch[]
  tone: MatchTone
  good: number
  hard: number
  /** Average of the arts' scores, 0 to 100. */
  score: number
  strengths: Highlight[]
  cautions: Highlight[]
  /** Arts left out, with the reason. */
  skipped: { name: string; why: string }[]
  /** Overall and each topic, combined by tradition (core/agree). A split is shown, never settled. */
  together: Record<MatchTopic | 'overall', RowResult>
}

/** Rows on the Compatibility page, overall first. */
export const MATCH_ROWS: readonly (MatchTopic | 'overall')[] = ['overall', ...MATCH_TOPICS]

const TONE_OF: Record<Verdict, MatchTone> = { veryGood: 'good', good: 'good', split: 'mixed', mixed: 'mixed', avoid: 'hard' }

/** One art's own mark as a result. */
const VERDICT_OF: Record<MatchTone, Verdict> = { good: 'good', mixed: 'mixed', hard: 'avoid' }

/**
 * Overall and each topic combined by tradition. Overall reads each art's score (50 is 0, every 10
 * points one step); a topic reads the art's topic score, or its overall score at half weight for a
 * one-mood art. An art that leans on the birth hour counts half when either hour is unknown.
 * The user's own tradition counts double but does not settle a split.
 */
export function matchTogether(arts: ArtMatch[], timesKnown = true, own: TraditionId | null = null): Match['together'] {
  const out = {} as Match['together']
  const counted = arts.filter((m) => !m.uncounted)
  for (const row of MATCH_ROWS) {
    const scores: ArtScore[] = counted.map((m) => {
      const { voice } = ARTS[m.art].topics ?? {}
      const hour = ARTS[m.art].topics?.hour && !timesKnown
      const mood = row !== 'overall' && m.mood
      const score = row === 'overall' || m.mood ? overallScore(m.score) : (m.topics?.[row] ?? null)
      return { art: m.art, tradition: ART_BASE[m.art].tradition, score, weight: mood || hour ? 0.5 : 1, ...(mood ? { half: 'mood' as const } : hour ? { half: 'hour' as const } : {}), ...(voice ? { voice } : {}), why: m.headline }
    })
    out[row] = combineRow(scores, { own, settle: false, solo: counted.length === 1 })
  }
  // One art on its own: the overall result is that art's own mark, so the headline and its card agree (ROADMAP J22).
  if (counted.length === 1 || arts.length === 1) {
    const verdict = VERDICT_OF[(counted[0] ?? arts[0]).tone]
    out.overall = { ...out.overall, verdict, raw: verdict }
  }
  return out
}

/** The overall mark from the combined overall row (Split and Mixed are mixed), and how many arts say good and hard. */
export function overallTone(arts: ArtMatch[], timesKnown = true, own: TraditionId | null = null): Pick<Match, 'tone' | 'good' | 'hard' | 'together'> {
  const together = matchTogether(arts, timesKnown, own)
  const v = together.overall.verdict
  return { tone: v ? TONE_OF[v] : 'mixed', good: arts.filter((a) => !a.uncounted && a.tone === 'good').length, hard: arts.filter((a) => !a.uncounted && a.tone === 'hard').length, together }
}

/** The arts whose answers are combined and counted. */
export const countedArts = (m: Pick<Match, 'arts'>): ArtMatch[] => m.arts.filter((a) => !a.uncounted)

/** The arts' average, without an art that gives a kind of tie and no mark, unless it is the only one. */
function averageScore(arts: readonly ArtMatch[]): number {
  const marked = arts.some((m) => !m.tie) ? arts.filter((m) => !m.tie) : arts
  return marked.length ? Math.round(marked.reduce((s, m) => s + m.score, 0) / marked.length) : 50
}

/** The first point of each art, up to four: the summary shows the strongest from different arts. */
const onePerArt = (xs: Highlight[]) => xs.filter((p, i) => xs.findIndex((q) => q.art === p.art) === i).slice(0, 4)

export function compare(a: MatchPerson, b: MatchPerson, purpose: Purpose, today = new Date(), lang: Lang = 'en', own: TraditionId | null = null, only: readonly ArtId[] = FIRST_NINE): Match {
  const w = pick(MATCH_WORDS, lang)
  const arts: ArtMatch[] = []
  const skipped: Match['skipped'] = []
  // Culture by culture, each art under this page's own name for it.
  for (const id of ORDER.culture) {
    // Only the arts in the app-wide choice of what to see (ROADMAP J16), or the first nine.
    if (!only.includes(id)) continue
    const art = ARTS[id].match
    if (!art) {
      skipped.push({ name: systemText(id, lang).name, why: w.skip.never })
      continue
    }
    const r = safeOr(() => art.read(a, b, purpose, { today, lang }), null)
    if (r) arts.push(r)
    else skipped.push({ name: tr(art.names.name, lang), why: w.skip[art.skip] })
  }
  // Rules two arts share count once, for the art that had them first.
  arts.forEach((m, k) => {
    const { sharedWith } = m
    if (sharedWith && !m.uncounted && arts.some((x) => x.art === sharedWith.art)) arts[k] = { ...m, uncounted: true, points: [...m.points, say(note(sharedWith.why), sharedWith.why)] }
  })
  const all = arts.flatMap((m) => m.points.map((p) => ({ ...p, art: m.name })))
  return {
    purpose,
    arts,
    ...overallTone(arts, a.timeKnown && b.timeKnown, own),
    score: averageScore(arts),
    strengths: onePerArt(all.filter((p) => p.tone === 'good' && p.weight >= 8).sort((x, y) => y.weight - x.weight)),
    cautions: onePerArt(all.filter((p) => p.tone === 'hard' && p.weight <= -6).sort((x, y) => x.weight - y.weight)),
    skipped,
  }
}

const PURPOSE_EN: Record<Purpose, string> = { love: 'partner', business: 'business partners', coworker: 'coworkers', friend: 'friends', parent: 'parent and child', siblings: 'siblings' }
/** The tone in the copied text: the English word in lower case. */
const toneText = (t: MatchTone) => MATCH_TONE_WORD[t].en.toLowerCase()

/** An art's mark in the copied text. */
const markOf = (m: ArtMatch) => (m.noMark ? 'no mark given' : m.tie ? 'a kind of tie, no score' : `${m.score} of 100`)

/** The whole comparison as plain text, to paste into an AI chat. Always English: pass a match built with lang 'en'. */
export function matchText(m: Match, a: MatchPerson, b: MatchPerson, advice: string[] = []): string {
  const born = (p: MatchPerson) => {
    const d = p.birth
    const t = p.chart.input.time
    return `${d.year}-${String(d.month).padStart(2, '0')}-${String(d.day).padStart(2, '0')}${t ? ` ${String(t.hour).padStart(2, '0')}:${String(t.minute).padStart(2, '0')}` : ' (time unknown)'}, ${p.chart.input.gender}`
  }
  const lines = [
    `Compatibility (${PURPOSE_EN[m.purpose]}): ${a.name} and ${b.name}`,
    `${a.name}: born ${born(a)}`,
    `${b.name}: born ${born(b)}`,
    m.arts.length > 1 && !countedArts(m).length ? `Overall: no mark given (${m.arts.map((x) => `${x.name}: ${x.headline}`).join('; ')})` : m.arts.length === 1 ? m.arts[0].noMark ? `Overall: ${m.arts[0].headline} (${m.arts[0].name} only, no mark given)` : `Overall: ${toneText(m.tone)} (${m.arts[0].name} only, ${markOf(m.arts[0])})` : `Overall: ${toneText(m.tone)} (${m.good} of ${countedArts(m).length} arts say good, ${m.hard} hard; average score ${m.score} of 100)`,
    ...advice,
  ]
  for (const art of m.arts) {
    lines.push('', `${art.name} ${art.native}: ${art.headline} (${art.noMark ? '' : `${toneText(art.tone)}, `}${markOf(art)}). Compared: ${art.method}.`)
    for (const p of art.points) lines.push(`- ${p.tone === 'good' ? '+' : p.tone === 'hard' ? '−' : '·'} ${p.text}`)
    if (art.years) lines.push(`- Birth years: ${[`${art.years.pair}. ${art.years.line}`, ...art.years.others].join(' ')} Not counted in the score.`)
    if (art.now) lines.push(...[art.now.first, ...art.now.parts.map((p) => `${p.head}: ${p.lines.join(' ')}`), art.now.table && `Year by year (${art.now.table.head[1]} / ${art.now.table.head[2]}): ${art.now.table.rows.map((r) => `${r.year} ${r.marks.map((x) => x.text).join(' / ')}`).join('; ')}.`, art.now.basis].filter(Boolean).map((t) => `- ${t}`))
    if (art.lives) {
      const { title, people, together, school } = art.lives
      lines.push(`- ${title}: ${people.map((p) => `${p.name}: ${p.text}`).join(' ')} ${together} Not counted in the score.`)
      lines.push(`- ${school.title}: ${school.lines.map((l) => `${l.text}${l.term ? ` (${l.term})` : ''}`).join(' ')} Not counted in the score.`)
    }
  }
  for (const s of m.skipped) lines.push('', `${s.name}: left out (${s.why}).`)
  return lines.join('\n')
}
