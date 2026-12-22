import type { RemindersWords } from './words.types.ts'
import { TH } from './words.th.ts'

const EN: RemindersWords = {
  title: 'Reminders',
  intro: 'Holy Moo can tell you about the days that matter to you. Everything is off until you turn it on.',
  way: {
    app: 'Your phone plans the reminders itself, so they work without the internet and nothing is sent anywhere.',
    'old-app': 'This version of the app can’t send reminders yet. Install the newest one over it, and your people and settings stay. Until then, you can use a calendar file below.',
    web: 'A web page can’t remind you by itself. That takes a server, and Holy Moo has none, so your details stay with you. Your phone’s calendar can do it: choose below, then save a calendar file with alerts. The Android app can remind you directly.',
  },
  getApp: 'Get the newest app',
  choose: 'What to be reminded of',
  chooseHelp: 'One time of day serves them all, so there is never more than one reminder a day.',
  kinds: {
    vow: { label: 'A vow to keep', note: 'A week before the day you set, the day before, and on the day. It never says what the vow is.' },
    festival: { label: 'Festivals', note: 'Three days before and on the day, and the day before for a god’s day. For the traditions you chose in What to see.' },
    holyDay: { label: 'Buddhist holy days', note: 'About four times a month (วันพระ).' },
    goodDay: { label: 'A good day coming up', note: 'The day before a day that is good for what you plan to do.' },
    colour: { label: 'The day’s colour', note: 'Every day: what to wear and which colour to skip.' },
  },
  on: 'On',
  off: 'Off',
  goodDayFor: 'A good day for',
  time: 'Remind me at',
  timeHelp: 'From 17:00 on, the reminder is about the next day.',
  workedOutFor: (name) => `Worked out for ${name}.`,
  noPerson: 'No birth details yet, so these are the general readings for everyone.',
  nextOne: 'The next one will say',
  noneSoon: 'Nothing in the next two weeks with these choices.',
  noneOn: 'Turn one on to see what it says.',
  blocked: 'Your phone is blocking notifications from Holy Moo. Allow them in the phone’s settings, under Apps, Holy Moo, Notifications, and then try again.',
  late: 'A reminder can come a few minutes late when the phone is saving power. Open the app at least once every two weeks to plan the next ones.',
  calendarTitle: 'Reminders in your calendar',
  calendarText: 'The file holds one event for each day above, with an alert at the time you picked.',
  calendarHow: 'On an iPhone, open the file and tap Add All. On Android, open it with your calendar app. Google Calendar takes files only on its website, under Settings, Import & export. Some calendars use their own alert time, so check one event after you add them. To stop the reminders, delete the events in your calendar.',
  howLong: 'For how long',
  spans: { 30: '1 month', 90: '3 months', 365: '1 year' },
  save: 'Save the calendar file',
  working: 'Working it out…',
  empty: 'There is nothing to put in the file with these choices. Turn on a reminder first, or choose a longer time.',
}

export const REMINDERS_WORDS = { en: EN, th: TH }
