// The English words of the app shell (App.tsx and app/tabs.tsx). The Thai is in words.th.ts.
import type { AppWords } from './words.types.ts'
import { TH } from './words.th.ts'

const EN: AppWords = {
  backHome: 'Holy Moo: back to the home page',
  toTop: 'Back to the top',
  tagline: 'Good fortune from every tradition',
  testVersion: 'Test version',
  loading: 'Loading…',
  entertainmentOnly: 'For entertainment only. This app cannot predict the future.',
  allInBrowser: 'Everything is calculated in your browser.',
  home: 'Home',
  homeNote: 'Your luck today and every section',
  aboutTheArts: 'About the arts',
  whereEachArtComes: 'Where each art comes from and how it works',
  birthDetails: 'Birth details',
  birthDetailsNote: 'Enter and save the people you read for',
  mainSections: 'Main sections',
  placeToday: 'Today',
  placeMe: 'Me',
  placeCalendar: 'Calendar',
  placeTogether: 'Together',
  placeMore: 'More',
  subCalendar: 'Calendar',
  subGoodDays: 'Find a good day for…',
  reminders: 'Reminders',
  remindersNote: 'Holy days, festivals, good days and the day’s colour',
  wallpaper: 'Lucky wallpaper',
  wallpaperNote: 'A phone background in your lucky colours',
  more: 'More',
  moreNote: 'Every other section, and the settings',
  settings: 'Settings',
  settingsNote: 'Language (ภาษา), what to see, and app updates',
  languageHelp: 'Every page shows in the language you pick.',
  switchPerson: (name) => `Reading for ${name}. Tap to switch person`,
  whoseReading: 'Whose reading?',
  close: 'Close',
  skipToPage: 'Skip to the page',
  readingFor: 'Reading for',
}

export const APP_WORDS = { en: EN, th: TH }
