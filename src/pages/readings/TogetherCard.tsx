import { yearsFor } from '../../i18n/yearText.ts'
import type { GroupInfo } from '../../systems/groups.ts'
import { tr, useLang, pick } from '../../i18n/lang.ts'
import { GROUP_THEME, groupThemeStyle, themeStyle } from '../../systems/themes.ts'
import type { NoteKind, Together } from '../../systems/together.ts'
import { READINGS_PAGE_WORDS as W } from './words.ts'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { Native } from '../../shared/Native.tsx'

const TAG: Record<NoteKind, { en: string; th: string }> = {
  agree: { en: W.en.agree, th: W.th.agree },
  differ: { en: W.en.differ, th: W.th.differ },
  note: { en: W.en.note, th: W.th.note },
}

/**
 * The answer card of a culture's readings (ROADMAP J20): each art's main results side by side. Where
 * the arts agree or differ folds up under it. `group` carries the culture's name in the reader's language (see groupText). */
export default function TogetherCard({ group, together: said, onJump }: { group: GroupInfo; together: Together; onJump: (id: string) => void }) {
  const [lang] = useLang()
  const together = yearsFor(said, lang)
  const single = together.arts.length === 1
  return (
    <section className="card together art-theme" id={`together-${group.id}`} style={groupThemeStyle(group.id)} data-art={GROUP_THEME[group.id]} data-ask>
      <h2>{single ? pick(W).atAGlance : pick(W).readTogetherTitle}</h2>
      <p className="muted small" data-no-ask>
        {single
          ? pick(W).allSystemsNote
          : pick(W).groupNote(group.name)}
      </p>
      <div className="together-grid">
        {together.arts.map((a) => (
          <article key={a.id} className="together-art" style={themeStyle(a.id)}>
            <h3>
              <button className="link together-jump" data-ask-keep onClick={() => onJump(a.id)}>
                {a.name}
              </button>{' '}
              <Native of={a.native} name={a.name} className="native" />
            </h3>
            <p className="together-headline">{a.headline}</p>
            {a.facts.length > 0 && (
              <dl>
                {a.facts.map((f) => (
                  <div key={f.label} className="together-fact">
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </article>
        ))}
      </div>
      {together.notes.length > 0 && (
        <details className="together-more">
          <summary className="together-sub">{single ? pick(W).acrossTraditions : pick(W).whereTheyMeet}</summary>
          <ul className="together-notes">
            {together.notes.map((n) => (
              <li key={n.title}>
                <span className={`tn-tag ${n.kind}`}>{tr(TAG[n.kind])}</span> <b>{n.title}{lang === 'th' ? '' : '.'}</b> {n.text}
              </li>
            ))}
          </ul>
        </details>
      )}
      <AskAi title={`${pick(W).tradition(group.name)}: ${single ? pick(W).atAGlance : pick(W).readTogetherTitle}`} />
    </section>
  )
}
