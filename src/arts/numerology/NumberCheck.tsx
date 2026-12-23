import { PLAIN_NU_VIEW } from './plainView.ts'
import { useState } from 'react'
import { pick } from '../../i18n/lang.ts'
import { useWords } from '../../core/text/t.ts'
import NumberChecker from '../../shared/numbers/NumberChecker.tsx'
import { NUMBER_WORDS } from '../../shared/numbers/words.ts'
import type { NumberKind } from '../../shared/numbers/words.types.ts'
import type { DayPlanet } from '../../sections/names/check.ts'

const KINDS: readonly NumberKind[] = ['phone', 'plate', 'house', 'bank']

/** Checks a phone number, car plate, house number or bank account: the same checker as the Lucky numbers page. */
export default function NumberCheck({ birth }: { birth: DayPlanet }) {
  const w = useWords(NUMBER_WORDS)
  const [kind, setKind] = useState<NumberKind>('phone')
  const [value, setValue] = useState('')
  return (
    <div className="nu-number" data-no-ask>
      <h3>{pick(PLAIN_NU_VIEW).checkANumber}</h3>
      <label className="names-field">
        <span className="small muted">{w.kind}</span>
        <select
          value={kind}
          onChange={(e) => {
            setKind(e.target.value as NumberKind)
            setValue('')
          }}
        >
          {KINDS.map((k) => (
            <option key={k} value={k}>
              {w.kinds[k]}
            </option>
          ))}
        </select>
      </label>
      <NumberChecker kind={kind} value={value} onChange={setValue} birth={birth} />
      <p className="small muted">
        {pick(PLAIN_NU_VIEW).thisIsThaiPopular} <a href="#names">{pick(PLAIN_NU_VIEW).moreOnNamesPage}</a>
      </p>
    </div>
  )
}
