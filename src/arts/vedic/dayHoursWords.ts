// What the hours of the Indian day say in the calendar, in English. The Thai is in dayHoursWords.th.ts.
import { DAY_HOURS_TH } from './dayHoursWords.th.ts'
import type { DayHoursWords } from './dayHoursWords.types.ts'

const DAY_HOURS_EN: DayHoursWords = {
  start: (a, b) => `Start something that matters between ${a} and ${b}.`,
  none: 'There is no good time today to start something that matters.',
  othersOnly: 'Other people can start things today, but it’s better for you to wait for another day.',
  leave: (a, b) => `Leave ${a} to ${b} alone.`,
  rahu: 'Rahu Kalam',
  next: ' (next day)',
  strip: 'The day from sunrise to the next sunrise: green stretches are good for starting something, grey ones are so-so, and red ones are better left alone.',
  sunrise: 'Sunrise',
  sunset: 'Sunset',
  each: 'What each stretch is good for',
  sameAsGoodDays: 'Good days gives the same hours when you search for “Any important matter”.',
  dawn: 'Quiet time before dawn, kept for prayer and meditation (Brahma Muhurta):',
  dur: 'Unlucky short stretches of the day (Dur Muhurta):',
  varjyam: 'The bad stretch of the Moon’s star (Varjyam):',
  varjyamNote: 'Many almanacs print it. The strip and Good days don’t count it.',
  hora: 'The planet of each hour (hora).',
  horaNote: 'Here the daylight is cut into twelve and so is the night. Some almanacs count 24 equal hours from sunrise.',
  planets: { Sun: 'Sun', Moon: 'Moon', Mars: 'Mars', Mercury: 'Mercury', Jupiter: 'Jupiter', Venus: 'Venus', Saturn: 'Saturn' },
}

export const DAY_HOURS = { en: DAY_HOURS_EN, th: DAY_HOURS_TH }
