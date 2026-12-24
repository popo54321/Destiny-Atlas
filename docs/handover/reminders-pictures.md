# Reminders, pictures to share and the wallpaper

## Reminders

`src/reminders/`, page `src/pages/reminders/`. Notices in the Android app; a calendar file everywhere.

- Everything is off at first (`bazi.reminders.v1`). One time serves all kinds, so a day has at most one notice.
- `plan.ts` (pure) works out the notices, with the words in `lines.ts`: a vow (7 days before, 1 day before, on the day), a festival (3 days before its first day, on that day and on its main day, for the cultures in What to see; a god's day gets one notice, the day before; the ones that come every month get none), a holy day, a good day (the day before, graded Good or Excellent for the chosen purpose), the day's colours. From 17:00 on, a notice speaks of the next day. The title carries the date and the text never says "today", because a phone that was off shows it late.
- `input.ts` reads whose day it is: the person marked as me, or else the one in the header.
- Good-day reminders read all the chosen arts together with Combine on, else the one art the Good days page shows (`goodDayArts` in `input.ts`), and end with its name.
- `birthYear`: one notice 7 days before the birthday, only when a chosen art reads the new year (Thai, or Western with a rising sign).
- `ReminderSettings.followed` (absent means no): festivals of followed peoples come only with it. `Festival.notice` can be `'plain'` or `'none'`.
- `run.ts` plans in the export's worker file (the `notices` message). If no worker starts, the page does it one day at a time.
- `notify.ts` is the Android side, with `@capacitor/local-notifications`. It plans 14 days ahead when the app starts, when it is put away or comes back, and after each change of choice. A notice's id is its date (20261224), and the old plan is taken away before the new one goes in, so notices can't double. The last one asks the reader to open the app. After two weeks without opening the app they stop. Unread notices from earlier days are cleared at the next opening. If nobody opens the app or clears them, at most 14 can stand in the notification list.
- Permission is asked only when a reminder is turned on. Always check permission before `schedule()`: the plugin asks by itself otherwise. Keep `isExactNotification: false`, or it opens Android's exact alarm settings.
- A notice never says what a vow is, and never "your" about somebody else (`PlanInput.who`).
- **Android:** the manifest has `POST_NOTIFICATIONS` and `RECEIVE_BOOT_COMPLETED`; `SCHEDULE_EXACT_ALARM` and `WAKE_LOCK` are removed with `tools:node="remove"`. Check on a real phone that a notice still arrives while it sleeps.
- The app calls `await loadToldFestivals(...)` before it plans.

## Pictures to share

`src/shared/picture/`.

- A page makes a `ShareCard` (its `shareCard.ts`) with no name in it. `withPeople` adds names or birthdays only when their switch is on; both are off each time the panel opens. Birth time and place are never offered.
- `draw.ts` paints 1080 by 1350 on a canvas with the app's fonts and makes the text smaller until it fits. `wrap.ts` breaks Thai between words with `Intl.Segmenter`.
- `PictureBox` draws before any tap, because an iPhone opens its share sheet only straight from a tap. Android: a file in the cache and the share sheet (`shareFile` in `native.ts`). Browsers: share sheet where it takes pictures, and always a download.
- `ShareCard` can hold `marked` (lists with a tick or an exclamation mark), `grid`, `chart` and a `dot` on a row. Two buttons on one page need a `label` each. Leave out what would hint at a birth date (the person's own column of colours, an age).

## Lucky wallpaper

`src/pages/wallpaper/`.

- Colours come from `personLuck` for the arts in What to see, without that art's colours to avoid. Clouds, waves, flowers, stars or cow spots, with or without the cow. No gods, Buddha images or yantra (Po's rule).
- Size: the phone's own screen in pixels, upright, up to 4096 high; 1080 by 2400 on a computer. The same choices always give the same picture.
- **Colours of festivals and weekdays** (`sets.ts`) are nobody's own luck. A new set is one entry in `SETS`: `kind: 'festival'` with `colours` and the `month` it is kept in, or `kind: 'week'` with seven colours, Sunday first. Each needs `origins`, a note saying whose it is, and a source. A shade not used before also needs a line in `THAI_FAMILY`, or the note for a Thai reader's colour to skip misses it.
- Never call these lucky for the reader. The Persian list is the colours only, without the poem (Po). Never say the Khmer or the Thai list was borrowed from the other. Navaratri's days eight and nine change each year: don't guess them.
- Patterns are in `draw.ts`: `dots` in plain even rows (so nobody takes them for Aboriginal painting), `clovers` always with four leaves, `swallows`. `patternNotes` says whose luck a pattern is.
- `paintOf`: white stays white on a strong colour; it is only deepened when the main colour is pale.
- Order: the reader's own and followed peoples first, then the festival that comes next. `only: 'navaratri'` offers a week list from 14 days before that festival until its end.
