# Chants and vows from the rest of the world (J62)

> **Changed by Po's rule of 22 December 2026: nothing from the Abrahamic religions** (the words are in `docs/world-expansion.md`). The Christian, Jewish, Muslim and Bahá'í prayers and blessings are out, and so are vows made to saints or in churches, mosques or synagogues. The Tibetan, Sri Lankan, Burmese, Japanese, Jain and Hindu ones stand.

Research by the prayers and vows expert, 22 December 2026. For the pages "Chants" (`src/pages/chants/ChantsPage.tsx`) and "My vows" (`VowsPage.tsx`). No app code was changed.

**In short:** 12 prayers are ready to build, 10 ways of making and keeping a promise are ready, and 9 prayers are left out with reasons. No reader from any of these faiths has seen the wording. In the prayers, the Thai-letter spellings are mine unless an entry says otherwise.

## What the app has now

- **Chants:** 19 prayers in five groups (`everyday`, `protect`, `give`, `gods`, `steps`), all said in Thailand: Pali, Thai versions of Indian prayers, Guanyin and the Chinese wealth god. The page says "the prayers Thai people say most". Nothing from Tibet, Burma, Sri Lanka, Japan or any religion west of India.
- **Vows:** a private list with who, where, what was asked, what was promised and a day to give thanks. The words are already calm: a late vow is still welcome, and "you owe the gift only if the wish comes true". The advice is Thai only.
- **Places to pray** has a short line of thanks for each kind of place (`src/sections/pray/thanks.ts`). Outside Thai temples, Chinese temples and Shinto shrines, everybody gets the same general line.

## How strict I was

A prayer went in only if all of these were true:

1. A body or teacher of that faith publishes it openly, or it is sung in public by everyone.
2. I opened a page showing the words, and a page showing how the faith sees other people using it.
3. It needs no initiation, and I found no teacher of that faith asking outsiders not to say it.
4. Nobody needs to join, pay or promise anything.

I give the welcome in three strengths, because they aren't equal:

- **Said plainly:** the faith's own page says anyone may take part or that the practice is for everybody.
- **Shared openly:** taught or sung in public, with no "ask first", but no page answers the question about outsiders directly.
- **General welcome:** the faith says prayer is open to every person, without naming this prayer.

**Copyright.** Every meaning below, in English and Thai, is my own wording. Don't swap in a published translation. The old words themselves are out of copyright because of their age. The one case with terms attached is the Bahá'í prayer (C-11).

---

# Part 1. Chants

## Changes to the data shape

The `Chant` type needs four small additions. `text` must be Thai letters today (a test checks), so the original script has nowhere to go.

| Field | For | Example |
|---|---|---|
| `ChantPart.original` and `originalLang` | The words in their own script, with the right `lang` and `dir` (Hebrew and Arabic run right to left) | `הִנֵּה מַה טּוֹב`, `he`, `rtl` |
| `faith: Both` | Whose prayer it is, shown on the card | "Jewish", "ยิว" |
| `welcome: Both` | One line on whether other people may say it | Below, for each |
| A new group `world` | Its own heading, so nobody takes these for Thai temple chants | "Prayers from around the world" / "บทสวดจากทั่วโลก" |

- Set `namo: false` on all 12. The Namo is a greeting to the Buddha and doesn't belong before another faith's prayer. For C-02 and C-03, which are Buddhist, the app may offer it as a choice.
- Every one needs its own `sound`. `chantSound` is only for Pali written the Thai way. It may work for C-02 and C-03; compare it with the lines here.
- C-07 is best read in the reader's own language, so its `text` is a Thai sentence and its `sound` is the traditional English.
- Leave `places` empty unless a place already in the list belongs to the same faith and tradition.
- Check that the phone has fonts for Tibetan, Sinhala, Burmese, Devanagari, Hebrew and Arabic. If a script shows as boxes, hide that line.
- No cow in robes, no saints as mascots, and don't put any of these near lottery numbers.

**Line for the top of the group.** EN: "These prayers belong to living faiths, and their people share them openly. You don't have to join anything to read them. If you say one, say it kindly and mean it." TH: "บทเหล่านี้เป็นของศาสนาที่มีคนนับถืออยู่จริง และเจ้าของบทเผยแพร่ให้คนทั่วไปอ่านได้ ไม่ต้องเปลี่ยนศาสนาก็อ่านได้ ถ้าจะสวดก็สวดด้วยใจจริงและให้เกียรติเจ้าของบท"

## The 12 prayers

### C-01 Om mani padme hum (Tibetan Buddhists)

- **Id and names:** `om-mani`. "Om mani padme hum" / "โอม มณี ปัทเม หุม". Local: ཨོཾ་མ་ཎི་པདྨེ་ཧཱུྃ (Tibetan), six syllables.
- **How to say it:** Tibetans say *om mani peme hung* / `โอม มานี เปเม ฮุง`. From the Sanskrit: *om mani padme hum* / `โอม มณี ปัทเม หุม`.
- **Meaning:** EN: "The words name a jewel and a lotus. The Dalai Lama explains the jewel as kindness and the lotus as wisdom, and says the two go together." TH: "ในบทมีคำว่าแก้วมณีกับดอกบัว องค์ทะไลลามะอธิบายว่าแก้วมณีคือความเมตตา ดอกบัวคือปัญญา และสองอย่างนี้ต้องไปด้วยกัน"
- **When:** at any time, while walking, or for someone who is having a hard time. No fixed number.
- **Other people:** **said plainly.** Lama Zopa Rinpoche's chapter is headed "Why everyone should recite OM MANI PADME HUM". Advanced practice, where a person pictures themselves as the deity, needs a teacher's initiation: he mentions it separately. The app offers only the words and the wish.
- **Don't:** promise that it cleans away bad deeds or grants wishes. The same chapter makes large religious claims. Leave them there.
- **Age:** the mantra is in the *Karandavyuha Sutra*. I didn't check a date, so give none.
- **Sources:** [Lama Yeshe Wisdom Archive](https://www.lamayeshe.com/article/chapter/6-benefits-reciting-om-mani-padme-hum) (read); [the Dalai Lama's talk](https://sacred-texts.com/bud/tib/omph.htm) (search extract; the page refused me); script from [Wikipedia](https://en.wikipedia.org/wiki/Om_mani_padme_hum).

### C-02 Offering flowers (Sri Lankan Buddhists)

- **Id and names:** `flowers-sri-lanka`. "Offering flowers to the Buddha" / "บทถวายดอกไม้ แบบศรีลังกา". Local: මල් පූජාව (Sinhala).
- **Original (Pali in Sinhala letters):** වණ්ණගන්ධගුණොපෙතං / එතං කුසුමසන්තතිං / පූජයාමි මුනින්දස්ස / සිරිපාදසරොරුහෙ
- **Thai letters:** `วัณณะคันธะคุโณเปตัง` / `เอตัง กุสุมะสันตะติง` / `ปูชะยามิ มุนินทัสสะ` / `สิริปาทะสะโรรุเห`
- **English letters:** *wan-na-khan-tha-khu-no-pe-tang / e-tang ku-su-ma-san-ta-ting / pu-cha-ya-mi mu-nin-that-sa / si-ri-pa-tha-sa-ro-ru-he* (the app's Thai way). In Sri Lanka it sounds closer to *vanna gandha gunopetam*.
- **Meaning:** EN: "I offer these flowers, with their colour and scent, at the feet of the Buddha." TH: "ขอถวายดอกไม้ที่มีทั้งสีและกลิ่นหอมเหล่านี้ แทบพระบาทพระพุทธเจ้า"
- **When:** as you put flowers before a Buddha image, at a temple or at home.
- **Other people:** **shared openly.** It comes from a temple group's trilingual book headed "Let us worship while understanding the meaning". Thai Buddhists share the same Pali tradition.
- **Note:** a second verse says our bodies fade as the flower does. It is a calm Buddhist thought, but on a fortune app it could be read as an omen, so leave it out.
- **Sources:** [Vandana Book, Mahamevnawa English Dhamma Centre](https://www.serenecolombo.org/wp-content/uploads/2020/09/Pali-Sinhala-English-Vandana-Book.pdf) (read); the place of flowers in worship, [Kariyawasam, Buddhist Publication Society](https://www.accesstoinsight.org/lib/authors/kariyawasam/wheel402.html) (read). The Sinhala letters were converted by a program from the book's roman letters.

### C-03 Kind wishes from the highest world to the lowest (Burmese Buddhists)

- **Id and names:** `metta-burma`. "Kind wishes to every world" / "แผ่เมตตาทั่วทุกภพ แบบพม่า". Local: မေတ္တာ (Burmese, *myitta*).
- **Original (Pali in Burmese letters):** ဥဒ္ဓံ ယာဝ ဘဝဂ္ဂါ စ / အဓော ယာဝ အဝီစိတော / သမန္တာ စက္ကဝါဠေသု / ယေ သတ္တာ ပထဝီစရာ / အဗျာပဇ္ဈာ နိဝေရာ စ / နိဒ္ဒုက္ခာ စာနုပဒ္ဒဝါ
- **Thai letters:** `อุทธัง ยาวะ ภะวัคคา จะ` / `อะโธ ยาวะ อะวีจิโต` / `สะมันตา จักกะวาเฬสุ` / `เย สัตตา ปะถะวีจะรา` / `อัพยาปัชฌา นิเวรา จะ` / `นิททุกขา จานุปัททะวา`
- **English letters:** *ut-thang ya-wa pha-wak-kha ja / a-tho ya-wa a-wi-ji-to / sa-man-ta jak-ka-wa-le-su / ye sat-ta pa-tha-wi-ja-ra / ap-ya-pat-cha ni-we-ra ja / nit-thuk-kha ja-nu-pat-tha-wa*
- **Meaning:** EN: "From the highest world to the lowest, and all around, may every living thing on the earth be free of anger and ill will, free of suffering and free of danger." TH: "ตั้งแต่ภพสูงสุดลงไปถึงภพต่ำสุด และทุกทิศโดยรอบ ขอให้ทุกชีวิตบนแผ่นดินไม่คิดร้ายต่อกัน ไม่มีเวรต่อกัน ไม่มีทุกข์ และไม่มีอันตราย"
- **When:** at the end of a chant or of sitting quietly, or before sleep. The full version repeats the verse for beings in water, in the air and in fire.
- **Other people:** **said plainly** for the kind wishes. A monk of the Myanmar tradition writes that metta "is open and free for anyone to try", and that Buddhists and non-Buddhists both practise it.
- **Why this one:** the lines "Sabbe sattā averā hontu" are already in the app as แผ่เมตตา. This verse isn't.
- **Sources:** words from [Vipassana Hawai'i's metta chanting sheet](https://vipassanahawaii.org/wp-content/uploads/2021/02/PAF-Metta-Chanting.pdf) (read); welcome from Ven. Dhammarakkhita, [*Metta Bhavana*](https://archive.org/download/plus-buddhism-1/PLUS%20BUDDHISM%201.rar/PLUS%20BUDDHISM%201%2FPLUS%20EBOOK%2FETC%2FSARIPUTTA%2FMEDITATION%2FENG%2Fscrn_mettapdf.pdf) (read). **Weak point:** the sheet is from Hawai'i, and doesn't itself say that it is Burmese. I know the verse as a common Burmese chant, but didn't find a Burmese book showing it. Until somebody does, label it "Theravada Buddhists, as chanted at Vipassana Hawai'i". The Burmese letters were converted by a program.

### C-04 Namo Amida Butsu (Pure Land Buddhists, Japan)

- **Id and names:** `namo-amida`. "Namo Amida Butsu" / "นาโม อามิดะ บุตสึ". Local: 南無阿弥陀仏 (Japanese).
- **How to say it:** *na-mo a-mi-da but-su* / `นาโม อามิดะ บุตสึ`. Said fast it becomes *na man da bu*. Many in Japan say *namu*.
- **Meaning:** EN: "I turn to Amida, the Buddha of endless light. In Shin Buddhism it is said as a thank-you, and asks for nothing." TH: "ขอน้อมใจถึงพระอมิตาภพุทธเจ้า พุทธแบบชินของญี่ปุ่นถือว่าคำนี้คือคำขอบคุณ ไม่ได้สวดเพื่อขออะไร"
- **When:** at any time you feel thankful, with palms together. Once is enough.
- **Other people:** **shared openly.** The Buddhist Churches of America says that only saying these words is required, with no other ritual, and its temples write "All Are Welcome" and "Come as you are".
- **Don't:** offer it as a wish. Thai and Chinese readers may know the Chinese form 南無阿彌陀佛; it is the same name.
- **Sources:** [Just Say the Nembutsu](https://www.buddhistchurchesofamerica.org/post/just-say-the-nembutsu), [Life of Gratitude](https://www.buddhistchurchesofamerica.org/post/life-of-gratitude-nembutsu) and [their FAQ](https://www.buddhistchurchesofamerica.org/frequently-asked-questions) (all read).

### C-05 The Navkar, or Namokar (Jains, India)

- **Id and names:** `navkar`. "Navkar, the Jain bow to the good" / "บทนวการ์ของศาสนาเชน". Local: णमोकार मंत्र (Hindi).
- **Original (Prakrit):** णमो अरिहंताणं / णमो सिद्धाणं / णमो आयरियाणं / णमो उवज्झायाणं / णमो लोए सव्व साहूणं
- **Thai letters:** `ณะโม อะริหันตาณัง` / `ณะโม สิทธาณัง` / `ณะโม อายะริยาณัง` / `ณะโม อุวัชฌายาณัง` / `ณะโม โลเอ สัพพะ สาหูณัง`
- **English letters:** *na-mo a-ri-han-ta-nam / na-mo sid-dha-nam / na-mo a-ya-ri-ya-nam / na-mo u-vaj-jha-ya-nam / na-mo lo-e sav-va sa-hu-nam*
- **Meaning:** EN: "I bow to those who have conquered their own anger and greed, to those who are free, to those who lead, to those who teach, and to everyone in the world who lives a holy life." TH: "ขอไหว้ผู้ชนะกิเลสในใจตัวเอง ผู้หลุดพ้นแล้ว ผู้นำทาง ผู้สอน และนักบวชผู้ประพฤติดีทุกคนในโลก"
- **When:** Jains say it daily, and before other prayers.
- **Other people:** **shared openly.** A British Jain body calls it "a universal prayer, transcending boundaries of sect, caste or creed", though it goes on to speak of "all Jains". It names no god or person. At a Jain gathering in 2026 India's home minister, who is not a Jain authority, called it a prayer without distinction of religion.
- **Leave out** the closing lines, which say that the prayer destroys all sins. Jains do say them. In the app they would read as a promise.
- **Sources:** [Oshwal Association of the UK](https://oshwal.org.uk/wp-content/uploads/2024/12/2024-12%20-%20Navkar%20Mantra.pdf) (read); [Press Information Bureau, India](https://pib.gov.in/PressReleasePage.aspx?PRID=2250404) (read); script and variants from [Wikipedia](https://en.wikipedia.org/wiki/Namokar_Mantra) (read).

### C-06 May everyone in every world be happy (Hindus)

- **Id and names:** `lokah-samastah`. "May the whole world be happy" / "ขอให้ทุกคนในโลกมีความสุข". Local: लोकाः समस्ताः सुखिनो भवन्तु (Sanskrit).
- **How to say it:** *lo-kah sa-mas-tah su-khi-no bha-van-tu* / `โลกาห์ สะมัสตาห์ สุขิโน ภะวันตุ`. Often closed with *om shanti shanti shantih* / `โอม ศานติ ศานติ ศานติห์`, "peace, peace, peace".
- **Meaning:** EN: "May everyone in every world be happy." TH: "ขอให้ทุกชีวิตในทุกโลกมีความสุข"
- **When:** to end a prayer or a gathering, or to wish the world well. Three times is common.
- **Other people:** **shared openly.** Amma (Mata Amritanandamayi) had a whole stadium say it together for a minute, then hold hands and say it three times more.
- **Age, and a mistake to avoid:** many sites call it Vedic. A university founded by Amma's own organisation says it isn't in the Vedas that survive. The oldest written source Wikipedia knows is stone inscriptions of 1336 to 1485 AD. Say "an old Sanskrit wish", not "from the Vedas".
- **Sources:** [Amritapuri, 2003](https://www.amritapuri.org/?p=49204) (read); [Amrita University](https://www.amrita.edu/?p=44464) (search extract); [Wikipedia](https://en.wikipedia.org/wiki/Lokaksema_(Hindu_prayer)) (read).

### C-07 The Lord's Prayer (Christians)

- **Id and names:** `lords-prayer`. "The Lord's Prayer" / "บทข้าแต่พระบิดา". Local: Πάτερ ἡμῶν (Greek), Pater noster (Latin).
- **Original to show (traditional English):** Our Father, who art in heaven, / hallowed be thy name; / thy kingdom come; thy will be done; / on earth as it is in heaven. / Give us this day our daily bread. / And forgive us our trespasses, / as we forgive those who trespass against us. / And lead us not into temptation; / but deliver us from evil. / Amen.
- **Thai to read aloud (my own words):** `ข้าแต่พระบิดาผู้สถิตในสวรรค์` / `ขอให้พระนามเป็นที่เคารพ` / `ขอให้แผ่นดินของพระองค์มาถึง` / `ขอให้เป็นไปตามพระประสงค์ ทั้งในสวรรค์และบนโลก` / `ขออาหารประจำวันให้เราในวันนี้` / `ขอทรงยกโทษให้เรา เหมือนที่เรายกโทษให้คนที่ทำผิดต่อเรา` / `ขออย่าให้เราแพ้การล่อใจ` / `และขอให้เราพ้นจากความชั่วร้าย` / `อาเมน`
- **Meaning:** EN: "A prayer to God as a father. It asks for a kinder world, enough to eat today, forgiveness, and help to do right." TH: "คำอธิษฐานถึงพระเจ้าเหมือนพูดกับพ่อ ขอให้โลกดีขึ้น ขอให้วันนี้มีกิน ขอให้ได้รับการอภัย และขอให้มีแรงทำสิ่งที่ถูก"
- **When:** morning or night, at church, or when you have no words of your own.
- **Other people:** **general welcome.** The Church of England page with the prayer says "Prayer is something anyone can do. You don't have to use complicated words", and the Catholic catechism says God "tirelessly calls each person" to prayer. Christians see it as the prayer Jesus taught his followers.
- **Notes:** Christians say it in their own language, so there is no need to spell English in Thai letters. Catholics usually stop at "evil"; others often add "For thine is the kingdom...". Thai churches have fixed Thai versions with their own owners. Say that ours only explains the meaning: "คริสตจักรในไทยมีคำแปลที่ใช้กันอยู่ คำในหน้านี้เขียนขึ้นใหม่เพื่อให้เข้าใจง่าย"
- **Sources:** [Church of England](https://www.churchofengland.org/prayer-and-reflection/lords-prayer) (read; also the source of the words); [Catechism 2567](https://www.vatican.va/archive/ENG0015/__P90.HTM) (read).

### C-08 Guardian angel, a bedtime prayer (Catholics, Latin America and Spain)

- **Id and names:** `angel-guardian`. "Guardian angel, sweet company" / "เทวดาประจำตัว บทก่อนนอนของเด็ก". Local: Ángel de mi guarda (Spanish).
- **Original:** Ángel de mi guarda, / dulce compañía, / no me desampares / ni de noche ni de día.
- **Thai letters:** `อังเฆล เด มี กวาร์ดา` / `ดุลเซ กอมปาเญีย` / `โน เม เดซัมปาเรส` / `นี เด โนเช นี เด เดีย`
- **English letters:** *ahn-hel day mee gwar-da / dool-say kom-pan-yee-a / no may day-sam-pa-res / nee day no-chay nee day dee-a*
- **Meaning:** EN: "My guardian angel, sweet company, stay with me by night and by day." TH: "เทวดาประจำตัว เพื่อนที่แสนดี อยู่กับฉันเสมอนะ ทั้งกลางวันและกลางคืน"
- **When:** with children at bedtime.
- **Other people:** **general welcome** (catechism, as in C-07). A Catholic news agency publishes it for everyone to read. It is the smallest and gentlest entry here, and a Mexican version is in a university folklore archive.
- **Notes:** versions differ after these four lines. Some go on to "I would be lost without you" or speak of dying. Use the four lines only. The birthday page may link here if `birthday-ages.md` has a guardian angel entry, but don't call this prayer a birthday custom.
- **Sources:** [ACI Prensa](https://www.aciprensa.com/Oracion/angelguarda.htm) (read); [USC folklore archive](https://folklore.usc.edu/?p=6340) (search extract).

### C-09 Lord, bless Africa (South Africa, a Christian hymn)

- **Id and names:** `nkosi-sikelela`. "Lord, bless Africa" / "ขอพระเจ้าอวยพรแอฟริกา". Local: Nkosi sikelel' iAfrika (isiXhosa).
- **Original:** Nkosi sikelel' iAfrika / Maluphakanyisw' uphondo lwayo / Yizwa imithandazo yethu / Nkosi sikelela, thina lusapho lwayo
- **Thai letters:** `อึงโคซี ซีเกเลลี อัฟรีกา` / `มาลูพากันยิสวู โพนโด ลวาโย` / `ยิซวา อีมีทันดาโซ เยทู` / `อึงโคซี ซีเกเลลา ทีนา ลูซาโพ ลวาโย`
- **English letters:** *n-KOR-see see-keh-LEH-lee AH-free-ka / ma-loo-pa-kan-YEE-swoo PON-doh LWAH-yo / YEEZ-wa ee-mee-tan-DAH-zo YEH-too / n-KOR-see see-keh-LEH-la, TEE-na loo-SAH-po LWAH-yo*. *ph* and *th* are p and t with a puff of air, as the page's sound key already says.
- **Meaning:** EN: "Lord, bless Africa. May her honour be raised high. Hear our prayers. Lord, bless us, her family." TH: "ข้าแต่พระเจ้า ขอทรงอวยพรแอฟริกา ขอให้เกียรติของแผ่นดินนี้ได้เชิดชู ขอทรงฟังคำอธิษฐานของเรา และขอทรงอวยพรเราซึ่งเป็นลูกหลานของแผ่นดินนี้"
- **When:** in church, and as the opening of South Africa's national anthem. People often stand for it.
- **Other people:** **shared openly.** Sung by a whole country of many faiths. It is a hymn first, then an anthem of freedom: keep it plain, with no wish button.
- **Age:** 1897, by Enoch Sontonga, a teacher at a Methodist mission school, who died in 1905. Other verses were added by Samuel Mqhayi, and wording varies from place to place. These four lines are the official ones, which mix isiXhosa and isiZulu. Don't reproduce the anthem's later verses or a recording.
- **Sources:** [South African government](https://www.gov.za/about-sa/national-anthem-0) (read); [Wikipedia](https://en.wikipedia.org/wiki/Nkosi_Sikelel%27_iAfrika) (read).

### C-10 How good to be together (Jews, Psalm 133)

- **Id and names:** `hinei-ma-tov`. "How good it is to be together" / "ดีแค่ไหนที่ได้อยู่พร้อมหน้า". Local: הִנֵּה מַה טּוֹב (Hebrew).
- **Original:** הִנֵּה מַה טּוֹב וּמַה נָּעִים שֶׁבֶת אַחִים גַּם יָחַד
- **How to say it:** *hi-NAY ma tov u-ma na-EEM / SHE-vet a-KHEEM gam YA-khad*, with *kh* as in Scottish "loch" / `ฮิเน มา โตฟ อู มา นาอิม` / `เชเวต อาคิม กัม ยาคัด`. The page's own key says *kh* is a k with a puff of air, so this chant needs its own note.
- **Meaning:** EN: "How good and how pleasant it is when brothers and sisters sit together." TH: "การที่พี่น้องได้อยู่พร้อมหน้ากันนั้น ช่างดีและมีความสุขเหลือเกิน"
- **When:** sung at the Sabbath table, on Friday evening and Saturday, and wherever people gather. Good before a family meal.
- **Other people:** **said plainly** for psalms. Two Orthodox Jewish sites that differ on much else agree here: "Everyone can and should pray using Tehillim" (the Psalms), and non-Jews may use any psalm as a prayer.
- **Notes:** this verse doesn't hold God's name, so showing it on a screen raises no question about how the text is handled. No Star of David or scroll beside it. Don't add other Jewish blessings: see "Left out".
- **Sources:** [Mechon Mamre, Hebrew text](https://mechon-mamre.org/p/pt/pt26d3.htm); [Rabbi Yaron Reuven](https://www.beezrathashem.org/post/can-noahides-pray-using-tehillim-psalms); [Ask Noah](https://asknoah.org/faq/noahide-liturgy); [Wikipedia on the song](https://en.wikipedia.org/wiki/Hine_Ma_Tov) (all read).

### C-11 Who can take away our troubles? (Bahá'ís)

- **Id and names:** `remover-of-difficulties`. "The Remover of Difficulties" / "บทขอให้พ้นความลำบาก ของศาสนาบาไฮ". Local: هل من مفرّج (Arabic).
- **Original:** هل من مفرّج غير الله قل سبحان الله هو الله كلّ عباد له وكلّ بأمره قائمون
- **Thai letters:** `ฮัล มิน มุฟัรริญิน ฆอยรุลลอฮ์` / `กุล ซุบฮานัลลอฮ์ ฮุวัลลอฮ์` / `กุลลุน อิบาดุน ละฮู` / `วะกุลลุน บิอัมริฮี กออิมูน`
- **English letters:** *hal min mu-far-ri-jin ghay-rul-lah / qul sub-ha-nal-lah, hu-wal-lah / kul-lun i-ba-dun la-hu / wa kul-lun bi-am-ri-hi qa-i-mun*
- **Meaning:** EN: "Is there anyone but God who can take our troubles away? Praise God. He is God. We all serve him, and all of us live by his will." TH: "นอกจากพระเจ้าแล้ว ยังมีใครช่วยให้เราพ้นความลำบากได้อีก ขอสรรเสริญพระเจ้า พระองค์คือพระเจ้า เราทุกคนเป็นผู้รับใช้ และอยู่ในพระประสงค์ของพระองค์"
- **When:** when things are hard. No number is needed.
- **Other people:** **said plainly** for praying together. Canada's Bahá'ís say their devotional gatherings are "open for all to participate", and bahai.org describes Bahá'ís praying with their friends and families.
- **Age:** by the Báb (1819 to 1850).
- **Copyright:** the Arabic is old, but bahai.org claims copyright in everything on its site. Its terms welcome use if the source is named "Copyright © Bahá'í International Community", ask permission for commercial use, and can be withdrawn at any time. So: use our own meaning, never the well-known English translation; take the Arabic from the page below, not from bahai.org; and see "For Po".
- **Weak point:** the Arabic comes from a Bahá'í media project, because the prayer's page in the official library didn't turn up. The vowels in both spellings are mine.
- **Sources:** [The Utterance Project](https://theutteranceproject.com/2021/04/09/remover-of-difficulties-indonesian/); [Bahá'ís of Canada](https://www.bahai.ca/en/what-we-do/devotional-life/); [devotional meetings](https://www.bahai.org/action/devotional-life/devotional-meetings); [bahai.org terms](https://www.bahai.org/legal) (all read).

### C-12 May your road go well (Irish blessing)

- **Id and names:** `irish-road`. "May your road go well" / "ขอให้เดินทางราบรื่น คำอวยพรไอริช". Local: Go n-éirí an bóthar leat (Irish).
- **How to say it:** *guh NYE-ree un BOH-her lat* / `กึ ไนรี อึน โบเฮอร์ ลัต`. To more than one person, end with *libh* (*liv*, `ลิฟ`).
- **Meaning:** EN: "May your journey go well." TH: "ขอให้การเดินทางของคุณราบรื่น"
- **When:** to somebody leaving on a trip, starting a job or getting married.
- **Other people:** **shared openly.** An everyday good wish. No religion is needed.
- **A mistake to avoid:** "May the road rise to meet you" is a mistranslation. The Irish Times found it no earlier than 1943, first in the United States. Use the short Irish wish and leave out the long "ancient Irish blessing" verse, whose author nobody has traced.
- **Sources:** [Irish Times](https://www.irishtimes.com/opinion/taking-a-rise-out-of-us-frank-mcnally-on-the-mysterious-origins-of-ireland-s-rising-roads-1.4818668) (read); [Wiktionary](https://en.wiktionary.org/wiki/go_n-%C3%A9ir%C3%AD_an_b%C3%B3thar_leat) (read).

## Left out

| Prayer | Why |
|---|---|
| **Qur'an verses and set Muslim prayers** (al-Fatiha, "Our Lord, give us good", the prayer times) | Teachers don't agree about outsiders. [Islam Q&A](https://islamqa.info/en/answers/27101) (read) says a non-Muslim can't perform the ritual prayer, and that acts of worship are accepted only from a Muslim. [About Islam](https://aboutislam.net/counseling/ask-about-islam/non-muslims-prayers-allah/) (read) tells a non-Muslim that God hears her prayer too. **Offer this line instead, with no Arabic:** "Muslims also talk to God in their own words, at any hour. One Muslim scholar told a woman of another faith that God listens to her prayers as well." / "มุสลิมพูดกับพระเจ้าด้วยคำของตัวเองได้ทุกเวลา อาจารย์มุสลิมท่านหนึ่งเคยตอบผู้หญิงต่างศาสนาว่า พระเจ้าทรงฟังคำขอของเธอเช่นกัน" |
| **Mool Mantar, and "sarbat da bhala"** (Sikhs) | Hold for now. Sikh writers say their mantras are [openly spoken, never secret](https://asiasamachar.com/2021/06/13/37472/) (read), but I found no Sikh body answering whether others may say them. The first is also the opening of a scripture that Sikhs treat as a living Guru. A Sikh reader could probably settle it in a minute. |
| **Ashem Vohu, Yatha Ahu Vairyo** (Zoroastrians) | No priest or association found saying that others may recite them. The community has a tradition of keeping others out of its ceremonies, which some of its own members [argue against](https://zarathushtra.com/articles/d_vol10.html) (search extract). The culture check also asks for no Avestan prayers as decoration. |
| **Whakataka te hau and other Māori karakia** | Government offices teach it, but Dr Karaitiana Taiuru, a Māori adviser, [warns](https://www.taiuru.maori.nz/karakia-or-cultural-appropriation/) (read) that it may have been composed in 1855 to honour a governor who took Māori land. He points to one written by Scotty Morrison as safe for learners. That one has a living author, so it needs his permission. |
| **Jewish blessings** ("who has sanctified us with his commandments"), and Modeh Ani | [Ask Noah](https://asknoah.org/faq/noahide-liturgy) says a non-Jew can't truthfully say the first. I found no rabbi's answer about the second. |
| **Green Tara, Medicine Buddha and other Tibetan practice mantras; wrathful deities** | Not checked one by one, and some are tied to initiation. Medicine Buddha would also look like a remedy. |
| **Gayatri mantra** | Hindu teachers differ on who may say it and whether initiation is needed. This is from general knowledge; I didn't look for a source because C-06 does the job without the argument. |
| **The Jesus Prayer** | Orthodox teachers commonly advise a spiritual father for its fuller practice. Also from general knowledge. |
| **"Ancient" Irish, Celtic and Native American blessings from posters** | Modern or untraceable. |

The Pacific has nothing here, and neither do the first peoples of the Americas. That is better than a weak entry.

---

# Part 2. Making a promise and keeping it

## The same idea in many places

The words บน and แก้บน have close partners. In ancient Rome people carved four letters on altars, **V.S.L.M.**, *votum solvit libens merito*: "paid the vow willingly, as was deserved". [One was put up near Hadrian's Wall](https://romaninscriptionsofbritain.org/inscriptions/1546) by an army officer called Marcus Simplicius Simplex (read). That is แก้บน, in stone. The page gives no year, so write "in Roman times".

There are three main patterns, and the page should say so before any list:

1. **Ask, promise, then give** (closest to บนบาน): V-01 to V-07.
2. **Give first, or give freely:** many Jewish and Muslim teachers prefer this: V-08 and V-09.
3. **Leave a wish on a tree or a well:** often with nothing owed: V-10.

**Line for the page.** EN: "People all over the world make a promise when they ask for something, and go back to say thank you. What they bring is different. The thank-you is the same." TH: "คนหลายที่ในโลกก็ขอพรแล้วสัญญาว่าจะกลับมาขอบคุณเหมือนกัน ต่างกันแค่ว่าเอาอะไรไปขอบคุณ"

## The 10 entries

"Like บน?" compares each with the Thai custom. "Can't keep it?" is what to show, taken from that faith's own rule where I found one. If I didn't find one, it says so.

### V-01 A painted thank-you (Mexico, Catholic)

- **Names:** "Ex-voto, or retablo" / "ภาพวาดขอบคุณ (เอ็กซ์โวโต)". Local: exvoto, retablo; the promise is a *manda* or *promesa* (Spanish). *Ex voto* is Latin for "from a vow".
- **What people do:** after an escape or a recovery, they have a small picture painted, often on tin: the holy figure, the event, and a few lines telling the story with the date and their names. They leave it at the church. Small metal shapes called *milagros* are used in the same way.
- **Like บน?** Very close, but the gift is your story. The public thank-you matters more than the price.
- **Given in thanks:** a picture, a photo, a letter, a *milagro*, a walk to the shrine.
- **Can't keep it?** See the Catholic rule after V-04.
- **For the reader:** write down in two or three lines what happened and whom you thank. No church visit needed. (ours)
- **Don't:** collect old ones as souvenirs. Many were taken from churches. (ours, from general knowledge)
- **Age:** brought by the Spanish in the 16th century; painting on tin came later. Still done.
- **Sources:** [US National Library of Medicine](https://www.nlm.nih.gov/exhibition/exvotos/mexican.html) (read); [Wikipedia on milagros](https://en.wikipedia.org/wiki/Milagro_(votive)) (read).

### V-02 The Hall of Promises (Aparecida, Brazil, Catholic)

- **Names:** "The Hall of Promises" / "ห้องแห่งคำสัญญา ที่อาปาเรซีดา". Local: Sala das Promessas (Portuguese).
- **What people do:** bring something that tells the story of what they are thankful for: photos, letters, crutches, helmets, uniforms, wheelchairs. A chapel nearby is filled with candles.
- **Like บน?** Very close. You bring the thing that shows what changed, not what the saint is said to like.
- **For the reader:** bring a photo or a letter if you go.
- **Don't:** film people who are praying or crying. (ours)
- **Sources:** [Estado de Minas, 2026](https://www.em.com.br/turismo/2026/08/7474318-todos-os-caminhos-levam-a-aparecida-onde-a-fe-encontra-os-milagres.html) (read). Only one source opened. Leave out the numbers of objects that travel pages give.

### V-03 A small silver plaque (Greek Orthodox)

- **Names:** "Tama" / "แผ่นโลหะขอพรของกรีก (ตามา)". Local: τάμα, plural τάματα (Greek), which means "vow".
- **What people do:** hang a small metal plaque by an icon, stamped with a picture of what the prayer is about: a heart, a baby, a house. Some bring candles, oil, wine, bread or jewellery.
- **Like บน?** Close, and wider. It may be given while asking, after the answer, or as thanks for something never asked for.
- **Can't keep it?** No Greek Orthodox rule found. Say "ask the priest of the church where you made it".
- **Don't:** read a body-part plaque as a cure. It shows what someone prays about, and doesn't replace a doctor.
- **Also say:** a study of clergy in Philadelphia, quoted in a Greek-Australian newspaper, reports that the Church allows the custom without encouraging it (search extract).
- **Sources:** [OrthodoxWiki](https://en.orthodoxwiki.org/Votive_Offerings); [St Andrew Greek Orthodox Church](https://saintandrewgoc.org/blog/2018/6/4/what-is-tamata-in-the-greek-orthodox-tradition) (both read).

### V-04 A votive candle, or a plaque on the wall (Catholic)

- **Names:** "Lighting a candle" / "จุดเทียนอธิษฐานในโบสถ์". *Votive* comes from Latin *votum*, "vow".
- **What people do:** light a candle before a statue and pray. The flame stands for the prayer going on after you leave. At some churches people also leave a gift of thanks: sailors who survived shipwrecks took theirs to [Notre-Dame de la Garde](https://en.wikipedia.org/wiki/Notre-Dame_de_la_Garde) in Marseille (read).
- **Like บน?** Only a little. A candle is mostly a prayer, and nothing is owed later. Thai readers will think of candles at a temple, so say this plainly.
- **For the reader:** light one if the church has a stand for it, say your own words, and let it burn. The coins people leave cover the candle; don't suggest an amount. (ours)
- **Sources:** [Fr William Saunders](https://www.catholiceducation.org/en/culture/catholic-contributions/the-history-of-votive-candles.html); [Aleteia](https://aleteia.org/2017/07/30/why-do-catholics-light-votive-candles) (both read).

**The Catholic rule for V-01, V-02, V-04, V-05 and V-06.** Church law is kinder than most people expect. It expects a vow to be kept, but a vow ends if its condition doesn't come about, so nothing is owed for a wish that wasn't granted. You may change a private vow yourself for something as good or better, and a bishop, or a priest with the power to do so, can release you or accept something smaller ([Canons 1191 to 1197](https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann1191-1204_en.html), read). A leaflet hosted by the Archdiocese of Havana says to promise only what you can do, never make a promise that somebody else must keep, and never hurt your body: God doesn't want that ([*Promesas o juramentos*](https://www.arquidiocesisdelahabana.org/contens/publica/amor_vida/a%20y%20v%203-2006/pdf/promesas%20o.pdf), 2006, read).

- EN: "If you can't do it, you can choose something just as good, or ask a priest. It can be changed."
- TH: "ถ้าทำตามที่สัญญาไว้ไม่ได้ เปลี่ยนเป็นสิ่งดีอย่างอื่นที่มีค่าเท่ากันได้ หรือไปคุยกับบาทหลวง ท่านช่วยปรับให้ได้"

### V-05 Walking the Way of St James (Santiago, Spain, Catholic)

- **Names:** "The Camino, or Way of St James" / "เดินแสวงบุญเส้นทางเซนต์เจมส์ (กามิโน)". Local: Camino de Santiago (Spanish).
- **What people do:** walk to the tomb of St James. Some walk because of a promise, some in thanks, many for their own reasons.
- **Like บน?** The walk itself is the gift. It is like promising to walk to a temple or to join a merit walk.
- **Good to know:** the certificate, the *Compostela*, still has the word "vow" in its Latin: *devotionis affectu, voti vel pietatis*. It is for people who come for religious or spiritual reasons and cover at least the last 100 km on foot or on horseback, or 200 km by bicycle. Others can ask for a certificate of distance.
- **Can't keep it?** The Catholic rule. A shorter pilgrimage, or good done at home, can take its place if the promise is changed properly.
- **Sources:** [Pilgrim's Reception Office, Santiago](https://oficinadelperegrino.com/en/pilgrimage/the-compostela/) (read); [CaminoWays](https://caminoways.com/?p=8849) (read).

### V-06 Panata (Philippines, Catholic)

- **Names:** "Panata, a promise to the Nazareno" / "ปานาตา คำสัญญาต่อพระเยซูแห่งเกียโป". Local: panata (Filipino).
- **What people do:** promise a yearly act, such as joining the January procession at Quiapo in Manila, when a prayer is answered. Some keep it for life.
- **Like บน?** Very close, but it is often given every year where แก้บน is done once.
- **Good to know:** the theologian Wilson Espiritu writes that a panata can also be kept by caring for others.
- **Don't:** suggest joining the crush. The procession is dangerous. Visiting on a quiet day is fine.
- **Fits:** the place `quiapo-church`, already in the app: use as its `thanks` line.
- **Sources:** [Espiritu, *Journal of Global Catholicism*, 2023](https://crossworks.holycross.edu/jgc/vol7/iss2/2) (abstract read); danger from [ABS-CBN, 2025](https://abs-cbn.com/news/nation/2025/1/9/nazareno-devotees-continue-their-panata-despite-risks-to-safety-1737) (search extract).

### V-07 Hair, a thread, a dance: vows in India and Bali (Hindu, and shared shrines)

One card with three short parts, because the pattern is the same.

| | Tirumala, India | Ajmer and other Sufi shrines, India | Bali |
|---|---|---|---|
| **Name** | *mokku* (Telugu) | *mannat* (मन्नत, منت) | *sesangi* or *sauh*; keeping it is *naur sesangi* |
| **Promise** | Walk up the hill, give your hair, or give the jewellery you are wearing | Tie a thread and say the wish | Pray at a great temple, or hold a dance or a shadow puppet play |
| **When it comes true** | Go and do it. The temple shaves heads free of charge | Go back and untie a thread, and give what you can | Hold the ceremony with the family and make offerings |
| **Like บน?** | Very close. Hair is like บวชแก้บน in that you give something of yourself | Close, with a clear sign when it is done | Closest of all: a show for the gods is just like ละครแก้บน |
| **Who** | Hindus | People of several faiths visit. Many Muslims object to vows made to a saint, so say "at some shrines" | Balinese Hindus |

- **Can't keep it?** I found no rule from the temple at Tirumala or from Bali's Hindu council. Show: "Go when you can, say so honestly, and ask the priest there what to do." / "ไปเมื่อพร้อม บอกไปตามตรง แล้วถามพระหรือผู้ดูแลที่นั่นว่าควรทำอย่างไร"
- **Leave out:** both Balinese articles tell frightening stories about illness, death and punishment after a forgotten vow. None of it goes in the app, "Details" included. Leave out vows for a son too. The amount temples earn from hair isn't needed.
- **Don't** call the spirit healer (*balian*) part of the steps.
- **Sources:** [Tirumala temple's own page](https://tirumala.org/vows.aspx) (read); [Ajmer shrine site](https://khawajagharibnawaz.com/VowsMannat.html) and [Deccan Chronicle, 2015](https://www.deccanchronicle.com/150826/lifestyle-offbeat/article/bonding-threads) (read); [Jean Couteau, NOW! Bali, 1](https://www.nowbali.co.id/sauh-munyi-a-promise-to-the-gods/) and [2](https://www.nowbali.co.id/the-fulfillment-of-a-vow/) (both read). *Mokku* is from a search extract only.

### V-08 Give now, without a vow (Jewish)

- **Names:** "Bli neder: without a vow" / "ตั้งใจทำโดยไม่ผูกเป็นคำสาบาน แบบยิว". Local: בלי נדר (Hebrew); a vow is נדר, *neder*.
- **What people do:** the Bible has many vows, but the rabbis came to advise strongly against them. So many observant Jews add *bli neder*, "without a vow", when they say they'll do something. They still mean to do it.
- **Like บน?** Nearly the opposite, and useful for anyone: it takes the weight off a promise.
- **Can't keep it?** There is a set way to be released: a person says it before three people, and many do this before the new year. At Yom Kippur the prayer *Kol Nidre* does it for vows made to God. Promises to other people still have to be put right with them.
- **For the reader:** say "I'll try to", then do one good thing today. (ours)
- **Leave out:** the article also quotes an old, frightening punishment from the Talmud. Don't use it. Don't offer the release text either; it belongs to the community.
- **Sources:** [My Jewish Learning](https://www.myjewishlearning.com/article/vows-and-oaths/) (read); [Yeshiva.co](https://www.yeshiva.co/midrash/47641) (search extract).

### V-09 A vow to do good (Muslim)

- **Names:** "Nadhr" / "นะซัร คำสัญญาต่อพระเจ้าของมุสลิม". Local: نذر (Arabic).
- **What people do:** promise God a good act, such as giving to charity or fasting. In Muslim teaching the promise is to God alone.
- **Like บน?** Alike in keeping your word. Different in two ways: you don't make it to a saint or a spirit, and the Prophet discouraged bargaining. In a well-known saying, a vow doesn't bring any good by itself; it only gets something out of a miser. Better to give freely, now.
- **Given in thanks:** charity, food for people who need it, fasting.
- **Can't keep it?** There is a kind and exact answer. Egypt's fatwa office told a woman who had promised more than she could do to feed or clothe ten poor people. Another teacher adds three days of fasting for someone who can't afford that. Schools differ in the details, so say "ask a teacher you trust".
- **Tone:** a rule for Muslims, told as information. Don't tell Muslim users what to do, and don't turn it into a tool.
- **Sources:** [Hadith and explanation, HadeethEnc](https://hadeethenc.com/en/browse/hadith/2960) (read); [Dar al-Ifta, Egypt](https://www.dar-alifta.org/en/fatwa/details/6588/how-can-i-compensate-for-my-unfulfilled-vows) (read); [SeekersGuidance](https://seekersguidance.org/uncategorized/how-can-i-fulfill-a-vow-to-give-charity-if-i-can-no-longer-afford-it/) (read).

### V-10 Wishing trees, wells and ribbons

- **Names:** "Wishing trees and ribbons" / "ต้นไม้ขอพรและริบบิ้น".
- **What people do, in four places:**

| Where | What | Is anything owed? |
|---|---|---|
| **Clootie well**, Munlochy, Scotland | Dip a small cloth in the well and tie it to a tree | Nothing found. An old belief said an illness fades as the cloth wears away: say "an old custom of asking to feel better", and nothing more |
| **Lam Tsuen**, Hong Kong (林村許願樹) | Write a wish, tie it to an orange and throw it up into the tree. Since a branch fell in 2005 and hurt two people, a man-made tree is used and the living trees rest | Nothing found |
| **Hıdırellez**, Turkey, the night of 5 May | Write a wish on paper and leave it under a rose bush | No |
| **Bonfim ribbon**, Salvador, Brazil | Tie it with three knots and three wishes | Already planned under Charms (CH-11). Link, don't repeat |

- **Like บน?** Asking without the promise. Most like tying a cloth at a Thai shrine or writing on an *ema* plaque in Japan. You can go back and say thank you, but you don't have to.
- **For the reader:** Forestry and Land Scotland says to bring a cloth if you like, and to keep it "small, appropriate and biodegradable": pure wool or cotton. Good advice for any tree: no plastic, no nails, no tight wire, and no climbing. (the last part is ours)
- **Don't:** say that a well heals, or that the height of a throw decides luck.
- **Fits:** Lam Tsuen and Munlochy can be offered to `places.md`; Hıdırellez is in the festival research already.
- **Sources:** [Forestry and Land Scotland](https://forestryandland.gov.scot/visit/munlochy-clootie-well); [Wikipedia, Lam Tsuen](https://en.wikipedia.org/wiki/Lam_Tsuen_wishing_trees); [Wikipedia, Hıdırellez](https://en.wikipedia.org/wiki/H%C4%B1d%C4%B1rellez) (all read).

## Held back

- **Kulubi Gabriel, Ethiopia (Ethiopian Orthodox).** The best match in Africa: twice a year, around 26 July and 28 December, tens of thousands go to this hilltop church, many to give thanks for a wish that came true, and up to 1,000 babies may be christened. Only [Lonely Planet](https://www.lonelyplanet.com/points-of-interest/kulubi/1557958) was opened (read), and sources disagree on who built the church. It can go in as a line in `places.md`. As a vow entry it needs an Ethiopian source.
- **Kataragama, Sri Lanka** (*bara*, a vow paid with a coconut or a cloth): search extracts only; both pages refused me.
- **San Lázaro, Cuba**, and the **Hill of Crosses, Lithuania**: already covered in `../gaps/festivals-places.md`.
- **Animal sacrifice** kept as a vow (Turkey, Armenia, Bali): leave out.
- **Crawling, carrying stones, hurting the body:** never as something to do.

## If you can't keep a promise

This text can replace the Thai-only lines under "If you are late or forgot" for people who choose the world view, or follow them for everybody. It frightens nobody, and each line has a source above or is marked.

| English | Thai |
|---|---|
| Didn't get what you asked for? Then in many traditions, nothing is owed. | ถ้ายังไม่ได้ตามที่ขอ หลายความเชื่อถือว่ายังไม่ต้องให้อะไร |
| Late is fine. Go when you can and say thank you. (as the app says now) | ไปช้าก็ไม่เป็นไร พร้อมเมื่อไรค่อยไปขอบคุณ |
| Promised too much? Do something else that is just as good, or ask a priest or teacher there. Catholics, Jews and Muslims all have ways to change a promise or be released. | สัญญาไว้เกินกำลัง ลองทำสิ่งดีอย่างอื่นแทน หรือถามพระ บาทหลวง หรืออาจารย์ของศาสนานั้น ทั้งคาทอลิก ยิว และมุสลิม มีวิธีปรับหรือปลดคำสัญญา |
| Never hurt yourself or borrow money to keep a promise. (partly ours) | ไม่ต้องทำร้ายตัวเองหรือกู้เงินเพื่อทำตามคำสัญญา |
| Next time, promise something small that you can do yourself. | คราวหน้าสัญญาเรื่องเล็กๆ ที่ทำเองได้ก็พอ |

## How the vows page should change

1. **The heading keeps บนไว้ แก้บน in Thai.** In English "My vows" can become "My promises and thanks". "Vow" sounds like a wedding or a monastery to many Western readers.
2. **Hints in the form by culture** (`toHint`, `whereHint`, `promisedHint`). Now "Ganesha, Luang Pho Sothon" and "9 flower garlands". For the West: "St James, or simply God", "The church in my town", "A candle, a letter of thanks, a day of helping".
3. **"Who you asked" may be empty.** The form already accepts only what was promised, which suits people who make a promise to nobody in particular.
4. **A new fold, "How people say thank you elsewhere"**, with the 10 entries. A small type is enough: `VowCustom extends Entry { whose; ask; thanks; likeBon; ifNot; care? }`, in `src/sections/chants/vowCustoms.ts`. The page loads it when the fold opens.
5. **Three buttons for the culture-free good deed:** give to charity, help someone, write a thank-you letter. They only fill in "What you promised". Nothing here is a purchase.
6. **`thanksOf` in Places to pray** can use the Catholic, Greek Orthodox, Hindu and Sufi lines above for places of those kinds, once `places.md` adds them.
7. **Reminders** need no change: a notice never says what the vow is.
8. **Keep the test** that vow words never speak of bad luck, and run it over the new entries in both languages, with the words for illness, death and punishment added.

---

# What is weak

- **No reader has checked anything.** The most useful would be somebody who speaks the language, for the Thai-letter and English-letter lines. Riskiest: isiXhosa (C-09), Arabic (C-11) and Irish (C-12).
- **Labels to settle:** C-03 as Burmese; C-11's Arabic against an official Bahá'í book.
- **Welcome is not equally strong.** C-02, C-04, C-05, C-06, C-09 and C-12 are shared openly, but nobody was found answering the question directly. C-07 and C-08 rest on a general statement about prayer.
- **Single or light sources:** V-02 (one newspaper), the thread in V-07, and Wikipedia for V-10 outside Scotland.
- Pages marked "search extract" were not opened, because the site refused or wasn't tried. The builder shouldn't add facts from them.

# For Po

1. **The Bahá'í prayer (C-11).** Their site asks for permission before any commercial use. If Holy Moo ever sells anything or carries adverts, leave this one out, or allow somebody to write to them. *My advice:* include it while the app is free, with our own translation.
2. **Muslim and Sikh prayers.** There is a gap here that only a person can close. Do you know a Muslim or a Sikh who would read one line? Until then the app has the sentence in "Left out" for Muslims and nothing for Sikhs.
3. **Scotty Morrison's karakia.** It would give the Pacific its first prayer, but it needs a letter to him. Without your yes, nobody writes.
4. **"My vows" to "My promises and thanks"** in English only. Yes (23 December 2026, #214).
