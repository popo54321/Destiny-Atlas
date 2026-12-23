// The English words of the town search. The Thai is in placeWords.th.ts.
import type { PlaceWords } from './placeWords.types.ts'
import { TH } from './placeWords.th.ts'

const EN: PlaceWords = {
  found: (n) => (n === 1 ? '1 town found, in the list below.' : `${n} towns found. Pick one from the list below.`),
  picked: (town) => `Picked ${town}.`,
  searching: 'Searching…',
  offline: 'No internet right now, so this looks through the app’s own list of towns. A big town nearby is fine.',
  notFound: 'We couldn’t find that town. Try the province, or a bigger town nearby.',
  stillUsing: (town) => `For now the app still uses ${town}.`,
}

export const PLACE_WORDS = { en: EN, th: TH }
