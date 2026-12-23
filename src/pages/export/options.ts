// The Export page's saved choices (arts, time frame, place, what to include)
// and the small helpers its parts share.
import type { PersonResult } from '../../people/usePerson.ts'
import { personLabel } from '../../people/people.ts'
import type { NameEntry } from '../../arts/personData.ts'
import type { ExportPerson, PlaceChoice } from '../../export/calendar/context.ts'
import { ORDER } from '../../arts/base.ts'
import { DEFAULT_INCLUDE, type Include } from '../../export/calendar/document.ts'
import { PRESETS, presetRange, type PresetId } from '../../export/calendar/range.ts'
import { isoOf, todayYmd } from '../../core/time/index.ts'
import { KEYS, readJson, writeJson } from '../../core/store/index.ts'
import { tr } from '../../i18n/lang.ts'
import type { ArtId } from '../../arts/types.ts'

export const PRESET_TH: Record<PresetId, string> = {
  today: 'วันนี้',
  week: 'สัปดาห์นี้',
  month: 'เดือนนี้',
  next30: '30 วันข้างหน้า',
  next3m: '3 เดือนข้างหน้า',
  year: 'ปีนี้',
  next12m: '12 เดือนข้างหน้า',
}

export const ALL_ARTS = [...ORDER.export] as ArtId[]
/** Above this an export may be too long to paste into one chat. */
export const BIG = 300_000

export interface Options {
  arts: ArtId[]
  preset: PresetId | 'custom'
  from: string
  to: string
  place: PlaceChoice
  include: Include
}

export { todayYmd }

export function loadOptions(): Options {
  const t = todayYmd()
  const week = presetRange('week', t)
  const base: Options = { arts: ALL_ARTS, preset: 'week', from: isoOf(week.from), to: isoOf(week.to), place: 'birth', include: DEFAULT_INCLUDE }
  try {
    const v = readJson<Partial<Options> | null>(KEYS.calendarExport, null)
    if (!v) return base
    return {
      arts: Array.isArray(v.arts) ? ALL_ARTS.filter((a) => v.arts!.includes(a)) : base.arts,
      preset: v.preset === 'custom' || PRESETS.some((p) => p.id === v.preset) ? v.preset! : base.preset,
      from: typeof v.from === 'string' ? v.from : base.from,
      to: typeof v.to === 'string' ? v.to : base.to,
      place: v.place === 'bangkok' ? 'bangkok' : 'birth',
      include: { ...DEFAULT_INCLUDE, ...v.include },
    }
  } catch {
    return base
  }
}

export function saveOptions(o: Options): void {
  writeJson(KEYS.calendarExport, o) // storage full or blocked: skipped
}

/** A saved person as the export needs them, or an error when the birth details do not work. */
export function exportPerson(r: PersonResult | null, names: NameEntry): { person?: ExportPerson; error?: string } {
  if (!r) return {}
  const { person: p, index, name, chart, error } = r
  if (!chart) return { error: `${name}: ${error ?? tr({ en: 'the birth details are incomplete.', th: 'ข้อมูลวันเกิดยังไม่ครบ' })}` }
  // The file is English, whatever language the page is in.
  return { person: { id: p.id, name: personLabel(p, index, 'en'), chart, names, ...(p.dateOnly ? { dateOnly: p.dateOnly } : {}) } }
}

export interface Part {
  art?: ArtId
  text: string
}

/** Joins neighbouring pieces of the same art, so the preview shows one coloured block per art. */
export function blocks(parts: Part[]): Part[] {
  const out: Part[] = []
  for (const p of parts) {
    const last = out[out.length - 1]
    if (last && last.art === p.art) last.text += `\n${p.text}`
    else out.push({ ...p })
  }
  return out
}

/**
 * The most characters the preview shows. A ten-year export is about 10 MB, and drawing all of it
 * would stop the page for seconds; Copy and Download always use the whole text.
 */
export const PREVIEW_MAX = 300_000

/** The preview's blocks, cut after `max` characters, and how many characters they hold (counting the line breaks between them, as the whole text does). */
export function previewBlocks(parts: Part[], max = PREVIEW_MAX): { blocks: Part[]; shown: number } {
  const out: Part[] = []
  let shown = 0
  for (const b of blocks(parts)) {
    const gap = out.length ? 1 : 0
    if (shown + gap >= max) break
    const room = max - shown - gap
    const text = b.text.length > room ? b.text.slice(0, room) : b.text
    out.push({ ...b, text })
    shown += gap + text.length
  }
  return { blocks: out, shown }
}

export const fileSafe = (s: string) => s.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'person'
