// The messages between the Export page and its workers (HANDOVER "Export 匯出 for Claude",
// "Faster long exports (J10)"). Each worker lives for one export and is closed after it.
//
// Page to worker:
//   start  the request and a copy of the page's saved settings; the worker answers ready
//   run    a job: some steps of the export, by their place in exportTasks' list
//   cancel stop after the step that is running now
//   notices   plan some days of reminders (src/reminders/run.ts), which share this worker file; answered by one notices message
// Worker to page:
//   ready     the worker has made the step list (its length, as a check)
//   progress  one step is finished: its text, and for a Good days month the days it found
//   done      the job is finished; the worker waits for the next one
//   cancelled the worker stopped because the page asked it to
//   unable    an art's file could not be fetched in the worker: the page does the work itself
//   error     a step failed; the message is the error's
import type { DayResult } from '../../calendar/gooddays/finder.ts'
import type { Notice, PlanInput } from '../../reminders/plan.ts'
import type { YMD } from '../../core/time/index.ts'
import type { ExportRequest } from '../calendar/document.ts'

/** The page's localStorage as key and value pairs, so the worker reads the same settings (such as the Western house system). */
export type StorageCopy = [string, string][]

export type ToWorker =
  | { type: 'start'; req: ExportRequest; storage: StorageCopy }
  | { type: 'run'; job: number; steps: number[] }
  | { type: 'cancel' }
  | { type: 'notices'; input: PlanInput; from: YMD; days: number; storage: StorageCopy }

export type FromWorker =
  | { type: 'ready'; total: number }
  | { type: 'progress'; job: number; step: number; text: string; found?: DayResult[] }
  | { type: 'done'; job: number }
  | { type: 'cancelled' }
  | { type: 'unable' }
  | { type: 'notices'; notices: Notice[] }
  | { type: 'error'; message: string }
