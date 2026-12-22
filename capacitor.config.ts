// The Android app (HANDOVER "Android app"): Capacitor puts the built web app (dist/) inside
// the APK. Keep appId: phones treat a new id as a different app.
import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'io.github.popo54321.destinyatlas',
  appName: 'Holy Moo',
  webDir: 'dist',
  backgroundColor: '#fff7ea',
  android: { allowMixedContent: false },
  // The reminders' small icon (android/app/src/main/res/drawable/ic_stat_moo.xml) and its colour.
  plugins: { LocalNotifications: { smallIcon: 'ic_stat_moo', iconColor: '#A8325C' } },
}

export default config
