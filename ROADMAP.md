# Roadmap: Holy Moo

What to do next, what Po has decided, and what is still open. `HANDOVER.md` explains how the app is built. Everything done before, job by job and in full: `docs/history/ROADMAP-2026-12.md`.

## Start here

**Paste this into a new Claude Code chat with `popo54321/holy-moo` attached:**

> Read "Start here" at the top of ROADMAP.md, then HANDOVER.md, and do what I ask next.

**Live now** at https://popo54321.github.io/holy-moo/ : thirteen fortune arts, 25 short readings, and festivals, charms, dreams, signs, chants and places from around the world, in Thai and English. All of it works with no internet after the first visit. The Android app has the same files inside and updates itself.

**Where the work stands.** Jobs J1 to J125 are done. The last sixteen (J110 to J125, 23 December 2026) were Po's clean-up: "sweeping the app on the code base and structure, clean all the technical debt", "without messing everything up". Their reports are in `docs/audit-2026-12-23/`.

Po has given full authority to decide details and to merge, and wants a short report after each step. Ask Po first only for what costs money, reaches other people, or needs something only Po can do, such as a GitHub setting or a signing key.

## Job board

Nothing is open: jobs J1 to J125 are done. A new job gets a line here.

| Job | What | Where it is described | About | Status |
|---|---|---|---|---|

New jobs start at J126. Status is **Open**, **Taken, <date>**, **Waiting for …** or **Done (#<pull request>)**. Done jobs leave the board once their line stands under "Where things stand".

**How to take a job**

1. In a new chat, say: "Read ROADMAP.md and HANDOVER.md, then do job J<number>." If Po names no job, take the first one marked Open.
2. Claim it before anything else: set its status to "Taken, <date>" and push that one-line change on its own in a small pull request into `main`. Another chat then won't take the same job. Don't take a job that is Taken, Done or Waiting.
3. Work on a branch of your own, `claude/<job-name>`, made from `main`. Open a draft pull request into `main`, wait for the "build" check, then squash-merge. The push to `main` deploys the app.
4. Before merging, run these checks: `npm test`, `npm run lint` (0 warnings) and `npm run build`. Run every text a person reads through the writing skills (CLAUDE.md).
5. When the job is done, set its status to "Done (#<pull request>)" in the same pull request as the work. Change any job that was waiting only for this one to Open.
6. Finish with this reply to Po, filled in from the table as it now stands:

   > **Done:** J<n>, <what it did in one line> (#<pull request>).
   > **Can start now:** the Open jobs, by number and name.
   > **Still waiting:** each Waiting job and what it waits for.
   > **Left:** <how many> jobs not done.

Several chats can work at once. Merge `main` into your branch just before you merge.

## Still open

Nothing here is a job yet. Take one when Po says so, or when you are changing that part anyway.

**Only Po, or a real phone**

- Nobody has opened the app on a real phone since 21 December 2026: the list is in `docs/last-check.md`. First: the Android update, reminders arriving while the phone sleeps, pictures to share, the compass, large letters, a screen reader.
- Android 2.2.1 has to be installed by hand once, over the app that is there. Older ones look for updates at the old web address, which is gone.
- Six optional ideas for the year lord (`docs/world-2026/arts/yearlord/fit.md`, part 8).
- The Balinese days for each task, left out by Po's decision (`docs/world-2026/arts/javabali/rules.md`, part 8).
- "Naming a baby" and "Changing your name" are still choices in Good days, though the name checker is gone. Po hasn't been asked.

**Someone who knows**

- No practitioner has checked the app's own points and cut-offs.
- No reader from the Burmese, Tibetan, Javanese, Balinese, Maya and smaller peoples has checked their texts, nor the Thai spelling of some names. First to show: Tridatu, Sungdu, balangandãs, haint blue, the Tibetan and Irish prayers.

**Small faults, known and left**

- Capricorn is มกร in the Indian readings and มังกร everywhere else (`sign` in `src/arts/vedic/words.th.ts`).
- The short Thai weekday names have a full stop in ten calendars and none in the Korean, Indian and numerology ones.
- About 150 terms written straight into the arts' views have no `lang` for screen readers.
- The Indian calendar and Good days near the poles, where the sun doesn't rise or set.
- After the last person is removed, Back moves the address while the welcome screen stays.
- 64 of the 654 world towns have no Thai name.
- Thai words can break across lines in Chrome ("ฮ/วงจุ้ย").
- Only on a developer's computer (`npm run dev`): the calendar's dots often don't come, because `useDayHeads` leaves `timer.current` set. The built app is fine.
- If Android's own `index.html` is damaged later, the app shows a white page. Mending that needs Java.

**Could be added**

- Tết and Tihar among the festivals.
- An undo after typing over a person, and a language button beside the first question.
- 139 places from Po's research whose pages don't say what people ask for.
- What each job of December 2026 left out, and why: `docs/history/left-out-2026-12.md`.

**To look up again** (tables that end; nothing breaks when they do, the app only says less):

- **Each November:** Myanmar's holiday list, for `CONFIRMED_TO` (2027 now) and `leapWaso` in `src/core/burmese/calendar.ts`.
- **Each December:** the announced days of the year after next in `src/sections/festivals/`: Nyepi, Khmer New Year and the Sinhala and Tamil New Year (all to 2027 now), Pchum Ben (to 2029). Nyepi 2028 is likely to be 26 March, but Bali's government hasn't announced it.
- **January 2029:** the Balinese moon day. It is checked to March 2030. Look up the new Nyepi date, then move `MOON_TO` on in `src/core/javabali/moon.ts`.
- **Before 30 June 2030:** Thai lunar dates.

**Still open, to check before 2030 (J119): Thai lunar dates.** The app gives พ.ศ. 2573 the extra day (อธิกวาร); myhora.com and hora.in.th give it to พ.ศ. 2575. So from 30 June 2030 to 7 July 2032 every Thai lunar date in the app, with วันพระ, Asanha Bucha, Ok Phansa and Loy Krathong, is a day later than on those two sites. Neither side is proved right yet. Compare with the government's calendar in 2029, and before 30 June 2030 at the latest. If it agrees with the sites, `suriyayatra`'s `OFFICIAL_YEAR_TYPES` needs year 1392 as an ordinary year and 1394 as the one with the extra day (`docs/audit-2026-12-23/dates-2027.md`, DT3).

## Po's decisions

These come before anything a report or a research file says.

**23 December 2026**

**J123, in Po's words (23 December 2026):** "when the new user come in without any birthday set yet, no persona, no person setting yet. Locking the app, don't let them use anything unless they provide at least one person info. First". So: with nobody saved, every page and link shows one welcome screen. A birth date is needed; the name, time, sex and place stand under it and can wait. The screen also has the language choice and "open people from a file", for someone who changed phones. After it the app goes to the page the link asked for, else Home. Deleting the last person brings it back. People who already have someone saved never see it. The guess-from-a-weekday row and the "nobody chosen" readings go with it where nothing else uses them.

Po on J123, the same day, about festivals, dreams, charms and prayers: "Everything lock. If you don't give your birthday, you cannot use anything."

**The birth time (ตกฟาก), Po, 23 December 2026:** "there are many Thai people who have a superstitious worry about" it: "they can give the birthday, but they don't want to give the time of their birth to other people because they afraid that people will steal their luck". So the welcome screen and Birth details, beside the birth time: leaving it out is always fine, and the reading works from the date (say in a line what the time adds); and plainly that "everything will be stored in their phone and there is no server, nothing to store their data. The only thing access to the internet is to update and download the app to their phone. And that is it." The birth-town search stays online, by Po's decision the same day: "You searching it with the internet, and then after you confirm your birth town, it save the time zone, into the phone, and calculate with your birth time. This way we will prevent sending our birth time out." And on the note: "Leave the town search. We don't overcomplicate the stuff." So the note is short: the birth date and time are kept only on the phone, are never sent anywhere, and no server keeps anybody's data. It doesn't list what the internet is for, and no sentence in the app may claim more than is true. A test fails if any code sends a request anywhere else (J122). Android's copy to the cloud is turned off as well (J122), so the same words are true in both apps.

**J124, in Po's words (23 December 2026):** "make it automatically pick when you select the big art. Like if you select Thai art, everything that umbrella under Thai art in the charm, prayer, trinket, whatever, automatically select, and you cannot remove it off. And if you pick Chinese, everything under umbrella of Chinese automatically select, and you cannot remove it off." So: in "What to see", the list of customs shows each chosen tradition ticked and locked, with a word on why ("comes with Thai"). "Untick all" leaves those. One art of a tradition counts as that tradition. Every page under More, Short readings too, always shows the chosen traditions' own entries first and never lets a filter drop them for good; the rest of the world stays in its closed line. Taking the tradition off takes its customs off as well, unless they were ticked by hand before.

Po, the same day: "this is also work with Korean, Japan, or whatever that we have", with two kinds of people in the list. (1) Peoples with no fortune art in the app, such as Turkish or Irish: ticked and unticked freely, always. (2) Peoples with a fortune art (all nine today, and any added later): free while their art isn't chosen, "but if you select the main art of that culture locked as automatically on always". Which kind a people is comes from the registry, never from a list written by hand.

**Android's backup (Po, 23 December 2026):** first "keep the backup on and say so in the app", then, the same day, once it was clear that it would leave the promise "only on your phone" untrue: "Okay, then remove the Android backup." So J122 turns off the copy to Google's cloud. Moving straight from an old phone to a new one, which passes no server, may stay. It needs a new APK (`version` and `config.minNativeVersion`), so everyone with the Android app installs it by hand once; the page that says so also tells people to save their people to a file first.

**Completely offline (Po, 23 December 2026):** "I want it to work completely offline. I understand that you cannot update without access to internet, and that is normal. But otherwise, I want it to be able to work completely offline." So after the first visit everything is on the device (J122). Only updates, links to other sites and the full town search may need the internet; without it the place box searches the built-in provinces and big cities (J117). Anything new must keep to this.

**Settled on 23 December 2026.** Po left four questions to Claude ("make it as you see fit"):

- "My vows" is "My promises and thanks" in English. The Thai name was already บนไว้ แก้บน.
- No Maya lines on Home, Today, the Calendar or Good days. The Maya day count stays a short reading, so Home stays simple.
- No Mapuche bird signs. The elders whose schoolbooks hold them don't agree on all of them, neither book gives permission for an app, and no Mapuche reader has seen them. If one offers to help, `docs/world-2026/gaps/americas-arctic.md`, part 4, has the material.
- No setting for the whole Thai chart the ลาหิรี way. The fold that shows it is enough, and a setting could change someone's reading without them knowing why.

**Po's decisions on 22 December 2026, in Po's words:**

- Years: "Thai years: พ.ศ. make it a choice in setting, not use with Thai language, some people prefer international year even when they prefer thai and vice versa." and "for international year we use AD for English okay? Since we all about spiritual and believe I don't think using CE is appropriate it is too academic."
- Names: "remove ชื่อมงคล, We will keep only number. I think name is too subjective and personal." Name numbers inside the numerology reading, and the "Naming a baby" and "Changing your name" choices in Good days, were left in. Po has not been asked about those.
- Thai: English words are written in Thai letters, and no slang at all, not even old slang. The rules are in `docs/thai-style.md`.
- Google and Apple: "We do not make google or apple app register." So no developer registration and no app store. Google plans to check apps installed from websites in 2027 (`docs/phone-widget.md`); if the APK can then no longer be installed the normal way, the web app still works.
- Births in mainland China from 1940 to 1949: "No change too much work for too little gain." Birth details doesn't ask about summer time there (J68).
- Expansion: "after all current work of Holy moo is done, it is time to expand to the rest of the world". Arts where something is drawn or cast stay out: "Keep them out".

**Older ones that still hold**

- The app is entertainment built on belief: readings aren't softened and no warnings are added for people who believe every word.
- No content from Christianity, Judaism, Islam or the faiths that grew from them (`docs/world-expansion.md` has the words).
- Fortune telling and herbs stay out: "I want it to be 100% สายมู" (December 2026).
- Everything runs on the device: no server, no paid AI, no connector.
- The Chinese translation was scrapped (15 December 2026).

## Where things stand

The newest lines. When you add one at the end, move the oldest to `docs/history/ROADMAP-2026-12.md` if there are more than about twenty.

- 23 December 2026: J113 done (#217). The town search, Life periods, the AI export and the Android reminders each lost a wrong answer; Gemini is เมถุน in every Thai text; the retired test version is out of the code, and its old address now opens the app and brings along anyone saved only there. Dates, month and weekday names, and the words of Good days each come from one place.
- 23 December 2026, J117 (#218): **the most clueless customer:** towns typed in Thai are found, with every Thai province and about 650 world cities built in for when there is no internet; nobody is read from a made-up birthday, half a date or a day still to come, and each date box says what is wrong; the note that place and sex are assumed stays until they are given; Back in the browser closes an open panel first.
- 23 December 2026, J111 (#219): Bazi, Zi Wei, feng shui, Nine Star, Saju and Sukuyō cleaned up. Three mistakes put right: births in Samoa, Tonga, the Chatham Islands, Kiritimati, eastern Fiji, Attu and the far east of Russia were read a day out in Bazi, Saju and Zi Wei; the Korean hours after midnight had the wrong name in summer in much of western Europe and in western China; and Bazi's daily line spoke of a partner to children. The rest is copies, dead words and dead code gone.
- 23 December 2026, J110 (#219): the pages' words now match what they show. Calendar's best days are the green dots, Good days no longer says "today" of a day in January, Compatibility says "on the whole" beside "4 of 9", people with no name are "คนที่ 1" in Thai, Home shows only the traditions you chose, the house chart button opens the house chart, old counts ("six traditions", "9 ศาสตร์") are gone, and buttons under each other have one width on a phone.
- 23 December 2026: J125 done (#220). A damaged file or damaged storage no longer blanks, hangs or crashes a page; only what can't be read is left out, with a copy kept. Two open windows keep each other's people, promises, diary, names and numbers. An older file no longer replaces newer birth details. "Remove" takes everything of that person, and full or blocked storage is said on the page. The people file now holds everything a person has saved, homes, names and numbers too, and on a new phone it brings the app's choices along.
- 23 December 2026: J112 done (#220). Thai keeps its twelve months on Year ahead in 2027 and 2028, which it would have lost from 1 March 2027; Burmese births abroad are compared with the sunrise of their own place; the Indian hours are right on the days the clocks change; an art that breaks now fails a test instead of going quiet. The Thai, Indian, Western, number, Burmese, Tibetan and Java and Bali arts keep one copy of each table, rule and word set.
- 23 December 2026, J124 (#221): choosing a tradition, or any one of its arts, also chooses its customs. "What to see" shows them ticked and locked with "Comes with Thai" and a word on why after a tap; peoples without an art stay free. Every page under More keeps the chosen traditions' entries in the list and first, Short readings too, with the rest of the world in the closed line.
- 23 December 2026, J116 (#222): J116 and J119 done. No style rule depends any more on which page was opened first, 26 dead class names are gone, and each place to pray, shared sentence and dream source is written once. Korea's substitute holidays are in the calendar and Good days from 2026 on, the Songkran text agrees with the rest of the app on 16 April, and the first new moon and the moon day of a birth are right in Samoa and Tonga.
- 23 December 2026: J115 done (#223). All thirteen arts' calendars are put together from the same three parts (the month and tapped day, the month buttons and boxes, the grid), and today is marked the same way in every one, with a ring and the word "Today" under the month. Before, eight of them had no visible mark. 369 fewer lines of app code.
- 23 December 2026, J122 (#224): **updates, offline and privacy:** the whole app works with no internet after one visit, a cut-off update never leaves a white page, a small change makes people download 2 files instead of 200, the fonts come from the app and not from Google, Year ahead, the Calendar and Festivals no longer freeze a slow phone, and Android no longer copies the app's data to Google's cloud (2.2.0, to be installed by hand once).
- 23 December 2026, J114 (#225): **the pages tidied:** what did nothing is gone (page looks per art, planned sections, empty lists, unused words and options), and what stood in several copies is shared: the Adjust row, the art filter, the chips, the bar of hours, search results, dates and weekday names. Every panel over a page now closes, takes the focus and keeps Tab inside in the same way.
- 23 December 2026, J120 (#226): J120, first part. The tests pass on any day and on any computer (one would have stopped every update from 10 March 2027), page tests share one set-up, the largest saved outputs are 41% smaller with the same content, an APK is built only when there is one to publish, and `npm run offline` checks before a release that everything works with no internet. The documents follow in a second part.
- 23 December 2026, J121 (#227): **the big pages split:** Year ahead, Compatibility, Good days and the "Your day" card each read from top to bottom, with their cards in files beside them. One last sweep took out what nothing used any more and joined second copies. Nothing looks or reads different. A fault found on the way is put right: the English calendar file for one person now counts the tradition they follow, as the screen does.
- 23 December 2026, J118 (#228): **accessibility:** when the page changes, the tab's title and the focus say so; an opened entry and Back keep your place in a list; what needs care has a shape as well as red; nothing Tab reaches hides behind the bottom bar; the browser's text size works; and the readable-colours check covers all thirteen arts and their own calendars.
- 23 December 2026: J123 done (#229). Until somebody's birth date is saved, every page and link shows one welcome screen: the cow, the language, the birth date (needed), then time, name, sex and place, which can wait, and "open people from a file". Beside the birth time, here and on Birth details, a note says it can be left out and that the date and time stay on the phone. Afterwards the page asked for opens, else Home. Removing the last person brings the screen back. With it goes Android 2.2.0 (J122's second part): Android no longer copies the app's data to Google's cloud, and everyone with the Android app installs it by hand once. Home's quick date and the colours by weekday are gone.
- 23 December 2026: J120 done (#230), second part. HANDOVER.md is one short page that points to a file for each topic in `docs/handover/`. ROADMAP.md holds the board, what is still open, Po's decisions and the newest lines. The old files are kept whole in `docs/history/`, and a test fails when these documents name a file that isn't there.
- 24 December 2026 (#231): `PROJECT-REPORT.md` added, the whole story of the project so far. Every pull request now adds an entry to it (Po's rule, in `CLAUDE.md`). Documents only; nothing in the app changed.
- 24 December 2026 (#234): **graphs and flags.** Readings opens with Life at a glance (five parts of life as bars) and folded green and red flags with a picture to share; Year ahead shows the twelve months as a graph. Po chose these from suggestions made after a comment about two other sites, and left out "Your life so far", two people side by side and "when it gets easier".
- 24 December 2026 (#235): **a new front page**, live after Po compared it with the old one. After "Your day", five tiles by what people come with, then every page by name in small tiles. The day's hours are a graph, and the app and updates card is on Settings only. The idea is from the review of 22 December 2026 (`docs/audit-2026-12/whole-app.md`, part 4).
- 25 December 2026 (#236): **only the chosen traditions in the drop-down, and the new address.** "Which tradition do you follow most?" lists only what is chosen in "What to see", and isn't there with one tradition. Po renamed the repository to holy-moo, so every address in the app is now popo54321.github.io/holy-moo, with Android 2.2.1 to carry it. Somebody new is now asked which traditions to see, right after their birth date, in Thai as well.
