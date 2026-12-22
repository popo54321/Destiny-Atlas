# Festivals and offerings, going west and round the globe

Researched 22 December 2026 for J64. Research only: no app code was changed.

> **Changed the same day for two rules from Po** ([the exact words](../../world-expansion.md)):
> 1. **Nothing from the Abrahamic religions.** 28 of the first 45 entries came out and 15 from other traditions went in. What was taken out is only named, under "Left out", so that nobody builds it by mistake.
> 2. **Use the older pagan day where there is one.** The part "The Western festivals the app has now" goes through all 14 of them.

**32 new entries:** 7 from Burma, Sri Lanka, Tibet, Mongolia, Bali and Borneo; 4 from the Caucasus, the Kurds, the Volga and Siberia; 5 from Africa; 7 from Europe; 6 from the Americas; 3 from the Pacific. **The app's 14 Western entries become 10.**

**The Middle East is thin on purpose.** Apart from Nowruz, Newroz and the Assyrian Akitu, nearly every festival I found there belongs to one of the religions in the first rule.

## How to read an entry

- **Type.** Every entry is a `Festival` (`src/sections/festivals/types.ts`), `kind: 'festival'`. "For" goes in `whatFor`, "Eaten or offered" in `offerings`, "Do" in `whatToDo`, "Don't" in `avoid`, "Date" in `when`. `goodDays` stays empty for all of them. `culture` has to become a list of peoples first ([fit.md](fit.md)).
- **Stands on its own** says how we know the festival doesn't rest on Christianity, Judaism or Islam. It is for the builder. Don't print it: Po's rule says never to explain the rule to users in a way that judges any religion.
- `*` marks a date I worked out. A date without a mark is printed in a source.
- *(extract)* means I saw it only in a search result. Every other link was opened and read by a script that pulled out the passages about the date, the food and the customs, so reread a page before quoting it.
- "Ours" marks plain good manners, or a small act that no source gives.
- Thai names and own-script names are proposals. Nobody who reads those languages has checked them, and nobody from these peoples has read the entries.

## If Po wants a short list, build these 16 first

Thadingyut, Sinhala and Tamil New Year, Saga Dawa, Saraswati, Tumpek Wariga, Bedoba, Newroz, Yhyakh, Survakane, First Day of Summer, Rasos, Lughnasadh, Soup joumou, seven waves, Zozobra, Matari'i i ni'a.

They have a clear date and give a newcomer something real to do. For Africa, start with Akwasidae, Enkutatash and Umuganura from the other files: the five here have no fixed date or need care.

---

## Burma, Sri Lanka, Tibet and Mongolia, Bali and Borneo

### Thadingyut, festival of lights
`thadingyut` · သီတင်းကျွတ် · ตะดิงจุต (ออกพรรษาพม่า)

- **Whose:** Buddhists of Burma.
- **For:** the end of the monks' rains retreat, the same night as Thai ออกพรรษา. Lights stand for the Buddha's way down from heaven after he taught his mother. Younger people thank parents, teachers and elders and ask their forgiveness.
- **Stands on its own:** a Buddhist holy day.
- **Do:** take fruit to somebody older and say sorry for anything you did wrong that year.
- **Eaten or offered:** candles, fruit and small gifts for elders, food for monks. Elders often answer with a blessing and pocket money.
- **Don't:** leave candles alone (ours).
- **Date:** full moon of the month of Thadingyut; about three days. **2027:** 14–16 October, full moon 15 October. **2028:** 3 October*, not announced.
- **Age:** not found.
- **Sources:** [Wikipedia](https://en.wikipedia.org/wiki/Thadingyut_Festival), [San José State University](https://www.sjsu.edu/isss/news/magical-thadingyut-festival.php), [Office Holidays](https://www.officeholidays.com/holidays/myanmar/full-moon-day-of-thadingyut), [timeanddate](https://www.timeanddate.com/holidays/myanmar/full-moon-day-of-thadingyut-1).

### Sinhala and Tamil New Year
`aluth-avurudu` · අලුත් අවුරුද්ද, புத்தாண்டு · ปีใหม่สิงหลและทมิฬ ศรีลังกา

- **Whose:** Sinhalese and Tamils of Sri Lanka, two peoples with one new year.
- **For:** the Sun enters Aries, as at Songkran. A government committee prints lucky times for everyone: when to stop work, light the stove, eat the first meal and start work again.
- **Stands on its own:** the Sun's entry into Aries, kept by Buddhists and Hindus.
- **Do:** stop work for a few hours, then share a first meal of milk rice. The printed times are the same for everybody, so nothing is worked out from your birthday.
- **Eaten or offered:** kiribath (milk rice), kokis and kavum (crisp and soft oil cakes).
- **Don't:** plan shopping or meetings for the quiet hours (ours). Leave out the herbal bath as a health tip.
- **Date:** the Sun's entry into Aries by the Sri Lankan almanac. **2027:** 14 April at 15:29; quiet time 09:05 to 21:53; stove, work and first meal from the evening. **2028:** 13 or 14 April*, times not published.
- **Age:** not found.
- **Sources:** [Newswire, from the official 2027 times](https://www.newswire.lk/om71), [Ada Derana](https://adaderana.lk/news/121210), [Lakpura](https://www.lakpura.com/pages/sinhala-avurudu-nakath) for the food.
- **Note:** a good neighbour for the app's Good days. The committee's times change each year, so print them only when they are published.

### Saga Dawa
`saga-dawa` · ས་ག་ཟླ་བ · ซากาดาวา เดือนบุญของทิเบต

- **Whose:** Tibetan Buddhists, in Tibet, Nepal, Bhutan, Sikkim, Ladakh and abroad.
- **For:** the holiest month. The full moon remembers the Buddha's birth, awakening and passing, as วิสาขบูชา does. Tibetan Buddhists say the good and the harm people do then count many times over.
- **Stands on its own:** a Buddhist holy month.
- **Do:** one generous act that day. Anyone may walk round a stupa with the others, clockwise (ours).
- **Eaten or offered:** butter lamps and offerings to monasteries.
- **Don't:** buy animals to set free. A source recommends it, but it feeds a trade in caught animals (ours). Don't promise a number of merits.
- **Date:** 15th of the fourth Tibetan month. **2027:** 18 June. **2028:** 7 June.
- **Age:** not found.
- **Sources:** [Samye Institute](https://samyeinstitute.org/wiki/saga-dawa), [Tibet House US](https://thus.org/?p=81582), [Magical Nepal](https://www.magicalnepal.com/nepal/festivals/saka-dawa/) for the dates (popular). The 2028 date there is *(extract)*. My sum with the Tibetan art's own formula gives the same day in 2026, 2027 and 2028.

### Naadam
`naadam` · Наадам · นาดัม

- **Whose:** Mongols.
- **For:** a summer festival of wrestling, horse racing and archery. UNESCO says its customs also stress respect for nature.
- **Stands on its own:** sports and a national day.
- **Do:** eat a khuushuur and cheer for every wrestler, the loser too (ours).
- **Eaten or offered:** khuushuur (fried meat pasties) and airag (fermented mare's milk, mildly alcoholic).
- **Don't:** bet, or stand in the horses' path (ours).
- **Date:** 11–13 July every year. **2027 and 2028:** 11–13 July.
- **Age:** the three sports are in *The Secret History of the Mongols*, 13th century.
- **Sources:** [UNESCO](https://ich.unesco.org/en/RL/naadam-mongolian-traditional-festival-00395), [Wikipedia](https://www.wikipedia.com/wiki/Naadam).
- **Note:** lowest priority here. I opened no source for a luck custom, and the good-luck dust of the winning horse is general knowledge only.

### Saraswati, day of learning
`bali-saraswati` · Saraswati · วันสุรัสวดีของบาหลี

- **Whose:** Balinese Hindus.
- **For:** thanks to the goddess of learning. Schoolchildren pray, and books, palm-leaf manuscripts and writing tools are gathered and given offerings.
- **Stands on its own:** a Hindu holy day.
- **Do:** tidy your books, and thank a teacher (ours).
- **Eaten or offered:** the *banten* Saraswati, set before the books by the family or the school.
- **Don't:** walk into a school or temple ceremony uninvited (ours). Don't join this to the Indian Vasant Panchami the app has: same goddess, different day.
- **Date:** every 210 days, on the last Saturday of the Balinese cycle. **2027:** 29 May and 25 December. **2028:** 22 July*.
- **Age:** not found.
- **Sources:** [Antara Bali](https://bali.antaranews.com/berita/10566/umat-hindu-rayakan-hari-saraswati), [Tirto](https://tirto.id/kapan-hari-raya-saraswati-2025-umat-hindu-sejarah-maknanya-hhaR), [Nusa Penida guide](https://nusapenida.org/id/perayaan-upacara-adat-bali-nusa-penida/) for the dates.

### Tumpek Wariga, a day of thanks to trees
`tumpek-wariga` · Tumpek Wariga (also Tumpek Uduh, Bubuh, Pengatag) · ตุมเปก วาริกา วันขอบคุณต้นไม้

- **Whose:** Balinese Hindus.
- **For:** thanks to God, as Sang Hyang Sangkara, for trees and plants. People ask for good fruit in time for Galungan, 25 days later.
- **Stands on its own:** a Hindu holy day.
- **Do:** plant a tree or water one. The head of Bali's Hindu council says the day tells people to plant fruit trees at home.
- **Eaten or offered:** fruit, flowers and *bubur sumsum*, a soft rice porridge with coconut and palm sugar.
- **Don't:** cut the bark. Families do, as part of the rite, but it isn't for visitors (ours).
- **Date:** every 210 days, 25 days before Galungan. **2027:** 17 July. **2028:** 12 February* and 9 September*.
- **Age:** not found.
- **Sources:** [Mongabay Indonesia](https://mongabay.co.id/2014/11/26/tumpek-wariga-kearifan-bali-jaga-lingkungan/), [Good News From Indonesia](https://www.goodnewsfromindonesia.id/2021/07/08/tumpek-wariga-ungkapan-syukur-masyarakat-bali-atas-kesuburan-tanaman), dates as Saraswati.

### Gawai Dayak
`gawai-dayak` · Gawai Dayak · กาไว ดายัก เทศกาลขอบคุณฤดูเกี่ยวข้าว

- **Whose:** Dayak peoples of Sarawak, Malaysia, among them the Iban and Bidayuh.
- **For:** thanks for the rice harvest and a wish for a good year. Longhouse families open their doors.
- **Stands on its own:** a harvest rite of the Dayak's own belief. Many Dayak are Christians now (general knowledge), so leave out any church service.
- **Do:** visit if you are invited, with a small gift such as fruit. If you don't drink, refuse the rice wine politely or take a sip; both are fine.
- **Eaten or offered:** *tuak* (rice wine) and cakes. The *miring* offering is made by the household, not by guests.
- **Don't:** enter anybody's room without permission. Longhouses fine guests for it.
- **Date:** 1 and 2 June. **2027 and 2028:** 1–2 June.
- **Age:** the public holiday is modern; the year was not checked.
- **Sources:** [Sarawak Tribune](https://www.sarawaktribune.com/?p=467042), [Zafigo](https://zafigo.com/culture/gawai-dayak-sarawak-longhouse-celebration-guide/), [timeanddate](https://www.timeanddate.com/holidays/malaysia/2028).
- **Note:** Sabah's harvest festival, Kaamatan, is on 30 and 31 May. It belongs to other peoples, so it needs its own line.

---

## The Caucasus, the Kurds, the Volga and Siberia

### Bedoba, the day of luck
`bedoba` · ბედობა · เบโดบา วันแห่งโชคของจอร์เจีย

- **Whose:** Georgians.
- **For:** *bedi* means fate. The way you spend 2 January is how the year will go, so people dress well and enjoy themselves.
- **Stands on its own:** the name comes from the word for fate, and neither source gives it a church meaning.
- **Do:** wear something new, do what you like doing, and be with people you love.
- **Eaten or offered:** the first guest of the new year, the *mekvle*, brings sweets, wine and good wishes.
- **Don't:** quarrel, or turn down a request from somebody close. Tell readers that a bad 2 January doesn't spoil a year (ours).
- **Date:** 2 January. **2027 and 2028:** 2 January.
- **Age:** not found.
- **Sources:** [Advantour](https://www.advantour.com/georgia/holidays/bedoba.htm), [Eurasia Travel](https://eurasia.travel/georgia/public-holidays/new-year/). Both are travel firms.

### Newroz, the Kurdish new year
`kurdish-newroz` · Newroz, نەورۆز · เนโรซ ปีใหม่ชาวเคิร์ด

- **Whose:** Kurds in Turkey, Iraq, Iran, Syria and abroad.
- **For:** spring and freedom. In the story Kawa, a blacksmith, frees the people from a cruel king and lights a fire on the mountain to tell them.
- **Stands on its own:** a legend and the spring equinox. *Hürriyet* and Rudaw both explain it without any religion.
- **Do:** wear something colourful and go outside to meet the spring.
- **Eaten or offered:** fires and dancing; no set food found.
- **Don't:** jump a fire. Kurds do, and the app shouldn't invite it. Don't call the day Turkish, Persian or Arab. Leave politics out.
- **Date:** fires on the evening of 20 March, new year on 21 March. **2027 and 2028:** 20–21 March.
- **Age:** one of the old family of Nowruz festivals. The link with Kawa spread in the 20th century.
- **Sources:** [Rudaw](https://rudaw.net/english/kurdistan/170320212), [Hürriyet Daily News](https://www.hurriyetdailynews.com/nevruz-traditions-among-the-kurds-79942), [Wikipedia](https://en.wikipedia.org/wiki/Newroz_as_celebrated_by_Kurds).

### Yhyakh, new year in midsummer
`yhyakh` · Ыһыах · อือฮือัค ปีใหม่กลางฤดูร้อนของชาวซาฮา

- **Whose:** the Sakha (Yakut) people of north-eastern Siberia.
- **For:** thanks to the sky spirits, the *aiyy*, for getting through the winter, and a wish for a good year. At dawn everybody greets the Sun.
- **Stands on its own:** the University of Aberdeen's project on the festival says its purpose is to thank the deities of the Sakha's own shamanic belief.
- **Do:** get up for one sunrise in midsummer and say thank you for the winter you came through.
- **Eaten or offered:** *kumis* (fermented mare's milk), pancakes with cream, berries. A ritual specialist offers kumis to the spirits.
- **Don't:** copy the blessing or the offering. They are the specialist's.
- **Date:** 21 June, with the big gathering near Yakutsk on a weekend soon after. **2027 and 2028:** 21 June; weekend not announced.
- **Age:** described since the 18th century.
- **Sources:** [University of Aberdeen](https://abdn.ac.uk/ysyakh/themes/the-ysyakh-festival), [Atlas Obscura, with a Sakha speaker](https://www.atlasobscura.com/articles/what-is-yhyakh), [Gateway to Russia](https://www.gw2ru.com/travel/2202-yakutian-new-year-yhyakh).

### Sabantuy, the plough feast
`sabantuy` · Сабантуй · ซาบันตุย เทศกาลคันไถ

- **Whose:** Tatars and Bashkirs of the Volga and the Urals, and their communities abroad.
- **For:** the farm year. It was first held before the sowing and is now a summer feast after it, with wrestling, horse races and games.
- **Stands on its own:** a farming feast older than Islam among the Tatars, noted by a traveller in 921.
- **Do:** play a silly game with the neighbours (ours).
- **Eaten or offered:** not found.
- **Don't:** nothing particular.
- **Date:** about 15 June to 1 July, mostly Sundays, villages first and Kazan last. **2027 and 2028:** second half of June; not announced.
- **Age:** noted in 921.
- **Sources:** [Wikipedia](https://en.wikipedia.org/wiki/Sabantuy). One popular source; find a second.

---

## Africa

Umuganura, Rwanda's harvest thanksgiving, is in [africa-more.md](../gaps/africa-more.md), which asked for its date. It is the first Friday of August: **6 August 2027 and 4 August 2028** ([timeanddate](https://www.timeanddate.com/holidays/rwanda/umuganura-day)). I haven't counted it as new.

### Fichee-Chambalaalla
`fichee` · Fichee-Chambalaalla · ฟิชี-ชัมบาลาลา ปีใหม่ซีดามา

- **Whose:** the Sidama of southern Ethiopia.
- **For:** new year. It remembers a woman who came home once a year with food for her parents and shared it with the neighbours. Old quarrels are settled.
- **Stands on its own:** UNESCO and the Ethiopian News Agency explain it by a family story and the Sidama's own sky-watchers.
- **Do:** cook something, take it to your parents or a neighbour, and make peace (ours, after the story).
- **Eaten or offered:** *buurisame*, made from false banana, milk and butter.
- **Don't:** print a date of your own. The Sidama's astrologers set it.
- **Date:** announced each year, in March or thereabouts. It was 28 March in 2025 and about 14–15 March in 2026. **2027 and 2028:** not announced.
- **Age:** not found.
- **Sources:** [UNESCO](https://ich.unesco.org/en/RL/fichee-chambalaalla-new-year-festival-of-the-sidama-people-01054), [Ethiopian News Agency](https://www.ena.et/web/eng/w/eng_8490306).

### Oshituthi shomagongo, the marula feast
`marula-namibia` · Oshituthi shomagongo · เทศกาลผลมารูลาของนามิเบีย

- **Whose:** the eight Aawambo (Ovambo) communities of northern Namibia.
- **For:** the marula fruit is ripe. Old and young make the drink together, talk over family troubles, sing and recite poems.
- **Stands on its own:** UNESCO describes a fruit, a drink and a gathering, and no worship.
- **Do:** make something from fruit in season with somebody older than you, and ask for a story.
- **Eaten or offered:** *omagongo*, the fermented marula drink.
- **Don't:** treat it as a drinking party. Offer fruit juice to anyone who doesn't drink (ours).
- **Date:** two or three days in March or April, when the fruit is ready. **2027 and 2028:** not announced.
- **Age:** not found.
- **Sources:** [UNESCO](https://ich.unesco.org/en/RL/oshituthi-shomagongo-marula-fruit-festival-01089).

### Odwira of Akuapem
`odwira` · Odwira · โอดวิรา เทศกาลชำระใจของอากวาเปม

- **Whose:** the Akuapem of south-eastern Ghana.
- **For:** a clean start, thanks and the ancestors. It also remembers a victory in 1826. The new yam is brought out.
- **Stands on its own:** the Okuapehene, their king, explains it as purification, thanks and honour to the ancestors.
- **Do:** think of one thing to leave behind, and thank the people who came before you.
- **Eaten or offered:** new yam. Food for the ancestors is the elders' work.
- **Don't:** eat new yam early or make a noise in the forty quiet days before it. Don't describe the rites at the royal burial place.
- **Date:** a week in September or early October, announced each year. **2027 and 2028:** not announced. It was in late September in 2026.
- **Age:** first held in October 1826.
- **Sources:** [Citi Newsroom](https://citinewsroom.com/2026/02/okuapehene-announces-200th-anniversary-of-akuapem-odwira-festival/), [Wikipedia](https://en.wikipedia.org/wiki/Odwira_festival).

### Vodun Days
`vodun-days` · Vodun Days · วันโวดุน ประเทศเบนิน

- **Whose:** followers of Vodun in Bénin, and descendants who come home from the Americas.
- **For:** a living religion shows itself in public, with masks, drums and prayers at Ouidah.
- **Stands on its own:** Vodun is West Africa's own religion.
- **Do:** go to the public part as a guest, and ask before you take a photo (ours). A Vodun teacher there says everyone is invited to come and see.
- **Eaten or offered:** animals are offered to the gods. Say so in one plain line, without a picture.
- **Don't:** use dolls with pins, curses or horror pictures. No Fa oracle and no spells. Don't say who is under a mask.
- **Date:** 10 January is the national day of the religion. The state festival moves around it. **2027:** 10 January; the festival is announced for 2–9 January. **2028:** 10 January; festival not announced.
- **Age:** the religion is old; the festival in this form is about three years old.
- **Sources:** [Africanews](https://www.africanews.com/2026/01/11/thousands-gather-to-mark-benins-vodun-days-showcasing-local-culture/), [Afar](https://www.afar.com/magazine/what-is-vodun-how-benin-celebrates-its-spirit-religion) for the 2027 dates, [eNCA](https://www.enca.com/lifestyle/benin-showcases-culture-vodun-days-0).
- **Note:** build it together with the fêzan page, and hold it otherwise.

### Argungu, the fishing festival
`argungu` · Argungu · อาร์กุงกู เทศกาลจับปลา

- **Whose:** the people of Argungu in Kebbi, north-western Nigeria.
- **For:** peace and the fishing season. It began in 1934 to mark the end of a long quarrel with neighbouring Sokoto. The fishermen use only nets, gourds and their hands.
- **Stands on its own:** most people there are Muslims, but UNESCO and Africanews explain the day by the river, the fish and the peace.
- **Do:** make peace with somebody you have fallen out with, and share a fish supper (ours, after the story).
- **Eaten or offered:** the river's fish.
- **Don't:** suggest travelling there without "check travel advice first".
- **Date:** four days between February and March, announced. It was 11–14 February in 2026, after six years without one. **2027 and 2028:** not announced.
- **Age:** 1934.
- **Sources:** [UNESCO](https://ich.unesco.org/en/RL/argungu-international-fishing-and-cultural-festival-00901), [Africanews](https://www.africanews.com/amp/2026/02/16/nigerias-argungu-fishing-festival-returns-after-six-year-hiatus/), [Wikipedia](https://en.wikipedia.org/wiki/Argungu_Fishing_Festival).

---

## Europe

### Survakane
`survakane` · Сурвакане · ซูร์วาคาเน

- **Whose:** Bulgarians.
- **For:** on New Year's morning children tap the family lightly on the back with a decorated branch of cornel and recite a wish for a good year.
- **Stands on its own:** a new-year wish with a branch; Wikipedia calls its roots pagan. The same day is also St Basil's, *Vasilovden*. Don't use that name.
- **Do:** let the youngest person in the house give everyone a wish, and give them a treat.
- **Eaten or offered:** the branch carries popcorn, dried fruit, small breads and coins. The children get sweets or small money.
- **Don't:** say that it makes anybody healthy. It is a wish. Tap, don't hit.
- **Date:** 1 January. **2027 and 2028:** 1 January.
- **Age:** old and debated.
- **Sources:** [Wikipedia](https://en.wikipedia.org/wiki/Survakane); [Bulgarian National Radio](https://bnr.bg/en/post/101579427/surva-happy-new-year-and-wishes-for-health-and-prosperity) *(extract; its site didn't answer)*.

### Surova, masks for a new year
`surova` · Сурова · ซูโรวา ขบวนหน้ากากปีใหม่ของบัลแกเรีย

- **Whose:** villages round Pernik, western Bulgaria.
- **For:** new year by the old calendar. People in masks and costumes light fires, then go from house to house with good wishes. What they are given often goes to orphans and the poor.
- **Stands on its own:** UNESCO describes a new-year masquerade. One comic mask is a priest; leave it out of text and pictures.
- **Do:** wish your neighbours a good year out loud, and pass on something you were given.
- **Eaten or offered:** a meal laid out for the masked guests.
- **Don't:** say that it makes people healthy.
- **Date:** 13 and 14 January. **2027 and 2028:** 13–14 January.
- **Age:** not found.
- **Sources:** [UNESCO](https://ich.unesco.org/en/RL/surova-folk-feast-in-pernik-region-00968).
- **Note:** could share one entry with Survakane, with two dates.

### Þorrablót, midwinter feast
`thorrablot` · Þorrablót · ทอร์ราบลอต งานเลี้ยงกลางฤดูหนาวของไอซ์แลนด์

- **Whose:** Icelanders at home and abroad.
- **For:** half of the winter is over. Friends eat the old preserved foods, make speeches and sing.
- **Stands on its own:** named after Þorri, a winter month of Iceland's old calendar. The first modern feasts drank toasts to the Norse gods.
- **Do:** invite people for a meal in the darkest or wettest month where you live.
- **Eaten or offered:** cured lamb, fish and other preserved foods.
- **Don't:** call it a Viking feast handed down without a break. Students started it again in 1873.
- **Date:** the month of Þorri, from the Friday between 19 and 25 January. **2027:** from 22 January*. **2028:** from 21 January*.
- **Age:** the month is medieval; the feast dates from 1873.
- **Sources:** [Wikipedia](https://en.wikipedia.org/wiki/%C3%9Eorrabl%C3%B3t), [Visit Akureyri](https://visitakureyri.is/en/about-akureyri/news/bondadagur-is-today). The date rule is *(extract)*.

### First Day of Summer
`iceland-summer` · Sumardagurinn fyrsti · วันแรกของฤดูร้อนไอซ์แลนด์

- **Whose:** Icelanders.
- **For:** summer by the old Icelandic calendar, however cold it is. If the night before freezes, the summer will be good.
- **Stands on its own:** a date in the old Icelandic calendar.
- **Do:** leave a bowl of water outside the night before and look at it in the morning. In a warm country, put it by an open window and simply enjoy the story (ours).
- **Eaten or offered:** summer presents for children *(extract)*.
- **Don't:** nothing particular.
- **Date:** first Thursday after 18 April. **2027:** 22 April. **2028:** 20 April.
- **Age:** from Iceland's old calendar, with six summer and six winter months.
- **Sources:** [Visit Reykjavík](https://visitreykjavik.is/index.php/summer-reykjavik/first-day-summer), [Wikipedia](https://en.wikipedia.org/wiki/First_day_of_summer_(Iceland)), [timeanddate](https://www.timeanddate.com/holidays/iceland/2028).

### Rasos, the dew feast
`rasos` · Rasos, Kupolės · ราซอส คืนน้ำค้างกลางฤดูร้อนของลิทัวเนีย

- **Whose:** Lithuanians, among them Romuva, the living Baltic religion.
- **For:** the shortest night. People weave wreaths, light fires, bathe before dawn and wash their faces in the dew.
- **Stands on its own:** the ethnologist Nijolė Balčiūnienė says Rasos is older than Christianity in Lithuania and separate from Joninės, St John's Day on 24 June. Use the name Rasos only.
- **Do:** weave a small wreath of flowers you may pick, and get up early enough to touch the dew.
- **Eaten or offered:** wreaths, fire and songs; no set food found.
- **Don't:** jump the fire or swim alone at night. Leave out the wreath games that foretell a husband. No healing claim for the dew.
- **Date:** the shortest night, taken here as the evening of the solstice. **2027:** 21–22 June*. **2028:** 20–21 June*. Some towns hold it on 23 June.
- **Age:** old. The public feast at Kernavė began in 1967.
- **Sources:** Lithuania's public broadcaster, [2025](https://www.lrt.lt/en/news-in-english/19/2597000/the-magic-of-rasos-lithuanian-summer-solstice) and [2024](https://www.lrt.lt/en/news-in-english/19/2302628/beyond-jonines-reviving-pre-christian-traditions-of-lithuanian-midsummer-festival).

### Lughnasadh, the first harvest
`lughnasadh` · Lúnasa · ลูนาซา เทศกาลเก็บเกี่ยวแรกของไอริช

- **Whose:** the Gaels of Ireland, Scotland and the Isle of Man.
- **For:** the first grain and berries, and the end of the hungry weeks. It is named after the god Lugh, who held games for his foster mother Tailtiu.
- **Stands on its own:** good evidence. Medieval Irish texts name it as one of the four quarter days, and Máire MacNeill's study of 1962 gathered its folk customs and concluded that an old harvest feast lay behind them. Leave out Garland Sunday and the climb of Croagh Patrick, which are Catholic now, and the English church name Lammas ("loaf mass").
- **Do:** pick or buy the first berries of the season and bake something with new flour.
- **Eaten or offered:** bread, bilberries, new potatoes.
- **Don't:** claim that today's pagan rites are ancient. The old ones were not written down.
- **Date:** 1 August. **2027 and 2028:** 1 August.
- **Age:** named in medieval Irish texts.
- **Sources:** [Wikipedia, for MacNeill](https://en.wikipedia.org/wiki/Lughnasadh), [*The Wooing of Emer*](https://www.maryjones.us/ctexts/emer.html), [RTÉ](https://www.rte.ie/brainstorm/2019/0731/1066240-the-joys-of-lunasa), [Countryfile](https://www.countryfile.com/culture/lughnasadh).

### Dożynki, the harvest wreath
`harvest-wreath` · Dożynki, Dožínky, Обжинки · โดซินกี พวงมาลัยรวงข้าวของชาวสลาฟ

- **Whose:** Poles, Czechs, Slovaks, Ukrainians and Belarusians.
- **For:** the last of the corn is in. Women weave the last stalks into a wreath, and its grain goes into next year's first sowing, for luck with the crop.
- **Stands on its own:** the last sheaf, the wreath and the seed need no church. Many Polish villages take the wreath to Mass today, so describe the field custom only.
- **Do:** keep a few seeds from something you grew or ate, and plant them next season.
- **Eaten or offered:** bread from the new flour, given to the host.
- **Don't:** say it is proven to be pagan. The early records don't exist.
- **Date:** late August or September, by village. **2027 and 2028:** about September; no single date.
- **Age:** not known.
- **Sources:** [Wikipedia](https://en.wikipedia.org/wiki/Do%C5%BCynki), [3 Seas Europe](https://3seaseurope.com/dozynki-poland-celebrating-harvest/), [Radio Prague](https://english.radio.cz/node/8727119).

---

## The Americas

### Soup joumou
`soup-joumou` · Soup joumou · ซุปฌูมู ซุปแห่งอิสรภาพของเฮติ

- **Whose:** Haitians.
- **For:** freedom. The pumpkin soup was once kept for slave owners. Haitians made it theirs when they won independence, and eat it together every 1 January.
- **Stands on its own:** a national day and a soup.
- **Do:** make a big pot and give some away. Say why it is eaten.
- **Eaten or offered:** squash soup with vegetables, often beef.
- **Don't:** sell it as a lucky soup. No bad-news pictures of Haiti beside it (ours).
- **Date:** 1 January. **2027 and 2028:** 1 January.
- **Age:** Haiti became independent on 1 January 1804.
- **Sources:** [UNESCO](https://ich.unesco.org/en/RL/joumou-soup-01853), [Smithsonian Magazine](https://www.smithsonianmag.com/travel/haitis-beloved-soup-joumou-serves-up-freedom-in-every-bowl-180981378/).

### Black-eyed peas on New Year's Day
`black-eyed-peas` · Hoppin' John · ถั่วตาดำวันปีใหม่

- **Whose:** the American South, from the cooking of enslaved Africans and their descendants.
- **For:** luck and peace in the coming year. The peas stand for coins, the greens for notes and the cornbread for gold.
- **Stands on its own:** food and luck. Leave out the church service on New Year's Eve that some families go to first.
- **Do:** eat a plate on 1 January and save some for tomorrow (the second half is ours).
- **Eaten or offered:** peas and rice, collard greens, cornbread.
- **Don't:** leave out who made the dish. Nobody knows for certain why it became lucky, so don't invent a story.
- **Date:** 1 January. **2027 and 2028:** 1 January.
- **Age:** recipes from the 1840s; the dish is older.
- **Sources:** [History.com](https://www.history.com/articles/hoppin-john-a-new-years-tradition). One opened source; NPR and a Smithsonian museum page refused me.
- **Note:** this could be a line inside the app's New Year's Eve entry, beside Spain's grapes.

### Seven waves on New Year's Eve
`seven-waves` · Pular sete ondas · กระโดดข้ามคลื่นเจ็ดลูกคืนปีใหม่ บราซิล

- **Whose:** Brazil, from Umbanda and Candomblé, religions of African descent.
- **For:** a good new year. People dress in white, go to the beach at midnight and jump seven waves, with a wish for each. Flowers go to Iemanjá, mother of the sea.
- **Stands on its own:** the Black news agency Alma Preta and Brazil's public radio both trace it to Umbanda and Candomblé. Umbanda has taken in some Catholic elements, but this custom needs none of them.
- **Do:** wear white and make seven wishes. Away from the sea, step over seven lines on the ground (ours).
- **Eaten or offered:** flowers without stems, loose on the water. A Candomblé priest asks people to bring no plastic and no polystyrene boats.
- **Don't:** go into rough or dark water, or in after drinking. Name the religions it came from.
- **Date:** midnight, 31 December. **2027 and 2028:** 31 December.
- **Age:** Umbanda dates from the early 20th century (general knowledge).
- **Sources:** [Alma Preta](https://almapreta.com.br/?p=66034), [Radioagência Nacional](https://agenciabrasil.ebc.com.br/radioagencia-nacional/cultura/audio/2023-12/tradicoes-de-ano-novo-no-brasil-tem-origem-na-umbanda-e-no-candomble), [Correio Braziliense](https://www.correiobraziliense.com.br/mundo/2024/12/7023509-a-origem-dos-rituais-de-reveillon-do-brasil.html), [CNN Brasil](https://www.cnnbrasil.com.br/lifestyle/como-oferecer-presentes-a-iemanja-no-reveillon/).

### Año Viejo, burning the old year
`ano-viejo` · Año Viejo · อาโญบิเอโฆ หุ่นปีเก่าของเอกวาดอร์

- **Whose:** Ecuador; Colombia, Mexico and Venezuela have it too.
- **For:** a doll of cardboard or old clothes stands for the year that is ending. It is burned at midnight, and what went wrong goes with it.
- **Stands on its own:** a doll for the old year, played as a comic funeral. No source ties it to a church day.
- **Do:** write down what you want to leave behind and what you hope for, on two slips of paper. An Ecuadorian paper suggests this in place of the fire.
- **Eaten or offered:** the doll.
- **Don't:** burn anything in the app's text. Cities fine people for unsafe fires. Don't make a doll of somebody you know (ours).
- **Date:** 31 December. **2027 and 2028:** 31 December.
- **Age:** recorded in Guayaquil in the late 19th century.
- **Sources:** Primicias, [the customs](https://www.primicias.ec/entretenimiento/tradiciones-costumbres-ano-nuevo-monigotes-uvas-86381/) and [ways without fire](https://www.primicias.ec/sociedad/alternativas-quema-anos-viejos-monigotes-31diciembre-2025-actividades-familia-ecuador-112756/), [La República](https://www.larepublica.co/globoeconomia/la-historia-de-siglo-xix-detras-de-la-tradicion-de-la-quema-del-ano-viejo-en-ecuador-4299255).

### Zozobra, burning Old Man Gloom
`zozobra` · Zozobra · โซโซบรา เผาความทุกข์ที่ซานตาเฟ

- **Whose:** the city of Santa Fe, New Mexico.
- **For:** letting go. People write their worries on paper, the papers go inside a giant puppet, and it is burned before a crowd.
- **Stands on its own:** the artist Will Shuster made it up for a party in 1924. Leave out the town's Fiesta, which follows it.
- **Do:** write down what is weighing on you, read it once, then tear it up and throw it away.
- **Eaten or offered:** slips of paper called "glooms".
- **Don't:** burn paper indoors. Say that a worry that stays is worth talking about with somebody (ours).
- **Date:** the Friday before Labor Day, the first Monday of September. **2027:** 3 September*. **2028:** 1 September*.
- **Age:** 1924.
- **Sources:** [Smithsonian Magazine](https://www.smithsonianmag.com/travel/for-100-years-santa-feans-have-burned-new-mexicos-boogeyman-in-a-sacred-rite-of-purification-laughter-and-rebirth-180984879/), [Wikipedia](https://en.wikipedia.org/wiki/Zozobra).

### Kwanzaa
`kwanzaa` · Kwanzaa · ควานซา

- **Whose:** African Americans, and people of African descent elsewhere.
- **For:** seven days for family and community, with one principle a day: unity, self-determination, working together, sharing in business, purpose, creativity and faith. It isn't tied to any religion.
- **Stands on its own:** *National Geographic* says it isn't tied to any faith. The seventh principle, "faith", isn't a church either.
- **Do:** wish friends "Happy Kwanzaa", and join if they ask you (ours).
- **Eaten or offered:** seven candles, a feast (*karamu*) and gifts, often for children.
- **Don't:** call it "the Black Christmas" or an ancient African rite (ours).
- **Date:** 26 December to 1 January. **2027 and 2028:** 26 December to 1 January.
- **Age:** created in 1966 by Maulana Karenga, from African harvest customs.
- **Sources:** [the official Kwanzaa site](https://www.officialkwanzaawebsite.org/), [National Geographic](https://www.nationalgeographic.com/history/article/kwanzaa-7-principles-african-american-holiday-history-black-culture), [History.com](https://www.history.com/articles/kwanzaa-history).

---

## The Pacific

### Matari'i i ni'a, the season of plenty
`matarii-i-nia` · Matari'i i ni'a · มาตารีอี อี นีอา ฤดูแห่งความอุดมสมบูรณ์

- **Whose:** Tahiti and the islands of French Polynesia.
- **For:** the Pleiades come back to the evening sky, the rains return and the fruit trees flower. People greet the season of plenty.
- **Stands on its own:** the stars and the seasons.
- **Do:** look for the Pleiades after dark, and wear a bright colour or a flower, as the organisers suggest to everybody.
- **Eaten or offered:** an *'ava* ceremony, by invitation only.
- **Don't:** mix it up with Māori Matariki. That is the same star cluster at dawn in the southern winter, and another people. Nothing for sale beside it.
- **Date:** 20 November. **2027 and 2028:** 20 November.
- **Age:** an old season; a public holiday only since 2025.
- **Sources:** [Government of French Polynesia, Directorate of Culture](https://www.service-public.pf/dcp/wp-json/wp/v2/posts/12941).

### New yam of the Kanak
`kanak-yam` · Fête de l'igname · เทศกาลมันใหม่ของชาวคานัค

- **Whose:** the Kanak, New Caledonia's own people. Each clan holds its own.
- **For:** the first yams open the Kanak year, and the yam sets the dates of the clan's big events.
- **Stands on its own:** the yam has a sacred place of its own in Kanak life, says the newspaper's interview with an adviser to the Customary Senate. Some places now add a church blessing *(extract)*; leave that out.
- **Do:** give the first or best of something to the oldest person at the table (ours).
- **Eaten or offered:** the new yams.
- **Don't:** turn up at a clan's ceremony uninvited (ours).
- **Date:** when the yams are ready, about March or April. One clan met on 5 April. **2027 and 2028:** no single date.
- **Age:** not found.
- **Sources:** *Les Nouvelles Calédoniennes*, [on Gatope](https://www.lnc.nc/article/nord/voh/du-sacre-au-garde-manger) and [an interview with Raoul Bouacou](https://www.lnc.nc/article/societe/l-igname-est-le-pilier-central-de-la-civilisation-kanak). Both are partly behind a paywall; only the openings were read.

### Lei Day
`lei-day` · Lei Day · วันพวงมาลัยฮาวาย

- **Whose:** Hawai'i. The lei is Native Hawaiian; the day itself was started by newspaper people in Honolulu.
- **For:** giving flower garlands with aloha.
- **Stands on its own:** flowers and friendship.
- **Do:** make one and put it round somebody's neck.
- **Eaten or offered:** a lei of flowers or leaves.
- **Don't:** take a lei off in front of the person who gave it, or put it in the bin. Return it to the earth.
- **Date:** 1 May. **2027 and 2028:** 1 May.
- **Age:** begun in 1927–28 *(extract)*. Lei are far older.
- **Sources:** [Kamehameha Schools](https://ksbe.edu/article/the-history-of-may-day-and-lei-day-in-hawaii), [Polynesian Cultural Center](https://www.polynesia.com/blog/lei-day-hawaii).
- **Note:** Thai readers know garlands (พวงมาลัย), so this is an easy one to like. Nothing about Hawaiian birth or moon lore belongs in it.

---

## The Western festivals the app has now, and the older day behind each

Po, 22 December 2026: "Something like Halloween where it have original pegan root you use the original one". This part goes through all 14 entries in `src/sections/festivals/western.ts`. The building job is J67.

**A warning about the word "original".** Halloween, Christmas and the rest are not old pagan days with a new name. Mostly there was an older feast at the same time of year, and a church day beside it that took over some of its customs. Of the older feasts we know the date and the reason far better than the rites. The historian Ronald Hutton says of Samhain that we have "virtually no idea" what was done, because the northern pagans left no writing. So each entry below says what is known, and the app shouldn't fill the gap with modern invention.

| In the app now | Older day behind it? | Evidence | What to do |
|---|---|---|---|
| New Year's Eve and Day | Yes: the Kalends of January, the Roman new year of the god Janus | **Strong.** Ovid describes it | **Keep.** Add the Roman gift of dates, figs and honey |
| Candlemas | Not behind Candlemas itself, which came from the Christian East. But Imbolc, the Irish start of spring, is a day earlier | **Good** for the day, **almost nothing** for the rites | **Replace with Imbolc** |
| Valentine's Day | No. The link with the Roman Lupercalia is a modern claim | **None** | **Leave out** |
| Spring equinox | A turning point of the Sun, and new year for Iran. No old north European feast on the day is recorded | The sky event is certain; "Ostara" as a festival name dates from 1974 | **Keep as a day of the Sun.** No goddess |
| Easter | Only a name: Bede says April was named after a goddess, Eostre | **One sentence.** No rites, no hare, no eggs | **Leave out** |
| May Day | Yes: Beltane, the Irish start of summer | **Good**, with one rite described | **Replace with Beltane** |
| Summer solstice | Yes, from the Stone Age on | **Strong** for the interest in the Sun, weak for what people did | **Merge** into one Midsummer |
| Midsummer and St John's Eve | Its fires are first recorded in the 12th century, as a St John's Eve custom | **Mixed.** Hutton thinks they are much older; Sandra Billington doubts it | **Merge** with the solstice, and drop St John |
| Autumn equinox | A turning point of the Sun. "Mabon" is a name from 1974 | **No** old festival found | **Keep as a day of the Sun**, and move harvest to Lughnasadh and Dożynki |
| Halloween | Yes: Samhain, the Irish start of winter | **Good** for the feast. "New year" and "feast of the dead" are 19th-century guesses | **Replace with Samhain** |
| All Souls' Day | No. It began at the abbey of Cluny about 1030. But Rome had its own days for the family dead, in February | **Strong** for the Roman days | **Leave out**, and add Parentalia |
| St Nicholas Day | No. The link with Odin is a modern claim | **None** | **Leave out** |
| Winter solstice and Yule | Yes: Yule in the north, and Saturnalia in Rome | **Good** for both | **Keep**, rewritten as Yule |
| Christmas | A different feast at the same season | Whether 25 December was chosen because of a Sun feast is **disputed** | **Leave out.** Yule and Saturnalia take its place |

So 14 entries become 10: New Year, Imbolc, spring equinox, Beltane, Midsummer, autumn equinox, Samhain, Yule, and the two Roman ones, Saturnalia and Parentalia. Lughnasadh, under Europe above, completes the four Irish quarter days, and Rasos shows a living midsummer.

**For the builder.** `types.ts` says an id must never change, because it can be in a link. Keep `western-new-year`, `spring-equinox`, `summer-solstice`, `autumn-equinox` and `winter-solstice`. Send `halloween` to `samhain`, `candlemas` to `imbolc`, `may-day` to `beltane`, `midsummer` to `summer-solstice`, `christmas` to `winter-solstice` and `all-souls` to `parentalia`. `valentine`, `easter` and `st-nicholas` open the Festivals page. Let people find Samhain by typing Halloween: "Samhain, the old feast behind Halloween". The words "Christmas", "St John" and "church" also have to come out of the entries that stay, as in "Yule gave Christmas some of its customs" and the church harvest boxes in the autumn equinox.

**No sentence should say that a church "stole" a day.** It isn't what the evidence shows, and Po doesn't want any religion judged.

### Samhain, the start of winter
`samhain` · Samhain (Irish, said "sow-in") · ซาวิน เทศกาลเข้าหน้าหนาวของไอริช

- **Whose:** the Gaels of Ireland, Scotland and the Isle of Man. The Welsh had *Nos Galan Gaeaf* and the Norse their "winter nights" at the same season.
- **For:** summer is over. The herds came home, fighting stopped, and people met for feasts and business. The night belonged to the Otherworld too, so they faced the dark together.
- **Known:** medieval Irish texts name it as a quarter day and describe royal feasts for a week before and after. Hutton: "no doubt that the opening of November was the time of a major pagan festival".
- **Not known, or modern:** the rites. The "Celtic new year" comes from John Rhys and the "feast of the dead" from James Frazer, scholars of the 19th and early 20th centuries, and both are disputed. Costumes, apples and nuts are later folk customs. Pumpkins are American (general knowledge).
- **Do:** share a warm meal with the people you live with, and turn the lights down for a few minutes. Dressing up is fine as fun.
- **Eaten or offered:** apples and nuts, from the later custom.
- **Don't:** say that the dead walk or that the "veil is thin". Leave out the old games that foretold a marriage or a death. Keep candles away from costumes.
- **Date:** 1 November, starting at sunset on 31 October. **2027 and 2028:** 31 October to 1 November.
- **Sources:** Ronald Hutton in [*The Guardian*](https://www.theguardian.com/commentisfree/2014/oct/28/halloween-more-than-trick-or-treat-origins) and quoted from *Folklore* by [Ancient Origins](https://www.ancient-origins.net/news-history-archaeology/halloween-samhain-origins-fact-check-00103310); [*The Wooing of Emer*](https://www.maryjones.us/ctexts/emer.html), Kuno Meyer's translation; [Wikipedia](https://en.wikipedia.org/wiki/Samhain).

### Imbolc, the start of spring
`imbolc` · Imbolc, Óimelc · อิมบอล์ก เทศกาลเข้าฤดูใบไม้ผลิของไอริช

- **Whose:** the Gaels.
- **For:** the first day of spring, when the ewes have milk again.
- **Known:** the name, the date and the sheep, from medieval Irish texts. Hutton argues that it must be older than Christianity, because the day mattered enough to be given to Ireland's chief woman saint.
- **Not known, or modern:** the rites. No early text joins the goddess Brigit to this day. Candles come from Candlemas. The rush cross belongs to the saint, so leave it out.
- **Do:** drink something warm and milky, and look for the first sign of spring where you live. In Thailand that may be a tree in flower.
- **Eaten or offered:** milk.
- **Don't:** use St Brigid, her cross or holy wells.
- **Date:** 1 February. **2027 and 2028:** 1 February.
- **Sources:** [*The Wooing of Emer*](https://www.maryjones.us/ctexts/emer.html), [Kelly Fitzgerald, University College Dublin, for RTÉ](https://www.rte.ie/brainstorm/2024/0131/1429455-imbolc-imbolg-spring-pagan-festival-brigit), [Wikipedia, for Hutton](https://en.wikipedia.org/wiki/Imbolc); on Candlemas, [Wikipedia](https://en.wikipedia.org/wiki/Candlemas).

### Beltane, the start of summer
`beltane` · Bealtaine, Bealltainn · เบลเทน เทศกาลเข้าหน้าร้อนของไอริชและสกอต

- **Whose:** the Gaels. The Welsh *Calan Mai* is the same day.
- **For:** the herds go up to the summer grass, and people ask for them to be kept safe.
- **Known:** two medieval Irish texts say that druids lit two fires and drove the cattle between them. Later farmers in Ireland and Scotland did the same, and put yellow flowers on doors and barns.
- **Not known, or modern:** whether a god called Bel was behind the name; scholars doubt it. The May queen and the maypole are English and European customs with no pagan source. The big fire festivals of today are modern.
- **Do:** hang a branch or yellow flowers by the door.
- **Eaten or offered:** food and drink were shared with the fairy folk in later custom. Yellow flowers.
- **Don't:** jump a fire. Leave out dew for the skin and anything about fertility.
- **Date:** 1 May. **2027 and 2028:** 1 May.
- **Sources:** [*The Wooing of Emer*](https://www.maryjones.us/ctexts/emer.html), [Wikipedia, with *Cormac's Glossary* and Hutton](https://en.wikipedia.org/wiki/Beltane).

### Midsummer, the longest day
`summer-solstice` · Litha (Old English month name), Midsommar, Mittumaari · มิดซัมเมอร์ วันที่กลางวันยาวที่สุด

- **Whose:** farming peoples of Europe. The app's two entries become one.
- **For:** the Sun is at its highest, and the nights are short enough to stay up.
- **Known:** Stonehenge was built about 4,500 years ago to line up with the midsummer and midwinter Sun. Bede, writing in the 8th century, says the English called June and July *Litha*. Lithuanians keep Rasos.
- **Not known, or modern:** what was done at Stonehenge. Midsummer fires are first written about in the 12th century. "Litha" as the name of a festival was chosen by Aidan Kelly in 1974.
- **Do:** eat outside while it is still light, and put wild flowers on the table.
- **Eaten or offered:** flowers and green leaves.
- **Don't:** look straight at the Sun or jump a fire.
- **Date:** the solstice, 20 to 22 June. **2027:** 21 June. **2028:** 20 June. By London's clock.
- **Sources:** [English Heritage](https://www.english-heritage.org.uk/visit/places/stonehenge/history-and-stories/history/food-and-feasting-at-stonehenge/), [Bede in translation](https://tertullian.org/rpearse/bede_on_eostre.htm), [Aidan Kelly's own account](https://www.patheos.com/blogs/aidankelly/?p=1344), [Wikipedia](https://en.wikipedia.org/wiki/Midsummer). Hutton on the fires and Billington's doubt are *(extract)*.

### Yule, the midwinter feast
`winter-solstice` · Jól (Old Norse), Geola (Old English) · ยูล งานฉลองกลางฤดูหนาวของยุโรปเหนือ

- **Whose:** the Norse, the English and other Germanic peoples. The app's winter solstice and Christmas both lead here.
- **For:** the middle of winter. People feasted for three nights with ale and meat, and drank toasts.
- **Known:** the saga of King Hákon the Good says that Yule used to start on midwinter night and last three nights, and that he moved it by law to the Christian date in the 10th century. Bede says the English kept a "Mothers' Night" at midwinter, and Roman-period inscriptions to Germanic Mothers partly support him, says Philip Shaw. Pig bones near Stonehenge point to midwinter feasts about 2500 BC.
- **Not known, or modern:** the saga was written some 250 years later. Norse Yule probably fell **about a month after the solstice**, in mid-January, according to the scholar Andreas Nordberg. The decorated tree and Santa are not from Yule.
- **Do:** cook for people on the longest night, light a candle, and drink to somebody who isn't there. Any drink will do.
- **Eaten or offered:** ale, bread, meat, green branches.
- **Don't:** write about sacrifices. Watch the wording: some racist groups use Norse signs, so no runes or hammers.
- **Date:** the winter solstice, 21 or 22 December, as our own choice of day. **2027:** 22 December. **2028:** 21 December. By London's clock.
- **Sources:** [*Heimskringla*, Saga of Hákon the Good](https://www.gutenberg.org/files/598/598-h/598-h.htm), [University of Notre Dame, Medieval Institute](https://sites.nd.edu/manuscript-studies/tag/yule/), [Mothers' Night](https://en.wikipedia.org/wiki/M%C5%8Ddraniht) and [Yule, for Nordberg](https://en.wikipedia.org/wiki/Yule) on Wikipedia, [English Heritage](https://www.english-heritage.org.uk/visit/places/stonehenge/history-and-stories/history/food-and-feasting-at-stonehenge/).
- **Note:** keep the line about Newgrange in Ireland. The light reaches the inner room for 17 minutes ([Irish government](https://www.gov.ie/en/office-of-public-works/press-releases/minister-welcomes-winners-of-annual-winter-solstice-lottery)).

### Saturnalia
`saturnalia` · Saturnalia · แซตเทอร์นาเลีย เทศกาลโรมันที่นายรับใช้บ่าว

- **Whose:** ancient Rome, for the god Saturn. Nobody has kept it without a break; some modern pagans revive it.
- **For:** a week of ease. After a public feast, people gave candles and small clay figures, and masters served their slaves at table.
- **Known:** Roman writers describe it, among them Livy, Catullus and Macrobius. This is the best recorded of all the old winter feasts.
- **Not known, or modern:** that it "became Christmas". It ended on 23 December, and early Christian writers on 25 December don't mention it. The Sun feast of 25 December rests on one calendar from AD 354, and scholars disagree about it.
- **Do:** swap places for one evening: whoever is always served does the serving. Give a candle or a joke present.
- **Eaten or offered:** nuts, candles, small figures.
- **Don't:** suggest gambling, though Romans did gamble. Remember that the slaves went back to being slaves.
- **Date:** 17 to 23 December; 17 December is the feast itself. **2027 and 2028:** 17–23 December.
- **Sources:** [Wikipedia](https://en.wikipedia.org/wiki/Saturnalia), [*National Geographic*, quoting Andrew McGowan of Yale](https://www.nationalgeographic.com/history/article/christmas-jesus-birthday-ancient-rome-saturnalia-sol-invictus). The University of Chicago's page on it didn't open. This answers the source check, which had no opened source.

### Parentalia, days for the family dead
`parentalia` · Parentalia, Feralia · พาเรนทาเลีย วันไหว้บรรพบุรุษของโรมัน

- **Whose:** ancient Rome.
- **For:** nine days when families visited their tombs. The next day, *Caristia*, the living family sat down to eat together.
- **Known:** the poet Ovid says what to bring: a garland, a little grain and salt, bread soaked in wine, and loose violets. "Their shades ask little."
- **Not known, or modern:** any link with All Souls' Day or Halloween.
- **Do:** put a few flowers by a photo of somebody in your family who has died, then eat with the people who are still here. It is very close to เช็งเม้ง and สารทไทย.
- **Eaten or offered:** as above.
- **Don't:** print Ovid's ghost story of the year the tombs were forgotten.
- **Date:** 13 to 21 February, with Caristia on the 22nd. **2027 and 2028:** 13–22 February.
- **Sources:** [Ovid, *Fasti*, book 2](https://www.poetryintranslation.com/PITBR/Latin/OvidFastiBkTwo.php), [Wikipedia](https://en.wikipedia.org/wiki/Parentalia).

### The three that stay as they are, with small changes

- **New Year, `western-new-year`** · Kalendae Ianuariae · ปีใหม่. Romans gave dates, dried figs and honey on 1 January "for the omen", so that the year would go on as sweetly as it began, and they gave money too. *Do:* give somebody something sweet on the first day. Source: [Ovid, *Fasti*, book 1](https://www.poetryintranslation.com/PITBR/Latin/OvidFastiBkOne.php). Date: 1 January.
- **Spring equinox, `spring-equinox`** · วันวสันตวิษุวัต. Keep it as the day the Sun crosses the equator, with a link to Nowruz. Don't call it Ostara. **2027 and 2028:** 20 March.
- **Autumn equinox, `autumn-equinox`** · วันศารทวิษุวัต. Keep the Sun and drop the church harvest festival. "Giving food to somebody who needs it" can stay as our own idea. Don't call it Mabon: Aidan Kelly chose that name in 1974 because he couldn't find an old one. **2027:** 23 September. **2028:** 22 September.

### The ones to leave out, and what the evidence says

- **Valentine's Day.** A historian's article from LMU Munich finds no trace of love customs on the day from ancient times to the mid-14th century, and nothing to do with Lupercalia. The romance starts with Chaucer, about 1382. Lupercalia itself was a rough rite with a dog and goats, so it isn't a replacement. [LMU](https://www.lmu.de/en/newsroom/news-overview/news/on-the-origins-of-valentines-day-ab679482.html). *If Po misses a day of love, the app has Qixi already.*
- **Easter.** Bede's one sentence says that feasts were once held in April for a goddess, Eostre. Philip Shaw, who has written a book on her, takes Bede seriously and thinks she may have been a local goddess *(extract)*. Nobody recorded a date or a rite. The hare was joined to her by Adolf Holtzmann in 1874, as a guess. [Bede](https://tertullian.org/rpearse/bede_on_eostre.htm), [Library of Congress](https://blogs.loc.gov/folklife/2016/04/ostara-and-the-hare/). Spring eggs and new life are covered by Nowruz.
- **All Souls' Day.** Abbot Odilo of Cluny ordered it about 1024 to 1033, by Hutton's dating. [Ancient Origins, quoting Hutton](https://www.ancient-origins.net/news-history-archaeology/halloween-samhain-origins-fact-check-00103310). Parentalia does the same job better.
- **St Nicholas.** A bishop. A classicist's long review of the Odin claim finds no convincing evidence for it. [Tales of Times Forgotten](https://talesoftimesforgotten.com/2021/12/27/no-santa-claus-is-not-inspired-by-odin/), a scholar's blog.
- **Christmas.** Yule and Saturnalia cover the season. The usual claim that 25 December was the Sun's birthday first is argued both ways by historians.

### The "Wheel of the Year"

Many websites show eight equal pagan festivals: the four Irish quarter days, two solstices and two equinoxes. British pagans put them together in the mid-20th century, and no old people is known to have kept all eight ([Wikipedia](https://en.wikipedia.org/wiki/Wheel_of_the_Year)). It is a living calendar for today's pagans and deserves respect as that. In the app, keep each day with its own people, and don't call the wheel "Celtic" or "ancient".

---

## Date rules

`RULES` in `src/sections/festivals/dates.ts` gives every festival a date for each year from 1889 to 2238.

### Works with code the app has

| Festivals | How |
|---|---|
| Naadam, Gawai Dayak, Bedoba, Newroz, Yhyakh (21 June), Survakane, Surova, Imbolc, Beltane, Lughnasadh, Samhain, Parentalia, Saturnalia, Soup joumou, Black-eyed peas, Seven waves, Año Viejo, Kwanzaa, Matari'i, Lei Day, and Vodun's national day | `ymd(y, month, day)`, or `span` for several days |
| Midsummer, Yule, the two equinoxes | The app's own rules for the solstices and equinoxes, unchanged |
| Rasos | `term(y, '夏至', 3)`: the day of the solstice in Lithuania, where June is three hours ahead of UTC. The feast is that evening |
| Zozobra; Umuganura | Three days before `nthWeekday(y, 9, 1, 1)`; `nthWeekday(y, 8, 5, 1)`. Zozobra has been on this Friday only since 2014 |
| Thadingyut | Close to `thaiHoly(y, 'okPhansa')`. It gives 26 October 2026 and 15 October 2027, both printed for Burma, and 3 October 2028. Burma adds its leap months by its own rule, so some years will be a month apart. Use a table where one is published |

### Needs a few new lines

| Festivals | Rule | Tested |
|---|---|---|
| First Day of Summer; Þorrablót | The Thursday from 19 to 25 April; the Friday from 19 to 25 January | The April rule matches 2027 and 2028. The January rule matches Friday 23 January 2026 *(extract)*. Check a long run of years against Iceland's own almanac |
| Saraswati, Tumpek Wariga; also Galungan and Kuningan | A 210-day count. From any Galungan, Tumpek Wariga is 25 days before and Saraswati 136 days after. The planned Java and Bali art needs the same count, so share it | All five 2027 dates match the Nusa Penida list |
| Saga Dawa | The month steps are in [the Tibetan calculation file](../arts/tibetan/calculation.md), section 2, and the daily steps in its Moon place part. The 15th day of month 4 | 31 May 2026 and 18 June 2027 match printed dates; 7 June 2028 matches an extract |
| Enkutatash, from stage 1 | JavaScript has the calendar built in: `Intl.DateTimeFormat('en-u-ca-ethiopic', { timeZone: 'UTC' })`. Tried in Node 22 only, so test it on an old Android phone | 12 September 2027 and 11 September 2028 match |

A Balinese day can fall **twice in one of our years**, as Saraswati does in 2027, and Kwanzaa runs into January. The rule must return a list or a span.

### Needs a published table, or "about this time of year"

| Festival | Why |
|---|---|
| Fichee-Chambalaalla | Sidama sky-watchers announce it. No rule found |
| Sinhala and Tamil New Year | The day can be worked out from the sidereal Sun, as `makarSankranti` does in `hindu.ts` for another sign, but I haven't tested it for Sri Lanka. The lucky times come only from the yearly list |
| Vodun Days, Odwira, Argungu | Announced each year |
| Oshituthi shomagongo, Kanak new yam, Dożynki, Sabantuy | They follow the fruit, the yam or the field, or differ by village. "About this time of year" only: never in Today, a reminder or a calendar file |

## How to show them

1. **Seven fall on or beside New Year:** Survakane, Surova, Bedoba, Soup joumou, the peas, the seven waves and Año Viejo. A page called "New Year round the world" would be a friendly way in, and they shouldn't all fill Today on 1 January.
2. **Two lines for the app's New Year entry**, too small for entries of their own. In Denmark people smash plates on friends' doors to wish them luck ([NBC](https://www.nbcnewyork.com/entertainment/holidays/new-year-traditions-that-might-bring-some-luck/4996674/)). In Greece a pomegranate is smashed at the door, and the more seeds scatter, the luckier the year ([Mental Floss](https://www.mentalfloss.com/article/638247/new-years-food-traditions-around-world)). Both sources are popular.
3. **"Let it go" customs go well together:** Zozobra, Año Viejo, Odwira and Thingyan. Offer them with paper and no fire.
4. **No countdown for Vodun Days, Saga Dawa or Odwira.** They are worship first.
5. **Say whose climate it is** when a custom depends on frost, spring or harvest.
6. **Fire and water.** Newroz, Rasos, Beltane, Año Viejo, Zozobra and the seven waves can hurt people. Keep each warning next to the step.

## Left out, and why

### By Po's rule on the Abrahamic religions

- **Christian (16):** Orthodox Easter, Theophany, Three Kings' Day, Fat Thursday and Pancake Day, Sant Jordi, Santo António, St Martin, Lucia, Slava, the Greek New Year cake with a coin (St Basil's), the Armenian blessing of the grapes, Ethiopian Christmas, Meskel, the Day of the Little Candles, Our Lady of Guadalupe, the Lord of Miracles. I found no good source for an older day behind any of them.
- **White Sunday, Samoa:** a church service for children.
- **Vardavar, Armenia:** the water fight may go back to the goddess Astghik, but my source is the tourist board, the church sets the date from Easter, and no older date is known. It could come back with an Armenian scholar's evidence.
- **Thanksgiving, United States:** close to the line. It is a family meal now, but it began as thanks to the Christian God, and its usual Thai name says so (วันขอบคุณพระเจ้า). It is also a day of mourning for many Native Americans.
- **Jewish (5):** Rosh Hashanah and Yom Kippur, Hanukkah, Passover, Mimouna, Tu BiShvat. Purim, Sukkot and days of grief were already out.
- **Muslim (4):** Ramadan, Eid al-Fitr, Eid al-Adha, the Grand Magal of Touba. The Prophet's birthday, the holy nights and Ashura were already out.
- **Bahá'í:** Ridván and the Bahá'í new year. I had written nothing for them. Nowruz is far older than that faith and stays.
- **Found while looking for new ones:** the Guelaguetza of Oaxaca (its Mondays are counted from the feast of Our Lady of Carmel), Busójárás in Hungary (ends the day before Ash Wednesday *(extract)*), Up Helly Aa in Shetland (its name is thought to mean the end of the Christmas days).

### For other reasons

- **Chilam Joshi of the Kalash, Pakistan.** A living old religion and a spring feast in mid-May, but visitors harass the women, and a local woman told [Dawn](https://www.dawn.com/news/amp/1841890) that it "has become a human zoo". Don't send anyone.
- **Osun-Osogbo, Nigeria.** No rules for visitors found. The bearer is chosen by an oracle, and news reports speak of deaths in a clash in 2023 *(extract)*.
- **Kuomboka, Zambia.** The Lozi king moves house with the flood. A royal procession with nothing for a newcomer to do. Worth another look.
- **Abu Simbel sun days, Egypt** (22 February and 22 October). Sunlight reaches a statue of Ramses II. A sight to see, not a custom.
- **Wafaa El-Nil, Egypt.** Only listing sites, which give different months.
- **Tapati, Rapa Nui; Heilala, Tonga.** A modern show and a king's birthday *(extract)*.
- **New days for Iran and Central Asia.** Stage 1 already has ten. I found nothing to add with a source.
- **Fèt Gede and other Haitian rites.** The culture check asks for a Haitian source first.
- **Lupercalia, Lemuria.** Roman, but one is a rough rite with a sacrifice and the other drives out ghosts.
- **Famadihana, Reed Dance, Incwala, Gerewol, Qoyllur Rit'i, Sun Dance, powwows, Green Corn.** Family, royal or closed rites, or events that outsiders turn into a show.
- **Vietnamese Tết, Sikh Vaisakhi and Nepal's Dashain and Tihar.** East of this job, and allowed by the rule. The app has no entry of its own for any of them, which is worth a job.

## The festivals from the other files, sorted by the new rules

The other files were written before the rules. This is my reading, for whoever updates them. I didn't change them.

| | Festivals |
|---|---|
| **Can stay** | Thingyan, Khmer New Year, Pchum Ben, Losar, Tsagaan Sar, Nyepi, Galungan and Kuningan; Nowruz, Novruz, Nauryz, Sizdah Bedar, Yalda, Fire night, Tirgan, Mehregan, Sadeh, Parsi New Year; Akitu, Cemre; Yennayer, Akwasidae, New Yam, Homowo, Irreecha, Mwaka Kogwa, Dabshid, Alahamadibe, Umuganura; the March thread; 8 B'atz', Maya solar new year, Pachamama, We Tripantu, Willka Kuti, Inti Raymi, Iemanjá, Cabañuelas; Matariki, Makahiki; Karaí Octubre, the Comcaac new year, the Return of the Sun, Ruling Days |
| **Can stay with a cut** | **Enkutatash:** drop the feast of John the Baptist. **Jāņi and Kupala:** the names come from St John, so tell only the midsummer fires and wreaths, or use Rasos. **Alasita:** drop the priest's blessing. **Groundhog Day:** drop Candlemas |
| **Out** | Hıdırellez, Ederlezi and Đurđevdan (two prophets, or St George); Tu B'Av and Jewish days for beginnings; Timkat; St Brigid's Day (use Imbolc); St Sarah; San Lázaro; name days; Pagumen's day of the Archangel Raphael; Damba (the month of the Prophet's birth); St John's night in Chile; St Lucy's days in Brazil |
| **Ask Po** | **Day of the Dead:** an Indigenous feast on the dates of two Catholic days. **Maslenitsa:** a pancake week that the church calendar sets, and that ends in asking forgiveness before Lent. **Sham el-Nessim:** a picnic for everyone, on the Monday after Coptic Easter. **Satu Suro:** the Javanese new year, which is also the first day of the Muslim year |

## Before the builder starts

1. Find a second source for Sabantuy, Oshituthi shomagongo and Surova, and a full text for the Kanak yam.
2. For the older pagan days, get Ronald Hutton's *The Stations of the Sun* and Philip Shaw's *Pagan Goddesses in the Early Germanic World* from a library. I had Hutton's own newspaper article and quotations from both, but neither book.
3. Print an age only where a source gives one. Many are marked "not found".
4. Reopen the pages marked *(extract)*.
5. **Refused me, and I left them:** the Smithsonian's African American museum, NPR, Icelandair, *Ahram Online*, *Church Times*, the Open University, sacred-texts. The University of Chicago's Roman pages, Bulgarian National Radio and *Georgia Today* didn't answer.
