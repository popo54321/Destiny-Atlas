// กราฟชีวิต (ROADMAP J79): this year's part first, then the strongest parts and the ones to look after,
// then the graph. All twelve readings and the sums are folded underneath.
import { todayYmd } from '../../core/time/index.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { levelOf, lifeGraph, pointsTo } from '../../sections/small/lifeGraph.ts'
import { tooEarly } from '../../sections/small/sevenNumbers.ts'
import { LIFE_PARTS, LIFE_SOURCES, LIFE_WORDS } from '../../sections/small/lifeGraphText.ts'
import type { SmallCardProps } from '../../sections/small/registry.ts'
import { Fold } from '../../shared/answer/Fold.tsx'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { SharePicture } from '../../shared/picture/SharePicture.tsx'
import { Sources } from '../shelf/Shelf.tsx'
import { usePicturePeople } from './picturePeople.ts'
import './small.css'

export function LifeGraph({ chart }: SmallCardProps) {
  const [lang] = useLang()
  const w = pick(LIFE_WORDS, lang)
  const people = usePicturePeople()
  const outside = tooEarly(chart, lang)
  if (outside) return <p>{outside}</p>
  const me = lifeGraph(chart, todayYmd())
  const name = (i: number) => pick(LIFE_PARTS[i].name, lang)
  const says = (i: number) => pick(LIFE_PARTS[i][levelOf(me.numbers[i])], lang)
  const list = (parts: readonly number[], tone: string) => (
    <ul className="seven-lines">
      {parts.map((i) => (
        <li key={i} className={`seven-line ${tone}`} data-ask-as="line">
          <strong>{name(i)}</strong>
          <p>{says(i)}</p>
        </li>
      ))}
    </ul>
  )
  return (
    <div className="small-art life-graph" data-ask>
      <p>{w.intro}</p>
      <h4>{w.nowTitle(me.age)}</h4>
      <div className="seven-line" data-ask-as="line">
        <strong>{name(me.now)}</strong>
        <p>
          {says(me.now)} {pointsTo(me.numbers[me.now]) !== me.now && w.leads(name(pointsTo(me.numbers[me.now])))}
        </p>
      </div>
      <h4>{w.strongTitle}</h4>
      {list(me.strong, 'good')}
      <h4>{w.weakTitle}</h4>
      {list(me.weak, 'care')}
      <h4>{w.graphTitle}</h4>
      <ul className="life-bars">
        {me.numbers.map((n, i) => (
          <li key={i} className={i === me.now ? 'now' : undefined} title={`${name(i)}: ${n}, ${w.level[levelOf(n)]}`}>
            <span className="life-name">
              {name(i)}
              {i === me.now && <small> ({w.thisYear})</small>}
            </span>
            <span className="life-track">
              <i style={{ width: `${(n / 12) * 85}%` }} aria-hidden="true" />
              <b>{n}</b>
            </span>
          </li>
        ))}
      </ul>
      <p className="small muted">{w.graphNote}</p>
      <Fold title={w.allTitle}>
        <ul className="seven-lines">
          {me.numbers.map((n, i) => (
            <li key={i} className="seven-line">
              <strong>
                {name(i)}: {n}
              </strong>{' '}
              <small className="muted" lang="th">
                {LIFE_PARTS[i].term}
              </small>
              <p>{says(i)}</p>
              {pointsTo(n) !== i && <p className="small muted">{w.linked(name(pointsTo(n)))}</p>}
            </li>
          ))}
        </ul>
      </Fold>
      <Fold title={w.howTitle}>
        {w.how.map((x) => (
          <p key={x}>{x}</p>
        ))}
        <Sources sources={LIFE_SOURCES} />
      </Fold>
      {me.dayBefore && <p className="small muted">{w.dayBefore}</p>}
      {!chart.input.time && <p className="small muted">{w.noTime}</p>}
      {/* The age, and so this year's part, stays off the picture: it would give the birth year away. */}
      <SharePicture
        name="holy-moo-life-graph"
        label={w.share}
        people={people}
        card={() => ({ over: w.pictureOver, title: w.title, lines: [], chart: { max: 12, bars: me.numbers.map((value, i) => ({ label: name(i), value })) } })}
      />
      <AskAi title={w.title} />
    </div>
  )
}
