// Mahabote's page parts: its reading, its calendar, its card of main results and its answer on work (arts/lateParts.ts).
import MahaboteCalendar from './MahaboteCalendar.tsx'
import MahaboteView from './MahaboteView.tsx'
import { mahaboteSubjects } from './subjects.ts'
import { mahaboteResult } from './together.ts'
import type { ArtAnswers } from '../types.ts'

export const View = MahaboteView
export const Calendar = MahaboteCalendar
export const answers: ArtAnswers = { together: mahaboteResult, subjects: mahaboteSubjects }
