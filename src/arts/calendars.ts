// Each art's calendar on the Calendar tab, kept apart from registry.ts (no React
// there) and from views.ts (the Readings page's parts). An art with no calendar is left out
// here and of ORDER.calendar.
import { CalendarView } from './bazi/BaziCalendar.tsx'
import ThaiCalendar from './thai/ThaiCalendar.tsx'
import WesternCalendar from './western/WesternCalendar.tsx'
import NineStarCalendar from './ninestar/NineStarCalendar.tsx'
import SajuCalendar from './saju/SajuCalendar.tsx'
import NumerologyCalendar from './numerology/NumerologyCalendar.tsx'
import FlyingStarsCalendar from './flyingstars/FlyingStarsCalendar.tsx'
import ZiweiCalendar from './ziwei/ZiweiCalendar.tsx'
import VedicCalendar from './vedic/VedicCalendar.tsx'
import type { FirstArt } from './lateArts.ts'
import { withLateParts } from './loadParts.ts'
import type { ArtCalendar, ArtId } from './types.ts'

const FIRST: Record<FirstArt, ArtCalendar> = {
  bazi: CalendarView,
  thai: ThaiCalendar,
  western: WesternCalendar,
  ninestar: NineStarCalendar,
  saju: SajuCalendar,
  numerology: NumerologyCalendar,
  flyingstars: FlyingStarsCalendar,
  ziwei: ZiweiCalendar,
  vedic: VedicCalendar,
}

/** Each art's calendar, for the arts that have one. A late art's own is in lateParts.ts. */
export const ART_CALENDARS: Partial<Record<ArtId, ArtCalendar>> = withLateParts(FIRST, (p) => p.Calendar)
