# Whole app: what falls between the arts (whole-app)

## 1. Verdict

The library is excellent: nine arts, 133 prayer places, 37 festivals, 51 signs, 34 stones, 115 good-day purposes, with sources. What is weak is the thread between them. The front page can say the opposite of the Today page. A Thai woman who does not know her birth time (the app's most typical user) gets an empty Year ahead. When the app says "avoid today" it offers no way on, although "how to undo bad luck", prayer places and charms are all inside it. There is also nothing that brings a person back tomorrow: no reminder, widget, share picture or diary.

Scores out of 10 for completeness as a whole-app experience (not the depth of each art):

| Page | Score | Why |
|---|---|---|
| Home | 5 | Wrong verdict line; the daily colour is not on it; the rest is a menu |
| Today | 7 | Rich, but no "what to do about it", no colour at the top, holy day not mentioned |
| Me / Readings | 7 | Deep; a made-up person is read before any details are entered |
| Year ahead | 5 (Thai choice, no birth time: 1) | Good with every art on; empty or unrated on the Thai default |
| Calendar | 8 | Grid is good; "best days this month" lists days already gone |
| Good days | 7 | 115 purposes; reads one person only, so a couple cannot use it properly |
| Together | 6 | Good, but does not lead to a wedding date and leaks hidden arts |
| More | 6 | A flat list of 12 items |
| Settings | 6 | Language hidden three taps in; no reminders, text size or backup reminder |
| About the arts | 8 | Thorough |
| Export | 7 | Works; AI only, nothing to send a friend |
| Birth details | 6 | Handles unknown time; does not say what is lost without it, or help narrow it down |

## 2. Errors and contradictions

**E1. Home contradicts Today. Confirmed (seen on screen and computed).**
`src/pages/today/TodayLine.tsx:23-24` runs `combine()` over every art and only respects Today's own "hidden" list. It ignores "What to see" and the "Combine the arts" switch. On 22 Dec 2026, Thai choice, test person: Home says "ควรเลี่ยง … ถ้าเลื่อนได้ควรเลื่อน" (Avoid), Today says "ดีมาก … ทำวันนี้ได้เลย" (Very good, go ahead). Over 60 days from 22 Dec, Home's grade differed from the Thai grade on 36 days and was the opposite (good against avoid) on 11. It also breaks Po's J16 rule that a combined verdict shows only when combining is on. Fix: use the same function as Today, limited to the lens; if several arts and combining is off, say "2 good, 5 fair, 2 avoid". Size S.

**E2. Year ahead is empty for a Thai reader with no birth time, and gives a false reason. Confirmed.**
`src/pages/yearahead/YearAheadPage.tsx:379` prints "ยังไม่ได้เลือกศาสตร์ แตะ ปรับ เพื่อเลือก" (no art chosen, tap Adjust), then twelve blank months. An art is chosen; it simply has nothing without a birth time, and Adjust has nothing to pick. At the least it should say "Thai astrology needs your birth time for this page" with two buttons (add the time / also show numerology or Chinese). Better, give the parts of the Thai year that need only the birthday (A2, A3).

**E3. The Thai Year ahead never rates a month, yet has a scoreboard. Confirmed.**
With a birth time it says "เดือนที่ดีที่สุด: ไม่มีเดือนไหนที่ดีเด่นชัด / เดือนที่หนักที่สุด: ไม่มี…" and marks all twelve "ไม่ให้คะแนน". This is the default choice for Thai readers. Hide the best/hardest lines when the only art shown does not rate months, or rate them (the Thai master's call).

**E4. The Hindu card tells people to wear and avoid the same colour. Confirmed.**
`src/arts/vedic/lucky.ts:53` builds "Avoid" from the lords of houses 6, 8 and 12, leaving out only the lords of 1, 5 and 9. The same planet can also be lord of 2, 7, 10 or 11, which the card recommends. Test person: Money "green, yellow, 5, 3" and Avoid "yellow, red, 3, 9"; Love "red" and Avoid "red". In 120 sample charts it happened in 105; in the other five arts, never. Mixed lordship is real Hindu doctrine, but the card must resolve it. For a planet with a good and a bad house, move it to "Use sparingly, for money only", or drop it from one row. Today's card adds a third view: it calls the same Mars "neither good nor bad for you".

**E5. Together shows arts the person has hidden. Confirmed.**
`src/match/advice.ts:52-73` (`roleVotes`) always reads Bazi, Nine Star Ki and Thai. On the Thai choice the page still shows "Fah เป็นฝ่ายนำ… (ดวงจีน)" and "Ton เป็นฝ่ายนำ… (ดาวเก้าดวง)". Pass the lens's arts in.

**E6. The same roles go to both people. Confirmed.** The sample couple are told that Fah leads, Ton leads, Fah handles the money and Ton handles the money. Only the double lead gets a note ("agree who leads what"). Collapse a role both hold into one line: "You both look after money: split it."

**E7. An hour can be "Poor" and "A lucky hour" at once. Confirmed.** Today, Almanac 01:00–03:00: "Poor. A lucky hour: good for most things"; Korean 00:00–01:20: "Fair. The worst hour of the day". The sentence (`src/calendar/gooddays/hourUse.ts`) describes the hour in general, the rating includes the person's clashes, and nothing joins the two. Write: "Usually a lucky hour, but it clashes with your birth day, so skip it."

**E8. Combined wording with only one art. Confirmed.** On the Thai default: "มีสายเดียวที่ดูเรื่องนี้", "ดี 0 จาก 1 ศาสตร์ ไม่ดี 1" (Today) and "ศาสตร์ส่วนใหญ่เห็นว่าคู่นี้เข้ากันดี … 1 จาก 1 … คะแนนเฉลี่ย" ("most arts agree: 1 of 1", Together). `src/core/agree/words.th.ts:14`, `src/pages/match/words.th.ts:11`. With one art, drop all counts, "most" and "average".

**E9. A made-up person is read as if real. Confirmed.** Before any details are entered, Home says "นี่เป็นดวงแบบทั่วไป" (a general reading), but the page is using a man born 1 January 1990 at 12:00 in Bangkok (`src/chart/formState.ts:22-36`). Me shows his whole reading with no warning ("คนเกิดวันจันทร์ ลัคนาราศีมีน…"). Today says "ของPerson 1", in English inside Thai (`src/pages/today/DayReading.tsx:199` uses the always-English label). A newcomer who opens Me from the bottom bar reads a stranger's fortune. Show a short form instead, and make Today truly general.

**E10. Today sends people to tabs that no longer exist. Confirmed.** `src/pages/today/plainToday.ts:25-31`, `words.ts:11,14,44` and the Thai set speak of "the Good days tab" and "the Readings tab". Since J17 those are "Find a good day for…" inside Calendar, and Me. They are also plain text. Make them buttons.

**E11. Dates are written in several ways. Confirmed.** Thai Today "วันอังคาร 2026-12-22", Year ahead "ธันวาคม 2026", Calendar "ธันวาคม พ.ศ. 2569", life periods "2556", Birth details 1996-08-14. Thai readers expect "22 ธ.ค. 2569" everywhere, and a birth form that accepts พ.ศ.

**Minor, confirmed:** Calendar's "best days this month" offered 5 December on 22 December (`src/planner/month.ts:95-97`; skip past days in the current month). Festivals lists the days already over this year first.

**Not errors:** arts disagreeing about colours (Chinese "go easy on white", Nine Star "white every day") is a true difference between traditions. The gap is that nobody helps the reader choose (A1).

## The five walks

1. **Thai office worker, birthday only.** Home may say avoid while Today says fine (E1). Today's colour is folded away at the bottom. Year ahead is empty (E2). Names works well for her. Nothing tells her what the missing time costs or how to find it (birth certificate สูติบัตร, asking the family by part of day).
2. **Chinese-Thai elder.** "What to see" cannot show Thai and Chinese together: the choices are everything, a family, one culture or one art, and Thai is filed with Indian. This is the most common mixture in Bangkok. On the Thai default the elder loses Chinese New Year, Qingming and all Chinese offerings. ปีชง, *the* question every January, is only a general remark (`src/sections/signs/undo.ts:117`). The full moon and new moon offering days (初一, 十五) are on the Chinese calendar grid, but there is no reminder.
3. **English speaker, new.** The app opens in Thai for everyone (Po's decision, `src/i18n/lang.ts:16`). The switch is at เพิ่มเติม → ตั้งค่า, unreadable for this person. One "English" link on Home until a language is chosen solves it without changing the default. With "Everything", Today opens as eight or nine verdicts, five of them "Avoid", in near-identical sentences.
4. **Couple planning a wedding.** Together gives 65 out of 100 and stops: no link to "Find a good day for: wedding", and Good days reads only one person, so it can offer a day that is bad for the bride. With one saved person, Together is a sentence with no button.
5. **Someone having a bad week.** Today says avoid, poor, put it off. Nothing links to the 22 ways to undo bad luck, prayer places, or a next good day by name. No gentle word either.

## 3. What to add, ranked

**A1. "Your day" card on Home. S–M.** One card, in the person's chosen art: verdict, colour to wear for one aim (work, money, love), colour to skip, lucky number, next good hour, holy day or festival, one small act. Test person, 22 Dec, Thai: "วันนี้ดี ใส่สีชมพูเสริมการเงินและเสน่ห์ เลี่ยงสีเทากับเหลือง ช่วงดี 12:00–13:30". If several arts are on, let the person pick "my colour art" and show the colours no chosen art objects to. Everything exists in `dayLuck`, `artsFor` and `festivals/dates.ts`; it fits `TodayLine.tsx`. Daily shirt colour and lucky number are standard in Thai rivals ([MUToday](https://apps.apple.com/th/app/id6475958471)). Confidence high.

**A2. ปีชง and your animal's year. M. Do it first: 2027 begins on 6 February.** Page under Me and Year ahead: does your birth animal clash with the year, how strongly, from when, what people do about it, which temple, and a list for the whole family. Test person: "เกิดปีจอ ปี 2570 (ปีมะแม) เป็นปีชงร่วม ไม่ใช่ชงตรง เริ่มหลังตรุษจีน 6 ก.พ. คนนิยมไหว้ไท่ส่วยเอี๊ยะ ทำบุญ และเลี่ยงค้ำประกันใคร". Needs only the birth date, so it also fills E2. Schools differ and the page must say so: the Thai press lists Ox (direct), Dragon, Dog and Goat ([Sanook](https://www.sanook.com/horoscope/337326/), [PPTV](https://www.pptvhd36.com/news/%E0%B9%84%E0%B8%A5%E0%B8%9F%E0%B9%8C%E0%B8%AA%E0%B9%84%E0%B8%95%E0%B8%A5%E0%B9%8C/287008)), the Chinese press Goat, Ox, Dog and Rat ([TVBS](https://news.tvbs.com.tw/life/4066292)). They also differ on 4 or 6 February as the start. Computable for any year from `core/ganzhi`. MUToday added exactly this in its latest version. The page can grow into an outlook for all twelve animals. Confidence high.

**A3. Reminders without a server. M (raises the native version).** Android: Capacitor's [Local Notifications](https://capacitorjs.com/docs/apis/local-notifications) schedules on the phone, offline. Offer, each off until chosen: morning colour and verdict; the eve of วันพระ; 初一 and 十五; festivals with the shopping list; a saved good day; ปีชง season. Each opening of the app plans the next 30 or so days, and "about 07:00" avoids the exact-alarm permission. iPhone and web: no dependable way to schedule without a server (from my knowledge, not checked), so offer the same as a calendar file with alarms; `ics.ts` is there. A rival already sells itself on reminders the day before Thai and Chinese holy days ([Fortunate Calendar](https://apps.apple.com/app/id1064384998)). Example: "พรุ่งนี้วันพระ ขึ้น ๑๕ ค่ำ". Confidence high for Android; needs a real-phone test.

**A4. "แก้เคล็ด / Turn it around" helper. S–M.** Wherever the app says avoid, hard or clash, show three doors: keep it small today and the next good time or day; an act (22 are in `signs/undo.ts`, others in `pray`); a place near you for this worry. Plus a "Having a bad week?" tile that asks work, money, love, health or "everything" and answers from existing content, with a kind line that hard spells pass, and real help first for illness, debt or despair (in Thailand the mental health hotline is 1323, from my knowledge; check before publishing). It must never frighten anyone or push spending. Confidence high.

**A5. Wedding path: one good day for two or more people. M.** Good days takes a second person (and parents, up to about four); a day that any of them is barred from is ruled out and the card says whose day it is good for. "Find your wedding day" on Together; then engagement, registration, banquet and bridal bed (all already purposes) as one plan with a calendar file and the ceremony's good hours. Example: "9 May: good for both, best 06:09–08:00; 16 May ruled out: Ton's unlucky weekday" (invented example). Traditional practice weighs both birth dates. Plugs into `calendar/gooddays/finder.ts` (`person` becomes a list) and `gooddays/handoff.ts`. Also useful for house-moving. Confidence high.

**A6. Thai and Chinese together. M.** Let "What to see" tick several cultures, or add one preset "ไทย + จีน (คนไทยเชื้อสายจีน)". `src/shared/lens/lens.ts` holds one string, so a preset is S, free ticking M. Pages already filter by a list of arts. Confidence high.

**A7. Your birthday Buddha, prayer and pagoda. M.** From the weekday (Wednesday night apart): the Buddha posture, short prayer with its reading and meaning, times to say it, and the pagoda of your birth year, linked to Places to pray. Test person: Friday, ปางรำพึง; year of the Dog, whose pagoda is Wat Ketkaram in Chiang Mai. The prayers are in [Sanook](https://www.sanook.com/horoscope/73209/) and [Thairath](https://www.thairath.co.th/horoscope/belief/2581715), the pagodas in [Wongnai](https://www.wongnai.com/trips/twelve-relics-years-of-birth); guides disagree on the number of repeats, so name the source. A gap: a grep finds no such page. Then a general prayer shelf: everyday chants, shrine-specific ones already half-written in `pray`. No recordings needed. Confidence high.

**A8. Share card and lucky wallpaper. M.** Draw on a canvas in the browser: today's card, a ปีชง result, a compatibility score, a festival, a lucky colour and number wallpaper with the cow, in phone and square sizes. Text states "for entertainment". `core/share` does not exist; Android has `@capacitor/share`, the web `navigator.share` or download. No birth date on the image unless ticked. Paid wallpapers are a main item in MUToday, so free ones stand out. Avoid sacred images; use colours, numbers and patterns. Confidence high.

**A9. A diary that checks the reading. M.** One tap each evening (good, ordinary, hard) and one line; dreams and signs save there too. After a month: "Of 12 days called good, 7 felt good to you." Honest, unusual, and a reason to come back. Saved on the phone, private, must be in the people backup file. Confidence medium: my judgement, no retention data found.

**A10. Android home-screen widget. M–L.** Date, holy day, colour, verdict, next good hour. The app must write a few weeks of answers for the widget to read, as native code cannot run the arts. iPhone web apps cannot have one. After A3, which needs the same data.

**A11. Prepare for a festival or a ceremony. S.** The list of offerings as a tick list, with the day before, the hours and "find a good day". Merit-making, moving in, new car and new shop use the same pattern.

**A12. First visit in three steps, and "I don't know my birth time". S–M.** Language, birthday, time (exact, part of the day, don't know). Say what works without it: Thai weekday, numbers, names, animal year yes; rising sign, Zi Wei, half the Thai reading no. For "part of the day", show what stays true across those hours. No full birth-time rectification.

**A13. Safe saving. S.** Ask the browser to keep the data (`navigator.storage.persist`, not used now) and remind people to save a backup, since all family charts live only in that browser.

### Whole arts, judged

| Art or section | Tradition | Demand | Honest in the browser? | Verdict |
|---|---|---|---|---|
| Chinese animal year and ปีชง | Strong | Very high in Thailand | Yes, exact | Build first (A2) |
| Thai เลข ๗ ตัว (seven numbers, nine bases) and มหาภูต | Strong Thai manuals | High | Simple sums from day, month and year, **no birth time**; I found no openable step-by-step source today | Best new art for Thai readers if a textbook source is opened; check with the Thai master. M |
| Burmese and Mon Mahabote | Living; neighbour of ทักษา | Medium | Yes: day, year remainder of 7; weekday animals and directions are in [Wikipedia](https://en.wikipedia.org/wiki/Burmese_zodiac); [Sage Asita](https://www.sageasita.com/mahabote-part-two.html) gives the subtraction, another site does it differently | Second new art; settle the rule from a book first. M |
| Mayan Tzolk'in | Real, still kept in highland Guatemala | Niche, liked by English readers | Exact arithmetic with the 584283 count ([Wikipedia](https://en.wikipedia.org/wiki/Tzolkin), [PARI](https://www.mesoweb.com/pari/journal/archive/PARI1302.pdf)) | Fine small addition; keep apart from the modern "Dreamspell". Already on HANDOVER's list. S–M |
| Tibetan animal, element and day signs | Strong | Low here | Yes but a second calendar to verify | Later. L |
| Palm, face, moles, body marks | Strong Thai and Chinese | High | Moles as a look-up map: yes. Face or palm by photo: no, that would be AI guesswork | Moles as part of Signs, with "see a doctor if a mole changes". S–M. Palm as a self-guided drawing, later |
| Home altar, หิ้งพระ, daily offerings | Strong | High | Content | Extend Lucky home and A7, not a new section |
| Chants | Strong | High | Content | A7 |
| Lucky wallpaper | Modern custom | Very high | Yes | A8 |
| Baby names and good times | Strong | High | Names by birthday: mostly built. Birth timing: see Po | Baby-name path S |
| Biorhythm | None: a 20th-century theory, no evidence | Low, dated | Easy sums | Leave out; it dilutes "old arts" |
| Human Design | 1987, modern, mixes hexagrams from the I Ching | Medium in English | Computable | See Po |
| Islamic or Arabic (letters, sand, lunar mansions) | Real, but many Muslims reject it | Low | Letters and mansions yes | Leave out: easy to offend, no user asking |
| Celtic tree zodiac | Largely a modern invention (from my knowledge) | Low | Yes, but not old | Leave out |

## 4. Improve what is there

- **Links between sections.** Only Lucky home and Festivals hand over to Good days. Add: Together → wedding day; dream → its numbers → next lucky-draw date; bad sign → undo → place to pray; lucky colour → stones; charm → a good day to start wearing it; festival → places; Year ahead hard month → A4; Today holy day → Festivals.
- **More** should be grouped: Ask and pray (Places, Festivals, Dreams, Signs), Lucky things (Charms, Names, Home, Compass), and Tools.
- **Home** is a five-screen menu repeating the bottom bar and More. Lead with A1, then four or five tiles by need: "I have a big day", "I have a worry", "I had a dream", "Us two", "This year". Move the install and update notes to Settings after the first visit.
- **Everything mode.** Replace eight copies of "Not a day for 'Any important matter'. Put it off if you can" with a count, then a grouped list.
- **The default question** "Any important matter" makes ordinary days sound alarming. Ask instead about the day itself and say "an ordinary day, carry on" when it is.
- **Thai spacing**: "ของFah", "ของPerson 1"; add a space.
- **English words** still shown first in English "Everything" Readings: "Direct Resource pattern", "Tilt palace 兌宮", "Chandra lagna". CLAUDE.md asks for plain words first.
- **Lucky colours** need one summary row above the arts: colours most of your chosen arts like, colours any of them warns about.
- **Popular Thai colour chart.** With a person chosen, only the personal ทักษา table shows, so it will not match the chart in the news. Show both, named, and all seven days for planning a week's clothes.

## 5. Needs Po's decision

1. **Tarot, เซียมซี and "card of the day".** Rivals lead with them. They are casting, close to what Po removed. Not in my ranking.
2. **Timing a planned caesarean.** Real demand and computable, but the doctor must set the window. My advice: leave out, or show only good hours inside a date the hospital has already fixed.
3. **Human Design.** Modern, uses I Ching hexagrams and a commercial name.
4. **Notifications**: which on offer, and accept a new Android version?
5. **Thai + Chinese** as the default for Thai readers, or an option?
6. **Lottery**: dream numbers exist; should there be a draw-day reminder? I would not encourage gambling.
7. **English link on the first screen**, keeping Thai as default.

## Not checked

The Android app and a real iPhone; the computer layout; printing; the contents of every charm, place, dream and sign (other masters); the correctness of each art's calculations; the 10-year export; the Pantip or social-media view of rivals. Notification behaviour is from the plugin's documentation, not a test. Mahabote and เลข ๗ ตัว rules are not confirmed. App ratings and features are as store pages show them today.
