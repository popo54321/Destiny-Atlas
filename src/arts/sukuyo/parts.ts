// Sukuyō's page parts: its reading, its calendar and its card of main results (arts/lateParts.ts).
import SukuyoCalendar from './SukuyoCalendar.tsx'
import SukuyoView from './SukuyoView.tsx'
import { sukuyoFlags } from './flags.ts'
import { sukuyoResult } from './together.ts'
import type { ArtAnswers } from '../types.ts'

export const View = SukuyoView
export const Calendar = SukuyoCalendar
export const answers: ArtAnswers = { together: sukuyoResult, flags: sukuyoFlags }
