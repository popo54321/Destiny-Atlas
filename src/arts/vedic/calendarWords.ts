// The English words of the Hindu astrology calendar. The Thai is in calendarWords.th.ts.
import type { VedicCalendarWords } from './calendarWords.types.ts'
import { TH } from './calendarWords.th.ts'
import { yearIn } from '../../i18n/years.ts'

const EN: VedicCalendarWords = {
  hinduCalendarPanchang: 'Indian calendar पञ्चाङ्ग · Panchang',
  year: 'Year',
  month: 'Month',
  place: 'Place',
  bangkok: 'Bangkok',
  get yearRange() {
    return `This calendar covers ${yearIn(1800, 'en')} to ${yearIn(2200, 'en')}, away from the polar circles.`
  },
  today: 'today',
  generallyGoodForNew: 'generally good for new starts',
  avoidNewStartsEmpty: 'avoid new starts (empty tithi, new moon, Bhadra or harsh yoga)',
  ekadashi: 'Ekadashi',
  fastingDayAndOther: 'fasting day and other holy days',
  moon8thChandrashtama: 'Moon 8th (Chandrashtama)',
}

export const VEDIC_CALENDAR_WORDS = { en: EN, th: TH }
