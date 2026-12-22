// Who a small art's picture may name, once the reader ticks it: the person chosen in the header (ROADMAP J79).
import { useLang } from '../../i18n/lang.ts'
import { usePerson } from '../../people/usePerson.ts'
import type { CardPerson } from '../../shared/picture/card.ts'
import { cardPerson } from '../../shared/picture/cardPerson.ts'

export function usePicturePeople(): CardPerson[] {
  const [lang] = useLang()
  const who = usePerson()
  return who ? [cardPerson(who.person, who.index, lang)] : []
}
