// The English words of the install button. The Thai is in words.th.ts.
import type { InstallWords } from './words.types.ts'
import { TH } from './words.th.ts'
import { yearIn } from '../i18n/years.ts'

const EN: InstallWords = {
  installedAsAnApp: 'Installed as an app on this device. It works with no connection.',
  installTheApp: 'Install the app',
  itOpensFullScreen: 'It opens full screen from your home screen and works with no connection.',
  downloadForAndroid: 'Download for Android',
  appAndUpdates: 'App and updates',
  youHave: (date, kind) => `You have the Holy Moo version from ${date}, as ${kind}.`,
  kindAndroid: 'the Android app',
  kindHomeScreen: 'an app on your home screen',
  kindWebsite: 'a website',
  updatesArriveByThemselves:
    'New versions arrive by themselves when you are online. The Android app downloads a new version first and shows it the next time you open the app. Your saved people stay on this device.',
  offlineReady: 'Ready to use without the internet. Every page is on this device.',
  offlineStoring: (percent) => `Storing every page so you can use the app without the internet: ${percent}%. Carry on using it in the meantime.`,
  offlinePaused: (percent) => `${percent}% of the app is stored for use without the internet. The rest downloads by itself the next time you open the app online.`,
  offlineAsk: (size) => `Your browser is saving data, so not every page is on this device yet. Download the rest${size ? ` (about ${size} MB)` : ''} to use the whole app without the internet.`,
  offlineGet: 'Download the whole app',
  checkForNewVersion: 'Check for a new version',
  checking: 'Checking…',
  newVersionReady: 'A new version is ready.',
  updateNow: 'Update now',
  youHaveTheNewest: 'You have the newest version.',
  couldNotCheck: 'Couldn’t check. Are you online?',
  updateHistory: 'Update history',
  hideUpdateHistory: 'Hide update history',
  getTheApp: 'Get Holy Moo on your phone',
  androidPage: 'Android download page',
  iphoneWebApp: 'iPhone web app',
  androidSteps:
    'Android: tap “Download for Android” and open the file. Your phone will ask to let your browser “install unknown apps”: allow it for this download. The download page lists every version.',
  iphoneSteps: 'iPhone or iPad: open the iPhone web app in Safari, tap Share (the square with an arrow), then Add to Home Screen.',
  justUpdated: 'Holy Moo has just updated itself to the newest version.',
  downloadingUpdate: (percent) => `Downloading the new version: ${percent}%. You will have it the next time you open the app.`,
  newAndroidAppNeeded: 'There is a new Android app, which you install yourself, once. Tap “Download for Android” below and install it over this one. Your saved people stay, and this app keeps working until then. To be extra safe, save your people to a file first.',
  savePeopleFirst: 'Save people to a file',
  newApkTitle: 'There is a new Holy Moo app',
  newApkText: 'You install this one yourself, once. Tap “Get the new version”, open the file and install it over this app. If your phone asks whether your browser may install apps, allow it. The people you saved stay. To be extra safe, save them to a file first.',
  newApkGet: 'Get the new version',
  newApkLater: 'Later',
  get movingFromOldApp() {
    return `Had the Android app before 17 December ${yearIn(2026, 'en')}? The people you saved do not move to the new app by themselves. Move them once: in the old app, go to Birth details and tap “Save people to a file”. Then install the new app, go to Birth details there and tap “Open people from a file”.`
  },
  jumpToGetTheApp: 'Get the app for Android or iPhone',
}

export const INSTALL_WORDS = { en: EN, th: TH }
