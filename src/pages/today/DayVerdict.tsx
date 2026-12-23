import type { ReactNode } from 'react'
import type { Purpose } from '../../calendar/purposes.ts'
import type { ArtId } from '../../arts/types.ts'
import { hm, wakingSlots, type DayCtx, type TimeSlot } from '../../calendar/gooddays/types.ts'
import type { Grade } from '../../calendar/gooddays/types.ts'
import { tr, type Lang, type Tr } from '../../i18n/lang.ts'
import { thaiList } from '../../i18n/thai.ts'
import type { RowResult, TraditionId } from '../../core/agree/index.ts'
import { AgreeHeadline, type FindNearest } from '../../shared/agree/AgreeBlock.tsx'
import { downloadIcs, toIcs, type IcsEvent } from '../../calendar/ics.ts'
import { HOUR_ADVICE, dayAdvice } from './plainToday.ts'
import { WORD, end } from './dayParts.ts'
import NextGoodDay from './NextGoodDay.tsx'
import { AskAi } from '../../shared/askai/AskAi.tsx'
import { TODAY_PAGE_WORDS as W } from './words.ts'
import { pick as pickWords } from '../../i18n/lang.ts'

interface Props {
  grade: Grade
  /** The combined headline (core/agree) and its sentence. */
  head: RowResult
  sentence: string
  nearest: FindNearest
  lang: Lang
  aim: Tr
  live: boolean
  pick: (today: Tr, other: Tr) => string
  here: TimeSlot | undefined
  next: TimeSlot | undefined
  nowMinute: number
  goodStretches: TimeSlot[]
  /** The arts read hours, not only the day as a whole (Zi Wei, for one, reads just the day). */
  hasHours: boolean
  events: IcsEvent[]
  iso: string
  purpose: Purpose
  /** What the next good day is looked for with. */
  ctx: DayCtx
  arts: readonly ArtId[]
  own: TraditionId | null
  /** The one art's own word for a day it gives no view on. */
  word?: Tr
  /** What to say when none of the arts has a rule for the matter (noViewLine). */
  silent?: string | null
  /** The person's own day: money, work and love (DayOwn, ROADMAP J75), under what to do. */
  children?: ReactNode
}

/**
 * The answer card (ROADMAP J18): the verdict for the day, what to do, right now and the good
 * stretches, and the calendar file. The hours of all arts together are under "Why?" (DayWhy).
 */
export default function DayVerdict({ grade, head, sentence, nearest, lang, aim, live, pick, here, next, nowMinute, goodStretches, hasHours, events, iso, purpose, ctx, arts, own, word, silent, children }: Props) {
  return (
      <div className={`today-now card grade-${grade.toLowerCase()}`} data-ask>
        <div className="today-day">
          <AgreeHeadline r={head} sentence={silent ? '' : sentence} lang={lang} nearest={nearest} word={word} lead={<>{pick({ en: W.en.todayOverall, th: W.th.todayOverall }, { en: W.en.theDayOverall, th: W.th.theDayOverall })} </>} />
        </div>
        <p className="today-advice">{silent ?? tr(dayAdvice(grade, aim, live, live ? !!next : goodStretches.length > 0))}</p>
        {children}
        {here && hasHours && (
          <div className="today-right-now">
            <span className="today-label">{pickWords(W).rightNow}</span> <span className={`gd-slot-rate ${here.rating}`}>{tr(WORD[here.rating])}</span>{' '}
            <span className="small">
              {hm(here.from)}–{end(here.to)}
              {here.label && `: ${here.label}`}
            </span>
            <span className="small today-use">{tr(HOUR_ADVICE[here.rating])}</span>
          </div>
        )}
        {hasHours && <div className="today-best">
          {!live
            ? goodStretches.length
              ? pickWords(W).goodSlot(goodStretches.length === 1 ? 'stretch' : 'stretches', goodStretches.map((s) => `${hm(s.from)}–${end(s.to)}`).join(', '), thaiList(goodStretches.map((s) => `${hm(s.from)}–${end(s.to)} น.`)))
              : pickWords(W).noGoodStretch
            : next
            ? next.from <= nowMinute
              ? pickWords(W).thisIsAGood(end(next.to))
              : pickWords(W).nextGoodStretch(hm(next.from), end(next.to))
            : wakingSlots(goodStretches).length
              ? pickWords(W).noStretchLaterToday
              : pickWords(W).noStretchToday}
        </div>}
        {!silent && (grade === 'Fair' || grade === 'Avoid' || (live ? !next : !goodStretches.length)) && (
          <NextGoodDay className="today-better" ctx={ctx} purpose={purpose} arts={arts} own={own} lang={lang} />
        )}
        {events.length > 0 && (
          <div className="small today-ics" data-no-ask>
            <button className="btn secondary" onClick={() => downloadIcs(`good-times-${iso}.ics`, toIcs(events, lang === 'th' ? `ช่วงเวลาดีสำหรับ${purpose.th ?? purpose.en}` : `Good times: ${purpose.en}`))}>
              {pick(
                {
                  en: `Add today’s ${events.length === 1 ? 'good stretch' : `${events.length} good stretches`} to my calendar`,
                  th: events.length === 1 ? 'เพิ่มช่วงดีของวันนี้ลงปฏิทิน' : `เพิ่มช่วงดี ${events.length} ช่วงของวันนี้ลงปฏิทิน`,
                },
                {
                  en: `Add this day’s ${events.length === 1 ? 'good stretch' : `${events.length} good stretches`} to my calendar`,
                  th: events.length === 1 ? 'เพิ่มช่วงดีของวันนั้นลงปฏิทิน' : `เพิ่มช่วงดี ${events.length} ช่วงของวันนั้นลงปฏิทิน`,
                },
              )}
            </button>{' '}
            <span className="muted">{pickWords(W).downloadsACalendarFile}</span>
          </div>
        )}
        <AskAi title={pick({ en: W.en.todayOverall, th: W.th.todayOverall }, { en: W.en.theDayOverall, th: W.th.theDayOverall }).replace(/:$/, '')} />
      </div>
  )
}
