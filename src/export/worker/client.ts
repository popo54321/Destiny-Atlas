// The page's side of the export (HANDOVER "Faster long exports (J10)"). The steps from
// exportTasks are shared out between a few workers, so a long export is made faster and the
// page never stops; the text comes back step by step and is put together in the same order as
// buildExport, so the document is the same to the byte. If no worker can start, the steps run
// in the page as before (one at a time, with a pause between them for the progress bar).
import type { DayResult } from '../../calendar/gooddays/finder.ts'
import type { ArtId } from '../../arts/types.ts'
import { exportTasks, type ExportRequest, type ExportTask } from '../calendar/document.ts'
import { spanDays } from '../calendar/range.ts'
import type { FromWorker, StorageCopy, ToWorker } from './protocol.ts'

/** The parts of a Worker the export uses, so tests can hand in a stand-in. */
export interface WorkerLike {
  postMessage(m: ToWorker): void
  terminate(): void
  onmessage: ((e: { data: FromWorker }) => void) | null
  onerror: ((e: unknown) => void) | null
  onmessageerror?: ((e: unknown) => void) | null
}

export interface Progress {
  done: number
  total: number
  label: string
  /** Where the steps run: in workers (the page stays free) or in the page. */
  where: 'workers' | 'page'
}

/** One piece of the document, with its art for the preview's colours (the page's Part). */
export interface ExportPart {
  art?: ArtId
  text: string
}

export interface ExportResultParts {
  parts: ExportPart[]
  /** Where it was made: in workers, or in the page because no worker could start. */
  where: 'workers' | 'page'
}

export interface RunOptions {
  onProgress?: (p: Progress) => void
  /** How many workers to use; by default worked out from the device (workerCount). */
  workers?: number
  /** Makes one worker; by default the real one. Tests pass a stand-in. */
  makeWorker?: () => WorkerLike
  /** A copy of the saved settings for the workers; by default the page's localStorage. */
  storage?: StorageCopy
  /** How long a worker may take to answer its start message before the page gives up on workers. */
  readyMs?: number
}

export interface ExportRun {
  /** The finished parts, or null when cancelled. Rejects when a step fails. */
  result: Promise<ExportResultParts | null>
  cancel: () => void
}

/** The real worker. Vite turns this into its own file in the build (relative to the page, so it works under any path and in the Android app). */
export function realWorker(): WorkerLike {
  return new Worker(new URL('./export.worker.ts', import.meta.url), { type: 'module' }) as unknown as WorkerLike
}

/** Every saved setting of the page, for the workers (they have no localStorage of their own). */
export function storageCopy(ls: Storage | undefined = globalThis.localStorage): StorageCopy {
  const out: StorageCopy = []
  try {
    if (!ls) return out
    for (let i = 0; i < ls.length; i++) {
      const k = ls.key(i)
      const v = k === null ? null : ls.getItem(k)
      if (k !== null && v !== null) out.push([k, v])
    }
  } catch {
    /* storage blocked: the workers use the defaults, as the page does */
  }
  return out
}

/**
 * How many workers to start: one fewer than the device's processors, at most four (each worker
 * holds its own copy of the arts' code and tables), at most two on a device with 2 GB or less,
 * and one for a small export, where starting more costs more than it saves.
 */
export function workerCount(estimateMs: number, nav: { hardwareConcurrency?: number; deviceMemory?: number } | undefined = globalThis.navigator as never): number {
  if (estimateMs < 3000) return 1
  let n = Math.min(4, Math.max(1, (nav?.hardwareConcurrency ?? 2) - 1))
  if (nav?.deviceMemory !== undefined && nav.deviceMemory <= 2) n = Math.min(n, 2)
  return n
}

/** Rough milliseconds per day for each art's day lines on a fast computer (measured 21 December 2026), to hand out the longest jobs first. */
const MS_PER_DAY: Record<ArtId, number> = { vedic: 6.7, western: 6, bazi: 2.2, flyingstars: 2, ninestar: 0.22, ziwei: 0.11, thai: 0.08, saju: 0.06, numerology: 0.01 }
/** Rough milliseconds per day of Good days, for each art ticked. */
const GOOD_DAYS_MS_PER_ART_DAY = 9

interface Job {
  steps: number[]
  weight: number
}

/**
 * Shares the steps out as jobs. An art's steps share working state, so each art is one job.
 * The Good days months are independent, so they go in blocks of a few months, small enough
 * to keep every worker busy to the end. The little steps (header, prompt) make one job.
 * The Good days summary is left out: the page makes it once every month is back.
 */
export function planJobs(tasks: ExportTask[], req: Pick<ExportRequest, 'arts' | 'from' | 'to'>, workers: number): { jobs: Job[]; summary: number } {
  const days = Math.max(1, spanDays(req.from, req.to))
  const summary = tasks.findIndex((t) => t.useFound)
  const groups: { group: string; steps: number[] }[] = []
  tasks.forEach((t, i) => {
    if (i === summary) return
    const last = groups[groups.length - 1]
    if (last && last.group === t.group) last.steps.push(i)
    else groups.push({ group: t.group, steps: [i] })
  })
  const months = groups.filter((g) => tasks[g.steps[0]].found)
  const arts = groups.filter((g) => tasks[g.steps[0]].art)
  const small = groups.filter((g) => !months.includes(g) && !arts.includes(g))
  const jobs: Job[] = arts.map((g) => ({ steps: g.steps, weight: MS_PER_DAY[tasks[g.steps[0]].art!] * days * (g.steps.length > 1 ? 1 : 0.01) }))
  const block = Math.max(1, Math.ceil(months.length / (workers * 4)))
  const perMonth = (GOOD_DAYS_MS_PER_ART_DAY * req.arts.length * days) / Math.max(1, months.length)
  for (let i = 0; i < months.length; i += block) {
    const part = months.slice(i, i + block)
    jobs.push({ steps: part.flatMap((g) => g.steps), weight: perMonth * part.length })
  }
  if (small.length) jobs.push({ steps: small.flatMap((g) => g.steps).sort((a, b) => a - b), weight: 0 })
  // Longest first (a stable sort keeps the Good days months in date order).
  jobs.sort((a, b) => b.weight - a.weight)
  return { jobs, summary }
}

/** The steps one at a time in the page: the old way, kept for when no worker can start. */
async function inPage(tasks: ExportTask[], onProgress: (p: Progress) => void, cancelled: () => boolean): Promise<string[] | null> {
  const texts: string[] = []
  for (let i = 0; i < tasks.length; i++) {
    onProgress({ done: i, total: tasks.length, label: tasks[i].label, where: 'page' })
    // Let the page paint between steps, so a long range shows its progress.
    await new Promise((r) => setTimeout(r, 0))
    if (cancelled()) return null
    texts.push(tasks[i].run())
  }
  return texts
}

/** Makes the export: in workers when they start, otherwise in the page. */
export function runExport(request: ExportRequest, opts: RunOptions = {}): ExportRun {
  // One "now" for every worker and the page, so the profile texts agree.
  const req: ExportRequest = { ...request, today: request.today ?? new Date() }
  const onProgress = opts.onProgress ?? (() => {})
  let cancelled = false
  let stopWorkers = () => {}

  const result = (async (): Promise<ExportResultParts | null> => {
    const tasks = exportTasks(req) // throws on a bad request, as before
    const finish = (texts: string[] | null, where: ExportResultParts['where']) => (texts ? { parts: tasks.map((t, i) => ({ art: t.art, text: texts[i] })), where } : null)
    let texts: string[] | null | 'no-workers'
    try {
      texts = await inWorkers(tasks)
    } catch (e) {
      if (e !== NO_WORKERS) throw e
      texts = 'no-workers'
    }
    if (texts !== 'no-workers') return finish(texts, 'workers')
    if (cancelled) return null
    return finish(await inPage(tasks, onProgress, () => cancelled), 'page')
  })()

  function inWorkers(tasks: ExportTask[]): Promise<string[] | null> {
    return new Promise((resolve, reject) => {
      const estimate = tasks.length > 1 ? (planJobs(tasks, req, 1).jobs.reduce((s, j) => s + j.weight, 0) || 1) : 1
      const count = opts.workers ?? workerCount(estimate)
      const { jobs, summary } = planJobs(tasks, req, count)
      const texts: string[] = new Array(tasks.length)
      const found = new Map<number, DayResult[]>()
      const queue = [...jobs]
      const pool: WorkerLike[] = []
      const timers: ReturnType<typeof setTimeout>[] = []
      const toDo = tasks.length - (summary >= 0 ? 1 : 0)
      let done = 0
      let over = false

      const end = () => {
        over = true
        timers.forEach(clearTimeout)
        for (const w of pool) {
          w.onmessage = w.onerror = null
          if (w.onmessageerror !== undefined) w.onmessageerror = null
          w.terminate()
        }
      }
      stopWorkers = () => {
        if (over) return
        for (const w of pool) w.postMessage({ type: 'cancel' })
        end()
        resolve(null)
      }
      // A worker that cannot load or start: give up on workers and make it in the page instead.
      const giveUp = () => {
        if (over) return
        end()
        reject(NO_WORKERS)
      }
      const finishAll = () => {
        end()
        try {
          if (summary >= 0) {
            const months = tasks.flatMap((t, i) => (t.found ? [found.get(i) ?? []] : []))
            tasks[summary].useFound!(months)
            texts[summary] = tasks[summary].run()
          }
          onProgress({ done: tasks.length, total: tasks.length, label: tasks[tasks.length - 1].label, where: 'workers' })
          resolve(texts)
        } catch (e) {
          reject(e)
        }
      }
      const next = (w: WorkerLike) => {
        const j = queue.shift()
        if (j) return w.postMessage({ type: 'run', job: jobs.indexOf(j), steps: j.steps })
        // Nothing left for this one: close it, so its memory is freed.
        w.onmessage = w.onerror = null
        w.terminate()
      }

      let storage: StorageCopy
      try {
        storage = opts.storage ?? storageCopy()
        const make = opts.makeWorker ?? (typeof Worker === 'function' ? realWorker : null)
        if (!make) throw NO_WORKERS
        for (let i = 0; i < Math.max(1, Math.min(count, jobs.length)); i++) pool.push(make())
      } catch {
        return giveUp()
      }
      onProgress({ done: 0, total: tasks.length, label: tasks[0].label, where: 'workers' })
      for (const w of pool) {
        let ready = false
        timers.push(setTimeout(() => !ready && giveUp(), opts.readyMs ?? 20_000))
        w.onerror = giveUp
        w.onmessageerror = giveUp
        w.onmessage = ({ data: m }) => {
          if (over) return
          if (m.type === 'ready') {
            ready = true
            if (m.total !== tasks.length) return giveUp() // a different step list: trust the page's own
            next(w)
          } else if (m.type === 'progress') {
            texts[m.step] = m.text
            if (m.found) found.set(m.step, m.found)
            done++
            onProgress({ done, total: tasks.length, label: tasks[m.step].label, where: 'workers' })
            if (done === toDo) finishAll()
          } else if (m.type === 'done') {
            next(w)
          } else if (m.type === 'error') {
            end()
            reject(new Error(m.message))
          }
        }
        w.postMessage({ type: 'start', req, storage })
      }
      if (!jobs.length) finishAll()
    })
  }

  return {
    result,
    cancel: () => {
      cancelled = true
      stopWorkers()
    },
  }
}

const NO_WORKERS = Symbol('no workers')
