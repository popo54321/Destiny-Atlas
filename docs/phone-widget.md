# A Holy Moo widget: what it would take

**Decided by Po, 22 December 2026:** no registration with Google or Apple, and no app store. The parts below on registering and on the stores are kept only as background.

Written 22 December 2026 for J96. This is a finding, and nothing here has been built. A widget is a small card on the phone's home screen that shows today's luck without opening the app.

**In short.** An Android widget can be built from what the app already has: no server, no account and nothing sent anywhere. Everyone would have to install a new APK once. An iPhone widget needs a real iPhone app in the App Store, so it can't be done with the web app Holy Moo has now.

**More pressing than the widget:** Google plans to extend its developer checks to apps installed outside a store in 2027. Until Po registers Holy Moo with Google, new installs and new APKs could be blocked on most Android phones, unless the user goes through a one-day unlocking process (see "Google's new check" below).

## What Po would decide

| Question | Suggestion |
|---|---|
| Build the Android widget? | Yes, but after the daily reading is rewritten (J75), so that the widget has something new to say each day |
| Register the app with Google for installs outside Google Play? | Yes, before the 2027 rollout, with or without a widget |
| Join Google Play? | Separate decision, set out below |
| Join the App Store? | Not for the widget alone. Apple is strict about fortune apps |

## What the Android widget would show

- The date it is about, always, so that an old card can't pass for a new one.
- The day's grade in the app's own words (Good, Mixed, Needs care).
- Colours to wear. Each colour needs its name as well as a dot.
- The holy day or festival, on days that have one.
- A tap opens Today.

Leave out the person's name and birth date, because other people can see a home screen. A vow should not show there either.

## How it would work

A widget can't run the app's own pages. Android draws it from a short list of simple parts (`RemoteViews`), so it can hold text, colours and pictures, but none of the app's web code [1]. The arts are worked out in that web code. So the app has to work out the days first and leave the answers for the widget to read.

1. **Work out 14 days ahead.** The reminders already do this each time the app opens or is put away (`src/reminders/notify.ts`, `AHEAD = 14`). The widget needs its own plan beside it, because the reminders are off at first, need permission and only say something on some days. The day's grade comes from `src/pages/today/dayAnswer.ts` and the colours from `dayLuck`, so the widget and Today agree.
2. **Save the answers on the phone.** A small plugin of our own, like `PrinterPlugin.java`, takes the 14 finished cards as text and saves them in the app's private storage. No further Capacitor package is needed.
3. **Draw today's card.** Three native parts: the widget's details in XML, its layout in XML, and an `AppWidgetProvider` class in Java, which picks the card for today's date [1]. The manifest gets one new receiver.
4. **Change over at midnight.** Android can ask the widget to refresh by itself, but no more often than every 30 minutes [2], and it advises at most once an hour to save the battery [3]. So yesterday's card may stay for a while after midnight. The date on it covers that.
5. **When the 14 days run out,** the widget says "Open Holy Moo to see today" instead of showing an old card.

### Things to get right

- **Whose day.** The reminders use the person marked as "me". The widget should do the same.
- **Combine off.** With several arts and "Combine the arts" off there is no single grade. Use the art chosen on the Home card and name it.
- **Language, years and choices.** Changing any of them has to save the 14 cards again.
- **Text size and colour.** Test with large system text and a dark home screen. Thai needs more height than English.
- **Private data.** `allowBackup` is on in the manifest, so what the widget saves can be in the phone's own backup, as saved people may be already. Decide whether to leave the widget's file out.
- **An old APK.** The web files update themselves, so they must check that the widget plugin is there before calling it, as `reminderWay()` does for reminders.
- **Release.** `android/` changes, so `version` and `config.minNativeVersion` both go up and everyone installs a new APK once.

### Size and risk

It is one job of medium size. Results people already get don't change. The main risk is testing: the computers used so far have had no Android SDK, and a widget has to be seen on a real phone. Check it on at least one Samsung and one Xiaomi or OPPO phone, over midnight, after a restart, and after two weeks unopened.

## iPhone

An iPhone web app on the home screen can't add a widget. Apple's widgets are made with its own tools as part of an app from the App Store. (Apple's widget page would not load when this was written; this is general knowledge.) That means a Mac or a build service, an iPhone version of the app, a paid membership and Apple's review.

What iPhone users can have now is the calendar file on the Reminders page. It puts holy days, festivals and good days in the phone's calendar, and Apple's own calendar widget can show those.

## Joining an app store: Po's decision

Nothing has been started. No account has been opened.

| | Google Play | App Store |
|---|---|---|
| Cost | US$25 once [4] | US$99 a year [6] |
| Who can join | 18 or over. Google may ask for government ID and a credit card in the legal name [4] | An adult, with two-factor sign-in, a legal name and a street address [6] |
| What the public sees | Not checked. Read what Google shows about a personal account before signing up | The legal name, as the seller [6] |
| Before the first release | At least 12 testers signed up for 14 days in a row, for personal accounts opened after 13 November 2023 [5] | Apple reviews the app |
| What would have to change in Holy Moo | Play does not let an app update itself outside Play. It makes an exception for JavaScript in a web view, which is what Holy Moo downloads, but read the rule closely first [7]. The app's "download the new APK" step would have to go | The app may not download code that changes what it does [8], so its own updates would have to go or be cut down |
| Special risk | Existing users have an APK signed with our own key. Set up signing so that the Play version can install over it | Fortune telling is one of the kinds of app Apple names as well established: it takes new ones only if they are "meaningfully different or improved", and it turns down repackaged websites [8] |

Both stores would also want a privacy page, an age rating, screenshots and a Thai description. Holy Moo collects nothing, so the privacy page is short.

## Google's new check for apps outside a store

Google now ties Android apps to a verified developer. Its pages say [9, 10]:

- Since 30 September 2026 the check applies in Thailand, Brazil, Indonesia and Singapore, but only to apps from certain stores. An APK downloaded from a website is not affected yet.
- In 2027 it extends to all apps on certified Android phones worldwide, version 8 or later. No exact date was found.
- After that, an unregistered app can't be installed or updated in the normal way. The user must turn on developer mode, restart, wait one day and confirm, or use a computer.

For Holy Moo this affects new installs and every new APK, the widget's included. The app's web files arrive through its own updates and are not an APK install, so they should keep coming, though Google's pages don't discuss that case.

Ways through it, all without joining Google Play:

- **Full account** in the Android Developer Console: US$25 and ID [10]. Then register `io.github.popo54321.destinyatlas` with the fingerprint of the key in HANDOVER "Android app", and sign an APK to prove it is ours [11]. The key must not be lost: without it the name can't be registered [10].
- **Limited account:** free, with no government ID, but for at most 50 phones [10]. Enough for family and friends, too few for a public app.
- **Do nothing** and send Android users to the web app, which has no such check.

A Google Play account covers the same need for apps given out in both ways [10], so if Po wants Play anyway, one account is enough.

## Sources

All opened 22 December 2026, most through a reader that summarises, so check a rule at its source before acting on it.

1. [Android: create a widget](https://developer.android.com/develop/ui/views/appwidgets)
2. [Android: advanced widgets](https://developer.android.com/develop/ui/views/appwidgets/advanced)
3. [Android: create a widget with Glance](https://developer.android.com/develop/ui/compose/glance/create-app-widget)
4. [Google Play: get started with Play Console](https://support.google.com/googleplay/android-developer/answer/6112435?hl=en)
5. [Google Play: testing for new personal accounts](https://support.google.com/googleplay/android-developer/answer/14151465?hl=en)
6. [Apple: enrol in the Developer Program](https://developer.apple.com/programs/enroll/)
7. [Google Play: device and network abuse](https://support.google.com/googleplay/android-developer/answer/9888379?hl=en)
8. [Apple: App Review Guidelines, 2.5.2, 4.2 and 4.3(b)](https://developer.apple.com/app-store/review/guidelines/)
9. [Android developer verification](https://developer.android.com/developer-verification)
10. [Android developer verification: questions](https://developer.android.com/developer-verification/guides/faq)
11. [Android Developer Console guide](https://developer.android.com/developer-verification/guides/android-developer-console)
