import { PLAIN_NU_VIEW } from './plainView.ts'
import { pick } from '../../i18n/lang.ts'
import { nameParts, type YRule } from './numerology.ts'
import type { numerologyChart } from './reading.ts'
import type { NameEntry } from './names.ts'
import type { PlainNumerologyView } from './plainView.ts'

/** The names the numbers are worked out from: full name at birth, the name used now, the Thai name, and how Y counts. */
export default function NamesCard({ entry, birthField, save, usingStored, f, pv }: { entry: NameEntry; birthField: string; save: (p: Partial<NameEntry>) => void; usingStored: boolean; f: ReturnType<typeof numerologyChart>['full']; pv: PlainNumerologyView }) {
  return (
    <section className="card nu-names">
      <h2>{pick(PLAIN_NU_VIEW).numerology}</h2>
      <p className="small muted">
        {pick(PLAIN_NU_VIEW).numerologyNeedsTheFull}
      </p>
      <div className="nu-fields">
        <label>
          {pick(PLAIN_NU_VIEW).fullNameAtBirth}
          <input value={birthField} placeholder={pick(PLAIN_NU_VIEW).nameExample} onChange={(e) => save({ birth: e.target.value })} />
        </label>
        <label>
          {pick(PLAIN_NU_VIEW).nameYouUseNow} <span className="muted">{pick(PLAIN_NU_VIEW).optional}</span>
          <input value={entry.current ?? ''} placeholder={pick(PLAIN_NU_VIEW).nicknameOrMarriedName} onChange={(e) => save({ current: e.target.value })} />
        </label>
        <label>
          {pick(PLAIN_NU_VIEW).thaiName} <span className="muted">{pick(PLAIN_NU_VIEW).optional}</span>
          <input value={entry.thai ?? ''} placeholder="ชื่อ นามสกุล" lang="th" onChange={(e) => save({ thai: e.target.value })} />
        </label>
        <label>
          {pv.yLabel}
          <select value={entry.y ?? 'auto'} onChange={(e) => save({ y: e.target.value as YRule })}>
            <option value="auto">{pick(PLAIN_NU_VIEW).byTheUsualRule}</option>
            <option value="vowel">{pick(PLAIN_NU_VIEW).alwaysAVowel}</option>
            <option value="consonant">{pick(PLAIN_NU_VIEW).alwaysAConsonant}</option>
          </select>
        </label>
      </div>
      {usingStored && <p className="small nu-note">{pick(PLAIN_NU_VIEW).thisIsTheName}</p>}
      {!f && birthField.trim() && (
        <p className="small nu-note">
          {nameParts(birthField).length
            ? pick(PLAIN_NU_VIEW).theNameNumbersNeed
            : pick(PLAIN_NU_VIEW).thePythagoreanNumbersNeed}
        </p>
      )}
    </section>
  )
}
