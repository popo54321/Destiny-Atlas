// The worker's side of the protocol (protocol.ts), kept apart from the worker file so the
// tests can drive it without a real worker.
import { loadToldFestivals, needsWorld } from '../../sections/world.ts'
import type { OriginId } from '../../systems/regions.ts'
import type { DayResult } from '../../calendar/gooddays/finder.ts'
import type { ArtId } from '../../arts/ids.ts'
import { loadArts } from '../../arts/load.ts'
import { planNotices } from '../../reminders/plan.ts'
import { exportTasks, type ExportTask } from '../calendar/document.ts'
import type { FromWorker, StorageCopy, ToWorker } from './protocol.ts'

/** A found day without its topic-by-topic detail. */
function withoutTopics(d: DayResult): DayResult {
  const copy = { ...d }
  delete copy.together
  return copy
}

/** Lets other messages (a cancel) in between two steps. */
const breathe = () => new Promise<void>((r) => setTimeout(r, 0))

/** An in-memory stand-in for localStorage, filled from the page's copy (a worker has no localStorage). */
export function memoryStorage(copy: StorageCopy): Storage {
  const m = new Map(copy)
  return {
    getItem: (k: string) => m.get(k) ?? null,
    setItem: (k: string, v: string) => void m.set(k, String(v)),
    removeItem: (k: string) => void m.delete(k),
    clear: () => m.clear(),
    key: (i: number) => [...m.keys()][i] ?? null,
    get length() {
      return m.size
    },
  }
}

/** Puts the page's settings where the app's storage code looks for them, unless there is real storage. */
export function installStorage(copy: StorageCopy, scope: { localStorage?: Storage } = globalThis as { localStorage?: Storage }): void {
  if (!scope.localStorage) scope.localStorage = memoryStorage(copy)
}

/**
 * Answers the page's messages. `post` sends a message back; `install` puts the settings in
 * place (installStorage in the real worker). Jobs arrive one at a time, after the last one's done.
 */
export function createRunner(post: (m: FromWorker) => void, install: (copy: StorageCopy) => void = installStorage) {
  let tasks: ExportTask[] | null = null
  let cancelled = false

  const fail = (e: unknown) => post({ type: 'error', message: e instanceof Error ? e.message : String(e) })

  async function run(job: number, steps: number[]) {
    for (const step of steps) {
      await breathe()
      if (cancelled) return post({ type: 'cancelled' })
      const t = tasks![step]
      const text = t.run()
      // A Good days month also sends the days it found, for the summary, without the topic-by-topic
      // detail (together), which the summary does not read and which would only slow the copy down.
      post(t.found ? { type: 'progress', job, step, text, found: t.found().map(withoutTopics) } : { type: 'progress', job, step, text })
    }
    post({ type: 'done', job })
  }

  /** Runs the work once these arts are here: at once for the first nine, after a fetch for an art that loads on its own. */
  function withArts(ids: readonly ArtId[], work: () => void) {
    const wait = loadArts(ids)
    if (!wait) return work()
    wait.then(
      () => {
        try {
          if (!cancelled) work()
        } catch (e) {
          fail(e)
        }
      },
      () => post({ type: 'unable' }),
    )
  }

  return function onMessage(m: ToWorker): void {
    try {
      if (m.type === 'start') {
        install(m.storage)
        withArts(m.req.arts, () => {
          tasks = exportTasks(m.req)
          post({ type: 'ready', total: tasks.length })
        })
      } else if (m.type === 'run') {
        if (!tasks) throw new Error('The export worker got a job before its start message.')
        run(m.job, m.steps).catch(fail)
      } else if (m.type === 'notices') {
        install(m.storage)
        const plan = () => withArts([...m.input.arts, ...m.input.goodDayArts], () => post({ type: 'notices', notices: planNotices(m.input, m.from, m.days) }))
        // The festivals of a followed people come from a file of their own (J100).
        const shown = m.input.cultures as OriginId[]
        if (needsWorld(shown)) loadToldFestivals(shown).then(plan).catch(fail)
        else plan()
      } else if (m.type === 'cancel') {
        cancelled = true
      }
    } catch (e) {
      fail(e)
    }
  }
}
