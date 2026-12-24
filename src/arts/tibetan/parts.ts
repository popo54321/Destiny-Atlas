// The Tibetan art's page parts: its reading, its calendar, its card of main results and its answers by subject (arts/lateParts.ts).
import TibetanCalendar from './TibetanCalendar.tsx'
import TibetanView from './TibetanView.tsx'
import { tibetanSubjects } from './subjects.ts'
import { tibetanFlags } from './flags.ts'
import { tibetanResult } from './together.ts'
import type { ArtAnswers } from '../types.ts'

export const View = TibetanView
export const Calendar = TibetanCalendar
export const answers: ArtAnswers = { together: tibetanResult, subjects: tibetanSubjects, flags: tibetanFlags }
