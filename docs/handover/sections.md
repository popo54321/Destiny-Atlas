# The sections: charms, places, dreams, signs, home, festivals, numbers, chants, birthdays

## Rules

- **No content from Christianity, Judaism, Islam or the faiths that grew from them** (Po). Use the older pagan day where there is one.
`src/sections/abrahamic.test.ts` reads every file in `src/sections/` and `src/pages/` for the words that give such content away, in English and Thai. Its `KEPT` list says which words may stay in which file and why; add to it only with a reason. It doesn't read `src/arts/`, where the history of an art may name such a book.
- Festivals taken out are in `MOVED_FESTIVALS` (`src/sections/festivals/data.ts`): each old id points to the festival in its place, or to `null`, which opens the whole list. Open a festival by id with `festivalById`, never with a plain `find`. Never reuse an old id, nor quiapo-church, st-christopher, hamsa (as a charm), islamic-refuge, jewish-three or the choice fat-thin.
- Every entry has a source with a link that was opened, both languages, and no lucky promise. What sources disagree on, the entry says. Never fill a gap with a guess.
- Nothing about a death, illness, accident or someone's virtue; no words that frighten. Never soften a belief into a warning either: the app is entertainment built on belief (Po).
- Never change or reuse an id: `fortune`, `iching`, `herbs` and the ids in `MOVED_FESTIVALS` are used up.

## How it is built

A section is `src/sections/<id>/` (data, no page code): `types.ts`, `data.ts`, `sources.ts`, a `SectionModule` in `index.ts`. Its page is `src/pages/<id>/`, made from `src/pages/shelf/` (`ShelfIntro`, `ShelfAdjust`, `ShelfResults`, `ShelfDetail`, `Part`, `Sources`).

### How to add a section

1. Make a folder `src/sections/<id>/` with an `index.ts` (or `.tsx`) that exports a `SectionModule`: its name in English and Thai, the ids of its arts and its tabs. Load each tab's page with `lazyPage(() => import(...))`, so its code stays out of the first download.
2. Add its id to `SectionId` in `src/sections/types.ts` and the section to `SECTIONS` in `src/sections/registry.ts`.
3. Its tabs show under More (`MORE_ORDER` in `src/app/places.ts`), in its tile on Home (a `note` and a picture of its own in `src/pages/home/pictures.tsx`) and at their addresses. A new tab id never reuses an old one; old ids go in `aliases`.

### How to add an entry

**Of the first six peoples** (Thai, Chinese, Japanese, Korean, Indian, Western): the section's own files. A world entry may not hold a reading of theirs.

**Of any other people**: write one file:
`src/sections/<topic>/world/<name>.ts`, such as `festivals/world/africa.ts`, one per region. Its default export holds the lists it fills; the list names and types are in the topic's `world.ts`:

| Folder | Lists | Each entry needs |
|---|---|---|
| `festivals` | `festivals` | a `Festival` with `origins`, its own `firstTime`, and `dates: (year) => FestivalDate[]` |
| `pray` | `places` | a `Place` with `origins`; `search` for other names |
| `charms` | `charms`, `stones` | `origins` |
| `signs` | `signs`, `readings`, `undo` | a reading of a sign the app has: `{ sign: 'black-cat', tradition, tone, meaning, sources }`; `search` on a new sign |
| `house` | `tips` | `tradition` |
| `dreams` | `readings`, `customs` | `{ dream: 'snake', tradition, says, sources }` |
| `birth` | `birthday`, `ages`, `happy` | a `BirthCustom` (`customTypes.ts`) |
| `chants` | `chants`, `vows` | `welcome`: what its people say about others saying it |
| `names` | `numbers`, `weekColours` | `meets`, the exact number |
| `compass` | `directions` | `at`, by side |

```ts
import type { WorldFestivals } from '../world.ts'
export default { festivals: [ /* … */ ] } satisfies Partial<WorldFestivals>
```

Every file in the folder is found by itself; no list, registry or words file needs an edit. A new kind of list needs a line in the topic's `world.ts` and in `src/sections/world.ts`. Pages without a filter use `useSplit`, the others `sortWorld`. `src/sections/world.test.ts` checks every entry. `src/sections/shown.test.ts` holds what each topic shows for ten choices: a line changes only for a new entry.

## Charms, stones and the bracelet

- `charmList.ts` and `data.ts` (34 stones). `CharmsPage` has three switches: Charms, Stones, Make a bracelet.
- **Rules**: `temple: true` means เช่า/บูชา, never ซื้อ/ขาย (a test checks); `goodDay` opens Good days on "consecrate"; safety notes have the care tone. No chants are quoted. No penalty figures: the sources disagree. Nothing about binding another person's heart. Empty `taboos` means no source gives any, and the part is hidden.
- **Search** (`src/pages/charms/search.ts`): the shared search over names, peoples, what a charm is for, a stone's colours and more words. The app's own entries have theirs in `sections/charms/searchWords.ts` (a new one needs a line, or `search.test.tsx` fails); a world entry carries `search: [...]` on itself. The app's list and the world's are searched as ONE index, so a whole name in one beats part of a word in the other; pages before this search the two apart. One query serves both lists, and a button leads to the other list when it has something.
- A stone (`traditions.ts`) has a tradition only when its own entry or sources say so. There are no Japanese or Korean stones, so those choices show all.
- World stones are for reading only; the bracelet maker uses `STONES`.
- **Bracelet:** rules in `src/sections/charms/braceletRules.ts`, picking in `src/pages/charms/bracelet.ts`. Order: the birth stone (only with Thai in the choice), a stone in the wish's own colour, then the best of the rest. A colour on any avoid row is out whatever the other arts say. The five barred pairs count only with Indian in the choice.
- Beads: wrist plus 1 or 2 cm, over the bead size. Which wrist: `WristWay`, one a culture, each with a source; none for Korea.
- A Thai grey to avoid also avoids black, and a stone that can be grey (smoky quartz) is out whole.
- The maker's choices live in `CharmsPage` (`makerChoices.ts`), not in storage. Swaps are keyed by person, what to see and purpose. Going back also restores the scroll position.
- Limits: garnet counts as the Sun's in red and Rahu's in orange; clear quartz for diamond is a colour match only.

## Places to pray and lucky spots

- About 200 places (`src/sections/pray/`), Thai ones first. Each entry holds everything about its place; sentences many share are in `common.ts`.
- **Giving thanks:** `thanksOf(place)` in `thanks.ts` gives the place's own custom, or the common one for that kind of place, marked as such.
- **Gods:** `deities.ts`, 24 gods and holy figures with every name people use, and the places for each. A place's page links to the other places with the same god.
- **Search:** `pages/pray/search.ts` on the shared search (`core/text/search.ts`). It reads whole sentences, Thai or English, and splits them into what to ask for, the god, the country or area and the kind of place; a place must fit each part named. If nothing fits all of them, the nearest show, with a line saying so.
- **A new country is one line** in `sections/pray/countries.ts` (names in both languages, search words). Its order is the order of the country filter.
- **Kinds of their own:** `folk-spot` (จุดเสริมดวง), `sacred-nature` (rock, mountain, tree) and `candomble-house`. None gets first-visit steps or advice on vows. Don't file a shrine of another faith abroad as `spirit-shrine`: outside Thailand that kind shows the steps of a Buddhist temple.
- **A lucky spot's page** says "The story", "What to do there" and "What to bring" (left out when `offerings` is empty) and never "pray" or "temple"; `luckySpots.test.tsx` checks it. `grouped` in `PrayPage.tsx` puts the spots under their heading, in the list and in each region of the fold.
- **The wish `anything`** (ขอได้ทุกเรื่อง) is only for a place whose source says any wish, or one free wish. Eight of the app's own places have it, because their text already said so (Wat Phothi Somphon in Udon Thani, Besakih, Gatbawi and others).
- Places: `src/sections/pray/traditions.ts`, from the kind of place and the country and `OF_COUNTRY`. Everything in Thailand is Thai except the Shinto shrine. A new temple that holds another tradition's god needs a line in `ALSO`.
- **Card lines:** the Thai first line on a card ends at a space. `THAI_END` can't name a world entry, so word the first sentence so that the cut falls right (no space inside the thought, no digit before its counting word). `world.test.ts` checks only the length and the worst endings: read new ones on the page.
- **Rules kept:** no `health` or `children` in any new place, no tale that needs a church, a saint or the Bible, no statue touched where it would be rude, and nothing sacred to a first people unless they themselves invite visitors.
- `firstVisit.ts` holds the "First time at a…?" steps and `thanks.ts` the vows' customs: a new kind of place gets neither until it is named there.
- **Goes out of date:** opening hours, prices (each says the month it was read), and the crossings between Thailand and Cambodia.

## Dreams

- `src/sections/dreams/`: over 125 dreams, each with a calm summary first, then the books: Thai pages, 周公解夢 (lines copied exactly from Wikisource), Miller, and the world's (`oldBooks.ts`).
- To make a dream easier to find, add words to its `keywords`; a Thai keyword needs no ฝันว่า in front. Add a sign's words in `searchWords.ts`; every sign needs both languages (tested).
- If you add a dream that `near.ts` lists as missing, take its words out of `near.ts`.
- The rape, suicide and miscarriage words show helplines (1323, 1300, findahelpline.com) and never a reading.
- An entry may have only one book. The books with nothing are named in one line. Lucky numbers always name the page they come from.
- Give a dream a choice only where an opened source says something different about it. A Chinese choice carries the book's own line, copied exactly. Leave out lines on wives' faithfulness and on death.
- Lucky numbers always name the page they come from. Thai pages that disagree keep their own.
- World files also hold `dreams` (a `WorldDream`: a dream only the rest of the world reads, with `readings`), `shared` (one line on where peoples agree, drawn first in the fold; it may name only peoples that have a reading of that dream) and `notes` (`place: 'timing'` goes under "Does the time of night matter?", `'own'` is a fold of its own). `CountryReading` has `where`, the place and time; give one, so that an old book never reads as what people say today.
- **On a dream's page** (`pages/dreams/books.tsx`, `sortBooks`): the chosen cultures' books are open. The rest are in "What other traditions say": the shared line, the first six's books as cards, then one card a region for everyone else, then the pages these come from. With Western chosen, Miller's book is open and the western peoples fold; they open only when Miller has nothing. A followed people's reading is a card of its own. On a sign's page the sources of folded readings stay in the fold too, and "Always show … customs" shows only for a sign of three peoples or fewer (one of seven would have seven buttons).
- The time-of-night note is Thairath's. The bad-dream page says "customs and beliefs" once, and nothing that frightens.
- The diary: `people.md`.

## Signs, ways to undo bad luck, and moles

- `Sign`: readings by tradition with a tone, `undo`, and `known`, what is really known, such as why an eye twitches. Body signs say to see a doctor if they keep going.
- A sign with several differing readings in one tradition needs `where` on each, saying what the reading goes by; a test checks it.
- **Moles:** `src/sections/signs/moles.ts` (28 places, a point on the drawing for each, Thai and Chinese readings, sources) and `src/pages/signs/Moles.tsx`. `nearestMole` turns a tap into a place. Lines about early death, poverty or women's virtue are left out: such a place says the old book is harsh and gives no quote. The Chinese text (相理衡真, a web copy) is garbled in places, so it is retold, never quoted. Searching Signs for mole/ไฝ offers the page.

## Lucky home

- `src/sections/house/`: a tip has a tradition, a topic, what to do and avoid, and `sense`, its practical side.
- `sections/house/directions.ts` works out the person's four good and four less good directions with the Flying Stars art's own `kuaProfile`, palace names and plain mansion words, so the two pages agree. It lives in `sections/`, not `pages/`, because pages may reach an art only through the registry files (`structure.test.ts`). The page adds what to use each direction for (`dirUse`), how to find which way a house faces, with buttons to the compass and the house chart.
- Korea has only one home tip, so `startTraditions` and `ownFirst` in `pages/house/filters.ts` keep a Korean reader on the Thai and Chinese tips they always had, with the Korean one on top. A tradition with three or more of the app's own tips opens on its own, as before.
- Bed and door (`agree` in `src/sections/house/directions.ts`): one of the person's four good directions that Thai custom favours, else one it does not avoid. West, when it is good in feng shui, is shown with both views. This part shows only when "What to see" includes Thai. `disturbedNow` adds the coming year from December.
- The home tips for one's own house chart: `arts/flyingstars.md`.

## Festivals and holy days

- An entry has `origins`, `kind` (`festival`, `shrine`, `monthly`), `firstTime` (one easy thing to do), `offerings`, and `goodDays` links. Open one by id with `festivalById`.
- **Dates:** `festivalDates(id, year)` gives every date in a year; `festivalDate` still gives the first. A date can carry `main` (the day that counts), `days` (a name for each day) and its own `name`. Tests hold them to published lists (`published.ts`: drikpanchang.com, timeanddate.com, KASI, Thairath, the Thai official holidays).
- **One place for "what is on":** `upcoming.ts`. `holyDaysOn(day, cultures)`, `startingOn`, `nextWithin`, `nameOn`. Today (`pages/today/HolyDays.tsx`), Home's card (`holyToday.ts`), the Calendar and the Festivals page all use it. A festival longer than nine days is named only on its first, main and last day.
- **Counting** is in `festivals/calendars.ts`, which imports no entry: `everyYear` (fixed), `cycle` (every 42, 210, 260 or 365 days from a known one), `weekdayFrom`, `sunDay`, `nowruz` (Iran's rule: the next day if the equinox is after noon; the other Iranian days are counted from it), `thingyan` and `thadingyut` (Yan Naing Aye's algorithm, from AD 1950), `lunarNewYear` and `tibetanFullMoon`, `ethiopianNewYear`.
  - Chinese: lunar dates from lunar-typescript (both lunar years tried, so the 12th month that falls in January works), solar terms from `getSolarTerms` in China's time. New Year shows the shopping day, the offering day (New Year's Eve) and New Year's Day; the Vegetarian Festival is the nine days from the 1st of the 9th month; the Kitchen God is the 24th of the 12th month (the southern and Thai custom).
  - Hindu (`hindu.ts`), worked out for New Delhi; a temple elsewhere can be a day apart: months from new moon to new moon (`amantaMonth` from the panchang), lunar days found with `SearchMoonPhase`, sunrise and sunset for New Delhi. Each festival takes the day its lunar day holds at the part of the day its rule names: sunrise (Navaratri, Janmashtami), midday (Ganesh Chaturthi), the evening after sunset (Diwali), midnight (Maha Shivaratri). Dussehra wants the whole afternoon, else sunrise; Raksha Bandhan the full moon at sunrise for 2 h 24 m, else the day before; Holi's bonfire follows Dharmasindhu (Bhadra past midnight, three quarters of the next day's daylight, a growing next lunar day, or a lunar eclipse on the full moon, as in 2026), and the colours are the next day; Makar Sankranti is the Sun entering sidereal Capricorn, the next day if after sunset in Delhi. Makar Sankranti: timeanddate gives 14 January for 2024 and 2027, when the entry is at 02:43 on the 15th and after sunset on the 14th; the app follows the sunset rule (15th), as most almanacs do. Each Hindu entry says a local temple may keep it a day apart.
  - Japanese: fixed Gregorian dates (since 1873); Setsubun is the day before 立春 and the Higan weeks are the seven days around the equinoxes, in Japan's time.
- **Days that are announced are tables, and they end.** Add a year when its list is published: Nyepi (2026 and 2027 only, because Bali shuts and a wrong date matters), Khmer New Year and the Sinhala and Tamil New Year (2026, 2027), Pchum Ben (to 2029: 2028 and 2029 agree in two calendars, 2030 doesn't), Matariki (to 2052, New Zealand's own list).
- **"About this time of year"** is `about: { from, to, says }` on a `Festival` (`AboutThen` in `types.ts`). For a year in which `dates` gives nothing, `list.ts` puts the festival at `from`, with an empty `all` and `about` set; the card and the page print `says`. It is never "next", "over", in Today, the Calendar, a reminder or a calendar file, because those read `datesOf`. A festival with neither shows nowhere that year.
- **Western festivals** (`western.ts`) say what is known and admit what isn't. Don't fill the gaps with modern pagan customs; `docs/world-2026/sections/festivals.md` has the evidence for each. Yule is on the solstice by our own choice, and the card says so. Samhain's two days have their own names; Parentalia has 10 days, so Today names only its first and last.
- 恵方 (`luckyDirection.ts`) and the Songkran lady (`songkranLady.ts`): `arts/japanese.md`, `arts/thai.md`.

## Lucky numbers

- Tab `names` ("Lucky numbers", เบอร์มงคล): phone, plate, house, bank. Only numbers: Po took lucky names out on 22 December 2026 ("too subjective and personal").
- The working is `src/sections/names/check.ts`; the one checker is `src/shared/numbers/NumberChecker.tsx`, also in the numerology reading, so the two can't disagree.
- Phones: +66, 0066, a bare 66, (0), spaces, dashes and Thai digits are all read as 0. The six pairs of the last seven digits weigh 2, the total 1, the bad-luck digit 1. The first three digits belong to the network: the bad-luck digit is not counted there, and the page says so. It counts in full in the last four; in the middle it can only take a good number to mixed.
- One grade: weak when the weak checks weigh more than half, good when nothing is weak and the good ones weigh more than half, else mixed.
- Plates: the main total is the digits after the letters (Wongnai: 4กข 5900 = 14); the second adds letters and every digit (1กข 4567 = 26). The province is never counted. Pairs 13 31 37 73 35 53 00 03 30 07 70 and totals 13 31 37 are weak on a car.
- Total 32 is "hard start, better finish", as Sanook has it. Totals 35, 62, 81 and 94 are weak: Sanook opens them with "not good", like the others already graded weak.
- "What to change" names one weak part and one thing to do. Endings for phones come from `goodEndings` (three good pairs, no 0, no bad-luck digit, one helping digit, and the whole number must pass if it can).
- **Numbers.** `meets` matches exactly: 13 and 13/5, never 113; only the end of a phone number; never a bank account. A note never reaches the grade, the score, Compare or "What to change". `onlyNear` keeps Kabul's 39 for people who follow Afghanistan. The German 88 and 18 note has no `match` and is only in the list.

## Chants and vows

- `everyday.ts`, `protect.ts` and `gods.ts` hold the data, `data.ts` joins it and says which chants go with a place (`chantsForPlace`: the place's own, or นะโม and อิติปิโส at a Thai Buddhist temple with none). `text` is Thai letters, one breath to a line; the meanings are our own words. No text is kept twice: the Namo lives in `everyday.ts` (Your birthday reads it), the Ganesha, Lakshmi and Uma lines that Places to pray quotes are in `lines.ts`, and Rahu's short prayer, his moon verse and the bad-dream chant are read from `birthday.ts`. The test guards this.
- **Text size** (`bazi.chantSize.v1`): medium, large (the start), larger, largest; `ChantText.tsx` draws every chant, on Your birthday too. A line breaks at the spaces between words when it can.
- A prayer of another people has `group: 'world'`, `origins`, `welcome` (what its own people say about others saying it), `namo: false`, and `original` for its own script. Only add one that its people publish for anyone, with no initiation. `text` stays in Thai letters. `chantSound` works for Pali only; give the rest a `sound`.
- Tabs `chants` and `vows`. `text` is Thai letters, one breath to a line; meanings are our own words. No text is kept twice.
- **The sound.** `sound.ts` works out the English letters from the Thai spelling, as Pali chants write every vowel. The test holds it to all the prayers of Your birthday. Chinese and Indian words carry their own `sound`. Thai readers don't see sounds.
- Every part was checked letter by letter against a saved page (`sources.ts`). Where books differ, a note gives the other form. The research on each line: `docs/history/HANDOVER-2026-12.md`, "Chants and vows".
- Links only, no text: ไอ้ไข่, หลวงปู่ทวด, พญานาค. No chant for พระวิษณุ, หลวงพ่อโสธร or กรมหลวงชุมพร yet.

## Clash year and Your birthday

- Section `birth`, tabs `chong` and `birthday`. Words in `chongText.ts`, `customWords.ts`.
- **Customs:** `customTypes.ts` has one shape, `BirthCustom`, for all three lists: `birthday` (on `#birthday`), `ages` (careful) and `happy` (to celebrate), both on `#chong`. Entries of the first six peoples are in `customs.ts`; everybody else's in `birth/world/*.ts`, gathered by `birth/world.ts`. The handle is `BIRTH_WORLD` in `birth/handle.ts`.
- **An entry.** `rows` is its table and `find` gives the person's row (two rows when it hangs on an unknown birth time). `own` is a sentence for the person when rows can't say it, in both languages. `place` adds a button to Places to pray. `small` adds a button to Short readings, only when that small art exists.
- **Happy ages** are one closed line at the bottom of both halves of the clash-year page (Po's choice of place). The next birthday on Japan's list is said once, because Japan, Korea and India share 60.
- **The birthday ranking** (`BirthdayRanking`): no rank is copied. It gives the person's Nine Star year in its place through `YearNow`, exported from `src/arts/japaneseDays.tsx`; from December it speaks of the coming year.
- **One function for each way of counting the animal year**, all in `src/sections/birth/chong.ts`: `thaiYearOf` (ขึ้น 1 ค่ำ เดือน 5, the Thai chart's rule, for every Thai page), `certificateYearOf` (ขึ้น 1 ค่ำ เดือนอ้าย, birth certificates), `songkranYearOf` (13 April, the northern way), `chineseYearOf` (ปีชง) and `springYearOf`. `japaneseAnimals` changes on 1 January. A test holds `thaiYearOf` to `S.yearAnimal` for every day of 60 years. Give it the Thai birth day: `useBirthPerson().thaiDay` is the day before for a birth before 06:00.
- **The clash year:** the Thai list is the four animals a quarter turn apart, the Chinese one (犯太歲) is read off the shared branch tables. No percentages: sources disagree. The page opens on the coming year from 60 days before Chinese New Year.
- **The birthday:** the weekday is the Thai art's. The short prayers are the 56 syllables of อิติปิโส read in eight columns (`itipisoColumn`). Day colours equal `THAI_COLOUR`.
- **The chedi** follows the chart's animal, so one page never names two animals as yours. `OtherAnimals` in `BirthdayPage.tsx` names the other chedi by Chinese New Year or by the northern count.
- **Unlucky ages** (`ages.ts`), a switch on the Clash year page. Thai: going on 13, 25, 37, 49, 61, from birthday to birthday; most people only mean 25. Japan: men 25, 42, 61, women 19, 33, 37, 61, counted age (数え年), with the year before and after; tested against ALSOK's 2026 to 2028 tables. The Signs entry on 厄年 points here.
- **Counting traps:** The Burmese Wednesday splits at noon, the Thai one at 18:00: never reuse `BirthDay` 8. The own-animal year goes by Chinese New Year and is the same year as ปีคัก. Tam Tai goes by Tết, which differs from Chinese New Year by a month in 1985 (`tet` in `world/ages.ts`; other years differ by a day at most and only years are shown). Kazakh, Kyrgyz, Tibetan, Korean "nine" and Roman ages have no personal line, because sources differ on the start (AG-01, AG-02) or don't say how to count; a test holds that. The Newar date is "around": families use the lunar calendar.
- **Buddha of the birth year (守り本尊):** `yearBuddha.ts`. The animal changes on 1 January (`japaneseAnimals`), unlike the Thai and Chinese animals on the same page, and a birth before 立春 in Japan is told of the year before. No source says when it changes.

## Compass

- Tab `compass`. Web APIs only. The reading is the Flying Stars art's own (`src/sections/compass/reading.ts`).
- **The sensor.** `sections/compass/sensor.ts` `startCompass` must be called straight from a tap, because iPhone allows `DeviceOrientationEvent.requestPermission()` only there; it is the first thing it does when the function exists (iPhone, iPad, the iPhone home-screen web app). It then listens to `deviceorientationabsolute` where the window has it (Android Chrome and the Android app's WebView) and to `deviceorientation` (iPhone, Firefox). `heading.ts` `headingFrom` takes `webkitCompassHeading` as it is (iPhone), else `360 − alpha` when the event is absolute (Android), plus `screen.orientation.angle`; a plain relative event gives nothing, because its alpha starts wherever the phone pointed. The heading assumes the phone is held flat; `isFlat` warns when it is tilted more than 35°, and `needsCalibration` warns when iPhone's `webkitCompassAccuracy` is −1 or over 20°. After 3 seconds with no heading the status is `none` (no events, as on computers) or `relative` (events with no north); a refused permission is `denied`. Each says what to do in plain words and opens "Type the direction in". `smoothHeading` steadies the needle the short way round north, and `pages/compass/useCompass.ts` redraws at most once a frame and stops listening when the direction is used or the page closes.
- The person says whether they look out of the door or stand with their back to it (`facingFrom`). A used direction is rounded to half a degree.
- Other traditions: `at` is a table by side, or a function of today for Japan's yearly direction (`luckyDirection.ts`) and Korea's 손 (lunar day, `UTC9`; the same four sides as `SON_DIR` in `arts/saju/goodDays.ts`). Only words, no ring. Never add anything about which way to pray.
- Only a real phone shows whether the heading is right.

## About the arts

- An article for each art (`src/arts/<id>/article.ts`, listed in `src/arts/articles.ts`), with an "In Holy Moo" section. **When a feature changes, update that section in the same pull request.** An article needs 7 sections, 8 terms and 1,200 English words.
- Headings and list labels start with everyday words (`src/learn/plain.test.ts`). Years in other countries' history stay ค.ศ.
