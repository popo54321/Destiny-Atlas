// Java and Bali's page parts: the reading, the calendar, the card of main results and the readings by subject (arts/lateParts.ts).
import JavaBaliCalendar from './JavaBaliCalendar.tsx'
import JavaBaliView from './JavaBaliView.tsx'
import { javabaliSubjects } from './subjects.ts'
import { javabaliResult } from './together.ts'
import type { ArtAnswers } from '../types.ts'

export const View = JavaBaliView
export const Calendar = JavaBaliCalendar
export const answers: ArtAnswers = { together: javabaliResult, subjects: javabaliSubjects }
