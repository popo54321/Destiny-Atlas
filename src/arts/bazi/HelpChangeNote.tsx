// Said once to anyone whose first helping element is no longer the one the app gave before J81
// (22 December 2026): what it was, what it is and why. Only for people saved before the change,
// and it goes for good once they press the button.
import type { ChartResult } from '../../chart/engine/chart.ts'
import { useStore } from '../../core/store/index.ts'
import { STEM_INFO, type Element } from '../../core/ganzhi/index.ts'
import type { Lang } from '../../i18n/lang.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { useActivePerson } from '../../people/usePerson.ts'
import '../../people/dateOnly.css'
import { helpChange, helpChangeSeen, markSeen, type Why } from './helpChange.ts'
import { ELEMENT } from './words.th.ts'

/** Anyone last changed before this moment may have read the old answer. */
const CHANGED_AT = '2026-12-22T18:00:00Z'

interface Words {
  title: string
  text: (before: Element, now: Element, why: Why, own: Element) => string
  ok: string
}

const EN_WHY: Record<Why, (own: Element) => string> = {
  cold: () => 'you were born in the cold of winter by the Chinese calendar',
  hot: () => 'you were born in the heat of summer by the Chinese calendar',
  follow: () => 'almost your whole chart leans one way, and old books go along with that',
  self: () => 'almost your whole chart backs you, and old books go along with that',
  strong: (own) => `your own element, ${own}, stands more firmly in your chart than the app thought`,
  weak: (own) => `your own element, ${own}, stands less firmly in your chart than the app thought`,
}
const TH_WHY: Record<Why, (own: Element) => string> = {
  cold: () => 'ตามปฏิทินจีนคุณเกิดหน้าหนาว',
  hot: () => 'ตามปฏิทินจีนคุณเกิดหน้าร้อน',
  follow: () => 'ดวงคุณหนักไปข้างเดียวเกือบหมด ตำราเก่าให้ไปตามข้างนั้น',
  self: () => 'เกือบทั้งดวงหนุนตัวคุณเอง ตำราเก่าให้ไปตามแรงนั้น',
  strong: (own) => `ธาตุ${ELEMENT[own]}ซึ่งเป็นธาตุประจำตัวของคุณ แข็งกว่าที่แอปเคยคิดไว้`,
  weak: (own) => `ธาตุ${ELEMENT[own]}ซึ่งเป็นธาตุประจำตัวของคุณ อ่อนกว่าที่แอปเคยคิดไว้`,
}
const W: Record<Lang, Words> = {
  en: {
    title: 'The element that helps you has changed',
    text: (before, now, why, own) => `The app used to say ${before}. Now it says ${now}, because ${EN_WHY[why](own)}. Your Chinese lucky colours, good years and good days change with it.`,
    ok: 'OK, got it',
  },
  th: {
    title: 'ธาตุที่ช่วยคุณเปลี่ยนไป',
    text: (before, now, why, own) => `เดิมแอปบอกว่าเป็นธาตุ${ELEMENT[before]} ตอนนี้เป็นธาตุ${ELEMENT[now]} เพราะ${TH_WHY[why](own)} สีมงคลจีน ปีที่ดี และวันที่ดีของคุณจึงเปลี่ยนตาม`,
    ok: 'เข้าใจแล้ว',
  },
}

export default function HelpChangeNote({ chart }: { chart: ChartResult }) {
  const [lang] = useLang()
  const { person } = useActivePerson()
  const seen = useStore(helpChangeSeen)
  const h = chart.analysis.help
  const why = helpChange(h)
  if (!why || person.updated >= CHANGED_AT || seen.includes(person.id)) return null
  const w = pick(W, lang)
  return (
    <div className="date-only small" role="note" data-no-ask>
      <p>
        <b>{w.title}</b>
      </p>
      <p>{w.text(h.before, h.favourable[0], why, STEM_INFO[chart.dayMaster.stem].element)}</p>
      <button type="button" className="btn secondary" onClick={() => markSeen(person.id)}>
        {w.ok}
      </button>
    </div>
  )
}
