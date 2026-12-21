// The export workers (HANDOVER "Faster long exports (J10)"): the message protocol, that the
// document made in workers is the same to the byte as buildExport's (and as the golden files),
// cancelling, and the fallback to the page when no worker can start.
import { describe, expect, it, vi } from 'vitest'
vi.hoisted(() => {
  ;(globalThis as unknown as { process: { env: Record<string, string | undefined> } }).process.env.TZ = 'UTC'
  vi.useFakeTimers({ toFake: ['Date'] })
  vi.setSystemTime(new Date('2026-12-15T05:00:00Z'))
})
import type { Home } from '../../arts/flyingstars/home.ts'
import { PEOPLE, TODAY, chartOf, head, type GoldenPerson } from '../../golden/fixtures.ts'
import type { ExportPerson } from '../calendar/context.ts'
import { EXPORT_ARTS, buildExport, exportTasks, type ExportRequest } from '../calendar/document.ts'
import { planJobs, runExport, storageCopy, workerCount, type ExportRun, type WorkerLike } from './client.ts'
import type { FromWorker, ToWorker } from './protocol.ts'
import { createRunner, installStorage, memoryStorage } from './runner.ts'

const HOME: Home = { id: 'h', name: 'Family house', facing: 52, period: 7, year: 1998 }
const ALL = EXPORT_ARTS.map((a) => a.id)
const person = (p: GoldenPerson): ExportPerson => ({ id: p.id, name: p.name, chart: chartOf(p), names: { birth: p.birthName }, homes: [HOME] })
const FULL = { profile: true, reading: true, periods: true, days: true, goodDays: 'any' }

/** The golden export's request (src/golden/export.test.ts). */
const golden = (p: GoldenPerson, place: ExportRequest['place']): ExportRequest => ({
  person: person(p),
  second: null,
  arts: ALL,
  from: { year: 2026, month: 12, day: 15 },
  to: { year: 2026, month: 12, day: 21 },
  include: FULL,
  place,
  today: TODAY,
})

/** A request across two months and a new year, so the Good days months and the arts' month steps are shared out. */
const longer = (second = false): ExportRequest => ({
  person: person(PEOPLE[0]),
  second: second ? person(PEOPLE[1]) : null,
  arts: ALL,
  from: { year: 2026, month: 12, day: 30 },
  to: { year: 2027, month: 1, day: 3 },
  include: FULL,
  place: 'birth',
  today: TODAY,
})

const tick = () => new Promise<void>((r) => setTimeout(r, 0))

/**
 * A stand-in for a Worker: the real runner in this process, with every message copied by
 * structuredClone (as postMessage does) and delivered later, as a worker would.
 */
class FakeWorker implements WorkerLike {
  onmessage: ((e: { data: FromWorker }) => void) | null = null
  onerror: ((e: unknown) => void) | null = null
  onmessageerror: ((e: unknown) => void) | null = null
  terminated = false
  sent: ToWorker[] = []
  private handle: (m: ToWorker) => void
  constructor(install: (copy: [string, string][]) => void = () => {}) {
    this.handle = createRunner((m) => {
      const copy = structuredClone(m)
      setTimeout(() => !this.terminated && this.onmessage?.({ data: copy }), 0)
    }, install)
  }
  postMessage(m: ToWorker) {
    this.sent.push(m)
    const copy = structuredClone(m)
    setTimeout(() => !this.terminated && this.handle(copy), 0)
  }
  terminate() {
    this.terminated = true
  }
}

/** Drives the runner by hand and collects what it sends. */
function runner() {
  const got: FromWorker[] = []
  const send = createRunner((m) => got.push(m), () => {})
  return { got, send }
}
async function until(f: () => boolean) {
  for (let i = 0; i < 20000 && !f(); i++) await tick()
}

describe('export worker: the message protocol', () => {
  it('start answers ready with the number of steps', () => {
    const { got, send } = runner()
    send({ type: 'start', req: golden(PEOPLE[0], 'birth'), storage: [] })
    expect(got).toEqual([{ type: 'ready', total: exportTasks(golden(PEOPLE[0], 'birth')).length }])
  })

  it('run sends one progress per step, in order, then done', async () => {
    const req = golden(PEOPLE[0], 'birth')
    const tasks = exportTasks(req)
    const { got, send } = runner()
    send({ type: 'start', req, storage: [] })
    const steps = [0, 1, 2]
    send({ type: 'run', job: 7, steps })
    await until(() => got.some((m) => m.type === 'done'))
    expect(got.map((m) => m.type)).toEqual(['ready', 'progress', 'progress', 'progress', 'done'])
    const progress = got.filter((m) => m.type === 'progress')
    expect(progress.map((m) => m.step)).toEqual(steps)
    expect(progress.map((m) => m.job)).toEqual([7, 7, 7])
    const again = exportTasks(req)
    expect(progress.map((m) => m.text)).toEqual(steps.map((i) => again[i].run()))
    expect(got.at(-1)).toEqual({ type: 'done', job: 7 })
    expect(tasks.length).toBe(again.length)
  })

  it('a Good days month sends the days it found, without the topic detail', async () => {
    const req = golden(PEOPLE[0], 'birth')
    const month = exportTasks(req).findIndex((t) => t.found)
    const { got, send } = runner()
    send({ type: 'start', req, storage: [] })
    send({ type: 'run', job: 0, steps: [month] })
    await until(() => got.some((m) => m.type === 'done'))
    const p = got.find((m) => m.type === 'progress')!
    expect(p.type === 'progress' && p.found?.map((d) => d.iso)).toEqual(['2026-12-15', '2026-12-16', '2026-12-17', '2026-12-18', '2026-12-19', '2026-12-20', '2026-12-21'])
    expect(p.type === 'progress' && p.found?.some((d) => 'together' in d)).toBe(false)
  })

  it('cancel stops before the next step and says cancelled', async () => {
    const req = golden(PEOPLE[0], 'birth')
    const { got, send } = runner()
    send({ type: 'start', req, storage: [] })
    send({ type: 'run', job: 0, steps: [0, 1, 2, 3, 4] })
    await until(() => got.some((m) => m.type === 'progress'))
    send({ type: 'cancel' })
    await until(() => got.some((m) => m.type === 'cancelled'))
    await tick()
    expect(got.filter((m) => m.type === 'progress').length).toBe(1)
    expect(got.some((m) => m.type === 'done')).toBe(false)
  })

  it('a job before start, or a bad request, is an error', () => {
    const a = runner()
    a.send({ type: 'run', job: 0, steps: [0] })
    expect(a.got).toEqual([{ type: 'error', message: 'The export worker got a job before its start message.' }])
    const b = runner()
    b.send({ type: 'start', req: { ...golden(PEOPLE[0], 'birth'), arts: [] }, storage: [] })
    expect(b.got).toEqual([{ type: 'error', message: 'Tick at least one art.' }])
  })

  it('the page settings reach a worker, which has no localStorage of its own', () => {
    const scope: { localStorage?: Storage } = {}
    installStorage([['bazi.westernHouses', 'whole']], scope)
    expect(scope.localStorage!.getItem('bazi.westernHouses')).toBe('whole')
    expect(scope.localStorage!.getItem('missing')).toBeNull()
    // Real storage is left alone.
    const real = memoryStorage([['a', '1']])
    const withReal = { localStorage: real }
    installStorage([['a', '2']], withReal)
    expect(withReal.localStorage).toBe(real)
    expect(storageCopy(memoryStorage([['x', '1'], ['y', '2']]))).toEqual([['x', '1'], ['y', '2']])
    expect(storageCopy(undefined)).toEqual([])
  })
})

describe('export worker: sharing out the steps', () => {
  it('every step but the summary is in exactly one job, and each art stays whole and in order', () => {
    const req = longer(true)
    const tasks = exportTasks(req)
    for (const n of [1, 2, 4]) {
      const { jobs, summary } = planJobs(tasks, req, n)
      expect(tasks[summary].label).toBe('Good days: summary')
      const all = jobs.flatMap((j) => j.steps).sort((a, b) => a - b)
      expect(all).toEqual(tasks.map((_, i) => i).filter((i) => i !== summary))
      for (const a of ALL) {
        const mine = tasks.flatMap((t, i) => (t.group === a ? [i] : []))
        expect(jobs.filter((j) => j.steps.some((s) => mine.includes(s))).map((j) => j.steps)).toEqual([mine])
      }
    }
  })

  it('how many workers: by the processors, the memory and the size of the export', () => {
    expect(workerCount(100, { hardwareConcurrency: 16 })).toBe(1)
    expect(workerCount(60_000, { hardwareConcurrency: 16 })).toBe(4)
    expect(workerCount(60_000, { hardwareConcurrency: 4 })).toBe(3)
    expect(workerCount(60_000, { hardwareConcurrency: 1 })).toBe(1)
    expect(workerCount(60_000, { hardwareConcurrency: 8, deviceMemory: 2 })).toBe(2)
    expect(workerCount(60_000, {})).toBe(1)
  })
})

describe('export worker: the same document as before', () => {
  it('matches the golden export files to the byte', async () => {
    for (const p of PEOPLE) {
      const out: string[] = []
      for (const place of ['birth', 'bangkok'] as const) {
        const r = await runExport(golden(p, place), { workers: 3, makeWorker: () => new FakeWorker(), storage: [] }).result
        expect(r!.where).toBe('workers')
        out.push(head(`place: ${place}`), r!.parts.map((x) => x.text).join('\n'))
      }
      await expect(out.join('\n')).toMatchFileSnapshot(`../../golden/__snapshots__/export-${p.id}.txt`)
    }
  }, 120_000)

  it('matches buildExport across two months, with and without a second person, for one to four workers', async () => {
    for (const [second, counts] of [[false, [1, 2, 4]], [true, [3]]] as const) {
      const req = longer(second)
      const old = buildExport(req)
      for (const workers of counts) {
        const made: FakeWorker[] = []
        const seen: number[] = []
        const r = await runExport(req, { workers, makeWorker: () => (made.push(new FakeWorker()), made.at(-1)!), storage: [], onProgress: (p) => seen.push(p.done) }).result
        expect(r!.parts.map((x) => x.text).join('\n') === old).toBe(true)
        expect(made.length).toBe(workers)
        expect(made.every((w) => w.terminated)).toBe(true)
        expect(seen.at(-1)).toBe(exportTasks(req).length)
        expect(seen.every((d, i) => i === 0 || d >= seen[i - 1])).toBe(true)
      }
    }
  }, 300_000)

  it('matches buildExport when each worker has its own copy of the code, as real workers do', async () => {
    const req = longer()
    const old = buildExport(req)
    vi.resetModules()
    const a = await import('./runner.ts')
    vi.resetModules()
    const b = await import('./runner.ts')
    expect(a.createRunner).not.toBe(b.createRunner)
    const fresh = [a, b]
    class Isolated extends FakeWorker {
      constructor(i: number) {
        super()
        ;(this as unknown as { handle: (m: ToWorker) => void }).handle = fresh[i].createRunner((m) => {
          const copy = structuredClone(m)
          setTimeout(() => !this.terminated && this.onmessage?.({ data: copy }), 0)
        }, () => {})
      }
    }
    let n = 0
    const r = await runExport(req, { workers: 2, makeWorker: () => new Isolated(n++), storage: [] }).result
    expect(r!.parts.map((x) => x.text).join('\n') === old).toBe(true)
  }, 300_000)

  it('sends the page settings and one "now" to every worker', async () => {
    const made: FakeWorker[] = []
    const req = { ...golden(PEOPLE[0], 'birth'), today: undefined }
    await runExport(req, { workers: 2, makeWorker: () => (made.push(new FakeWorker()), made.at(-1)!), storage: [['bazi.westernHouses', 'whole']] }).result
    const starts = made.map((w) => w.sent.find((m) => m.type === 'start')!)
    expect(starts.map((s) => s.type === 'start' && s.storage)).toEqual([[['bazi.westernHouses', 'whole']], [['bazi.westernHouses', 'whole']]])
    const nows = starts.map((s) => (s.type === 'start' ? s.req.today?.getTime() : 0))
    expect(nows[0]).toBe(TODAY.getTime())
    expect(nows[1]).toBe(nows[0])
  })
})

describe('export worker: cancel, errors and the fallback', () => {
  it('cancel stops every worker and gives null', async () => {
    const made: FakeWorker[] = []
    let run: ExportRun | null = null
    run = runExport(longer(), {
      workers: 2,
      makeWorker: () => (made.push(new FakeWorker()), made.at(-1)!),
      storage: [],
      onProgress: (p) => p.done === 3 && run!.cancel(),
    })
    expect(await run.result).toBeNull()
    expect(made.every((w) => w.terminated)).toBe(true)
    expect(made.every((w) => w.sent.some((m) => m.type === 'cancel'))).toBe(true)
  }, 120_000)

  it('a step that fails in a worker rejects with its message', async () => {
    class Failing extends FakeWorker {
      postMessage(m: ToWorker) {
        if (m.type === 'start') setTimeout(() => this.onmessage?.({ data: { type: 'error', message: 'Western: out of range' } }), 0)
      }
    }
    await expect(runExport(golden(PEOPLE[0], 'birth'), { workers: 1, makeWorker: () => new Failing(), storage: [] }).result).rejects.toThrow('Western: out of range')
  })

  const old = () => buildExport(golden(PEOPLE[0], 'bangkok'))
  const viaPage = async (opts: Parameters<typeof runExport>[1]) => {
    const r = await runExport(golden(PEOPLE[0], 'bangkok'), { storage: [], ...opts }).result
    expect(r!.where).toBe('page')
    expect(r!.parts.map((x) => x.text).join('\n') === old()).toBe(true)
  }

  it('falls back to the page when a worker cannot be made', async () => {
    await viaPage({
      workers: 2,
      makeWorker: () => {
        throw new Error('no workers here')
      },
    })
  }, 60_000)

  it('falls back to the page when a worker fails to load', async () => {
    const made: FakeWorker[] = []
    class Broken extends FakeWorker {
      postMessage() {
        setTimeout(() => this.onerror?.(new Event('error')), 0)
      }
    }
    await viaPage({ workers: 2, makeWorker: () => (made.push(new Broken()), made.at(-1)!) })
    expect(made.every((w) => w.terminated)).toBe(true)
  }, 60_000)

  it('falls back to the page when a worker never answers', async () => {
    class Silent extends FakeWorker {
      postMessage() {}
    }
    await viaPage({ workers: 1, makeWorker: () => new Silent(), readyMs: 30 })
  }, 60_000)

  it('falls back to the page where there are no workers at all', async () => {
    expect(typeof (globalThis as { Worker?: unknown }).Worker).not.toBe('function')
    const progress: string[] = []
    await viaPage({ onProgress: (p) => progress.push(p.where) })
    expect(progress.length).toBeGreaterThan(0)
    expect(progress.every((w) => w === 'page')).toBe(true)
  }, 60_000)
})
