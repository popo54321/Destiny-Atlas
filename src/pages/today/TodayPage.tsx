// The Today page: today's verdict from every art, which hours are good or poor,
// and where right now falls, for the person chosen in the header. The reading
// itself is DayReading, which the Calendar tab also shows for a tapped day. On a
// computer the answer card sits beside the hours and the detail (ROADMAP J21).
// Above it, only when there is one, a vow whose day of thanks is near (J35).
import { Suspense, lazy, useSyncExternalStore } from 'react'
import { DayReading } from './DayReading.tsx'
import { usePageArt } from '../../systems/pageTheme.ts'
import { pick } from '../../i18n/lang.ts'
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
  return (
    <>
      <VowsDue go={go} />
      <DateOnlyNote />
      <DayReading
        wide={wide}
        after={
          drawn && (
            <Suspense fallback={null}>
              <HolyDays />
            </Suspense>
          )
        }
        head={
          <h2>
            {pick(W).today} <span className="today-term">今日</span>
          </h2>
        }
      />
    </>
  )
}
