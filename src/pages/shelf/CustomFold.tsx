// One people's custom as a closed line inside a "what others do" fold (J106: vows, the compass): its text,
// its sources, and the button to follow that people.
import type { ReactNode } from 'react'
import { pick, useLang } from '../../i18n/lang.ts'
import type { LocalName, Source } from '../../sections/content.types.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { FollowPeople } from '../../shared/lens/FollowPeople.tsx'
import type { OriginId } from '../../systems/regions.ts'
import { Sources } from './Shelf.tsx'

export function CustomFold({ title, note, local, origins, sources, children }: { title: string; /** Shows while closed. */ note?: string; /** Its name in its own language. */ local?: readonly LocalName[]; origins: readonly OriginId[]; sources: readonly Source[]; children: ReactNode }) {
  const [lang] = useLang()
  return (
    <Fold title={title} note={note} className="custom-fold">
      <div className="card">
        {children}
        {local && <p className="small muted">{local.map((x) => `${pick(x.lang, lang)}: ${x.text}`).join(' · ')}</p>}
      </div>
      <Sources sources={sources} />
      <FollowPeople origins={origins} />
    </Fold>
  )
}
