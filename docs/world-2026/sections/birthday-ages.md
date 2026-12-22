# Birthdays and careful years around the world

> **Changed by Po's rule of 22 December 2026: nothing from the Abrahamic religions** (the words are in `docs/world-expansion.md`). The Catholic saints by date and the Orthodox weekdays are out. The rest stands.

Written 22 December 2026. Research only; nothing in the app has changed. It covers two pages: **Your birthday** (`#birthday`) and the ages half of **Clash year** (`#chong`). It follows the names and places chosen in [`fit.md`](fit.md): a sister part called "Your birth day in other traditions", and an ages list called "Ages to take care".

**How to read the evidence.** "Read" means I opened the page and read the words. "Search only" means I saw a search summary, and nothing here rests on it. Where a rule comes from another file in this folder, the link goes there. Examples marked *made up* were worked out by me; the others are printed in a source.

## The short version

| Entry | Whose | Needs | Verdict |
|---|---|---|---|
| **Part 1: birthdays** | | | |
| 1. Weekday animal and pagoda corner | Burma (Myanmar) | Weekday; morning or afternoon for Wednesday | **Ready** |
| 2. Buddha of the birth year | Japan, and Chinese Buddhists | Birth year | **Ready** |
| 3. Saint or feast on your date | Catholic | Date | **Ready**, if Po agrees |
| 4. What the week remembers | Orthodox | Weekday | **Ready**, if Po agrees |
| 5. Name of the day | Zoroastrian | Date | **Ready in another file**; Po hasn't chosen yet |
| 6. Birthstone | Europe and America | Month | **Ready**, with its true age |
| 7. Birth flower | Britain and America | Month | **Ready**, as a modern custom |
| 8. Flower of the month | China | Chinese lunar month | **Ready** |
| 9. Tree of the birth star | India | The Moon's star at birth | **Hold**: living custom, age unknown |
| 10. Saint of the day of the month | Ethiopia and Eritrea | Ethiopian date | **Hold**: good table, no birthday custom found |
| **Part 2: careful years** | | | |
| A. Your own animal year | Thai, Chinese, Tibetan, Kazakh, Kyrgyz | Birth date | **Ready**, as one card |
| B. The years of seven | Greek and Roman | Birth date | **Ready**, ages only |
| C. Solon's ten sevens | Greek | Birth date | **Ready**, and kind |
| D. Seven and every nine after | China, old medical book | Nothing | **Ready**, as one line |
| E. Ages with nine | Korea, Taiwan | Birth year | **Ready** |
| F. The three-year stretch | Vietnam, the same as Korea's | Birth year | **Ready** |
| G. Saturn and the birth Moon | India | Moon sign | In the app already; one link |
| H. Turning 60 | India, Japan, Korea | Birth date | **Ready**: a year to celebrate |
| I. Turning 50 | The Netherlands | Birth date | **Ready**: a year to celebrate |
| J. 77 years, 7 months and 7 days | Newar people of Nepal | Birth date | **Ready**: a day to celebrate |

Most of the Western material is about celebrating or marking time, and only the years of seven are "careful" ones. That is worth keeping: the page can give Thai readers happy ages as well as the ones to watch.

## Rules for both parts

- **Say "kept on your birthday" or "goes with your day".** Leave "guardian" for the Japanese Buddhas, whose own name says it (守り本尊), and for the Thai page.
- **One line a person can use** goes first. The art's own word and the age of the custom go under Details.
- **Nobody gets a bad birthday.** Every table below gives every reader something neutral or kind, or says plainly that the calendar has nothing on that date.
- No prayers to say as spells, no promise of health or money, and nothing to buy.
- Pictures: none of saints, Buddhas or God (Po's rule in `draw.ts`). Animals and flowers are fine.

**A person used in the examples below.** *Made up:* born Wednesday 15 August 1990 at 10:00. Horse year. "Today" is 22 December 2026, so this person is 36 and going on 37.

---

# Part 1. Your birth day in other traditions

## 1. Burma: your weekday animal and pagoda corner

| | |
|---|---|
| Names | English: weekday corner. Burmese: ဂြိုဟ်တိုင် (*gyo-daing*, "planet post"; the spelling is mine and needs a reader). Thai: มุมประจำวันเกิดแบบพม่า |
| Whose | Buddhists in Burma, and the Thais who visit Shwedagon |
| How old | Written down as a common custom in Shway Yoe's *The Burman*, 1882 |
| Fits | The sister part; the button `openPlace(go, 'shwedagon-pagoda')` already exists |

| Born on | Animal | Corner | Thai |
|---|---|---|---|
| Sunday | Garuda, the great bird (*galon*) | North-east | ครุฑ มุมตะวันออกเฉียงเหนือ |
| Monday | Tiger | East | เสือ มุมตะวันออก |
| Tuesday | Lion | South-east | สิงห์ มุมตะวันออกเฉียงใต้ |
| Wednesday until noon | Elephant with tusks | South | ช้างมีงา มุมใต้ |
| Wednesday from noon | Elephant without tusks | North-west | ช้างไม่มีงา มุมตะวันตกเฉียงเหนือ |
| Thursday | Rat | West | หนู มุมตะวันตก |
| Friday | Guinea pig | North | หนูตะเภา มุมเหนือ |
| Saturday | Naga, the great serpent | South-west | นาค มุมตะวันตกเฉียงใต้ |

Sources: the [Mahabote rules](../arts/mahabote/rules.md), from Shway Yoe pages 6 and 9; the eight animals again on [Shwedagon Pagoda, Wikipedia](https://en.wikipedia.org/wiki/Shwedagon_Pagoda), read, which says Thursday's is a mouse.

**One thing to do.** At Shwedagon, find the corner for your day, pour water over the Buddha image there and make a quiet wish. Walk clockwise.

**Two traps.** The Burmese Wednesday splits at **noon**. The Thai one splits at 18:00, so someone born on a Wednesday at 15:00 is "Wednesday daytime" in Thailand and "Wednesday afternoon" (Rahu's corner) in Burma. The Burmese card must not reuse `BirthDay` 8. And these eight animals are only the weekday signs: they are not the whole Mahabote art (J57).

*Made up:* our person was born on a Wednesday at 10:00, so the elephant with tusks, in the south. At 15:00 it would be the elephant without tusks, in the north-west. With no birth time, show both.

> **EN** In Burma your day is the elephant with tusks. At Shwedagon, people born on a Wednesday morning pour water over the Buddha image at the south corner.
>
> **TH** ที่พม่า คนเกิดวันพุธก่อนเที่ยงมีช้างมีงาเป็นสัตว์ประจำวัน ถ้าไปเจดีย์ชเวดากอง คนพม่าจะสรงน้ำพระที่มุมทิศใต้

## 2. Japan: the Buddha who looks after your birth year

| | |
|---|---|
| Names | 守り本尊 (*mamori honzon*). Chinese: 本命佛. Thai: พระประจำปีเกิดแบบญี่ปุ่น |
| Whose | Japanese Buddhists. Shared today by Chinese Buddhists in China, Taiwan, Hong Kong and Singapore |
| How old | The eight figures are drawn together in an Edo-period picture book of Buddhist images (諸宗仏像図彙, volume 4). They are **not in any sutra**, by the Chinese Wikipedia page |
| Fits | The sister part, beside the relic tower: same input, birth year |

| Animal of the birth year | Buddha or bodhisattva | In plain words | Thai |
|---|---|---|---|
| Rat | 千手観音 Thousand-armed Kannon | Compassion that reaches everyone | พระโพธิสัตว์กวนอิมพันมือ |
| Ox, Tiger | 虚空蔵菩薩 Kokūzō (Akashagarbha) | Wisdom as wide as the sky | พระอากาศครรภโพธิสัตว์ |
| Rabbit | 文殊菩薩 Monju (Manjushri) | Clear thinking | พระมัญชุศรีโพธิสัตว์ |
| Dragon, Snake | 普賢菩薩 Fugen (Samantabhadra) | Putting good into practice | พระสมันตภัทรโพธิสัตว์ |
| Horse | 勢至菩薩 Seishi (Mahasthamaprapta) | The strength that wisdom gives | พระมหาสถามปราปต์โพธิสัตว์ |
| Goat, Monkey | 大日如来 Dainichi (Vairocana) | Light on everything | พระไวโรจนพุทธะ |
| Rooster | 不動明王 Fudō (Acala) | Staying firm | พระอจละ (ฟุโดเมียวโอ) |
| Dog, Pig | 阿弥陀如来 Amida (Amitabha) | Endless light and life | พระอมิตาภพุทธะ |

Sources, all read: [University of the Ryukyus paper](https://u-ryukyu.repo.nii.ac.jp/record/2005145/files/No24p001.pdf) on the twelve-animal temples of Shuri, Okinawa (page 1 onward; gives all eight and the temples that hold them); [San-tatsu, updated 2023](https://san-tatsu.jp/articles/258349/) by a writer with a first-grade certificate in Buddhist images; [Japanese Wikipedia, 十三仏](https://ja.wikipedia.org/wiki/十三仏); [Chinese Wikipedia, 八大守护神](https://zh.wikipedia.org/wiki/八大守护神). All four agree on the table. "In plain words" is my summary of what each figure stands for and needs checking against a source before it ships.

**When the year changes.** No source says. Use the animal the Japan pages already use, and add: "Born in January or early February? Some people count you with the year before."

**Tibet is different.** The Chinese page says Tibetan Buddhists swap four of the eight. It gives no full table by animal, so there is no Tibetan card.

**One thing to do.** Visit a temple that holds that figure. In Shuri, people walk round the temples that together hold all twelve animals.

*Made up:* 1990 is a Horse year, so Seishi.

> **EN** In Japan, people born in a Horse year have Seishi, the bodhisattva of wisdom's strength. When you visit a temple there, look for his image and say hello.
>
> **TH** ที่ญี่ปุ่น คนปีมะเมียมีพระมหาสถามปราปต์โพธิสัตว์คอยดูแล ไปวัดญี่ปุ่นครั้งหน้า ลองมองหาท่านแล้วไหว้สักครั้ง

The same table is mentioned in [core/japanese.md](../core/japanese.md). Build it once, here.

## 3. Catholic countries: the saint or feast on your date

| | |
|---|---|
| Names | Saint of the day. Spanish: *el santo del día*, *santoral*. Thai: นักบุญประจำวันที่เกิด |
| Whose | Catholics. The birthday link is best recorded in Spain, Mexico, the Philippines and the rest of Spanish-speaking America |
| How old | Days for saints: since the early Church. This list: revised in 1969, last changed on 3 February 2026 |
| Fits | The sister part |

**Is it really about the birth date?** Yes. Families gave a child the name of the saint kept on the day of birth or baptism. The [Denver Public Library's family history page](https://history.denverlibrary.org/node/26160) (read) gives real cases: Luis Esteban, born on 26 December, St Stephen's day, and his father Juan Evangelista, born on 27 December, St John's. The [American Name Society](https://www.americannamesociety.org/what-is-this-name-day-tradition-in-spain/) (read) says the same of Spain and that the habit has faded. This is a different thing from a **name day**, which goes by first name and stays out of this page.

**The rule.** Look up the day and month in the Church's general calendar. A date can have one, two or three entries, or none.

**What the calendar can't do.** 201 dates have an entry in the table below and 2 November is kept for all the dead. The rest have none in the general calendar, although each country adds its own saints and the Church's longer book, the Roman Martyrology, covers every day. For an empty date say: "No saint is kept everywhere on your date. Many countries have their own." Don't fill it from the web.

| Month | Kept on these dates |
|---|---|
| January | **1** Solemnity of Mary, the Holy Mother of God; **2** Sts Basil the Great and Gregory Nazianzen; **3** The Most Holy Name of Jesus; **6** The Epiphany of the Lord; **7** St Raymond of Penyafort; **13** St Hilary; **17** St Anthony; **20** St Fabian / St Sebastian; **21** St Agnes; **22** St Vincent; **24** St Francis de Sales; **25** The Conversion of St Paul the Apostle; **26** Sts Timothy and Titus; **27** St Angela Merici; **28** St Thomas Aquinas; **31** St John Bosco |
| February | **2** The Presentation of the Lord; **3** St Blaise / St Ansgar; **5** St Agatha; **6** Sts Paul Miki and Companions; **8** St Jerome Emiliani / St Josephine Bakhita; **10** St Scholastica; **11** Our Lady of Lourdes; **14** Sts Cyril and Methodius; **17** The Seven Holy Founders of the Servite Order; **21** St Peter Damian; **22** The Chair of St Peter the Apostle; **23** St Polycarp; **27** St Gregory of Narek |
| March | **4** St Casimir; **7** Sts Perpetua and Felicity; **8** St John of God; **9** St Frances of Rome; **17** St Patrick; **18** St Cyril of Jerusalem; **19** St Joseph; **23** St Turibius of Mongrovejo; **25** The Annunciation of the Lord |
| April | **2** St Francis of Paola; **4** St Isidore; **5** St Vincent Ferrer; **7** St John Baptist de la Salle; **11** St Stanislaus; **13** St Martin I; **21** St Anselm; **23** St George / St Adalbert; **24** St Fidelis of Sigmaringen; **25** St Mark; **28** St Peter Chanel / St Louis Grignon de Montfort; **29** St Catherine of Siena; **30** St Pius V |
| May | **1** St Joseph the Worker; **2** St Athanasius; **3** Sts Philip and James, Apostles; **10** St John of Ávila; **12** Sts Nereus and Achilleus / St Pancras; **13** Our Lady of Fatima; **14** St Matthias, Apostle; **18** St John I; **20** St Bernardine of Siena; **21** St Christopher Magallanes and Companions; **22** St Rita of Cascia; **25** St Bede the Venerable / St Gregory VII / St Mary Magdalene de’ Pazzi; **26** St Philip Neri; **27** St Augustine of Canterbury; **29** St Paul VI; **31** The Visitation of the Blessed Virgin Mary |
| June | **1** St Justin; **2** Sts Marcellinus and Peter; **3** Sts Charles Lwanga and Companions; **5** St Boniface; **6** St Norbert; **9** St Ephrem; **11** St Barnabas, Apostle; **13** St Anthony of Padua; **19** St Romuald; **21** St Aloysius Gonzaga; **22** St Paulinus of Nola / Sts John Fisher and Thomas More; **24** The Nativity of St John the Baptist; **27** St Cyril of Alexandria; **28** St Irenaeus; **29** Sts Peter and Paul, Apostles; **30** The First Martyrs of the Holy Roman Church |
| July | **3** St Thomas, Apostle; **4** St Elizabeth of Portugal; **5** St Anthony Zaccaria; **6** St Maria Goretti; **9** St Augustine Zhao Rong and Companions; **11** St Benedict; **13** St Henry; **14** St Camillus de Lellis; **15** St Bonaventure; **16** Our Lady of Mount Carmel; **20** St Apollinaris; **21** St Lawrence of Brindisi; **22** St Mary Magdalene; **23** St Bridget; **24** St Sharbel Makhluf; **25** St James, Apostle; **26** Sts Joachim and Anne; **29** Sts Martha, Mary and Lazarus; **30** St Peter Chrysologus; **31** St Ignatius of Loyola |
| August | **1** St Alphonsus Liguori; **2** St Eusebius of Vercelli / St Peter Julian Eymard; **4** St Jean Vianney; **5** The Dedication of the Basilica of St Mary Major; **6** The Transfiguration of the Lord; **7** St Sixtus II and Companions / St Cajetan; **8** St Dominic; **9** St Teresa Benedicta of the Cross; **10** St Lawrence; **11** St Clare; **12** St Jane Frances de Chantal; **13** Sts Pontian and Hippolytus; **14** St Maximilian Kolbe; **15** The Assumption of the Blessed Virgin Mary; **16** St Stephen of Hungary; **19** St John Eudes; **20** St Bernard; **21** St Pius X; **22** The Queenship of the Blessed Virgin Mary; **23** St Rose of Lima; **24** St Bartholomew, Apostle; **25** St Louis / St Joseph Calasanz; **27** St Monica; **28** St Augustine of Hippo; **29** The Passion of St John the Baptist |
| September | **3** St Gregory the Great; **5** St Teresa of Calcutta; **8** The Nativity of the Blessed Virgin Mary; **9** St Peter Claver; **12** The Most Holy Name of Mary; **13** St John Chrysostom; **14** The Exaltation of the Holy Cross; **15** Our Lady of Sorrows; **16** Sts Cornelius and Cyprian; **17** St Robert Bellarmine / St Hildegard of Bingen; **19** St Januarius; **20** Sts Andrew Kim Tae-gon, Paul Chong Ha-sang, and Companions; **21** St Matthew, Apostle; **23** St Pius of Pietrelcina; **26** Sts Cosmas and Damian; **27** St Vincent de Paul; **28** St Wenceslaus / St Lawrence Ruiz and Companions; **29** Sts Michael, Gabriel and Raphael, Archangels; **30** St Jerome |
| October | **1** St Thérèse of the Child Jesus; **2** The Holy Guardian Angels; **4** St Francis of Assisi; **5** St Faustina Kowalska; **6** St Bruno; **7** Our Lady of the Rosary; **9** St Denis and Companions / St John Leonardi / St John Henry Newman; **11** St John XXIII; **14** St Callistus I; **15** St Teresa of Jesus; **16** St Hedwig / St Margaret Mary Alacoque; **17** St Ignatius of Antioch; **18** St Luke; **19** Sts John de Brébeuf, Isaac Jogues, and Companions / St Paul of the Cross; **22** St John Paul II; **23** St John of Capistrano; **24** St Anthony Mary Claret; **28** Sts Simon and Jude, Apostles |
| November | **1** All Saints; **3** St Martin de Porres; **4** St Charles Borromeo; **9** The Dedication of the Lateran Basilica; **10** St Leo the Great; **11** St Martin of Tours; **12** St Josaphat; **15** St Albert the Great; **16** St Margaret of Scotland / St Gertrude; **17** St Elizabeth of Hungary; **18** The Dedication of the Basilicas of Sts Peter and Paul, Apostles; **21** The Presentation of the Blessed Virgin Mary; **22** St Cecilia; **23** St Clement I / St Columban; **24** Sts Andrew Dung-Lac and Companions; **25** St Catherine of Alexandria; **30** St Andrew, Apostle |
| December | **3** St Francis Xavier; **4** St John Damascene; **6** St Nicholas; **7** St Ambrose; **8** The Immaculate Conception of the Blessed Virgin Mary; **9** St Juan Diego Cuauhtlatoatzin; **10** Our Lady of Loreto; **11** St Damasus I; **12** Our Lady of Guadalupe; **13** St Lucy; **14** St John of the Cross; **21** St Peter Canisius; **23** St John of Kanty; **25** The Nativity of the Lord (Christmas); **26** St Stephen, the First Martyr; **27** St John, Apostle; **28** The Holy Innocents; **29** St Thomas Becket; **31** St Sylvester I |

Taken by script from [General Roman Calendar, Wikipedia](https://en.wikipedia.org/wiki/General_Roman_Calendar) (read), which cites the Roman Missal of 2008 and each later decree. Titles are shortened. The 1969 letter that set the calendar is on the [Vatican site](https://www.vatican.va/content/paul-vi/en/motu_proprio/documents/hf_p-vi_motu-proprio_19690214_mysterii-paschalis.html) (read). Feasts that move with Easter are left out, because they have no fixed date. Before building, check the table once against a printed missal or a bishops' conference calendar. For 2 November write "a day for remembering everyone who has gone before us".

**One thing to do.** Look up who that person was. Many cards can say one true thing: St Francis of Assisi (4 October) is loved for his care for animals. Those lines still have to be written and sourced, about 220 of them, so the first version should show the name only.

**What not to do.** Don't say "your guardian", "protects you" or "pray to". Don't say what a saint gives. Don't show how a martyr died. St Nicholas and St Lucy already have festival customs; link to them if they are in Festivals.

*Made up:* 15 August is the Assumption of the Blessed Virgin Mary. 16 August would be St Stephen of Hungary, and 17 August has no entry.

> **EN** In Catholic countries your birthday, 15 August, is a feast of Mary. In Spain, Mexico and the Philippines, families often named a baby after the saint of the day.
>
> **TH** ในประเทศคาทอลิก วันที่ 15 สิงหาคมเป็นวันฉลองพระแม่มารีย์ สมัยก่อนที่สเปน เม็กซิโก และฟิลิปปินส์ หลายบ้านตั้งชื่อลูกตามนักบุญของวันที่เด็กเกิด

The Philippines rests on a news agency article that would not open for me (search only). Drop "and the Philippines" if nobody can open [it](https://www.pna.gov.ph/articles/1172073).

## 4. Orthodox countries: what your weekday remembers

| | |
|---|---|
| Names | The weekly cycle. Thai: แต่ละวันในสัปดาห์ของชาวคริสต์ออร์ทอดอกซ์ |
| Whose | Orthodox Christians: Greece, Russia, Serbia, Romania, Georgia and others |
| How old | In the church's service book of eight tones, credited to St John of Damascus, 8th century |
| Fits | The sister part, because it uses the weekday and so sits well beside the Thai Buddha images |

| Weekday | The church remembers | Thai |
|---|---|---|
| Sunday | The Resurrection | การกลับคืนพระชนม์ของพระเยซู |
| Monday | The angels | เหล่าทูตสวรรค์ |
| Tuesday | John the Baptist, and the prophets | นักบุญยอห์น ผู้ให้บัพติศมา และเหล่าผู้เผยพระวจนะ |
| Wednesday | The Cross, and Mary | ไม้กางเขน และพระแม่มารีย์ |
| Thursday | The Apostles, and St Nicholas | เหล่าอัครทูต และนักบุญนิโคลัส |
| Friday | The Cross, and Mary | ไม้กางเขน และพระแม่มารีย์ |
| Saturday | All the saints, and everyone who has died | นักบุญทุกองค์ และผู้ล่วงลับทุกคน |

Sources, both read: [Orthodox Church in America](https://www.oca.org/wonder/the-weekly-cycle) and an interview on [OrthoChristian](https://orthochristian.com/97364.html).

**Say what it is.** This is what the church remembers each week. I found no Orthodox custom that reads a person by the weekday of birth, and the card has to say so: "This is a calendar of prayer, and it says nothing about your character." If that leaves too little for a birthday page, move it to Festivals.

**This is the honest answer to "weekday angels".** The list people meet online (Michael for Sunday, Gabriel Monday, Samael Tuesday, Raphael Wednesday, Sachiel Thursday, Anael Friday, Cassiel Saturday) comes from the [*Heptameron*](http://www.esotericarchives.com/solomon/heptamer.htm) (read), a handbook for summoning spirits printed in 1559. It is not a birthday custom, and the editor notes a manuscript that gives Raphael for Sunday. **Leave it out.**

**By date.** Orthodox churches also keep saints on every date, and the [OCA publishes them](https://www.oca.org/saints/lives/2026/12/06) day by day. The nine great feasts with a fixed date are below. Some churches use the old calendar, which runs 13 days behind ours until 2100.

| Feast | New calendar | Old calendar churches |
|---|---|---|
| Birth of Mary | 8 September | 21 September |
| The Cross | 14 September | 27 September |
| Presentation of Mary | 21 November | 4 December |
| Christmas | 25 December | 7 January |
| Baptism of Christ | 6 January | 19 January |
| Presentation of Jesus | 2 February | 15 February |
| Annunciation | 25 March | 7 April |
| Transfiguration | 6 August | 19 August |
| Falling asleep of Mary | 15 August | 28 August |

Source: [Eastern Orthodox liturgical year](https://en.wikipedia.org/wiki/Eastern_Orthodox_liturgical_calendar), read.

> **EN** For Orthodox Christians, Wednesday is a day for remembering the Cross. It is part of a weekly calendar of prayer, and it says nothing about your character.
>
> **TH** ชาวคริสต์ออร์ทอดอกซ์ระลึกถึงไม้กางเขนในวันพุธ เรื่องนี้เป็นปฏิทินสวดมนต์ประจำสัปดาห์ของเขา ไม่ใช่คำทำนายนิสัยคนเกิดวันพุธ

## 5. Zoroastrian: the name of your day

Everything is in [persia-turkic.md](../gaps/persia-turkic.md): thirty names, what each stands for, the calendar rule and eight published test cases. Use only the name and its meaning. Drop the birth reading, as that file advises.

*Made up:* 15 August 1990 in the Fasli calendar is day 148 counting from 21 March, so day 28 of the fifth month: Zam, the earth. Suggested use: gardening.

Po hasn't yet said whether to go ahead without a Zoroastrian reader.

## 6. Birthstones, with their true age

| | |
|---|---|
| Names | Birthstone. Thai: อัญมณีประจำเดือนเกิด |
| Whose | Europe and America, now worldwide |
| How old | One stone per person: 16th-century Germany by one account, 18th-century Poland by another. **The list in shops: Kansas City, August 1912**, agreed by American jewellers |
| Fits | The sister part. `crystals.ts` and `nineGems.ts` already say which month a stone belongs to; this table should be the one source for both |

| Month | Older lists, 15th to 20th century | Jewellers' list, 1912 | American list, 2019 |
|---|---|---|---|
| January | Garnet | Garnet | Garnet |
| February | Amethyst, hyacinth, pearl | Amethyst | Amethyst |
| March | Bloodstone, jasper | Bloodstone, aquamarine | Aquamarine, bloodstone |
| April | Diamond, sapphire | Diamond | Diamond |
| May | Emerald, agate | Emerald | Emerald |
| June | Cat's eye, turquoise, agate | Pearl, moonstone | Pearl, moonstone, alexandrite |
| July | Turquoise, onyx | Ruby | Ruby |
| August | Sardonyx, carnelian, moonstone, topaz | Sardonyx, peridot | Peridot, spinel, sardonyx |
| September | Chrysolite | Sapphire | Sapphire |
| October | Opal, aquamarine | Opal, tourmaline | Opal, tourmaline |
| November | Topaz, pearl | Topaz | Topaz, citrine |
| December | Bloodstone, ruby | Turquoise, lapis lazuli | Turquoise, zircon, tanzanite |

Source: [Birthstone, Wikipedia](https://en.wikipedia.org/wiki/Birthstone) (read), which takes the old lists and 1912 from G. F. Kunz, *The Curious Lore of Precious Stones*, 1913, pages 315 to 320. The scan of Kunz refused me. Japan added ten stones in 2021, so a Japanese list differs.

**The longer story, under Details.** In the 1st century the historian Josephus linked the twelve stones on the high priest's breastplate with the twelve months and the zodiac. Later Christians kept twelve stones and wore one each month. Neither is the shop list: one writer calls that "nothing but a piece of unfounded salesmanship".

**Weekday stones** (Sunday topaz and diamond, Monday pearl and crystal, and so on) are on the same page from Kunz. Leave them out: the Thai list of weekday stones is in the app and differs, and a second one would only confuse.

> **EN** August's stones are peridot, spinel and sardonyx. American jewellers agreed the list in 1912 and have added to it since. A picture of one is as good as buying one.
>
> **TH** อัญมณีของคนเกิดเดือนสิงหาคมคือเพอริดอต สปิเนล และซาร์โดนิกซ์ รายชื่อนี้ร้านเพชรพลอยในอเมริกาตกลงกันเมื่อ ค.ศ. 1912 แล้วเพิ่มมาเรื่อยๆ ไม่ต้องซื้อก็ได้ รู้ไว้เล่าให้เพื่อนฟังสนุกๆ

## 7. Birth flowers, Britain and America

| Month | Flowers | Thai |
|---|---|---|
| January | Carnation, snowdrop | คาร์เนชัน สโนว์ดรอป |
| February | Violet, primrose | ไวโอเล็ต พริมโรส |
| March | Daffodil | แดฟโฟดิล |
| April | Sweet pea, daisy | สวีตพี เดซี |
| May | Lily of the valley, hawthorn | ลิลลีออฟเดอะแวลลีย์ ฮอว์ธอร์น |
| June | Rose, honeysuckle | กุหลาบ สายน้ำผึ้ง |
| July | Larkspur, water lily | ลาร์กสเปอร์ บัวสาย |
| August | Gladiolus, poppy | แกลดิโอลัส ป๊อปปี |
| September | Aster, morning glory | แอสเตอร์ มอร์นิงกลอรี |
| October | Marigold, cosmos | ดาวเรือง คอสมอส |
| November | Chrysanthemum | เบญจมาศ |
| December | Holly, narcissus | ฮอลลี นาร์ซิสซัส |

Source: [The Old Farmer's Almanac](https://www.almanac.com/content/birth-month-flowers-and-their-meanings), read. It says other lists add iris in February and peony in April.

**True age: modern, and nobody knows whose.** The *meanings* of flowers come from printed "language of flowers" books, the first in France in 1819 ([Wikipedia](https://en.wikipedia.org/wiki/Birth_flower), read). No page I opened names the person or year behind the monthly list. Say "a modern custom" and leave out claims about ancient Rome.

**A note for Thai and Chinese readers.** Chrysanthemums are funeral flowers in some countries (general knowledge, not checked here), so the November card shouldn't say "send some".

**Japan** has a flower for every *day* of the year. It spread through NHK's late-night radio show, and NHK has never said how the flowers were chosen ([Japanese Wikipedia](https://ja.wikipedia.org/wiki/誕生花), read). One line is enough, with no table: other lists disagree and the radio list belongs to NHK.

> **EN** August's flowers are the gladiolus and the poppy. It's a modern custom, handy when you don't know what to put in a birthday bunch.
>
> **TH** ดอกไม้ของคนเกิดเดือนสิงหาคมคือแกลดิโอลัสกับป๊อปปี เป็นธรรมเนียมสมัยใหม่ เอาไว้ใช้ตอนคิดไม่ออกว่าจะให้ดอกอะไรวันเกิดเพื่อน

## 8. China: the flower of your lunar month

| Lunar month | Flower | Thai |
|---|---|---|
| 1 | 梅花 Plum blossom | ดอกบ๊วย |
| 2 | 杏花 Apricot blossom | ดอกแอปริคอต |
| 3 | 桃花 Peach blossom | ดอกท้อ |
| 4 | 牡丹 Peony | ดอกโบตั๋น |
| 5 | 石榴 Pomegranate flower | ดอกทับทิม |
| 6 | 荷花 Lotus | ดอกบัวหลวง |
| 7 | 蜀葵 Hollyhock (or 玉簪 plantain lily) | ดอกฮอลลีฮ็อก |
| 8 | 桂花 Osmanthus | ดอกหอมหมื่นลี้ |
| 9 | 菊花 Chrysanthemum | ดอกเบญจมาศ |
| 10 | 木芙蓉 Cotton rose | ดอกพุดตาน |
| 11 | 山茶 Camellia | ดอกคามีเลีย |
| 12 | 水仙 Narcissus | ดอกจุ๋ยเซียน |

| | |
|---|---|
| Names | 十二花神, the twelve flower spirits. Thai: ดอกไม้ประจำเดือนจีน |
| How old | At least 1796, when the poet Qu Bing (屈秉) invited twelve women poets to a flower festival and each played one month's flower. Older than the Western list as far as either can be dated |
| Source | [十二花仙, Chinese Wikipedia](https://zh.wikipedia.org/wiki/十二花仙), read. It shows several versions; the table is the one it calls common. Versions differ most in months 2, 3, 7 and 12 |

The custom is about the **month**. It was not a birthday reading, so say "the flower of the month you were born in". For a leap month use the month it repeats. Leave out the names of the women, since some of them died sadly.

*Made up:* 15 August 1990 is day 25 of lunar month 6: the lotus.

> **EN** You were born in China's lotus month. Poets there gave each lunar month a flower of its own.
>
> **TH** คุณเกิดในเดือนดอกบัวตามปฏิทินจีน กวีจีนให้ดอกไม้ประจำเดือนไว้เดือนละดอก

## 9. India: the tree of your birth star (hold)

This is the one birth-tree custom I found that people really keep. A grove of 27 trees stands at the Sringeri monastery in Karnataka, and a college in Kerala planted another beside its botanic garden so that people can care for the tree of their birth star. **The Celtic tree zodiac is a modern invention and stays out.**

It waits for two reasons. No page I opened names an old text that gives the list, so its age is unknown. And the two lists I read agree on 17 stars out of 27.

| Star | Tree, by the Kerala college | Same at Sringeri? |
|---|---|---|
| 1 Ashwini | Strychnine tree (*Strychnos nux-vomica*) | Yes |
| 2 Bharani | Indian gooseberry (*Phyllanthus emblica*) | Yes |
| 3 Krittika | Cluster fig (*Ficus racemosa*) | Yes |
| 4 Rohini | Jamun (*Syzygium cumini*) | Yes |
| 5 Mrigashira | Cutch tree (*Acacia chundra*) | Nearly: *Acacia catechu* or ebony |
| 6 Ardra | Gamhar (*Gmelina arborea*) | No: several others |
| 7 Punarvasu | Bamboo | Yes |
| 8 Pushya | Bodhi tree (*Ficus religiosa*) | Yes |
| 9 Ashlesha | Ironwood (*Mesua ferrea*) | Yes, or *Calophyllum* |
| 10 Magha | Banyan (*Ficus benghalensis*) | Yes |
| 11 Purva Phalguni | Flame of the forest (*Butea monosperma*) | Yes |
| 12 Uttara Phalguni | A fig (*Ficus microcarpa*) | No: another fig, or oleander |
| 13 Hasta | Hog plum (*Spondias pinnata*) | Yes, or neem or jasmine |
| 14 Chitra | Bael (*Aegle marmelos*) | Yes |
| 15 Swati | Arjuna (*Terminalia arjuna*) | Yes, or *Lagerstroemia* |
| 16 Vishakha | Mountain sweet thorn (*Flacourtia montana*) | No: wood apple |
| 17 Anuradha | Bullet wood (*Mimusops elengi*) | Yes, or ironwood |
| 18 Jyeshtha | *Symplocos cochinchinensis* | No |
| 19 Mula | White dammar (*Vateria indica*) | No: sal and others |
| 20 Purva Ashadha | *Barringtonia racemosa* | No |
| 21 Uttara Ashadha | Jackfruit | Yes |
| 22 Shravana | Crown flower (*Calotropis gigantea*) | Yes |
| 23 Dhanishta | Khejri (*Prosopis cineraria*) | Yes, or drumstick tree |
| 24 Shatabhisha | Kadamba (*Neolamarckia cadamba*) | Yes |
| 25 Purva Bhadrapada | Mango | No |
| 26 Uttara Bhadrapada | Neem | No: talipot palm |
| 27 Revati | Mahua (*Madhuca*) | Yes, another species |

Sources, read: [Fatima Mata National College](https://fmnc.ac.in/wp-content/uploads/2020/04/7.2.1-Janma-Nakshathra-Vanam-Birth-Star-Grrove.pdf); [Nakshatravana, Wikipedia](https://en.wikipedia.org/wiki/Nakshatravana). If it is ever built, keep to the 17 plus mahua, name the plants only and give no health uses: the strychnine tree is poisonous and crown flower sap can hurt the eyes (general knowledge, not checked here).

## 10. Ethiopia: the saint of your day of the month (hold)

The Ethiopian Orthodox Church gives **every day of the month** to a saint or feast, and the same thirty come round each month. It would give the page something from Africa, and the calendar sum is easy. It waits because I found no custom that ties it to a person's birthday, and because the two full lists are a flagged Wikipedia table and a small parish-style site.

| Day | Kept for | Day | Kept for | Day | Kept for |
|---|---|---|---|---|---|
| 1 | Birth of Mary (Lideta) | 11 | Anne and Joachim | 21 | Mary |
| 2 | Thaddeus | 12 | Michael | 22 | Uriel |
| 3 | Mary in the Temple (Ba'eta) | 13 | Raphael; God the Father | 23 | George |
| 4 | John, son of thunder | 14 | Abuna Aregawi | 24 | Tekle Haymanot |
| 5 | Peter and Paul; Gebre Menfes Kiddus | 15 | Kirkos and his mother | 25 | Merkorios |
| 6 | Mary at Qusquam, or Arsema | 16 | Covenant of Mercy (Kidane Mihret) | 26 | Joseph and Habte Mariam, or Thomas the Apostle |
| 7 | The Trinity | 17 | Stephen; Abba Gerima | 27 | The Saviour (Medhane Alem) |
| 8 | Kiros; Abba Banuda | 18 | Ewostatewos | 28 | Emmanuel |
| 9 | Thomas (not the Apostle) | 19 | Gabriel | 29 | God the Son (Bale Wold) |
| 10 | The Cross | 20 | Hnstata | 30 | Zena Markos, or Mark the Evangelist |

Read: [list 1, Wikipedia](https://en.wikipedia.org/wiki/Calendar_of_saints_(Orthodox_Tewahedo)); [list 2](https://sites.google.com/view/eotcpathway/home/saint-days); and [Boundless Ethiopia](https://boundlessethiopia.com/about-ethiopia/festivals-and-celebrations/other-christian-celebrations/), which confirms days 1, 3, 5, 12, 14, 16, 19 and 21. The two lists differ on days 6, 26 and 30, and list 1 adds or drops a second saint on several others.

**Calendar.** JavaScript has it: `new Intl.DateTimeFormat('en-u-ca-ethiopic')`. Three published dates match: Ter 21 is 29 January (30 January in a leap year), Tahsas 19 is 28 December, and Tikimt 14 is 24 October. The five or six days at the end of the year have no entry. *Made up:* 15 August 1990 is Nehase 9, Thomas.

## Left out of part 1

| What | Why |
|---|---|
| Sri Lanka | No birthday guardian found that differs from the Indian birth star. Searched; nothing opened |
| Cambodia, Laos | No Khmer source for a Buddha image by birthday was found, only colours of dress by weekday, and the page with that list refused me. Laos wasn't researched on its own |
| Mongolian Buddha for each birth animal | Searched in Mongolian; no page gave the pairs |
| 72 angels, one for every five days | No sourced old birthday custom found; not researched further |
| Weekday angels | From a book of spirit-summoning; see entry 4 |
| Talmud, Akan and nursery-rhyme weekdays | Covered in [babylon-talmud-aztec-hawaii.md](../gaps/babylon-talmud-aztec-hawaii.md), [africa.md](../africa.md) and [europe.md](../europe.md) |
| Maya, Java, Bali | They are full arts with their own folders |
| Orixás, totems, spirit animals, Celtic and Slavic zodiacs | As asked, and as the culture check says |

---

# Part 2. Ages to take care, and ages to celebrate

## How the counting differs

Three ways of counting cover almost everything. The page should say which one it uses each time.

| Way | Plain words | Our person on 22 December 2026 |
|---|---|---|
| **Going on** (ย่าง) | The year that ends on your next birthday | Going on 37, from 15 August 2026 to 14 August 2027 |
| **Counted age** (数え年, 虛歲, tuổi mụ) | One at birth, one more at each New Year | 37 for all of 2026 |
| **Birthday age** | What Westerners write on a form | 36 |

Counted age changes at 1 January in modern Japan, and at lunar New Year for Chinese and Vietnamese. Going on 37 and counted 37 are **the same number for different months**, so never merge their dates.

## A. Your own animal comes round

One idea, shared by neighbours from Thailand to Kazakhstan: every twelve years you are back in the animal year you were born in, and you go gently.

| Who | Name | Ages | Counted how | What people do |
|---|---|---|---|---|
| Thai | เบญจเพส and its later ages | 13, 25, 37, 49, 61 | Going on | Already in the app |
| Chinese | 本命年 *běnmìngnián* | 12, 24, 36, 48, 60, 72, 84, 96 | The birthday that falls in the year (13, 25, 37... in counted age) | Wear something red, best as a present from someone else. Visit the god of the year at a temple |
| Tibetan | ལོ་སྐག *lo-kak* | 13, 25, 37, 49, 61, 73 | Counted age | Prepare more, and rest more |
| Kazakh | мүшел жас *mushel zhas* | 13, 25, 37, 49, 61, 73, 85, 97 | 13 because the months in the womb count | Give away a favourite piece of clothing, give to charity, put off long hard trips |
| Kyrgyz | мүчөл *müchöl* | The same | The same | The same idea |

**They agree exactly.** Add 1 to a multiple of 12 and you have the Thai, Tibetan and Kazakh list. The Chinese give the birthday age, one less, for the same year. Don't say who took it from whom.

**Rule for the builder.** Own-animal year = the birth year plus 12, 24, 36 and so on, starting at Chinese New Year or Losar. Kazakh and Kyrgyz ages are shown **without dates**, because sources start the year at the birthday, at 22 March, or at the New Year after the birthday.

**Worked examples.**

- *Made up:* born 15 August 1990, Horse. Chinese own-animal year: 17 February 2026 to 5 February 2027. Thai "going on 37": 15 August 2026 to 14 August 2027. They overlap for under six months, so show each with its own dates, on one card.
- *Published:* an edict in the eleventh lunar month of 1660 said the coming ox year, 1661, was the own-animal year of the Qing empress dowager Xiaozhuang, who was born in the ox year 1613. She was 49 in counted age ([The Paper](https://m.thepaper.cn/newsDetail_forward_1374611), read). To mark it, sentences were made lighter for prisoners, which is a lovely line for the card.

**How old.** In Tang and Song China the words meant only the return of the full sixty-year sign, at 61. The twelve-year sense was rare before the Qing, though the Liao court had a "rebirth" rite every twelve years (same article). So "ancient" is right for the idea at 61, and "a few hundred years" for the red belt.

**Don't warn twice.** The clash-year half already tells a person when the year has their own animal (ปีคัก). If that is showing, this card says: "This is the same year as ปีคัก above."

**Mongolia** has the same idea (жил орох), but I found no opened page with the rule, so it is named nowhere on the card.

Sources: [China Daily](https://language.chinadaily.com.cn/a/202401/02/WS6593d660a3105f21a507a2d0.html), read, for the Chinese ages and customs; [Tibetan rules, section 7](../arts/tibetan/rules.md); [e-history.kz](https://e-history.kz/en/news/show/8501), read, for the eight Kazakh ages; the source check [AG-01](../gaps/charms-signs-dreams.md).

> **EN** This is your own animal's year, a year to go gently. In China people wear something red that a friend gave them. In Kazakhstan they give away a favourite piece of clothing.
>
> **TH** ปีนี้วนมาตรงกับปีนักษัตรของคุณ เป็นปีที่ค่อยๆ ไปก็ได้ คนจีนจะใส่ของสีแดงที่คนอื่นซื้อให้ ส่วนคนคาซัคจะยกเสื้อผ้าตัวโปรดให้คนอื่น

## B. Greece and Rome: the years of seven

| | |
|---|---|
| Names | Climacteric years. Latin *annus climactericus*. Thai: ปีที่เจ็ดแบบกรีกและโรมัน |
| Rule | Every 7th year: 7, 14, 21, 28, 35, 42, 49, 56, **63**, 70, 77, 84. The 63rd (7 × 9) counted most. Rivals: 49 (7 × 7) and 81 (9 × 9) |
| Counted | The 63rd *year*, so going on 63: from the 62nd birthday to the day before the 63rd |
| How old | Gellius, 2nd century AD; Censorinus, AD 238 |

**Published example.** In AD 1 the emperor Augustus, born in 63 BC, wrote to his grandson that he was glad to have come through his 63rd year. The Romans called that birthday his 64th, because they counted the day of birth.

*Made up:* our person's next one is the 42nd year, from 15 August 2031 to 14 August 2032. The source check advises showing **ages only**, so leave the dates out of the first version.

**What people did.** They wrote to each other and were glad when it was over. Nothing else is recorded in what I read, so the card suggests the same: write to someone you love.

**The Dutch, British and others** kept the learned word into the 18th century; an English encyclopaedia of 1728 still explains it ([Wikipedia](https://en.wikipedia.org/wiki/Climacteric_year), read). I looked for a separate Dutch rule. Search results mention seven-year *trapjaren*, but no page could be opened, so no Dutch careful age is given.

Sources: the source check [AG-02](../gaps/charms-signs-dreams.md), which opened Gellius and Censorinus.

> **EN** Roman writers watched every seventh year, and the 63rd most of all. Augustus wrote to his grandson, delighted, once his was behind him. A good year for writing to people you love.
>
> **TH** นักเขียนโรมันให้ความสำคัญกับทุกปีที่เจ็ดของชีวิต โดยเฉพาะปีที่ 63 จักรพรรดิออกัสตัสเขียนจดหมายไปหาหลานด้วยความดีใจตอนผ่านปีนั้นมาได้ ใครถึงปีนี้ ลองเขียนถึงคนที่คุณรักดูบ้าง

## C. Greece: Solon's ten sevens

Solon was a lawgiver and poet in Athens around 600 BC. His poem divides a life into ten parts of seven years, and it has hardly an unkind word in it. This is the best Western match for the idea of ages, because it tells everyone what their present seven years are **for**.

| Part | Birthday age | Solon, shortened from the Yonge translation | Suggested line |
|---|---|---|---|
| 1 | 0 to 6 | The first teeth come and go | Growing |
| 2 | 7 to 13 | The first signs of growing up | Growing up |
| 3 | 14 to 20 | The body and face change | Becoming yourself |
| 4 | 21 to 27 | Strength at its best | Your strongest years. Use them |
| 5 | 28 to 34 | Time to think of marriage | Thinking about home and family, if you want one |
| 6 | 35 to 41 | A clear mind that keeps away from folly | Good judgement arrives |
| 7 | 42 to 48 | Sense, with ready wit and good speech | Your best years for thinking and speaking |
| 8 | 49 to 55 | The same, at full height | Still the best years for thinking and speaking |
| 9 | 56 to 62 | Milder, and still able | Gentler, and still capable |
| 10 | 63 to 69 | *The poem closes with death. Leave out* | Seventy was a full life to Solon. Today, start again at one |

**Rule:** part = whole years of age ÷ 7, rounded down, plus 1. From 70, say "You have finished Solon's ten sevens. Anything after this is a bonus."

*Made up:* 36 ÷ 7 = 5, plus 1: part 6, "good judgement arrives", until 15 August 2032.

Source: Philo of Alexandria, *On the Creation*, 103 to 105, who quotes the poem ([Yonge's translation](https://www.earlychristianwritings.com/yonge/book1.html), read). The poem speaks of men; the suggested lines work for anyone. Don't print the verse about marriage as an age limit.

> **EN** Solon of Athens gave life ten parts of seven years. You are in the sixth, when he said good judgement arrives.
>
> **TH** โซลอน กวีและนักกฎหมายชาวเอเธนส์ แบ่งชีวิตเป็นสิบช่วง ช่วงละเจ็ดปี ตอนนี้คุณอยู่ช่วงที่หก ซึ่งเขาบอกว่าเป็นวัยที่มองอะไรได้ขาดขึ้น

## D. China: seven, then every nine years

The *Yellow Emperor's Inner Classic* (黃帝內經, *Lingshu* 64) lists the ages "one should add nine to, from seven": **7, 16, 25, 34, 43, 52, 61**. It tells people to take care of themselves then ([Wikisource](https://zh.wikisource.org/wiki/黃帝內經/靈樞第九卷), read).

It has 25 and 61 in it, the two ages that Thais and Japanese care about most, and the Japanese page on 厄年 points to it. That makes it a good line under Details: "An old Chinese medical book already lists 25 and 61." Don't build a card. The passage is about illness, it comes in a discussion of people whose build and colouring don't match, and it doesn't say how the age is counted. The reading of the Chinese is mine.

## E. Korea and Taiwan: ages with nine in them

| | Korea, 아홉수 *ahopsu* | Taiwan, 逢九 *féng jiǔ* |
|---|---|---|
| Ages | 9, 19, 29, 39, 49, 59... | "Open nines" 明九: 9, 19, 29, 39... "Hidden nines" 暗九: 9, 18, 27, 36, 45, 54, 63, 72, 81 |
| Counted | Counted age in the past; many now use the birthday age. Ask, or show both | Counted age |
| What people do | Put off a wedding or moving house | Keep the birthday quiet: a simple meal at home, a gift to charity, giving blood. Wear something red from an older relative |
| How old | Unknown. A fortune teller told the newspaper that no old text says so | Popular custom; source from 2026 |

**Published examples** (Taiwan, 2026): born 1988, counted 39, an open nine; born 1991, counted 36, a hidden nine; born 1978, counted 49; born 1964, counted 63.

*Made up:* our person was in a hidden nine in 2025 (36) and has an open nine in 2028 (39).

**Go easy with these.** Both Taiwanese lists together mark about two years in every ten, and a reader could end up worried most of the time. Show the Korean one as a card and the Taiwanese one under Details. Leave out the story about the King of Hell.

Sources, read: [Korea JoongAng Daily](https://www.koreajoongangdaily.com/korea/99-problems-and-this-number-is-one-why-koreans-are-wary-of-ages-that-end-in-9/12922210); [Early Health, Taiwan](https://edh.tw/lohas/article/31370). The second also mentions a 2014 study that found people think harder about their lives at 29, 39 and 49; I didn't open the study.

> **EN** Koreans call 29, 39 and 49 "nine ages": the last step before a new ten. Finish what you started, and let the big changes wait if you'd like to.
>
> **TH** คนเกาหลีเรียกอายุที่ลงท้ายด้วยเก้า เช่น 29 39 49 ว่า "อาฮบซู" เป็นปีสุดท้ายก่อนขึ้นเลขใหม่ เก็บงานที่ค้างให้เสร็จ เรื่องใหญ่จะรอไว้ก่อนก็ได้

## F. Vietnam: the three-year stretch

**Tam Tai** (三災, "three troubles") is the same rule as Korea's 삼재, which the app already uses in the Korean art and [core/korean.md](../core/korean.md) turns into a card. Build one table and give it two names. `fit.md` puts the Korean one in the clash half of the page, because it goes by animal; the Vietnamese name belongs beside it.

| Born in the year of | First year | Second | Third | Next |
|---|---|---|---|---|
| Rat, Dragon, Monkey | Tiger | Rabbit (Cat in Vietnam) | Dragon | 2034 to 2036 |
| Rabbit (Cat), Goat, Pig | Snake | Horse | Goat | **2025 to 2027** |
| Tiger, Horse, Dog | Monkey | Rooster | Dog | 2028 to 2030 |
| Ox (Buffalo), Snake, Rooster | Pig | Rat | Ox | 2031 to 2033 |

**How it is counted.** By birth-year animal only. The year starts at lunar New Year (Tết), so 2026's began on 17 February. The Korean art in the app starts its year at 입춘, about 4 February; keep each to its own.

**What people do.** The Vietnamese page says not to start something very big in the first year, not to stop halfway in the second, and not to close something important in the third. That is easy to say kindly: start small, keep going, finish slowly. Koreans pinned up a picture of a three-headed hawk at New Year.

**Published examples.** The Korean royal records have a palace shaman telling Lady Jang, born in the pig year 1659, that her three years began in the snake year 1701 ([Sillok Wiki](https://dh.aks.ac.kr/sillokwiki/index.php/삼재(三災)), read). A Vietnamese page for 2023, a Cat year, names Monkey, Rat and Dragon ([HoaTieu](https://hoatieu.vn/tai-lieu/tam-tai-la-gi-204763), read). Both fit the table. *Made up:* a Horse, like our person, has 2028 to 2030.

**Korean and Vietnamese disagree on which year is heaviest** (the encyclopaedia says the first, the Vietnamese page the second). Say nothing about it. The Vietnamese page also adds each Dragon, Dog, Ox and Goat's own year; every one of those is already the third year in the table.

Second source for the table: [삼재, Encyclopedia of Korean Culture](https://encykorea.aks.ac.kr/Article/E0026787), read.

**Left out from Vietnam**

- **Kim Lâu.** The rule is exact (counted age divided by 9, remainder 1, 3, 6 or 8), but it is used to tell women not to marry that year and says who in the family will suffer. It breaks the "don't marry" rule.
- **49 and 53.** A real saying ("49 isn't over and 53 is here"), and every page I opened explains it by death. At most, one line that says Vietnamese people take care of themselves at 49 and 53.

> **EN** For people born in Horse, Tiger and Dog years, 2028 to 2030 is a stretch to take gently. Start small, keep going, finish slowly.
>
> **TH** ช่วงปี 2571 ถึง 2573 คนปีมะเมีย ปีขาล และปีจอค่อยๆ ไปก็ได้ ปีแรกเริ่มจากเรื่องเล็กๆ ปีที่สองทำต่อไปเรื่อยๆ ปีที่สามค่อยเก็บงานให้จบ

## G. India: Saturn and the birth Moon (Sade Sati)

Already worked out in the Vedic art and shown in Year ahead, so this page needs only a link.

- **Rule.** Saturn passes through the sign before your Moon sign, the Moon sign itself, and the one after. About two and a half years each, seven and a half in all, coming back about every 30 years. It isn't tied to an age.
- **Example** (*made up*, my own sum with the `astronomy-engine` library and the Lahiri zodiac): Moon in Aquarius. Saturn enters Capricorn on 25 January 2020 and leaves Pisces on 3 June 2027. It steps back into Pisces from 21 October 2027 to 24 February 2028. The next round starts in March 2049. The date of 3 June 2027 agrees with [core/vedic.md](../core/vedic.md). Others give dates a day or two apart.
- **What people do.** Not researched here.

> **EN** Indian astrologers also mark seven and a half slower years, by Saturn and your birth Moon. See yours in Year ahead.
>
> **TH** โหรอินเดียดูช่วงที่ควรค่อยๆ ไปจากดาวเสาร์กับดวงจันทร์ตอนเกิด ยาวเจ็ดปีครึ่ง ดูช่วงของคุณได้ในหน้าดวงปีนี้และปีหน้า

## H. Turning 60: the circle closes

Three peoples say the same thing. After sixty years the year has the same name as the one you were born in, so you begin again.

| Who | Name | When | What people do |
|---|---|---|---|
| Japan | 還暦 *kanreki* | Counted 61; most now use the 60th birthday | Give something red, such as a cap or waistcoat, as babies once wore |
| Korea | 환갑 *hwangap* | The 60th birthday, counted 61 | A family feast. Grown children once dressed as little ones and played for their parents |
| India (Hindu) | षष्ट्यब्दपूर्ति *shashtiabdapurti* | On completing 60 years, in the birth month and on the day of the birth star | The children hold it for their parents. The couple often marry each other again |

**The 61 of the careful lists is the same year.** Thai going on 61, Tibetan and Kazakh 61, Japanese 厄年 61 and the old Chinese 61 all fall where Japan, Korea and India throw a party. So the page can say: "Some mark this year with care and others with a party. You can do both."

*Made up:* our person turns 60 on 15 August 2050. In counted age that whole year is 61.

India also marks 70, 78 or 80, a thousand full moons and 100. Sources differ on the ages, and the Sanskrit names of the 60th and 70th rites have to do with death, so give 60 only. The rite itself is a priest's work: describe it and offer no steps.

Sources, read: [還暦](https://ja.wikipedia.org/wiki/還暦) and [환갑](https://ko.wikipedia.org/wiki/환갑), Wikipedia; [Shashthipurti, Wikipedia](https://en.wikipedia.org/wiki/Shashthipurti); [a talk by G. Murthy, 1997](https://lists.advaita-vedanta.org/archives/advaita-l/1997-August/006793.html); [Telugu Traditions](https://telugutraditions.com/?p=1877).

> **EN** At 60 the year has the same name as the one you were born in. Japan gives you something red, Korea cooks a feast, and in India your children may ask you to marry each other again.
>
> **TH** ครบ 60 ปี ชื่อปีจะวนกลับมาตรงกับปีที่คุณเกิด คนญี่ปุ่นให้ของสีแดง คนเกาหลีเลี้ยงใหญ่ทั้งบ้าน ส่วนที่อินเดีย ลูกๆ จะจัดงานให้พ่อแม่แต่งงานกันอีกรอบ

## I. The Netherlands: seeing Abraham or Sarah at 50

A Dutch man who turns 50 "has seen Abraham", and a woman "has seen Sarah". A life-size doll goes up outside the house, or a cake or bread is baked in the shape of one. The words probably come from John 8:57, "You are not yet fifty years old, and you have seen Abraham?" The dolls were called an old custom in Brabant in 1951, and Queen Juliana was given one of bread in 1959 ([Dutch Wikipedia](https://nl.wikipedia.org/wiki/Abraham_zien), read).

**Rule:** the 50th birthday. *Made up:* 15 August 2040.

> **EN** Turning 50 in the Netherlands? Expect a life-size Abraham or Sarah outside your door in the morning.
>
> **TH** ถ้าอายุครบ 50 ที่เนเธอร์แลนด์ ตื่นเช้ามาอาจเจอหุ่นอับราฮัมหรือซาราห์ตัวเท่าคนยืนอยู่หน้าบ้าน

## J. Nepal: 77 years, 7 months and 7 days

The Newar people of the Kathmandu valley hold *janko* for their elders. The family pulls them through the streets in a decorated chariot, and from that day they give blessings as holy elders.

| Stage | Age |
|---|---|
| 1st, *bhimaratha* | 77 years, 7 months, 7 days |
| 2nd, *chandraratha* | A thousand full moons. Sources give between 81 and 84 years, or 83 years, 4 months and 4 days |
| 3rd, *devaratha* | 88 years, 8 months, 8 days |
| 4th, *divyaratha* | 99 years, 9 months, 9 days |
| 5th, *mahadivyaratha* | 110 years, 10 months, 10 days |

*Made up:* someone born on 10 March 1950 reaches the first on 17 October 2027 and the third on 18 November 2038. Say "around", because families go by the lunar calendar. Leave out a date for the second.

Sources, read: [Rubin Museum of Himalayan Art](https://rubinmuseum.org/celebrating-77-years-7-months-and-7-days/); [Yentra](https://yentra.com/resources/janku-celebration-age-in-newar-community.29/).

> **EN** Do you have a grandparent who is 77? In Kathmandu they would soon ride through the streets in a chariot. Ask them how they'd like to celebrate.
>
> **TH** ที่บ้านมีคุณปู่คุณย่าคุณตาคุณยายอายุ 77 ไหม คนเนวาร์ในหุบเขากาฐมาณฑุจะให้ท่านนั่งรถประดับดอกไม้แห่ไปรอบเมืองตอนอายุ 77 ปี 7 เดือน 7 วัน ลองถามท่านดูว่าอยากฉลองแบบไหน

## Where the rules agree

| Age | Who has it | Same reason? |
|---|---|---|
| **25** | Thai; Tibetan; Kazakh and Kyrgyz; Chinese own animal (birthday age 24); Japanese men; old Chinese medical list | The first four are one rule. Japan and the medical list are separate |
| **37** | Thai; Tibetan; Kazakh and Kyrgyz; Chinese own animal (36); Japanese women | The first four are one rule |
| **42** | Japanese men (the big one); Greek and Roman (6 × 7) | No, a coincidence as far as I know |
| **49** | Thai; Tibetan; Kazakh and Kyrgyz; Chinese own animal (48); Greek and Roman (7 × 7); Korean and Taiwanese nines; Vietnamese saying | Four different rules meet here |
| **61** | Thai; Tibetan; Kazakh and Kyrgyz; Chinese own animal (60); Japan; old Chinese medical list; and the 60th birthday parties of Japan, Korea and India | Mostly one: the calendar comes full circle |
| **63** | Greek and Roman (7 × 9); Taiwanese hidden nine | Both like nines; no link shown |

A line for the page: "From Bangkok to Almaty, people slow down at 25, 37, 49 and 61. Different peoples, the same twelve animals."

**Counted together, the lists cover a lot of years.** With every list switched on, a person would nearly always be in some careful year. So: show a warning-type card only for the peoples the reader has chosen, never add lists up, and show at most one "now" line. Everything else goes under "Other ages around the world".

## Wording for every careful year

- Use: "a year to go gently", "take your time", "put off what can wait". Thai: "ปีที่ค่อยๆ ไปก็ได้", "ไม่ต้องรีบ", "เรื่องที่รอได้ก็รอไว้ก่อน".
- Never: danger, death, illness, accident, "unlucky person", "don't marry", "someone in your family". Thai: ไม่ใช้ อันตราย เคราะห์ร้าย ดวงตก ถึงฆาต ห้ามแต่งงาน.
- End with something to do that is free: call someone, tidy, rest, give.
- Going gently never means putting off a doctor, a job or leaving somewhere unsafe. Put this once at the foot: "If something can't wait, don't wait." / "เรื่องที่รอไม่ได้ ก็ไม่ต้องรอ"

## Left out of part 2

| What | Why |
|---|---|
| Turkey | No careful age with a rule found for modern Turkey. The Kazakh and Kyrgyz one stands for the Turkic peoples |
| Dutch careful years | No page opened; see B |
| Mongolia | No opened page with the rule; see A |
| The opposite-animal year in Tibet | Same year as ชงตรง; [tibetan/rules.md](../arts/tibetan/rules.md) links to the clash page |
| Java's 64th year | I remember a custom at eight times eight years, but found no page. Nothing used |
| Jewish ages (*Avot* 5:21: 13, 40 for understanding, 50 for giving advice) | Read, and a fine list, but it is religious teaching and its ends are harsh. Solon does the same job |

## For the builder

1. **Data.** `ages.ts` becomes a list of customs: `id`, `peoples`, `count` (`going-on`, `counted`, `birthday`, `animal-year`, `none`), `ages` or a function, `tone` (`gentle` or `celebrate`), `showDates`, `do`, `sources`. Thai stays first, with its dates.
2. **Animal years.** `animalOfYear`, `chineseNewYear` and `chineseYearOf` in `chong.ts` do A and F. In 2026 to 2030, Vietnam's New Year can in rare years differ from China's by a day (UTC+7); test before showing dates.
3. **29 February.** `birthdayIn` handles it for B, H, I. For J add years, then months, then days.
4. **`notInChoice`** and the `intro` line have to change, as the source check says.
5. **Sister part of Your birthday:** entries 1, 4, 5 use the weekday or date; 3, 6, 7 the calendar date; 8 the lunar date; 2 the birth year. All are plain lookups and work with no birth time, apart from the Burmese Wednesday.
6. **Weight.** The saints' table is the largest, about 12 KB in English and as much again in Thai. Load it only when opened.
7. **Tests.** Published: the 1660 edict (A), 1701 and 2023 (F), the four 2026 birth years (E), and the Zoroastrian cases. The made-up ones make good regression tests.
8. The Thai saints' names, the Burmese word and every Thai line here need a last read before they go in.

## Only Po can decide

1. **Saints and Orthodox days** (3 and 4): are you happy to have a Christian calendar on the birthday page? I advise yes for 3, by name only. Entry 4 is weaker, because Orthodox Christians don't read a birthday from it.
2. **Happy ages** (H, I, J): should the page called ปีชงและเบญจเพส also hold ages to celebrate? I advise yes, at the bottom.
3. **The Zoroastrian day** (5): still waiting for your answer about going without a Zoroastrian reader.
