// The Export tab: pick a person, the arts and a time frame, and get one Markdown
// document that Claude can read: the profiles, the periods and a day-by-day calendar.
// The form's parts are PersonFieldset, ArtsFieldset, TimeFrameFieldset and
// IncludeFieldset; the finished document is ExportResult.
import { useLens } from '../../shared/lens/lens.ts'
import { useEffect, useMemo, useRef, useState } from 'react'
import { personFor, usePersonChart } from '../../people/usePerson.ts'
import { useLang } from '../../i18n/lang.ts'
import { copyText, download, tFor } from '../../core/text/index.ts'
import { usePageArt } from '../../systems/pageTheme.ts'
import { loadHomes, useNameEntry } from '../../arts/personData.ts'
import { birthPlace, type ExportPerson } from '../../export/calendar/context.ts'
import { checkRequest, estimateChars, type ExportRequest, type Include } from '../../export/calendar/document.ts'
import { runExport, type ExportRun, type Progress } from '../../export/worker/client.ts'
import { MAX_YEARS, parseIso, presetRange, spanDays } from '../../export/calendar/range.ts'
import { isoOf } from '../../core/time/index.ts'
import type { ArtId } from '../../arts/types.ts'
import NoSlot from '../../shared/lens/NoSlot.tsx'
import { noneHas } from '../../arts/registry.ts'
import { ALL_ARTS, BIG, exportPerson, fileSafe, loadOptions, saveOptions, todayYmd, type Options, type Part } from './options.ts'
import PersonFieldset from './PersonFieldset.tsx'
import ArtsFieldset from './ArtsFieldset.tsx'
import TimeFrameFieldset from './TimeFrameFieldset.tsx'
import IncludeFieldset from './IncludeFieldset.tsx'
import ExportResult from './ExportResult.tsx'
import OneQuestion from './OneQuestion.tsx'
import '../../systems/themes.css'
import './export.css'
import { EXPORT_PAGE_WORDS as W } from './words.ts'
import { pick as pickWords } from '../../i18n/lang.ts'

export default function ExportPage() {
  const who = usePersonChart()
  const s = who.people
  const [lang] = useLang()
  const t = tFor(lang)
  const w = pickWords(W, lang)
  const [savedOpts, setOpts] = useState<Options>(loadOptions)
  // Only the arts in the app-wide choice of what to see (ROADMAP J16); if none of the saved
  // arts is in it, every art in it.
  const lens = useLens()
  const opts = useMemo<Options>(() => {
    const arts = savedOpts.arts.filter(lens.has)
    return { ...savedOpts, arts: arts.length || !savedOpts.arts.length ? arts : ALL_ARTS.filter(lens.has) }
  }, [savedOpts, lens])
  usePageArt(opts.arts.length === 1 ? opts.arts[0] : null)
  const [secondId, setSecondId] = useState<string>('')
  const [result, setResult] = useState<{ key: string; parts: Part[]; name: string; from: string; to: string } | null>(null)
  const [progress, setProgress] = useState<Progress | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const [cancelled, setCancelled] = useState(false)
  const run = useRef<ExportRun | null>(null)
  // Leaving the page stops an export that is still running, so its workers don't go on using the processor.
  useEffect(() => () => run.current?.cancel(), [])

  const update = (o: Partial<Options>) =>
    setOpts((prev) => {
      const next = { ...prev, ...o }
      saveOptions(next)
      return next
    })
  const setInclude = (i: Partial<Include>) => update({ include: { ...opts.include, ...i } })

  const index = (id: string) => s.people.findIndex((x) => x.id === id)
  const mainP = who.person
  const secondP = secondId && secondId !== mainP.id ? s.people.find((x) => x.id === secondId) : undefined
  const mainNames = useNameEntry(mainP.id)
  const secondNames = useNameEntry(secondP?.id)
  // The first person comes from the header; the second is worked out the same way.
  const whoB = useMemo(() => (secondP ? personFor(s, secondP, lang) : null), [s, secondP, lang])
  const main = useMemo(() => exportPerson(who, mainNames), [who, mainNames])
  const second = useMemo(() => exportPerson(whoB, secondNames), [whoB, secondNames])

  // The range: a preset counts from today; Custom uses the two dates as typed.
  const range = useMemo(() => {
    if (opts.preset !== 'custom') return presetRange(opts.preset, todayYmd())
    const from = parseIso(opts.from)
    const to = parseIso(opts.to)
    return from && to ? { from, to } : null
  }, [opts.preset, opts.from, opts.to])
  const days = range ? spanDays(range.from, range.to) : 0
  const rangeProblem = range ? checkRequest({ ...range, arts: opts.arts }) : null
  // The page shows the reason in its own language; checkRequest's English stays the export's rule.
  const rangeProblemTh = !rangeProblem ? null : days < 1 ? 'วันสิ้นสุดอยู่ก่อนวันเริ่มต้น' : rangeProblem.startsWith('The range') ? `ช่วงนี้ยาว ${days} วัน ทำได้มากที่สุด ${MAX_YEARS} ปี` : 'ติ๊กอย่างน้อยหนึ่งศาสตร์'
  const problem = !range ? w.enterBothDates : (rangeProblem && t(rangeProblem, rangeProblemTh!)) ?? main.error ?? second.error ?? null
  const estimate = range && days > 0 ? estimateChars({ ...range, arts: opts.arts, include: opts.include, second: second.person }) : 0
  const noBirthPlace = main.person && opts.place === 'birth' && !birthPlace(main.person.chart)
  const key = JSON.stringify([mainP.id, mainP.updated, secondP?.id, secondP?.updated, opts.arts, range && isoOf(range.from), range && isoOf(range.to), opts.place, opts.include, mainNames, secondNames])

  const generate = async () => {
    if (problem || !range || !main.person) return
    run.current?.cancel()
    setError(null)
    setCopied(false)
    setCancelled(false)
    const withHomes = (p: ExportPerson): ExportPerson => ({ ...p, homes: loadHomes(p.id) })
    const req: ExportRequest = {
      person: withHomes(main.person),
      second: second.person ? withHomes(second.person) : null,
      arts: opts.arts,
      from: range.from,
      to: range.to,
      include: opts.include,
      place: opts.place,
    }
    // The export is made in workers (src/export/worker/), so the page never stops while it runs;
    // with no workers it is made in the page, as before.
    setProgress({ done: 0, total: 1, label: '', where: 'workers' })
    let mine = true
    const me = runExport(req, { onProgress: (p) => mine && setProgress(p) })
    const cancel = me.cancel
    me.cancel = () => {
      mine = false
      cancel()
    }
    run.current = me
    try {
      const out = await me.result
      if (run.current !== me || !out) return
      setResult({ key, parts: out.parts, name: main.person.name, from: isoOf(range.from), to: isoOf(range.to) })
    } catch (e) {
      if (run.current === me) setError(e instanceof Error ? e.message : String(e))
    } finally {
      if (run.current === me) {
        run.current = null
        setProgress(null)
      }
    }
  }
  const stop = () => {
    run.current?.cancel()
    run.current = null
    setProgress(null)
    setCancelled(true)
  }

  // A ten-year export is about 10 MB of text, so it is joined once, not on every change of the form.
  const text = useMemo(() => (result ? result.parts.map((p) => p.text).join('\n') : ''), [result])
  const stale = result !== null && result.key !== key
  const copy = async () => {
    try {
      await copyText(text)
      setCopied(true)
    } catch {
      setError(w.copyFailed)
    }
  }
  const saveFile = () => {
    if (!result) return
    download(`calendar-${fileSafe(result.name)}-${result.from}-to-${result.to}.md`, text, 'text/markdown;charset=utf-8')
  }

  const toggleArt = (id: ArtId, on: boolean) => update({ arts: ALL_ARTS.filter((a) => (a === id ? on : opts.arts.includes(a))) })
  const pickOnly = (ids: ArtId[]) => update({ arts: ALL_ARTS.filter((a) => ids.includes(a)) })

  return (
    <div className="export-page">
      <OneQuestion who={who} />
      <div className="card">
        <h2>{w.exportForClaude}</h2>
        <p className="small muted">
          {w.intro}
        </p>

        <PersonFieldset mainP={mainP} mainIndex={index(mainP.id)} secondP={secondP} setSecondId={setSecondId} lang={lang} />

        {noneHas(lens.arts, 'export') && <NoSlot arts={lens.arts} slot="export" lang={lang} />}
        <ArtsFieldset arts={opts.arts} allowed={ALL_ARTS.filter(lens.has)} pickOnly={pickOnly} toggleArt={toggleArt} lang={lang} />

        <TimeFrameFieldset opts={opts} update={update} range={range} days={days} noBirthPlace={noBirthPlace} lang={lang} />

        <IncludeFieldset include={opts.include} setInclude={setInclude} lang={lang} />

        <div className="export-go">
          <button className="btn" disabled={!!problem || progress !== null} onClick={generate}>
            {result && !stale ? w.makeItAgain : w.makeTheExport}
          </button>
          {progress && (
            <button className="btn secondary" onClick={stop}>
              {w.stop}
            </button>
          )}
          <span className="small muted">
            {problem ? <span className="error-text">{problem}</span> : w.aboutCharacters(estimate.toLocaleString('en-GB'))}
            {!problem && estimate > BIG && w.thatMayBeToo}
          </span>
        </div>
        {progress && (
          <div className="export-progress small" role="status">
            <progress value={progress.done} max={progress.total} /> {progress.label} ({w.of(Math.min(progress.done + 1, progress.total), progress.total)})
            {progress.where === 'workers' && <div className="muted export-progress-note">{w.workingInBackground}</div>}
          </div>
        )}
        {cancelled && !progress && <div className="small muted" role="status">{w.cancelled}</div>}
        {error && <div className="error small">{error}</div>}
        <p className="small muted">
          {lang === 'th' ? (
            <>
              ถ้าอยากถามเรื่องดวงจีนอย่างเดียว ไปที่ดวงจีนใน<a href="#read">หน้าดวงของฉัน</a> แล้วกด “<b>คัดลอกดวงนี้ไปถาม AI</b>”
            </>
          ) : (
            <>
              Only want the Chinese birth chart (Bazi)? Open Bazi under <a href="#read">Me</a> and tap <b>Copy for AI</b>.
            </>
          )}
        </p>
      </div>

      {result && (
        <ExportResult parts={result.parts} text={text} copied={copied} stale={stale} copy={copy} saveFile={saveFile} lang={lang} />
      )}
    </div>
  )
}
