// On Your birthday (ROADMAP J91): the Buddha who looks after the birth year by Japanese custom, folded
// so the Thai answer stays first. It opens by itself for someone who follows Japan.
import type { Branch } from '../../core/ganzhi/index.ts'
import type { YMD } from '../../core/time/date.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { YEAR_BUDDHAS, japaneseAnimals } from '../../sections/birth/yearBuddha.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { lensCulture, useLens } from '../../shared/lens/lens.ts'
import { animalName } from './helpers.ts'
import { BIRTH_WORDS } from './words.ts'
import { YEAR_BUDDHA_WORDS } from './yearBuddhaWords.ts'

/** `picked` is an animal chosen by hand; otherwise the animal comes from the birth date, as Japan counts it. */
export function YearBuddha({ birth, picked }: { birth: YMD | null; picked: Branch | null }) {
  const [lang] = useLang()
  const w = pick(YEAR_BUDDHA_WORDS, lang)
  const { lens } = useLens()
  const year = (b: Branch) => pick(BIRTH_WORDS, lang).animalYear(animalName(b, lang))
  const found = birth && !picked ? japaneseAnimals(birth) : null
  const own = picked ?? found?.own
  if (!own) return null
  const d = YEAR_BUDDHAS[own]
  const other = found?.before && YEAR_BUDDHAS[found.before]
  return (
    <Fold title={w.title} eager startOpen={lensCulture(lens) === 'japanese'} className="year-buddha">
      <p>
        <strong>{w.yours(year(own), pick(d.name, lang))}</strong> <span className="cn small muted">{d.local}</span>
      </p>
      {own === '亥' && <p className="small">{w.boar}</p>}
      <p>{pick(d.means, lang)}</p>
      <p>{w.visit}</p>
      {found?.before && other && <p className="small">{w.early(lang === 'th' ? year(found.before) : animalName(found.before, lang), other === d ? null : pick(other.name, lang))}</p>}
      <p className="small muted">{w.about}</p>
      <p className="small muted">{w.term}</p>
    </Fold>
  )
}
