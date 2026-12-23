import type { RemindersWords } from './words.types.ts'
import { TH } from './words.th.ts'

const EN: RemindersWords = {
  title: 'Reminders',
  intro: 'Holy Moo can tell you about the days that matter to you. Everything is off until you turn it on.',
  way: {
    app: 'Your phone plans the reminders itself, so they work without the internet and nothing is sent anywhere.',
    'old-app': 'This version of the app can’t send reminders yet. Install the newest one over it, and your people and settings stay. Until then, you can use a calendar file below.',
    web: 'A website can’t send reminders, but your phone’s calendar can. Turn on what you want below, save the calendar file and open it on your phone. The Android app can remind you directly.',
  },
  getApp: 'Get the newest app',
  choose: 'What to be reminded of',
  chooseHelp: 'One time of day serves them all, so there is never more than one reminder a day.',
  kinds: {
    vow: { label: 'A promise to keep', note: 'A week before the day you set, the day before, and on the day. It never says what the promise is.' },
    festival: { label: 'Festivals', note: 'Three days before and on the day, and the day before for a god’s day. Only for the traditions you chose under “What to see” (the 👁️ button at the top).' },
    birthYear: { label: 'Your birthday year', note: 'Once a year, a week before your birthday, when the reading for your new year starts. It works with Thai astrology, or with Western astrology if your birth time and place are filled in.' },
    holyDay: { label: 'Thai Buddhist holy days', note: 'About four times a month (วันพระ).' },
    goodDay: { label: 'A good day coming up', note: 'Pick what you are planning, such as a haircut, and it tells you the day before a good day for it. If you haven’t turned on “Combine the arts into one answer”, it goes by the one art you picked on the “Find a good day for…” page.' },
    colour: { label: 'The day’s colour', note: 'Every day: what to wear and which colour to skip.' },
  },
  followed: (names) => `Also the festivals of the peoples you follow: ${names}`,
  on: 'On',
  off: 'Off',
  goodDayFor: 'A good day for',
  time: 'Remind me at',
  timeHelp: 'If you pick 17:00 or later, the reminder is about the next day.',
  workedOutFor: (name) => `Worked out for ${name}.`,
  noPerson: 'No birth details yet, so these are the general readings for everyone.',
  nextOne: 'The next one will say',
  noneSoon: 'Nothing in the next two weeks with these choices.',
  count: (n) => (n === 0 ? 'Nothing in the next 30 days with these choices.' : `These choices bring ${n} ${n === 1 ? 'reminder' : 'reminders'} in the next 30 days.`),
  noneOn: 'Turn one on to see what it says.',
  blocked: 'Your phone is blocking notifications from Holy Moo. Allow them in the phone’s settings, under Apps, Holy Moo, Notifications, and then try again.',
  late: 'A reminder can come a few minutes late when the phone is saving power. Open the app at least once every two weeks to plan the next ones.',
  calendarTitle: 'Reminders in your calendar',
  calendarText: 'The file puts one event in your calendar for each day that matters, with an alert at the time you picked.',
  calendarHow: 'On an iPhone, open the file and tap Add All. On Android, open it with your calendar app. Google Calendar takes files only on its website, under Settings, Import & export. Some calendars use their own alert time, so check one event after you add them. To stop the reminders, delete the events in your calendar.',
  howLong: 'For how long',
  spans: { 30: '1 month', 90: '3 months', 365: '1 year' },
  save: 'Save the calendar file',
  working: 'Working it out…',
  empty: 'There is nothing to put in the file with these choices. Turn on a reminder first, or choose a longer time.',
}

export const REMINDERS_WORDS = { en: EN, th: TH }
