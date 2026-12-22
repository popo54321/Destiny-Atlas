# How the look-things-up topics have to change to hold the whole world

Written 22 December 2026 by the app architect for J64, from the code on `main` at `1cdc465`, after J47, J54 and "Ask AI". The birth-time change (#195) came later and changes nothing here. It builds on [the plan for the new arts](../arts/app-fit.md), called "the arts plan" here, and doesn't repeat it.

This is a design. No app code was changed. Files are named with their functions, because the interface was still moving that day. Counts come from loading the app's own data and running its own filters. File sizes come from a build of a copy outside the repository.

## In short

1. **Eight of the 14 topics have nothing from outside Asia:** places to pray, chants, vows, clash year and ages, your birthday, lucky home, compass and numbers.
2. **A Thai user who changes nothing sees the same entries in the same order.** The only addition is one closed line at the end of a page: "From the rest of the world".
3. **พระประจำวันเกิด stays and gets a sister part. ปีชงและเบญจเพส keeps its name, and its ages half is widened. เข็มทิศฮวงจุ้ย stays as it is**, with one fold after the answer.
4. **One table of peoples** replaces the nine lists the topics keep today.
5. **People can follow a culture for its customs only**, such as Turkish festivals and signs, though the app has no Turkish art. This is the one thing I would add to the arts plan.
6. The checked entries add roughly 80 KB compressed. The bigger worry is where they load: every festival is fetched by Home and Today.

## 1. What each topic holds now

### Counts

| Topic (address) | Holds | By tradition | From outside Asia |
|---|---|---|---|
| **Charms** (`#charms`) | 40 charms, 34 stones, 1 bracelet maker | Charms: Thai 14, Japanese 7, Chinese 6, Indian 6, Western 6, Korean 4. Stones: Thai 31, Western 30, Indian 9, Chinese 2 | 6 charms, and two of those are Middle Eastern filed as Western |
| **Places to pray** (`#pray`) | 172 places, 19 countries | Indian 36, Chinese 36, Thai 102, Japanese 12, Korean 4, none of the six 14 | **0** |
| **Chants** (`#chants`) | 19 chants, 3 links | Thai Buddhist 8, Thai guardian and planet gods 2, Hindu gods as Thais pray to them 5, Chinese gods 2, vow words 2 | **0** |
| **Vows** (`#vows`) | A private notebook and two folds of advice | The advice is all Thai (บน, แก้บน) | **0** |
| **Clash year and ages** (`#chong`) | 2 clash lists, 2 age lists | Clash: Thai, Chinese. Ages: Thai (5 ages), Japanese (men 3, women 4) | **0** |
| **Your birthday** (`#birthday`) | 8 birth days, 12 birth-year relic towers | All Thai. One tower (Shwedagon) stands in Myanmar | **0** |
| **Dreams** (`#dreams`) | 125 dreams, 209 "what happened" choices, 10 customs after a bad dream | Western 118, Thai 102, Chinese 97, Indian 22, Korean 16, Japanese 3, Islamic 2 | 118 from **one American book of 1901**, and 2 lines from the Qur'an |
| **Signs** (`#signs`) | 51 signs, 22 ways to undo bad luck, 28 moles | Signs: Thai 33, Western 24, Chinese 21, Japanese 16, Indian 12, Korean 9. Moles: Thai 27, Chinese 26 | 24 signs and 4 ways to undo. No mole |
| **Lucky home** (`#house`) | 40 tips, and a card of your directions | Chinese 17, Thai 15, Indian 5, Japanese 3 | **0** |
| **Compass** (`#compass`) | 1 method, Flying Stars | Chinese | **0** |
| **Festivals** (`#festivals`) | 88 | Indian 23, Chinese 19, Western 14, Thai 13, Japanese 10, Korean 9 | 14, all European or Christian |
| **Lucky numbers** (`#names`) | 4 checks: phone, plate, house, bank | All the Thai way | **0** |
| **Reminders** (`#reminders`) | 5 kinds | Festivals, good days and colours follow "What to see". The holy day is Thai Buddhist | Whatever the choice gives |
| **Wallpaper** (`#wallpaper`) | 5 patterns | Colours from Thai, Bazi, Indian, Western, Nine Star Ki and numerology | Western and numerology |

An entry can count under several traditions, so rows add up to more than the total. Places by country: Thailand 103, India 12, Japan 11, Singapore 6, four each in Myanmar, Vietnam, Hong Kong, Taiwan, Korea and Nepal, Malaysia and Sri Lanka 3, Indonesia, China and Macau 2, and one each in Laos, Cambodia, the Philippines and Bhutan.

"Western" in Signs already reaches past Europe: one reading each from Trinidad, the United States, and Mexico and Central America, and one from Jewish weddings. **No topic has an entry credited to a people of sub-Saharan Africa, Persia, Central Asia or the Pacific**, or to a first people of the Americas.

Even inside Thailand there is a gap. The 103 Thai places include no mosque, church or gurdwara.

### What each choice shows today

Found by running each page's own starting filter (`startFilter`).

| Choice in "What to see" | Places | Charms | Stones | Signs | Lucky home | Festivals |
|---|---|---|---|---|---|---|
| Thai (the start for Thai readers) | 102 | 14 | 31 | 33 | 15 | 13 |
| Thai + Chinese | 123 | 19 | 31 | 41 | 32 | 32 |
| Chinese | 36 | 6 | 2 | 21 | 17 | 19 |
| Japanese | 12 | 7 | all 34 | 16 | 3 | 10 |
| Korean | 4 | 4 | all 34 | 9 | 32 Thai and Chinese | 9 |
| Indian | 36 | 6 | 9 | 12 | 5 | 23 |
| **Western** | **all 172** | 6 | 30 | 24 | **32 Thai and Chinese** | 14 |
| Everything (the start in English) | 172 | 40 | 34 | 51 | 40 | 88 |

Someone who follows the West asks for places to pray and gets 172 places in Asia. `LensNote` explains that there. **Lucky home has no `LensNote`**, so a Western or Korean reader sees 32 Thai and Chinese tips with no reason given. Chants, Your birthday and Numbers don't look at the choice at all, and say nothing about it. The compass does say so (`lensNote` in `src/pages/compass/words.ts`).

## 2. How each topic changes

### Shared changes

- **`src/systems/regions.ts`** holds every people (part 4). Entries point to it.
- **Lists of peoples come from the data.** One helper, `originsIn(entries)`, gives the peoples a page has, in the table's order. The hand-kept lists go.
- **A new shared part in `src/pages/shelf/Shelf.tsx`, `WorldFold`:** the closed line at the end of a list. It opens to one row per region, then the entries, each with its people's name on the card.
- **Search covers the whole world, whatever is chosen.** Places and Signs do this today only when nothing inside the filter matches (`outsideFilter`). Add the outside matches in a fold as well, so that typing "snake" gives the Thai entry first and still leads to the others. Charms has no search box, and needs one before it grows.
- **The people's name goes on every world card,** with its date where the source is old: "Iran, 1930s".
- **No flags for new peoples.** `FLAG` in `src/pages/dreams/books.tsx` uses national flags. That can't work for Kurds, Roma, Native Hawaiians or the Maya. Use the name alone.
- **Every new part carries `ask`** (#194), so "Ask AI" works there too.

### Topic by topic

**Charms.** `Charm.traditions` becomes a list of peoples. `FINDER_TRADITIONS`, `CHARM_TRADITIONS` and `STONE_TRADITIONS` go. Nazar is credited to Turkish, Greek and Iranian, and hamsa to North African and Jewish, as [the source check](../gaps/charms-signs-dreams.md) found. The Western choice keeps both (`withCultures`, part 4), so nobody loses them. The filter row turns from `Pills` into `Picker` past seven choices. The bracelet maker stays with arts that give colours. Name: unchanged.

**Places to pray.** The biggest change, in four files:

- `Country` in `src/sections/pray/types.ts` becomes one table with each country's region, names and search words. Today a new country needs an edit in `types.ts`, `search.ts` (`COUNTRY_WORDS`) and both words files.
- `PlaceKind` lacks a mosque, a Muslim tomb, a Jewish holy place, a Zoroastrian shrine, an open-air sacred site and an Afro-Brazilian shrine.
- `traditionsOfPlace` guesses the tradition from the kind and country. New places say their people outright, in a new field `origins`.
- A new field, `visitors`: everyone, some parts, outside only, or members only. Udvada's temple, for one, is closed to people who aren't Zoroastrian. For a place where visitors may not pray, `howToPray` and `offerings` become optional and `etiquette` stays required. `content.test.ts` demands all three today.

Two traps. `visitKindOf` in `firstVisit.ts` treats **any unknown kind abroad as a Buddhist temple**, so a mosque in Istanbul would get "First time at a Buddhist temple?" steps. And `thanksOf` in `thanks.ts` falls back to "if you promised something, come back and do it". Both have to return nothing for a kind they don't know. Most new places have an empty `askFor`, which the culture check wants, so choosing "love" or "money" won't list them. The country filter needs headings by region once it passes about 25.

Name: "Places to pray" and "ที่ขอพร" stay, because it is short and says what Thai readers come for. The world part needs its own heading, since not every holy place is for asking: "Holy places around the world", "สถานที่ศักดิ์สิทธิ์ทั่วโลก".

**Chants.** `ChantPart.text` is in Thai letters, and `sound.ts` works out the sound from Thai spelling. A prayer from elsewhere needs its own text and `lang`, its sound in **both** Thai and English letters, and its meaning. `Chant` gains `origins`, and `CHANT_GROUPS` gains one group, `world`. `namo` is false there. Use only texts that are out of copyright and that their own people share. The page follows the choice for the first time, but Thai chants always stay one tap away. Name: English "Chants and prayers"; Thai บทสวดมนต์ stays, with the part "บทสวดและคำอวยพรของศาสนาอื่น".

**Vows.** The notebook takes free text, so it already works for a candle in Naples or a thread at Telli Baba in Istanbul. **Don't add a tradition to a saved vow.** What changes is the advice: a third fold, "How others keep a promise", "ที่อื่นแก้บนกันอย่างไร", ordered by the choice. The Thai words "ask to take the offering back" and "take back a vow" show only for someone who sees Thai. Name: unchanged.

**Clash year and ages, Your birthday, Compass.** See the next heading.

**Dreams.** `Dream` has three fixed fields (`thai`, `chinese`, `western`) and a side list, `COUNTRY_READINGS`, for four more. Leave the 125 dreams alone and let the side list take any people, by replacing `OtherTradition`. `sortBooks` already folds other books under "What other traditions say", which is the right home for new ones, with two repairs. With Everything chosen it shows every book open, so fold all but the first six. And a people that can't be ticked must not count as "mine". "Western" should be named "An American book, 1901" on the page, because that is all it is. Name: unchanged.

**Signs.** One sign gathers many peoples, so it gets longer with each. In `SignDetail`, show the chosen ones and fold the rest, as Dreams does. In `cardTags`, show the chosen ones and "+4 more". `SignReading.where` now holds places ("Britain") and also what a reading goes by ("by direction"), so **it can't be turned into peoples by a script**. Go through the 31 Western readings by hand. The trap here is `orderedReadings` in `src/pages/signs/filters.ts`: `TRADITIONS.indexOf` gives -1 for a people it doesn't know, the same rank as the reader's own, so a new reading would jump to the top for every Thai. Moles: `MolePlace` has fixed Thai and Chinese fields. Add an optional list for the 1862 Hawaiian lines. Name: unchanged.

**Lucky home.** `HOUSE_TRADITIONS` goes, `HouseTip.tradition` becomes a people, and `shownTraditions` keeps its rule that Thai and Chinese are always there. A test wants at least three tips from each tradition. Hawaii has one card, so the test should ask that only of the first four. The directions card is Chinese feng shui and shows to everybody: say so in its heading for anyone who hasn't chosen Chinese. Name: unchanged. The menu line "Thai and Chinese beliefs" should become "Home beliefs, Thai and Chinese first", "ความเชื่อเรื่องบ้าน ทั้งไทย จีน และที่อื่น".

**Festivals.**

- `Festival.culture` is a single value. Make it `origins`, a list, because Nowruz belongs to many peoples.
- `festivalDates` returns exact days only. Add three kinds of date: worked out by rule; from a published table that ends, with "not announced yet" after it; and "about this time of year", which never goes into Today, a reminder or a calendar file. New Yam and Homowo need the last one.
- Rules still to write: Orthodox and Coptic Easter, the Ethiopian year, Nowruz, the 42-day Akwasidae, the 210-day Balinese year and the Maya count. Losar, Thingyan, Nyepi and Matariki can start from tables.
- `CULTURE_ICON` stays for the first six, with one plain icon for the rest.
- `FIRST_TIME` needs a line for each entry (a test checks it), and "visitors don't join in" must be an accepted answer.

"Six traditions" is written by hand in the menu line, the introduction and the file's comments. Name: unchanged.

**Lucky numbers.** All four checks use the Thai way, and the page should say so: "The Thai way", "ดูแบบไทย". Add a fifth part, "What numbers mean elsewhere", "ตัวเลขในความเชื่ออื่น": a short list, such as 8 and 4 in Chinese and 17 in Italy, with no score. Don't score a phone number by several cultures at once. The Thai result is what people come for, and an average of beliefs means nothing. Name: Thai unchanged. The English menu line should add "the Thai way".

**Reminders and wallpaper:** part 5.

### The three names that are Asian by nature

| Name now | What to do | English | Thai |
|---|---|---|---|
| **พระประจำวันเกิด** / Your birthday | **Keep it, and add a sister part.** The Buddha image is living Thai worship. Other birth days aren't Buddha images and mustn't borrow the name | Tab stays "Your birthday". New part: "Your birth day in other traditions" | Tab stays พระประจำวันเกิด. New part: "วันเกิดเดียวกันนี้ ที่อื่นเชื่อว่าอย่างไร" |
| **ปีชงและเบญจเพส** / Clash year (ปีชง) | **Keep the name and widen the ages half.** The clash half stays Thai and Chinese: no other clash rule is ready, and ปีชง is what Thai readers ask about from November to Chinese New Year | Tab: "Clash year and careful ages". Second half: "Ages to take care" | Tab stays ปีชงและเบญจเพส. Second half: "อายุที่ควรดูแลตัวเอง" in place of เบญจเพสและปีเคราะห์ |
| **เข็มทิศฮวงจุ้ย** / Feng shui compass | **Leave it as it is, with one fold after the answer.** It is a Chinese tool, and a "world compass" would mix methods that contradict each other | Tab stays "Feng shui compass". Fold: "This direction in other traditions" | Tab stays เข็มทิศฮวงจุ้ย. Fold: "ทิศนี้ในความเชื่ออื่น" |

*Your birthday.* The sister part sits after the relic tower, folded for a Thai reader. Someone who hasn't chosen Thai sees it first, and the Buddha image is one tap below. Candidates are the Burmese weekday, the old English and nursery-rhyme weekdays, and the Akan soul day if Po keeps it. Show one line about the same weekday from each people. Harsh lines stay out, and nobody is given a "guardian" or a name. The sister part has its own notice, separate from the page's "These are customs of faith".

*Ages.* Two lists are source-checked: mushel (Kazakh and Kyrgyz) and the seventh years of Greek and Roman writers. **Show their ages only, with no personal dates**, since mushel has three different starting points. The page's `intro` and `notInChoice` say that ages are a Thai and Japanese custom, so both have to change. `Ages.tsx` shows Thai and Japanese by hand. Make it read a list. Thai เบญจเพส keeps its dates and stays first. The Tibetan and mushel ages are the same five numbers as the Thai ones, so a person must never get the same warning twice. Korea's three careful years (삼재) belong in the clash half, from the [Korean research](../core/korean.md) under J65.

*Compass.* The fold shows only traditions with a sourced rule for a direction. Vastu's is in the app already (`src/sections/house/indian.ts`). Japan's yearly lucky direction (恵方) and Korea's day directions are written up for J65. Nothing here should point to Mecca: that is a duty of prayer, and a wrong reading would do harm.

## 3. What people see

### By choice

| Choice | What the topics show |
|---|---|
| **Thai, nothing changed** | The same entries, order, names and Today as now: 102 places, 14 charms, 33 signs, 13 festivals. One closed line at the end: "ดูความเชื่อจากที่อื่นในโลก (54)" |
| **One culture** | Its entries first, then the closed line. If a topic has nothing, `LensNote` says so, and the page then shows what it shows today |
| **Several** | Their entries together, first ticked first, then the closed line |
| **Everything, saved before the change** | Today's entries in today's order, then the world by region, each region folded |
| **Everything, and new arts when they come** (`world` in the arts plan) | The same, with the regions open |

### Four rules that keep today's app safe

1. New entries never go between old ones. They come after them, in a file of their own.
2. Counts on the topic buttons ("12 places") count what the choice shows, as now.
3. On Today, Home, the Calendar and in reminders, saved "Everything" keeps meaning today's six festival calendars. Otherwise dozens of new festivals would start appearing there. A look-up list can grow without harm, but a notice on somebody's phone can't.
4. A page opened from another page (`askFestival`, `openPlace`, `openChant`) opens its entry whatever the choice, as now.

### Following a culture for its customs only

The arts plan lets people tick only cultures with a full art, and that is right for readings. But it leaves a Turkish or Ethiopian reader with nothing to choose, though the topics will hold their festivals and holy places.

So add one small saved list, `bazi.customs.v1`, of peoples whose customs the person wants to see. It is kept apart from the choice of arts, so **no reading, mark or combined answer can change**, and an older version of the app ignores it. There are two ways in:

- a button beside a people's name in any topic: "Always show Turkish customs", "แสดงความเชื่อของตุรกีเสมอ"
- one folded row in "What to see", after the arts: "Customs only: festivals, signs, holy places", "เฉพาะความเชื่อและเทศกาล"

One choice holds for all 14 topics. A followed people's entries join the person's own at the top, and its festivals with exact dates join Today and the reminders. The helper is `shownOrigins()`: the peoples of the chosen cultures plus the followed ones. `inFilter`, `startFilter` and `useCultureFilter` in `src/shared/lens/` read it, so no page needs a rule of its own.

## 4. One list of traditions

### What there is now

Nine lists serve these topics: `FINDER_TRADITIONS`, `CHARM_TRADITIONS`, `PRAY_TRADITIONS`, `TRADITIONS` in Signs, another `TRADITIONS` in `Moles.tsx`, `CULTURES` in Festivals, `HOUSE_TRADITIONS`, the dream types (`DreamTradition`, `OtherTradition` and a loose `'jewish'`), and `BOOK_ORDER`. They disagree on order and on who is in them. The names are typed again in the words files of Signs, Festivals, Dreams, Lucky home and the Calendar, in each language. `Country` in Places to pray is a tenth list of its own kind.

### One table

`src/systems/regions.ts` from the arts plan (step A3), with one more field:

```ts
interface Origin {
  id: OriginId              // 'thai', 'turkish', 'kiche-maya'; never changes
  region: RegionId          // one of the six, for finding only
  names: Both               // "Turkish", "ตุรกี"
  native?: string
  /** Cultures in "What to see" that also show this people's entries. */
  withCultures: CultureId[]
}
```

- **`withCultures` answers "who sees it by default?"** Lithuanian, Irish, Italian and Greek have `['western']`. Turkish, Fon and Maya have an empty list. The moon book's expert reached the same field from the other side ([its plan](../arts/moonbook/fit.md), part 2). A single entry can add to it: nazar and hamsa keep `western`.
- **A region is only a heading.** It is never saved and never printed as the owner of a belief.
- **Peoples, not countries or religions.** The app's two Islamic dream lines are the exception, since they come from the Qur'an. Keep `islamic` and `jewish` as ids and credit the book on the card.
- **Special names stay where they say more.** Lucky home's "Chinese feng shui" and "Indian Vastu" are names of methods, so keep them as a label on top of the table's name.
- **Ids needed for the checked entries** include: turkish, greek, iranian, zoroastrian, jewish, north-african, amazigh, assyrian, kazakh, kyrgyz, mongolian, tibetan, burmese, mon, khmer, lao, vietnamese, balinese, javanese, ethiopian, asante, ga, igbo, swahili, lithuanian, latvian, irish, italian, roma, kiche-maya, nahua, mapuche, brazilian, cuban, native-hawaiian, maori.
- **The arts plan makes Java and Bali one culture, `javabali`.** Their festivals and beliefs are separate, so `javanese` and `balinese` are two peoples, both shown with that culture.

A new entry then needs one line in the table at most. A test checks that every entry's people is in the table, that every people has an entry, and that the ids never change.

## 5. Reminders and wallpaper

### Reminders

| Kind | Now | What could follow another culture |
|---|---|---|
| Festival | The chosen cultures, 3 days before and on the day | Followed peoples too, with exact dates only. Say whose it is: "Enkutatash, Ethiopian New Year". The text says "There is still time to get things ready", which is wrong for a day of mourning or a closed rite, so each festival needs a "nothing to prepare" mark |
| Holy day | Thai วันพระ only, whatever is chosen | Rename it to "Thai Buddhist holy day" for people who don't see Thai. Later, a choice of whose holy day. Not fasts or prayer times of other faiths: a slip there breaks someone's religious duty |
| Good day | All chosen arts, combined | Nothing here. New arts bring their own (the arts plan) |
| Colour of the day | The first chosen art that gives one | No change. With no birth date, only Thai and Indian gave colours of the day in my test, so for others the line needs a birth date or is left out |
| Vow | Any vow | Works for any faith already |

`planNotices` still sends one notice a day at most. If a day has several festivals, name two and add "and 3 more".

`todayYmd` in Festivals and `HolyDays.tsx` go by Thailand's date, and the Western solstices by London's. That suits today's users. For a festival in Mexico the date itself is what matters, so print the date and never "tonight".

### Wallpaper

- Six of the nine arts give lucky colours. Zi Wei, feng shui and Korean Saju don't, so someone who chose only Korean is told there are none. The Korean research has a rule for that (J65).
- **A new art brings its colours only with a sourced rule.** Mahabote and Tibetan elements would then follow by themselves through `ORDER.lucky`.
- **For peoples without an art, offer nothing personal.** A second list, "Colours of a festival", could hold red and gold for Chinese New Year or the red and white of the March thread. Label it as a festival's colours, never as the person's luck.
- `draw.ts` keeps Po's rule: no gods, Buddha images or yantra. Widen it to no holy writing, no crosses, no adinkra, no peoples' own patterns. The five patterns stay.

## 6. The order of the code work

This uses the arts plan's A3 (regions) and replaces its A8, which becomes W2 to W5. Nothing waits for a new full art. Po has asked for all the research to be finished and split into jobs before any building starts.

| PR | What | Needs | Changes what people see |
|---|---|---|---|
| W1 | **Small honest fixes.** `LensNote` on Lucky home; "The Thai way" on Numbers; notes on Chants and Your birthday for people who didn't choose Thai; the American book named; `visitKindOf`, `thanksOf` and `orderedReadings` made safe for unknown values | Nothing | A few lines, none for a Thai reader |
| W2 | **The table of peoples** joins the nine lists. Same ids, same results | A3 | No |
| W3 | **Entries hold peoples:** `origins` in Charms, Signs, Lucky home, Dreams, Festivals and Places. Nazar and hamsa credited | W2 | Two charms |
| W4 | **`WorldFold`**, folds in a sign's page, world files loaded after the page, pickers grouped by region | W3 | A closed line, once there is something in it |
| W5 | **Follow a people's customs** (`bazi.customs.v1`) | W4, and A7 for the row in "What to see" | A button |
| W6 | **Festivals:** three kinds of date, new rules, the first entries, one file per region | W4 | Yes |
| W7 | **Places:** country table, kinds, `visitors`, entries | W4 | Yes |
| W8 | **Charms, signs, moles and Lucky home** entries | W4 | Yes |
| W9 | **Ages, Your birthday's sister part, dreams** | W4 | Yes |
| W10 | **Chants, vows, numbers and the compass fold** | W4 | Yes |
| W11 | **Reminders and wallpaper** | W5, W6 | Small |

W6 to W10 touch separate folders and can be written at the same time. Merge them one by one, because each adds ids to the table and lines to `ROADMAP.md`. W9 and W10 touch pages that J65 also changes (birth year, 恵方, the Korean careful years), so J65 goes first there. All of it is web files: no new APK, and both apps get it by update.

### Tests

1. **A Thai reader loses nothing.** Before W2, save the list of ids each topic shows for each row of the table in part 1. From then on the visible part must match, letter for letter, apart from new Thai entries.
2. Saved "Everything" gives the same Today, Home, Calendar and reminders for every day of 2027.
3. A people without an art never leads, is never "mine" unless followed, and never changes a reading.
4. A place of an unknown kind gets no first-visit steps and no vow advice.
5. A festival with no exact date never reaches a calendar file or a notice. A table that has ended shows "not announced yet".
6. A forbidden-words check, from part 2 of the culture check, over every new entry in both languages, search words included.
7. `content.test.ts` relaxed only where named above. Thai text for each entry stays required.
8. At 360 px: a sign with eight peoples, a picker with 40 countries, and long Thai names of peoples.

### Download size

| What | Compressed now | Loaded by |
|---|---|---|
| All 172 places | 124 KB, about 0.7 KB each | Places to pray, **and also Your birthday and Clash year**, for a few names |
| All 88 festivals | 57 KB, about 0.6 KB each | Festivals, Calendar, reminders, **Today and Home** |
| Dreams page | 99 KB | Its own page |
| Charms page | 64 KB | Its own page |
| Signs page | 61 KB | Its own page |
| Lucky home page | 39 KB | Its own page |
| Whole app, not compressed | 10.0 MB | Android downloads every file |

The checked entries are 54 festivals, 17 places (the source check would move three of them to other topics) and about 100 smaller lines. At today's sizes that is about 35, 12 and 30 to 35 KB, so **roughly 80 KB compressed for all the topics together**. This is an estimate: the texts aren't written.

- **World entries go in their own files**, loaded once the page has drawn. A Thai reader's first view of a page then weighs the same as today. Loading them then, and not on a tap, also keeps them for use offline, as the website stores only files that have been opened.
- **Festivals need more care**, because Home and Today fetch them all. Load the chosen and followed peoples only.
- **Free win:** `helpers.ts` in `src/pages/birth/` imports every place to show a name on a button. A small list of names would save those two pages about 120 KB. It can go into W1.

## 7. My suggestions

These are mine. Nobody has asked for them.

1. **Start with Thailand's own other faiths.** One mosque, one church and one gurdwara in Thailand, chosen with care, would make Places to pray true to the country before it goes round the world.
2. **"The same thing elsewhere."** A Thai reader won't open "West Africa", but may enjoy one line under a page they came for: Songkran beside Thingyan and Khmer New Year, เบญจเพส beside mushel, แก้บน beside Telli Baba's thread. Add `alike: string[]` to an entry, with at most two links, and never claim that one came from the other without a source.
3. **Don't let this delay what Thai users ask for.** [The user research](../core/thai-users.md) puts the daily card, the birth form and ปีชง season first. W1 is small enough to go beside that work. The rest should come after it.
4. **Fill three topics well before touching all 14.** Festivals, Places and Signs have the most checked entries and gain the most. Numbers and Chants can wait for their research.
5. **Leave some topics small for good.** A compass fold with two honest lines is better than ten weak ones.
6. **A line about distance and safety on world places.** The source check found official warnings against travel to Iran and parts of Ethiopia. Say "check travel advice first" there, and offer no "plan a visit" button.

## For Po to decide

1. **Following a people for its customs only** (part 3). Recommended: yes. Without it, those entries can be read but never chosen.
2. **What saved "Everything" shows.** Recommended: the whole world in the look-up lists, today's six calendars on Home, Today and in reminders.
3. **The three names** (part 2). Recommended: keep all three Thai names.
4. **Mosque, church and gurdwara in Thailand** (suggestion 1).
5. **Greece and the blue eye bead.** Recommended: credit it to Turks, Greeks and Iranians, and let the Western choice keep showing it.

## What wasn't checked

- The other files in this folder weren't written yet, so entry counts come from `../gaps/`. If they bring more, the sizes grow at the rates given.
- Nothing was tried on a real phone.
- Thai wording here is a proposal. The builder should read it on the screen, at the width it will have.
