// What each art says on Readings beside its own full reading: the card of main results, the answers by
// subject and the life periods. Kept apart from registry.ts, as views.ts and calendars.ts are, so that
// Home and the export worker don't download it.
import { baziPeriods } from './bazi/lifePeriods.ts'
import { baziSubjects } from './bazi/subjects.ts'
import { baziResult } from './bazi/together.ts'
import { ziweiPeriods } from './ziwei/lifePeriods.ts'
import { ziweiSubjects } from './ziwei/subjects.ts'
import { ziweiResult } from './ziwei/together.ts'
import { flyingstarsSubjects } from './flyingstars/subjects.ts'
import { flyingstarsResult } from './flyingstars/together.ts'
import { ninestarPeriods } from './ninestar/lifePeriods.ts'
import { ninestarSubjects } from './ninestar/subjects.ts'
import { ninestarResult } from './ninestar/together.ts'
import { sajuPeriods } from './saju/lifePeriods.ts'
import { sajuSubjects } from './saju/subjects.ts'
import { sajuResult } from './saju/together.ts'
import { thaiPeriods } from './thai/lifePeriods.ts'
import { thaiSubjects } from './thai/subjects.ts'
import { thaiResult } from './thai/together.ts'
import { vedicPeriods } from './vedic/lifePeriods.ts'
import { vedicSubjects } from './vedic/subjects.ts'
import { vedicResult } from './vedic/together.ts'
import { westernPeriods } from './western/lifePeriods.ts'
import { westernSubjects } from './western/subjects.ts'
import { westernResult } from './western/together.ts'
import { numerologyPeriods } from './numerology/lifePeriods.ts'
import { numerologySubjects } from './numerology/subjects.ts'
import { numerologyResult } from './numerology/together.ts'
import type { FirstArt } from './lateArts.ts'
import { withLateParts } from './loadParts.ts'
import type { ArtAnswers, ArtId } from './types.ts'

const FIRST: Record<FirstArt, ArtAnswers> = {
  bazi: { together: baziResult, subjects: baziSubjects, lifePeriods: baziPeriods },
  ziwei: { together: ziweiResult, subjects: ziweiSubjects, lifePeriods: ziweiPeriods },
  flyingstars: { together: flyingstarsResult, subjects: flyingstarsSubjects },
  ninestar: { together: ninestarResult, subjects: ninestarSubjects, lifePeriods: ninestarPeriods },
  saju: { together: sajuResult, subjects: sajuSubjects, lifePeriods: sajuPeriods },
  thai: { together: thaiResult, subjects: thaiSubjects, lifePeriods: thaiPeriods },
  vedic: { together: vedicResult, subjects: vedicSubjects, lifePeriods: vedicPeriods },
  western: { together: westernResult, subjects: westernSubjects, lifePeriods: westernPeriods },
  numerology: { together: numerologyResult, subjects: numerologySubjects, lifePeriods: numerologyPeriods },
}

/** Every art's answers; an art with none is missing here. A late art's own are in its parts (lateParts.ts). */
export const ART_ANSWERS: Partial<Record<ArtId, ArtAnswers>> = withLateParts(FIRST, (p) => p.answers)
