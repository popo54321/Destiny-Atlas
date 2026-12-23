import { Chips } from '../../shared/answer/Chips.tsx'
import { shortDate } from '../../i18n/dates.ts'
import { isoOf, type YMD } from '../../core/time/index.ts'
import { MAX_YEARS, PRESETS } from '../../export/calendar/range.ts'
import { pick, type Lang } from '../../i18n/lang.ts'
import { PRESET_TH, type Options } from './options.ts'
import { EXPORT_PAGE_WORDS as W } from './words.ts'
import DateField from '../../core/ui/DateField.tsx'

/** The time frame: a preset or two dates, and whose clock the calendar uses. */
export default function TimeFrameFieldset({ opts, update, range, days, noBirthPlace, lang }: { opts: Options; update: (o: Partial<Options>) => void; range: { from: YMD; to: YMD } | null; days: number; noBirthPlace: boolean | undefined; lang: Lang }) {
  const w = pick(W, lang)
  return (
    <fieldset className="export-fs">
      <legend>{w.timeFrame}</legend>
      <div className="export-shortcuts">
        <Chips<Options['preset']>
          options={[...PRESETS.map((p) => ({ id: p.id, label: lang === 'th' ? PRESET_TH[p.id] : p.label })), { id: 'custom', label: w.custom }]}
          value={opts.preset}
          onChange={(preset) => update({ preset, ...(preset === 'custom' && range ? { from: isoOf(range.from), to: isoOf(range.to) } : {}) })}
        />
      </div>
      {opts.preset === 'custom' ? (
        <div className="export-dates">
          <DateField label={w.from} value={opts.from} onChange={(from) => update({ from })} />
          <DateField label={w.toLabel} value={opts.to} onChange={(to) => update({ to })} />
        </div>
      ) : (
        range && (
          <p className="small">
            {shortDate(isoOf(range.from))} {w.to} {shortDate(isoOf(range.to))}
          </p>
        )
      )}
      <p className="small muted">
        {w.maxDays(days, MAX_YEARS)}
      </p>
      <div className="small">
        <div>{w.timesOnTheCalendar}</div>
        <label>
          <input type="radio" name="export-place" checked={opts.place === 'birth'} onChange={() => update({ place: 'birth' })} /> {w.theBirthPlace}
        </label>{' '}
        <label>
          <input type="radio" name="export-place" checked={opts.place === 'bangkok'} onChange={() => update({ place: 'bangkok' })} /> {w.bangkok}
        </label>
        {noBirthPlace && <span className="muted"> {w.thisBirthPlaceHas}</span>}
      </div>
    </fieldset>
  )
}
