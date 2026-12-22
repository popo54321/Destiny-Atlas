// The last line of a small art's card (J108): where its rules come from, folded.
import { pick } from '../../i18n/lang.ts'
import type { Source } from '../../sections/content.types.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { Sources } from '../shelf/Shelf.tsx'

const TITLE = { en: 'Where the rules come from', th: 'กฎเหล่านี้มาจากไหน' }

export function SmallAbout({ lines, sources }: { lines: readonly string[]; sources: readonly Source[] }) {
  return (
    <Fold title={pick(TITLE)}>
      {lines.map((l) => (
        <p key={l}>{l}</p>
      ))}
      <Sources sources={sources} />
    </Fold>
  )
}
