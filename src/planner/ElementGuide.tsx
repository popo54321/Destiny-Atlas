// The "Using your elements" card (ROADMAP J15), on Readings and in "Print my year".
import type { GdPerson } from '../calendar/gooddays/person.ts'
import { tr, type Lang, type Tr } from '../i18n/lang.ts'
import { elementGuide, type ElementUse } from './elements.ts'
import { AskAi } from '../shared/askai/AskAi.tsx'
import './planner.css'

const W = {
  title: { en: 'Using your elements', th: 'ใช้ธาตุของคุณในชีวิตจริง' },
  term: '五行 用神',
  lead: (dm: Tr, helps: Tr[]): Tr => ({
    en: `Your own element is ${dm.en}. Your chart needs ${helps.map((h) => h.en).join(' and ')} most. Here is how to bring ${helps.length > 1 ? 'them' : 'it'} into your day.`,
    th: `ธาตุประจำตัวของคุณคือธาตุ${dm.th} ดวงของคุณต้องการ${helps.map((h) => `ธาตุ${h.th}`).join('และ')}มากที่สุด เอาไปใช้ในชีวิตประจำวันได้แบบนี้`,
  }),
  first: (el: Tr): Tr => ({ en: `${el.en}: helps you most`, th: `ธาตุ${el.th}: ช่วยคุณมากที่สุด` }),
  second: (el: Tr): Tr => ({ en: `${el.en}: helps you next`, th: `ธาตุ${el.th}: ช่วยรองลงมา` }),
  less: (el: Tr): Tr => ({ en: `${el.en}: use less`, th: `ธาตุ${el.th}: ใช้ให้น้อย` }),
  lessLead: {
    en: 'This element tips your chart further out of balance. No need to keep away from it; just don’t make it the main thing around you.',
    th: 'ธาตุนี้ทำให้ดวงเสียสมดุลยิ่งขึ้น ไม่ต้องหลบเลี่ยงเด็ดขาด แค่อย่าให้เป็นของหลักรอบตัว',
  },
  colours: { en: 'Colours to wear', th: 'สีที่ควรใส่' },
  coloursLess: { en: 'Colours', th: 'สี' },
  directions: { en: 'Side of town or of a room to use', th: 'ฝั่งของเมืองหรือของห้องที่ควรใช้' },
  directionsLess: { en: 'Sides to use less', th: 'ฝั่งที่ควรใช้ให้น้อย' },
  faceToo: (d: Tr): Tr => ({ en: `Good for you to face as well: ${d.en}.`, th: `หันหน้าไปทาง${d.th}ก็ดีกับคุณด้วย` }),
  faceStill: (d: Tr): Tr => ({ en: `Facing ${d.en} is still good for you: that is about which way you look, not where you are.`, th: `หันหน้าไปทาง${d.th}ยังดีกับคุณ ข้อนี้พูดถึงฝั่งที่อยู่ ส่วนหันหน้าไปทางไหนเป็นอีกเรื่อง` }),
  places: { en: 'Places that suit you', th: 'ที่ที่เหมาะกับคุณ' },
  objects: { en: 'Things to keep near you', th: 'ของที่ควรมีไว้ใกล้ตัว' },
  objectsLess: { en: 'Things', th: 'ของ' },
  shapes: { en: 'Shapes', th: 'รูปทรง' },
  work: { en: 'Work that suits you (a modern custom)', th: 'งานที่เหมาะ (ความเชื่อสมัยใหม่)' },
  gua: (n: number): Tr => ({ en: `Your four good directions (Gua number ${n})`, th: `ทิศดีสี่ทิศของคุณ (เลขกัว ${n})` }),
  guaLead: {
    en: 'Let these decide which way you face. From feng shui: face one of these when you work, sleep with your head towards one, or set your desk so you look that way. The sides above are only about where to go or which part of a room to use.',
    th: 'จะหันไปทางไหนให้ใช้ทิศชุดนี้ จากฮวงจุ้ย ส่วนฝั่งที่บอกไว้ข้างบนใช้เลือกว่าจะไปที่ไหนหรือใช้ส่วนไหนของห้อง หันหน้าไปทางทิศเหล่านี้ตอนทำงาน นอนหันหัวไปทางนั้น หรือจัดโต๊ะให้มองไปทางนั้น',
  },
  guaRow: (dir: Tr, use: Tr): Tr => ({ en: `${dir.en}: for ${use.en}`, th: `ทิศ${dir.th}: เรื่อง${use.th}` }),
  note: {
    en: 'Colours, directions, places, things and shapes follow the classical five-element table (五行, as in 《五行大義》 from about 594) and the eight trigrams (後天八卦). The kinds of work are a modern Chinese custom. Your helpful elements come from a first reading of how strong your chart is (用神), the same one the lucky colours use. The four directions come from your birth year and sex (命卦, Eight Mansions 八宅).',
    th: 'สี ทิศ สถานที่ สิ่งของ และรูปทรง เป็นไปตามตารางห้าธาตุแบบดั้งเดิม (五行 ตามตำรา 《五行大義》 ราว ค.ศ. 594) และแปดทิศของปากั้ว (後天八卦) ส่วนประเภทงานเป็นความเชื่อจีนสมัยใหม่ ธาตุที่ช่วยคุณมาจากการประเมินกำลังดวงเบื้องต้น (用神) ชุดเดียวกับที่ใช้หาสีมงคล ส่วนทิศดีสี่ทิศคิดจากปีเกิดและเพศของคุณ (命卦 ฮวงจุ้ยแปดทิศ 八宅)',
  },
}

function Swatches({ u, lang }: { u: ElementUse; lang: Lang }) {
  return (
    <span className="luck-swatches">
      {u.colours.map((c) => (
        <span key={c.hex} className="luck-swatch">
          <span className="luck-dot" style={{ background: c.hex }} aria-hidden="true" />
          {tr(c.name, lang)}
        </span>
      ))}
    </span>
  )
}

function Helps({ u, face, head, lang }: { u: ElementUse; face: Tr | null; head: Tr; lang: Lang }) {
  return (
    <div className="el-block helps">
      <h4>{tr(head, lang)}</h4>
      <dl>
        <dt>{tr(W.colours, lang)}</dt>
        <dd><Swatches u={u} lang={lang} /></dd>
        <dt>{tr(W.directions, lang)}</dt>
        <dd>
          {tr(u.directions, lang)}
          {face && <span className="small muted"> {tr(W.faceToo(face), lang)}</span>}
        </dd>
        <dt>{tr(W.places, lang)}</dt>
        <dd>{tr(u.places, lang)}</dd>
        <dt>{tr(W.objects, lang)}</dt>
        <dd>{tr(u.objects, lang)}</dd>
        <dt>{tr(W.shapes, lang)}</dt>
        <dd>{tr(u.shapes, lang)}</dd>
        <dt>{tr(W.work, lang)}</dt>
        <dd>{tr(u.work, lang)}</dd>
      </dl>
    </div>
  )
}

export function ElementGuideCard({ person, lang, ask }: { person: GdPerson; lang: Lang; /** With an "Ask AI" button; not on the pages to print. */ ask?: boolean }) {
  const g = elementGuide(person)
  return (
    <section className="card el-guide" data-ask={ask || undefined}>
      <h3>
        {tr(W.title, lang)} <span className="luck-term">{W.term}</span>
      </h3>
      <p className="luck-lead">{tr(W.lead(g.dayMaster.name, g.helps.map((h) => h.name)), lang)}</p>
      {g.helps.map((u, i) => (
        <Helps key={u.element} u={u} face={g.faceToo(u)} head={i === 0 ? W.first(u.name) : W.second(u.name)} lang={lang} />
      ))}
      {g.less.map((u) => {
        const still = g.faceToo(u)
        return (
        <div key={u.element} className="el-block less">
          <h4>{tr(W.less(u.name), lang)}</h4>
          <p className="small">{tr(W.lessLead, lang)}</p>
          <dl>
            <dt>{tr(W.coloursLess, lang)}</dt>
            <dd><Swatches u={u} lang={lang} /></dd>
            <dt>{tr(W.directionsLess, lang)}</dt>
            <dd>
              {tr(u.directions, lang)}
              {still && <span className="small muted"> {tr(W.faceStill(still), lang)}</span>}
            </dd>
            <dt>{tr(W.objectsLess, lang)}</dt>
            <dd>{tr(u.objects, lang)}</dd>
          </dl>
        </div>
      )
      })}
      {g.gua && (
        <div className="el-block">
          <h4>{tr(W.gua(g.gua.number), lang)}</h4>
          <p className="small">{tr(W.guaLead, lang)}</p>
          <ul>
            {g.gua.directions.map((d) => (
              <li key={d.term}>
                {tr(W.guaRow(d.direction, d.use), lang)} <span className="luck-term">{d.term}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      <p className="small muted">{tr(W.note, lang)}</p>
      {ask && <AskAi title={tr(W.title, lang)} />}
    </section>
  )
}
