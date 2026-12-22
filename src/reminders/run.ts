// Plans the notices away from the page: looking for good days with every art takes about a tenth
// of a second for each day, more on a phone. The export's worker file does it (it holds the same
// rules already, so the app has no second copy to download). Where no worker starts, the page
// plans them itself, one day at a time, so it keeps answering.
import { realWorker, storageCopy, workerCount, type WorkerLike } from '../export/worker/client.ts'
import { isLoaded, loadArts } from '../arts/load.ts'
import { loadToldFestivals } from '../sections/world.ts'
import type { OriginId } from '../systems/regions.ts'
import { addDays, type YMD } from '../core/time/index.ts'
import type { Notice, PlanInput } from './plan.ts'

/** Days in one worker's helping. */
const BLOCK = 30
/** How long one helping may take before the page gives up on the worker. */
const PATIENCE = 120_000

export interface RunOptions {
  /** 0 to 1, while the work goes on. */
  onProgress?: (part: number) => void
  makeWorker?: (() => WorkerLike) | null
}

function inWorker(make: () => WorkerLike, input: PlanInput, from: YMD, days: number): Promise<Notice[]> {
  return new Promise((resolve, reject) => {
    const w = make()
    const end = (then: () => void) => {
      clearTimeout(timer)
      w.onmessage = w.onerror = null
      w.terminate()
      then()
    }
    const fail = () => end(() => reject(new Error('The reminders could not be planned in a worker.')))
    const timer = setTimeout(fail, PATIENCE)
    w.onerror = fail
    w.onmessageerror = fail
    w.onmessage = ({ data: m }) => (m.type === 'notices' ? end(() => resolve(m.notices)) : fail())
    w.postMessage({ type: 'notices', input, from, days, storage: storageCopy() })
  })
}

async function inPage(input: PlanInput, from: YMD, days: number): Promise<Notice[]> {
  const { planNotices } = await import('./plan.ts')
  // An art whose file can't be fetched is left out, so the rest of the reminders still come.
  await loadArts([...input.arts, ...input.goodDayArts])?.catch(() => {})
  await loadToldFestivals(input.cultures as OriginId[])
  const ready = { ...input, arts: input.arts.filter(isLoaded), goodDayArts: input.goodDayArts.filter(isLoaded) }
  const out: Notice[] = []
  for (let i = 0; i < days; i++) {
    await new Promise((r) => setTimeout(r, 0))
    out.push(...planNotices(ready, addDays(from, i), 1))
  }
  return out
}

/** The notices for `days` days from `from`: planNotices' own answer, made without stopping the page. */
export async function makeNotices(input: PlanInput, from: YMD, days: number, opts: RunOptions = {}): Promise<Notice[]> {
  if (!input.settings.on.length) return []
  const blocks = Array.from({ length: Math.ceil(days / BLOCK) }, (_, i) => ({ from: addDays(from, i * BLOCK), days: Math.min(BLOCK, days - i * BLOCK) }))
  const found: Notice[][] = blocks.map(() => [])
  let make = opts.makeWorker !== undefined ? opts.makeWorker : typeof Worker === 'function' && input.settings.on.includes('goodDay') ? realWorker : null
  let next = 0
  let done = 0
  const lane = async () => {
    while (next < blocks.length) {
      const i = next++
      const b = blocks[i]
      found[i] = make
        ? await inWorker(make, input, b.from, b.days).catch(() => {
            make = null
            return inPage(input, b.from, b.days)
          })
        : await inPage(input, b.from, b.days)
      opts.onProgress?.(++done / blocks.length)
    }
  }
  const lanes = make ? Math.min(blocks.length, workerCount(Infinity)) : 1
  await Promise.all(Array.from({ length: lanes }, lane))
  return found.flat()
}
