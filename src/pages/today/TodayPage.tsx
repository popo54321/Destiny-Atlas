// The Today page: today's verdict from every art, which hours are good or poor,
// and where right now falls, for the person chosen in the header. The reading
// itself is DayReading, which the Calendar tab also shows for a tapped day. On a
// computer the answer card sits beside the hours and the detail (ROADMAP J21).
// Above it, only when there is one, a vow whose day of thanks is near (J35).
import { Suspense, lazy, useState, useSyncExternalStore } from 'react'
import { DayReading } from './DayReading.tsx'
import { usePageArt } from '../../systems/pageTheme.ts'
import { pick, useLang } from '../../i18n/lang.ts'
import { addDays, isoOf, todayAt } from '../../core/time/index.ts'
import { usePerson } from '../../people/usePerson.ts'
import { useLens } from '../../shared/lens/lens.ts'
import { useTradition } from '../../shared/tradition.ts'
import { noneHas } from '../../arts/registry.ts'
import { placeOfSaved } from './dayAnswer.ts'
import { load } from './dayParts.ts'
import { longDate } from '../../i18n/dates.ts'
import DayTabs, { type DayView } from './DayTabs.tsx'
import WeekView from './WeekView.tsx'
import { artShown } from './dayCard.ts'
import { DAILY_WORDS } from './dailyWords.ts'
import { useClock } from './useClock.ts'
import { TODAY_PAGE_WORDS as W } from './words.ts'
import type { TabProps } from '../../sections/types.ts'
import DateOnlyNote from '../../people/DateOnlyNote.tsx'
import { VowsDue } from '../chants/VowsDue.tsx'
import { useLayout } from '../../app/layout.ts'

// The festivals load after the answer is on screen: their texts and dates are a lot to work out.
const HolyDays = lazy(() => import('./HolyDays.tsx'))

const never = () => () => {}

export { DayReading }

export default function TodayPage({ go }: Partial<TabProps>) {
  usePageArt(null)
  const wide = useLayout() === 'computer'
  // Not when the page is drawn to a string (tests): nothing can load there.
  const drawn = useSyncExternalStore(never, () => true, () => false)
  // Today, tomorrow or the week (ROADMAP J75), and a day opened from the week.
  const [view, setView] = useState<DayView>('today')
  const [opened, setOpened] = useState<string | null>(null)
  const who = usePerson()
  const [lang] = useLang()
  const lens = useLens()
  const [own] = useTradition()
  const clock = useClock()
  const w = pick(DAILY_WORDS, lang)
  const saved = load()
  const now = todayAt(placeOfSaved(saved, who).timeZone, clock)
  const show = (v: DayView) => {
    setView(v)
    setOpened(null)
  }
  const day = opened ?? (view === 'tomorrow' ? isoOf(addDays(now.date, 1)) : undefined)
  const tabs = !noneHas(lens.arts, 'goodDays') && <DayTabs view={view} setView={show} />
  if (view === 'week' && !opened)
    return (
      <div className="today-page">
        <h2>{w.week}</h2>
        {tabs}
        <WeekView from={now.iso} ask={{ saved, who, lens, own, lang, art: (names) => artShown(names, lens.arts, lang) }} onOpen={setOpened} />
      </div>
    )
  return (
    <>
      <VowsDue go={go} />
      <DateOnlyNote />
      <DayReading
        key={day ?? 'today'}
        iso={day}
        wide={wide}
        after={
          drawn && !day && (
            <Suspense fallback={null}>
              <HolyDays />
            </Suspense>
          )
        }
        head={
          <>
            <h2>
              {opened ? longDate(opened, lang) : view === 'tomorrow' ? w.tomorrow : <>{pick(W).today} <span className="today-term">今日</span></>}
            </h2>
            {tabs}
            {opened && (
              <button className="btn secondary" data-no-ask onClick={() => setOpened(null)}>
                ← {w.backToWeek}
              </button>
            )}
          </>
        }
      />
    </>
  )
}
