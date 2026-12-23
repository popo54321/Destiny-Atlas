// The shape of the words in words.ts and words.th.ts, as a type only, so the two files
// need not import each other.

export interface InstallWords {
  installedAsAnApp: string
  installTheApp: string
  itOpensFullScreen: string
  downloadForAndroid: string
  /** App and updates card (AppCard.tsx). */
  appAndUpdates: string
  youHave: (date: string, kind: string) => string
  kindAndroid: string
  kindHomeScreen: string
  kindWebsite: string
  updatesArriveByThemselves: string
  /** Whether the whole app is on the device; the size is in megabytes, 0 when it isn't known. */
  offlineReady: string
  offlineStoring: (percent: number) => string
  offlinePaused: (percent: number) => string
  offlineAsk: (size: number) => string
  offlineGet: string
  checkForNewVersion: string
  checking: string
  newVersionReady: string
  updateNow: string
  youHaveTheNewest: string
  couldNotCheck: string
  updateHistory: string
  hideUpdateHistory: string
  getTheApp: string
  androidPage: string
  iphoneWebApp: string
  androidSteps: string
  iphoneSteps: string
  /** The link near the top of the home page that jumps to the card. */
  justUpdated: string
  downloadingUpdate: (percent: number) => string
  newAndroidAppNeeded: string
  savePeopleFirst: string
  /** The card at the top of Home for the same (NewApkCard.tsx). */
  newApkTitle: string
  newApkText: string
  newApkGet: string
  newApkLater: string
  movingFromOldApp: string
  jumpToGetTheApp: string
}
