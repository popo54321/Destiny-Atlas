import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.ts'
import App from './App.tsx'
import { setUpInstall } from './install/install.ts'
import { getLang } from './i18n/lang.ts'
import { isNative, setUpNative } from './install/native.ts'
import { setUpPhoneFix } from './install/phoneFix.ts'

// Before anything is drawn: the phone layout even when the phone asks for the desktop site.
setUpPhoneFix()

if (isNative()) {
  // The Android app: its own links, files and printing, and its own updates (HANDOVER "Android app").
  setUpNative()
  void import('./install/androidUpdate.ts').then((m) => m.startNativeUpdates())
  // Reminders (HANDOVER "Reminders"): none are planned until someone turns one on.
  void import('./reminders/notify.ts').then((m) => m.startReminders())
} else {
  setUpInstall()
}
document.documentElement.lang = getLang()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
