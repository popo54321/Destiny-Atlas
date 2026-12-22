// The Today page: today's verdict from every art, which hours are good or poor,
// and where right now falls, for the person chosen in the header. The reading
// itself is DayReading, which the Calendar tab also shows for a tapped day. On a
// computer the answer card sits beside the hours and the detail (ROADMAP J21).
import { Suspense, lazy } from 'react'
import { DayReading } from './DayReading.tsx'
import { usePageArt } from '../../systems/pageTheme.ts'
import { pick } from '../../i18n/lang.ts'
import { TODAY_PAGE_WORDS as W } from './words.ts'
import { useLayout } from '../../app/layout.ts'

// The festivals load after the answer is on screen: their texts and dates are a lot to work out.
const HolyDays = lazy(() => import('./HolyDays.tsx'))

export { DayReading }

export default function TodayPage() {
  usePageArt(null)
  const wide = useLayout() === 'computer'
  return (
    <DayReading
      wide={wide}
      after={
        <Suspense fallback={null}>
          <HolyDays />
        </Suspense>
      }
      head={
        <h2>
          {pick(W).today} <span className="today-term">今日</span>
        </h2>
      }
    />
  )
}
