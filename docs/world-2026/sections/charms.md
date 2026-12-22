# Charms, stones and the bracelet, going west

Researched 22 December 2026 for J64. Research only: no app code was changed and nobody was contacted. It follows [the rules here](README.md), part 2 of [the culture check](../check-culture.md), and Po's rule of the same day: **nothing from the Abrahamic religions** ([exact words](../../world-expansion.md)).

## In short

1. **30 new charms are ready or nearly so**, from 28 peoples or places. Two more are on hold. They run from Burma to Hawaiʻi, and each has an app text in English and Thai.
2. **One charm in the app breaks Po's rule: St Christopher** (`st-christopher`). Take it out.
3. **Two more need Po.** The blue eye bead stands without any religion, and I would keep it. The open hand is a much older sign, but the charm people sell today is wrapped in three religions. I would take it out. The evidence is in part 1.
4. **Of the 34 stones, 10 have a belief outside Asia that I could follow to a text or practice from before 1700** and that fits what the card says, or nearly so. For most others, "Western belief" means today's crystal sellers. Three cards make a claim about ancient people that needs changing.
5. **Six new stones or beads are worth adding first:** agate, jasper, bloodstone, jet, the holed stone and Kiffa beads.
6. **Empty places.** I found nothing good enough from southern or eastern Africa, Canada, Polynesia south of Hawaiʻi, or Aboriginal Australia. After Po's rule Mexico is empty too, apart from old jade and obsidian.

## 1. Po's rule and the charms already in the app

I read `charmsThai.ts`, `charmsEastAsia.ts`, `charmsIndiaWest.ts`, the stone files, the bracelet guide and the buying guide, and searched them for saints, churches, prophets, holy books and the names of the three religions.

| Entry (id) | Breaks the rule? | What to do |
|---|---|---|
| St Christopher medal (`st-christopher`) | **Yes.** It is a Christian saint, with his feast days on the card | Remove the entry, and the source `christopher` in `charmSources.ts` |
| Hamsa hand (`hamsa`) | **As written, yes.** The card names Fatima, Miriam and Mary, "three religions" and Muslim scholars | Po decides, below |
| Blue eye bead (`nazar`) | **No** | Keep. Credit it to Turkey, Greece and Iran, not "Western" |
| Horseshoe, four-leaf clover, Italian horn | No. Nothing on the cards rests on a religion | Keep |
| The other 34 charms and all 34 stones | No religious line found | Keep |
| Stones labelled with a birth month (`goesWith`) | **Borderline.** See part 5 | Keep the label. Never explain it with the Bible |

### The blue eye bead: it stands on its own

- The fear of an envious look is older than Christianity and Islam. [Encyclopaedia Iranica](https://www.iranicaonline.org/articles/casm-zakm) finds it in the Vedas, the Avesta and early Greek writing.
- Glass eye beads are ancient as well. The Metropolitan Museum has [Greek ones from the 6th to 4th centuries BC](https://www.metmuseum.org/art/collection/search/249948), and the Toledo Museum has a [glass head pendant of the 5th or 4th century BC](https://emuseum.toledomuseum.org/objects/65205/head-pendant) described as a guard against the evil eye. I read both in search results only, because the museum pages refused me.
- [The University of Kansas](https://crees.ku.edu/nazar) explains the Turkish bead with no religion at all: it catches the first look, and if it breaks it has done its job. *Nazar* comes from an ordinary Arabic word to do with looking.
- Muslims, Christians and Jews all wear it, but nobody needs a saint, a verse or a prophet to explain it.

**Advice: keep it.** Leave out *māshā'allāh*, beads with holy words on them, and any mention of who prays what.

### The open hand: the sign is older, but today's charm is not free of religion

*For keeping it:*

- An open right hand is carved on a stone from Carthage set up to the goddess Tanit and the god Baal Hammon. "Hand of Ishtar" amulets were used in Mesopotamia ([Wikipedia](https://en.wikipedia.org/wiki/Hamsa), citing von Kemnitz's study published by Brill).
- The [Fundación de Cultura Islámica](https://funci.org/khamsa-the-hand-of-fatima/?lang=en), a Spanish foundation for Islamic culture, calls it "actually a pre-Islamic talisman" and says it is also deeply rooted among the Amazigh, who call it *tafust*.
- *Khamsa* only means "five". The name "Hand of Fatima" was spread by Europeans in French North Africa.

*Against:*

- Nobody has shown an unbroken line from Carthage to the charm sold today. Wikipedia itself says the meaning of the oldest hand, in a tomb at Khirbet el-Qom, is debated.
- The names most people know it by are the daughter of Muhammad, the sister of Moses and the mother of Jesus. The same foundation gives readings by the five pillars of Islam and the family of the Prophet.
- The rule says that a custom which needs a religion to explain it is out. This one doesn't strictly need it, but shops, search results and most buyers will bring it back.

**Advice: take it out.** If Po keeps it, the card becomes "Open hand (khamsa, 'five')", from North Africa. It says only that people hung an open hand against envious looks long before today's religions, and that the link with Carthage is likely but unproven. The three women's names, the lines about scholars and "three religions", and any version with writing, a star or a fish go. A card like that tells people less than they may already know, which is another reason to leave it out.

### Charms the earlier files confirmed, under the new rule

From [the source check](../gaps/charms-signs-dreams.md). I did not research these again.

| Now out | Why |
|---|---|
| CH-06 red string | Jewish custom, tied to Rachel's Tomb |
| CH-08 *māshā'allāh* | A phrase of faith |
| CH-09 Kazakh tumar | Now usually holds a verse of the Qur'an |
| CH-11 Bonfim ribbon | Made for a church and its image of Christ |
| CH-13 St Brigid's cross | A saint and a cross |

| Still in | Condition |
|---|---|
| CH-01, CH-03 to CH-05, CH-07, CH-12, CH-15 to CH-18 | March thread, Thor's hammer, wind horse flags, Iranian agate and shells, figa, Eye of Horus, dzi, Mon coconut, Pazuzu. No religion of the three is needed |
| CH-10 Alasita miniatures | Leave the priest out: "blessed by an Andean ritualist" |
| CH-14 Vegvísir | The manuscript may also hold Christian prayers. **Not checked.** Say only "a 19th-century Icelandic manuscript" |
| CH-19 wild rue | Only the smoke. Leave out any rhyme said over it, since these may call on holy people. **Not checked** |

The holed "hirizi" charm on dhows and Tuareg, Hausa and Wolof leather packets are Muslim talismans, so they stay out as well.

## 2. How to read the entries

- **Fields** follow `Charm` in `charmTypes.ts`. `Uses` and `kept` are given with the app's own words. `traditions` becomes the list of peoples in [the app plan](fit.md), step W3. All of these belong to step W8.
- **App text** has passed the two writing skills. No Thai reader has checked it, and Thai spellings of foreign names are mine.
- **Sources:** **2** is two that don't copy each other, **1** is one good one, **1p** is a popular page or a seller. "Search only" means I did not open the page.
- **"Ours"** marks advice of mine about safety or respect that no source gives.
- **An outsider?** answers whether someone from outside may buy or wear it, and who says so. Where nobody has said, the entry says that.
- `goodDay` stays empty for all of them. None needs a blessing day.

| Id | Charm | People or place | Region | Sources |
|---|---|---|---|---|
| C-01 | Doll that always gets up | Burma | South-East Asia | 2 |
| C-02 | Pair of golden owls | Burma | South-East Asia | 2 |
| C-03 | Three-colour thread | Balinese Hindus | South-East Asia | 2 |
| C-04 | Mulberry bracelet | Vietnam | South-East Asia | 1p |
| C-05 | Knotted protection cord | Tibetan Bön and Buddhist | Himalaya | 1 |
| C-06 | Endless knot, *ulzii* | Mongolia | Mongolia | 1p |
| C-07 | Black and white cord, *alaja* | Turkmen | Central Asia | 1p |
| C-08 | Chilli in the embroidery | Uzbek | Central Asia | 2 |
| C-09 | Wooden *daghdghan* | Armenian | Caucasus | 1p |
| C-10 | Seven Eyes disc | Iraq and the Levant | Middle East | 2 |
| C-11 | Scarab | Ancient Egypt | North Africa | 2 |
| C-12 | Agadez pendant | Tuareg | Sahara | 2 |
| C-13 | Kiffa beads | Women of Mauritania | West Africa | 1p |
| C-14 | Akuaba | Asante and Fante, Ghana | West Africa | 2 |
| C-15 | Sun flower on the door | Basque Country | Europe | 2 |
| C-16 | *Su coccu* | Sardinia | Europe | 2 |
| C-17 | *Sølje* silver brooch | Norway | Europe | 1p |
| C-18 | Stone with a hole | England | Europe | 2 |
| C-19 | White heather | Scottish Highlands | Europe | 2 |
| C-20 | Sixpence in the shoe | England | Europe | 1 |
| C-21 | *Gouri* and the pomegranate | Greece | Europe | 1p |
| C-22 | Lucky pig and friends | Germany and Austria | Europe | 2 |
| C-23 | Jet hand | Spain | Europe | 2 |
| C-24 | Nénette and Rintintin | Paris, 1918 | Europe | 2 |
| C-25 | Eyes on the boat | Malta | Europe | 2 |
| C-26 | *Bulla* and *lunula* | Ancient Rome | Europe | 2 |
| C-27 | Worry dolls | Highland Guatemala | Americas | 1p |
| C-28 | Three-legged pig | Pomaire, Chile | Americas | 1p |
| C-29 | Bull on the roof | Puno, Peru | Americas | 2 |
| C-30 | *Penca de balangandãs* | Black women of Bahia, Brazil | Americas | 1 |
| H-01 | Lei | Native Hawaiian | Pacific | hold |
| H-02 | Pounamu pendant | Māori | Pacific | hold |

## 3. The charms

### South-East Asia, Tibet and Mongolia

**C-01. Pyit taing htaung, the doll that always gets up** · ပစ်တိုင်းထောင် · ตุ๊กตาล้มลุกพม่า
- *Looks:* an egg-shaped, smiling doll of papier-mâché with clay in the base. Knock it over and it rights itself.
- *For:* not giving up. Uses: `luck`, `work`. Kept: `home`.
- *Keep or give:* sold near pagoda gates and given to children.
- *An outsider?* Yes. It is a toy, sold openly.
- *Fakes:* plastic ones have pushed out the paper ones, and few makers are left in Sagaing. A handmade one shows brush marks and is very light (ours).
- *Age:* traditional; no source gives a date.
- *Leave out:* politics. The doll is also a sign of endurance for students in today's conflict.
> **EN** A smiling paper doll that stands up again however hard you knock it over. In Burma it stands for getting back on your feet. Put it on your desk, and give it a push on a bad day.
> **TH** ตุ๊กตากระดาษหน้ายิ้มจากพม่า ผลักแรงแค่ไหนก็ลุกขึ้นมาเอง คนพม่าใช้แทนใจที่ล้มแล้วลุกได้ วางไว้บนโต๊ะทำงาน วันไหนเหนื่อยก็ลองผลักดูสักที
- *Sources:* [Thailex](https://thailex.info/THAILEX/THAILEXENG/LEXICON/Lexicon%20-%20pyit%20taing%20daung.htm), [Parami University](https://pyittainghtaung-resilience.parami.edu.mm), [SilverKris](https://silverkris.singaporeair.com/inspiration/arts-culture/heritage/future-traditional-toys-myanmar/). Makers: [The Star, 2026](https://www.thestar.com.my/aseanplus/2026/01/23/passion-over-profit-one-man039s-struggle-to-keep-myanmar039s-paper-art-alive) (search only).

**C-02. Zee kwet, the pair of golden owls** · ဇီးကွက် · นกฮูกทองคู่
- *Looks:* two round gold owls of papier-mâché, one male and one female.
- *For:* luck and a comfortable home. Uses: `luck`, `money`. Kept: `home`.
- *Keep or give:* always as a pair. They are also given to children.
- *An outsider?* Yes, sold openly. *Age:* not found.
- *Worth saying:* the app's owl sign is a bad one. In Burma this owl is a good one, so link the two cards.
> **EN** Two gold paper owls, a male and a female, kept together at home for luck and prosperity. Many Thais worry when an owl calls. In Burma this little owl is good news.
> **TH** นกฮูกกระดาษสีทองตัวผู้กับตัวเมีย คนพม่าตั้งไว้คู่กันในบ้านให้มีโชคมีเงิน คนไทยหลายคนไม่สบายใจเวลาได้ยินเสียงนกฮูก แต่ที่พม่านกฮูกตัวเล็กคู่นี้เป็นของมงคล
- *Sources:* [Thailex on the owls](https://thailex.info/THAILEX/THAILEXENG/LEXICON/Lexicon%20-%20zee%20kwet.htm), SilverKris as above.

**C-03. Tridatu, the three-colour thread** · gelang tridatu · ด้ายสามสีบาหลี
- *Looks:* red, white and black thread twisted into one bracelet. The colours stand for Brahma, Shiva and Vishnu.
- *For:* protection, and remembering God. Uses: `protection`. Kept: `worn`.
- *Keep or give:* some temples give one after prayers. It has been through a ceremony first. Wear it on the right wrist or round the neck, never on the foot.
- *An outsider?* Yes, according to detikBali and Good News From Indonesia, if it is worn with respect. I found no ruling from Bali's Hindu council.
- *Fakes:* shops sell plain ones as souvenirs. Those are only thread, so don't pay more for a "blessed" one from a shop (ours).
- *Age:* told as going back to the 14th or 15th century and the temple of Dalem Ped on Nusa Penida. That is tradition, not a dated record.
- *Leave out:* Ratu Gede Mecaling punishing people, which is part of the origin story.
> **EN** Red, white and black threads for the three great gods of Balinese Hindus. Some temples in Bali tie one on after prayers. Wear it on your right wrist or round your neck, not on your ankle.
> **TH** ด้ายแดง ขาว ดำ แทนพระพรหม พระศิวะ และพระวิษณุของชาวฮินดูบาหลี บางวัดผูกให้หลังไหว้เสร็จ ใส่ข้อมือขวาหรือคล้องคอ ไม่ใส่ที่ข้อเท้า
- *Sources:* [detikBali](https://www.detik.com/bali/berita/d-6694162/gelang-tridatu-jimat-pelindungnya-orang-bali), [Good News From Indonesia, 2026](https://www.goodnewsfromindonesia.id/2026/08/05/gelang-tridatu-sejarah-makna-warna-aturan-pakai-dan-filosofinya), [NOW! Bali](https://www.nowbali.co.id/tridatu-the-colours-of-balis-holy-trinity/).

**C-04. Mulberry bracelet** · vòng dâu tằm · กำไลไม้หม่อนเวียดนาม
- *Looks:* small pieces of mulberry twig on a string, sometimes with a bell.
- *For:* keeping bad things away from children. Adults wear it for luck too. Uses: `protection`. Kept: `worn`.
- *An outsider?* Sold openly; no rule found. *Age:* called traditional, no date.
- *Leave out:* that babies sleep or feed better, and that the wood kills germs. Sellers claim both.
- *Safety:* beads and strings are a choking danger. A Vietnamese health site gives the warning. Use the nazar card's line, with "not on babies or small children".
> **EN** A bracelet of mulberry twigs that Vietnamese families give so a child will be safe. Adults wear one for luck. Don't put it on a baby: small beads can come off and choke.
> **TH** กำไลจากกิ่งหม่อนที่ครอบครัวเวียดนามให้เด็กเพื่อคุ้มครอง ผู้ใหญ่ก็ใส่เอาโชค ไม่ใส่ให้ทารกหรือเด็กเล็ก เพราะลูกปัดหลุดเข้าปากติดคอได้
- *Sources:* [Hoàng Hà Mobile's article](https://hoanghamobile.com/tin-tuc/y-nghia-vong-dau-tam/), [Hello Bacsi](https://hellobacsi.com/nuoi-day-con/be-0-1-tuoi/cham-soc-be/cach-lam-vong-dau-tam/) (its choking advice: search only).

**C-05. Sungdu, the knotted protection cord** · བསྲུང་མདུད་ · ด้ายปมคุ้มครองทิเบต
- *Looks:* a cord in one or more of five colours, with a special square knot in the middle.
- *For:* protection. Uses: `protection`. Kept: `worn`.
- *Keep or give:* **a lama gives it.** Only someone who has done the practice may tie the knot. Wear it for at least three nights, above the waist. Never undo the knot. Keep it afterwards somewhere respectful, or burn it.
- *An outsider?* You may receive one. The source, a Bön teacher's site, says nothing on whether a non-Buddhist may ask.
- *Fakes:* shops sell "Tibetan protection bracelets" made by nobody in particular. Don't sell or recommend them (ours).
- *Age:* not found. *Set* `temple: true`.
> **EN** A cord with one special knot, tied by a Tibetan lama while he recites. If a lama gives you one, wear it for at least three nights and don't undo the knot. A cord from a shop is just a bracelet.
> **TH** ด้ายที่ลามะทิเบตผูกปมพิเศษไว้พร้อมสวด ถ้าได้รับมาให้ใส่อย่างน้อยสามคืน อย่าแก้ปม และเก็บไว้ในที่สูง ส่วนแบบที่ขายตามร้านเป็นแค่กำไลเส้นหนึ่ง
- *Source:* [Nine Ways (Raven Cypress Wood)](https://ravencypresswood.com/2018/07/14/receiving-blessings-and-protection/), about Yungdrung Bön. Buddhists have the same custom; the University of Virginia page on it came back empty.

**C-06. Ulzii, the endless knot** · өлзий · ลายปมไม่รู้จบมองโกเลีย
- *Looks:* one line woven through itself with no end, on doors, boxes and felt.
- *For:* long life, and keeping bad spirits away. Uses: `protection`, `luck`. Kept: `home`.
- *An outsider?* No objection found. It is ordinary decoration and one of the eight Buddhist lucky signs, so don't put it on shoes or a floor mat (ours).
- *Age:* not found. The Buddhist sign comes from India.
- *Leave out:* the *khas* that often sits beside it. It is a swastika.
> **EN** A line that weaves through itself and never ends. Mongolians put it around the home for a long life. Hang it on a wall, not on the floor.
> **TH** ลายเส้นที่สานวนไม่มีต้นไม่มีปลาย คนมองโกเลียประดับไว้ในบ้านให้อายุยืน แขวนผนังได้ อย่าใช้เป็นลายพรมเช็ดเท้า
- *Source:* [Eternal Landscapes](https://eternal-landscapes.co.uk/the-auspicious-symbols-of-mongolia-a-snapshot/), a tour company in Mongolia. Weak: find a Mongolian page before building.

### Central Asia and the Caucasus

**C-07. Alaja, the black and white cord** · alaja · ด้ายขาวดำเติร์กเมน
- *Looks:* light and dark threads twisted together. The name means "striped".
- *For:* turning away an envious look. Uses: `protection`. Kept: `both`: a thin one on the wrist, neck or clothes, a thick one over the door.
- *Beside it:* small wooden triangles called *dagdan*, from a mountain tree of the same name. One line on this card is enough.
- *An outsider?* No objection found; sold to visitors. *Age:* called ancient, with no dated source.
> **EN** A black and white cord from Turkmenistan, worn on the wrist or hung over the door against envious looks. You can twist your own from two colours of wool.
> **TH** เชือกถักสีขาวสลับดำจากเติร์กเมนิสถาน ใส่ข้อมือหรือแขวนเหนือประตูกันสายตาอิจฉา ใช้ไหมพรมสองสีถักเองก็ได้
- *Sources:* [Advantour](https://www.advantour.com/turkmenistan/traditions/talismans.htm), [Ayan Travel](https://ayan-turkmenistan.travel/turkmen-alaja.html), both travel companies; the second is Turkmen. A [museum in Saxony-Anhalt](https://st.museum-digital.de/pdf/object/82938.pdf?lang=en) has silver *dagdan* of 1901 to 1925 (search only).

**C-08. Chilli in the embroidery** · suzani · พริกในผ้าปักซูซานี
- *Looks:* small curved chillies among the flowers of an embroidered cloth from Bukhara, Nurata and nearby towns.
- *For:* chilli against the evil eye, pomegranate for a big family, almond for a long life. Uses: `protection`. Kept: `home`.
- *Keep or give:* women made them for a bride's new home, several stitching one cloth in strips.
- *An outsider?* Yes. Makers sell them for a living.
- *Fakes:* many are now sewn by machine in very bright dyes. On a handmade one the pattern often doesn't quite meet where the strips join.
- *Age:* museums hold 19th-century pieces; the craft is some hundreds of years old.
> **EN** Look closely at an Uzbek wall cloth and you may find chillies among the flowers. They are there against envious looks. Handmade ones have small mismatches where the strips were joined.
> **TH** ผ้าปักผืนใหญ่จากอุซเบกิสถานมักมีลายพริกซ่อนอยู่ในดอกไม้ ปักไว้กันสายตาอิจฉา ผ้าปักมือดูได้จากรอยต่อที่ลายเหลื่อมกันนิดหน่อย
- *Sources:* [Google Arts & Culture record](https://artsandculture.google.com/asset/polychrome-embroidered-suzani-with-floral-motifs/iAGMuUnZFx4pxg), [Middle East Eye](https://www.middleeasteye.net/discover/uzbek-embroidery-meet-women-reviving-craft-suzani), [Textile Museum, Washington](https://collectionstories.museum.gwu.edu/suzani-from-uzbekistan/).

**C-09. Daghdghan** · դաղդղան · เครื่องรางไม้อาร์เมเนีย
- *Looks:* a carved piece of wood from a tree people held sacred: a crescent, a triangle, or a little barrel for a cot.
- *For:* guarding people, animals and the stored grain. Uses: `protection`. Kept: `home`.
- *An outsider?* Sold as folk craft; no objection found.
- *Age:* said to be from before writing; no dated source.
- *Leave out:* walking under the tree for a son. **Don't use a version with a cross.**
> **EN** A small piece of carved wood, often a crescent or a triangle, that Armenian families hung in the house, on the cattle and on the grain jars to keep them safe.
> **TH** ไม้แกะชิ้นเล็กรูปจันทร์เสี้ยวหรือสามเหลี่ยม คนอาร์เมเนียแขวนไว้ในบ้าน ที่คอวัว และที่ไหเก็บข้าว ให้ช่วยดูแล
- *Source:* [ArmGeo](https://www.armgeo.am/en/?p=57118). One popular page: get a museum page before building.

### The Middle East and Africa

**C-10. Seven Eyes** · سبع عيون (*sabaʿ ʿuyun*) · แผ่นเจ็ดตาสีฟ้า
- *Looks:* a round disc glazed bright blue, with seven holes.
- *For:* keeping envy away. Uses: `protection`. Kept: `both`, small in jewellery, large on a wall.
- *An outsider?* Sold openly in Iraq, Jordan and Syria for a dollar or two.
- *Fakes:* newer ones are enamel or plastic. That is fine for a wall, so just don't pay an "antique" price (ours).
- *Age:* today's shape has little written about it. A researcher suggested that it comes from a Roman disc with seven dots, another author thinks of the Eye of Horus, and neither is proven.
- *Religion:* the page and the maker explain it by envy alone. **Leave out** pieces with writing on them, and don't name the holy city where the maker works.
> **EN** A bright blue disc with seven holes, hung on walls in Iraq, Syria and Jordan. The seven eyes watch for envy. Nobody is sure how old it is.
> **TH** แผ่นกลมสีฟ้าสดเจาะเจ็ดรู คนอิรัก ซีเรีย และจอร์แดนแขวนผนังบ้าน เชื่อว่าเจ็ดตานี้คอยกันความอิจฉา ไม่มีใครแน่ใจว่าเก่าแค่ไหน
- *Sources:* [Bedouin Silver](https://bedouinsilver.com/seven-eyes-saba-uyun/) (by a jewellery historian), [an Iraqi workshop](https://news.yahoo.com/inside-iraqi-workshop-traditional-talismans-174604671.html).

**C-11. Scarab, ancient Egypt** · *kheper* · แมลงปีกแข็งอียิปต์ (สคารับ)
- *Looks:* a small beetle in stone or glazed ware, flat underneath with writing or a pattern.
- *For:* the sun coming back each morning, and so new life. Uses: `protection`, `luck`. Kept: `worn`.
- *Keep or give:* everyone could afford one. Most were made for the living, on a cord or a ring, and served as seals too.
- *An outsider?* The religion is no longer kept, so a new one is open to all.
- *Fakes:* "ancient" ones sold to tourists are mostly new. Never buy a real one without papers; it may be looted (ours).
- *Age:* known from the Old Kingdom; common as seals from the 12th dynasty, nearly 4,000 years ago.
> **EN** Egyptians saw a beetle rolling its ball and thought of the sun crossing the sky. They wore small stone beetles for protection and a new start. Buy a new one: a real one may have been dug up illegally.
> **TH** ชาวอียิปต์โบราณเห็นแมลงกลิ้งก้อนกลมแล้วนึกถึงดวงอาทิตย์ที่ขึ้นใหม่ทุกเช้า จึงพกแมลงหินชิ้นเล็กไว้คุ้มครองและเริ่มต้นใหม่ ซื้อของทำใหม่ก็พอ ของเก่าแท้อาจเป็นของที่ถูกลักลอบขุด
- *Sources:* [McClung Museum, University of Tennessee](https://mcclungmuseum.utk.edu/1996/01/01/sacred-scarab/), Kunz, *The Curious Lore of Precious Stones*, 1913, [pp. 115–118](https://archive.org/details/curiousloreprec00kunz).

**C-12. Agadez pendant, Tuareg** · *taneghelt* · จี้อากาเดซของชาวทัวเร็ก
- *Looks:* cast silver, with a ring at the top and pointed arms. The French called it a "cross"; the college museum that holds one says it is "perhaps not influenced by Christianity", so don't use that word in the title.
- *For:* the four directions and safe travel. Uses: `travel`, `protection`. Kept: `worn`.
- *Keep or give:* two ethnologists heard a father say to his son, "I give you the four directions of the world." A groom gives them to his bride.
- *An outsider?* Yes. The smiths, *inadan*, make them for sale.
- *Fakes:* buy from a Tuareg smith or a fair-trade seller, and ask if it is silver (ours).
- *Age:* town names for the different shapes probably began in colonial times. Owners asked about its meaning usually give vague answers, and the card should say so.
- *Leave out:* the end of the father's sentence, about dying; the leather packets that hold verses.
> **EN** A silver pendant from the Sahara. One Tuareg father gave it to his son with the words "I give you the four directions of the world." Many owners say only that it has always been worn.
> **TH** จี้เงินจากทะเลทรายซาฮารา พ่อชาวทัวเร็กคนหนึ่งให้ลูกชายพร้อมคำพูดว่า "พ่อให้ทั้งสี่ทิศของโลกแก่ลูก" ถ้าถามความหมาย หลายคนตอบแค่ว่าใส่กันมานานแล้ว
- *Sources:* [Wikipedia](https://en.wikipedia.org/wiki/Agadez_Cross) quoting Dieterlen and Ligers, [Kenyon College](https://digital.kenyon.edu/exhibit/arthistorystudycollection/africa/cross-of-agadez/), [Horniman Museum](https://www.horniman.ac.uk/object/2007.166).

**C-13. Kiffa beads, Mauritania** · ลูกปัดแก้วคิฟฟา
- *Looks:* tiny triangles, diamonds and cones of powdered glass, striped, often with eye shapes.
- *For:* protection. Uses: `protection`. Kept: `worn`: triangles in the hair, diamonds on the wrist.
- *Keep or give:* women grind glass, paint each bead with a needle and bake it in a sardine tin.
- *An outsider?* Collectors buy them and women's groups make them for sale again.
- *Fakes:* old ones are rare and dear, so cheap "old Kiffa" isn't old (ours). *Age:* first written about in 1949; the craft may be centuries older, but nothing dug up proves it.
- *Leave out:* fertility, and one collector's reading of a pattern as "God's protection".
> **EN** Women in Mauritania grind glass, paint each bead with a needle and bake it in a sardine tin. They wear the tiny striped beads for protection.
> **TH** ผู้หญิงในมอริเตเนียบดแก้วเป็นผง ใช้เข็มวาดลายทีละเม็ด แล้วเผาในกระป๋องปลาซาร์ดีน ได้ลูกปัดลายเล็กๆ ใส่ไว้คุ้มครองตัว
- *Sources:* [Wikipedia](https://en.wikipedia.org/wiki/Kiffa_beads); Opper and Opper in [*Beads*, 1993](https://surface.syr.edu/beads/vol5/iss1/7) (the page came back empty).

**C-14. Akuaba, Asante and Fante** · *akuaba* · ตุ๊กตาอากัวบา
- *Looks:* a wooden doll with a large flat round head and a long neck.
- *For:* the hope of a child. It is also a picture of beauty. Uses: `luck`. Kept: `home`.
- *Keep or give:* in the legend a woman called Akua carried one on her back and later had a child. A priest blessed the real ones, and they were brought back in thanks.
- *An outsider?* Carvers sell unblessed ones to everybody. Describe the custom and don't tell people to do it.
- *Fakes:* "old, used" ones are often artificially aged (ours). *Age:* museum pieces from about 1880.
- *Respect:* one line, "It is a wish, not a treatment." Never link it to a pregnancy reading. If Po would rather avoid the subject, this is the first to drop.
> **EN** A flat-headed wooden doll from Ghana, named after Akua, who in the story carried one on her back while she hoped for a child. Today many people keep one for its beauty. It is a wish, not a treatment.
> **TH** ตุ๊กตาไม้หัวกลมแบนจากกานา ชื่อมาจากอากัว หญิงในตำนานที่แบกตุ๊กตาไว้บนหลังระหว่างที่หวังจะมีลูก ทุกวันนี้หลายคนตั้งไว้เพราะสวย เป็นคำอธิษฐาน ไม่ใช่วิธีรักษา
- *Sources:* [Science Museum Group](https://collection.sciencemuseumgroup.org.uk/objects/co104414/akuaba-doll-west-africa-1880-1930), [Sainsbury Centre](https://sainsburycentre.ac.uk/?p=31700).

### Europe

**C-15. Eguzkilore, the sun flower on the door, Basque Country** · *eguzkilore* · ดอกตะวันบนประตูชาวบาสก์
- *Looks:* a dried silver thistle, like a small sun.
- *For:* keeping night spirits out. Uses: `protection`. Kept: `home`.
- *Story:* the earth goddess gave people the moon, then the sun, and then this flower for the nights.
- *An outsider?* Yes, as jewellery, pottery or prints. **Never the plant:** it is rare and may not be picked.
- *Age:* called centuries old; no date found.
> **EN** Basque farmhouses have a dried thistle on the door that looks like a small sun. Evil spirits can't stand sunlight, so it guards the house at night. The plant is rare and protected, so get one in clay or metal.
> **TH** บ้านไร่ของชาวบาสก์ติดดอกทิสเซิลแห้งรูปเหมือนพระอาทิตย์ดวงเล็กไว้ที่ประตู เชื่อว่าสิ่งไม่ดีกลัวแสงอาทิตย์ จึงช่วยเฝ้าบ้านตอนกลางคืน ต้นจริงหายากและห้ามเก็บ เลือกแบบดินเผาหรือโลหะแทน
- *Sources:* [Buber's Basque Page](https://buber.net/Basque/2025/01/05/basque-fact-of-the-week-the-eguzkilore/), [Turismo Vasco](https://turismovasco.com/en/basque-country/eguzkilore-the-protective-plant-of-the-basque-people/).

**C-16. Su coccu, Sardinia** · *su coccu*, *sa sabegia* · ลูกหินดำซาร์ดิเนีย
- *Looks:* a round black stone, onyx or obsidian, between two silver cups.
- *For:* a "good eye" that looks back at the evil eye. Uses: `protection`. Kept: `worn`.
- *Keep or give:* a present for newborns and brides. If it breaks, it took the harm for you.
- *An outsider?* Yes, jewellers sell it. Ask for onyx or obsidian, not coral.
- *Age:* the state catalogue lists Sardinian evil-eye amulets from the 16th or 17th century (search only). The newspaper's "Nuragic", over 2,000 years, is a guess.
- *Religion:* prayers called *brebus* are said over it. Leave them out. The stone is explained by its colour and shape.
- *Safety:* not on babies, for the reason given on the nazar card.
> **EN** A round black stone in a silver cup, which Sardinians call a good eye. It looks back at envious ones. If it cracks, people say it did its job.
> **TH** หินดำกลมในถ้วยเงินจากเกาะซาร์ดิเนีย เปรียบเหมือนตาดีที่จ้องสายตาอิจฉากลับไป ถ้าร้าวถือว่ารับแทนเราแล้ว
- *Sources:* [L'Unione Sarda](https://www.unionesarda.it/bella-sardegna/su-coccu-lamuleto-magico-della-sardegna-i97ada1y), Budge, *Amulets and Superstitions*, 1930, [p. 316](https://archive.org/details/amuletssuperstit00budg) (as *pinnadellu*, in jet), [the state catalogue](https://catalogo.beniculturali.it/detail/HistoricOrArtisticProperty/2000056503) (search only).

**C-17. Sølje, Norway** · *sølje* · เข็มกลัดเงินนอร์เวย์
- *Looks:* a silver brooch hung with tiny shining spoons.
- *For:* silver was believed to keep trolls and the hidden people away. Uses: `protection`. Kept: `worn`.
- *Keep or give:* a small one for a new baby, a bigger one at sixteen, more at a wedding, then handed down.
- *An outsider?* Anyone may wear one. It goes with national dress in Norway, so people may ask about your family (ours).
- *Age:* museums hold 19th-century brooches. The troll story comes from families and shops; I found no museum page for it.
- *Leave out:* baptism.
> **EN** A Norwegian silver brooch with little hanging spoons that flash in the light. One family pinned a tiny one to the baby's pillow against trolls. Pin yours to a coat: pins and pillows don't mix.
> **TH** เข็มกลัดเงินนอร์เวย์ห้อยแผ่นเล็กๆ ที่วับแสง บางบ้านเคยกลัดอันจิ๋วไว้ที่หมอนเด็กกันโทรลล์ ถ้ามีไว้ให้กลัดเสื้อนอกแทน เข็มกับหมอนอยู่ด้วยกันไม่ปลอดภัย
- *Sources:* [Twin Cities PBS](https://www.tptoriginals.org/worn-within-how-did-solje-become-norwegian-heirlooms/), a silversmith's own story; [V&A brooch](https://collections.vam.ac.uk/item/O118017/brooch-unknown) (search only).

**C-18. Hag stone, England** · *hag stone*, *adder stone* · หินมีรูอังกฤษ
- *Looks:* a beach pebble or flint with a hole made by nature.
- *For:* keeping witches off, or simply luck. Uses: `protection`, `luck`. Kept: `home`.
- *Keep or give:* find one yourself and hang it by a door or shed on a string. In Dorset they hung over stables.
- *An outsider?* Yes. Take one from a beach only where that is allowed (ours).
- *Fakes:* drilled ones have a straight, even hole (ours).
- *Age:* Pitt Rivers took one from a carter's cottage door near Salisbury by 1881.
- *Leave out:* nightmares as a cure, and the druid eggs in Pliny, which are not the same thing.
> **EN** A pebble with a natural hole. English farmers hung them over stable doors against witches, and one was still nailed to a carter's cottage in 1881. The best ones are the ones you find yourself.
> **TH** ก้อนหินที่มีรูเองตามธรรมชาติ ชาวไร่อังกฤษแขวนไว้เหนือประตูคอกม้ากันแม่มด ปี ค.ศ. 1881 ยังมีคนตอกติดประตูบ้านอยู่ เดินเจอเองริมทะเลจะดีที่สุด
- *Sources:* [Pitt Rivers Museum](https://england.prm.ox.ac.uk/englishness-Dorset-hag-stone.html), [Horniman Museum](https://horniman.ac.uk/?p=11746).

**C-19. White heather, Scotland** · *lucky white heather* · ดอกเฮเทอร์ขาว
- *Looks:* a sprig of ordinary heather that happens to flower white.
- *For:* luck, in exams and weddings above all. Uses: `luck`, `study`, `love`. Kept: `worn`.
- *An outsider?* Yes. Buy a grown sprig and leave the wild one.
- *Fakes and pressure:* sellers in British streets push a sprig into your hand and then ask for money. Say no and give it back (ours).
- *Age:* Queen Victoria wrote in 1884 that no Highlander would pass it by. The tale of Malvina's tears comes from the 18th-century "Ossian" poems, so don't call it ancient.
> **EN** White heather is rare, so finding it is lucky. In 1884 Queen Victoria saw her servant jump down to pick some, because no Highlander would pass it by. People still give a sprig before an exam or a wedding.
> **TH** ดอกเฮเทอร์สีขาวหายาก ใครเจอถือว่าโชคดี ปี ค.ศ. 1884 ควีนวิกตอเรียเล่าว่าคนรับใช้กระโดดลงไปเก็บทันที เพราะชาวไฮแลนด์ไม่มีใครเดินผ่านเฉยๆ คนยังให้กันก่อนสอบหรือวันแต่งงาน
- *Sources:* [Trees for Life](https://treesforlife.org.uk/forest/mythology-folklore/heather2/), [Plant-Lore](https://www.plant-lore.com/?p=9081).

**C-20. Sixpence in the bride's shoe, England** · เหรียญหกเพนนีในรองเท้าเจ้าสาว
- *Looks:* an old silver coin.
- *For:* a couple's luck and money. Uses: `love`, `money`. Kept: `worn`, on the day.
- *Do:* tape it inside the shoe so it can't slip (ours).
- *An outsider?* Yes. *Fakes:* old sixpences are common, so a dear one is overpriced (ours). From 1920 on they weren't pure silver (general knowledge, not checked).
- *Age:* late Victorian. The rhyme is from 1871; the coin line came later.
> **EN** The last line of the rhyme "something old, something new" puts a silver sixpence in the bride's shoe, for luck and money. It is a Victorian custom. Tape the coin down or it will hurt.
> **TH** กลอนแต่งงานของอังกฤษจบด้วยการใส่เหรียญหกเพนนีในรองเท้าเจ้าสาว ให้โชคดีมีเงินใช้ ธรรมเนียมนี้เริ่มสมัยวิกตอเรีย แปะเทปไว้ด้วยจะได้ไม่เจ็บเท้า
- *Source:* [The Phrase Finder](https://phrases.org.uk/meanings/327600.html). The love, `luck` and money meaning is from wedding sites (search only).

**C-21. Gouri and the pomegranate, Greece** · γούρι, ρόδι · กูรี ของนำโชคปีใหม่กรีก
- *Looks:* a small charm with the year on it, often a pomegranate in metal, glass or clay.
- *For:* luck in the coming year. Uses: `luck`, `money`. Kept: `both`.
- *Do:* give a new one each New Year. Some families break a real pomegranate on the doorstep: the more seeds, the better the year.
- *An outsider?* Yes, sold everywhere.
- *Age:* pomegranates are an old Greek sign of plenty. Yearly charms as jewellery are said to have come back about 50 years ago (search only).
- *Religion:* some families take the fruit to church first and call the day St Basil's. Leave both out. Leave out the eye and cross versions of the charm too.
> **EN** *Gouri* means both luck and a lucky charm. Greeks give one with the new year's date on it, often a pomegranate. Some break a real one on the doorstep, and more seeds mean more luck.
> **TH** กูรีแปลได้ทั้งโชคและของนำโชค คนกรีกให้กันตอนปีใหม่ มักเป็นรูปทับทิมและมีเลขปี บางบ้านปาทับทิมจริงหน้าประตู เมล็ดกระจายมากยิ่งโชคดี
- *Sources:* Greek Reporter on [gouri](https://greekreporter.com/2025/01/01/gouri-greek-lucky-charm-new-year/) and [pomegranates](https://greekreporter.com/2026/01/01/pomegranate-the-ancient-greek-symbol-of-life-good-fortune-for-the-new-year/).

**C-22. Lucky pig, chimney sweep and penny, Germany and Austria** · *Glücksbringer* · หมูนำโชคเยอรมัน
- *Looks:* a marzipan pig, a tiny chimney sweep, a one-cent coin, a ladybird or a clover.
- *For:* a good start to the year. Uses: `luck`, `money`. Kept: `home`, or eaten.
- *Do:* give a small one on 31 December. The sweep is lucky because he kept the house from burning down.
- *An outsider?* Yes. In Upper Austria people spend 4 to 20 euros on theirs.
- *Age:* sweeps travelled for work in the Middle Ages, and a pig stood for luck in a board game of the 15th century. Why pigs are lucky is not known.
- *Don't:* give a pig to a Muslim or Jewish friend without thinking. That is manners, not doctrine, so keep it out of the card or say "check that your friend likes pigs".
> **EN** On New Year's Eve Germans and Austrians give each other a marzipan pig, a tiny chimney sweep or a lucky penny. "I had pig", *Schwein gehabt*, means "I got lucky."
> **TH** คืนส่งท้ายปี คนเยอรมันกับออสเตรียให้หมูขนมอัลมอนด์ ตุ๊กตาคนกวาดปล่องไฟ หรือเหรียญนำโชคกัน ถ้าพูดว่า "ได้หมูมา" แปลว่าโชคดี
- *Sources:* [Austrian chamber of commerce](https://www.wko.at/ooe/news/gluecksbringer1), [Deutsche Handwerks Zeitung](https://www.deutsche-handwerks-zeitung.de/?p=161671), [More Than Beer and Schnitzel](https://morethanbeerandschnitzel.com/glucksbringer-good-luck-charms-in-germany/).

**C-23. Jet hand, Spain** · *higa de azabache* · กำปั้นหินดำสเปน
- *Looks:* a small fist in polished black jet with the thumb between two fingers.
- *For:* turning away the evil eye. Uses: `protection`. Kept: `worn`.
- *Use it with* CH-12, the figa: one card, two materials. Keep that card's warning that the hand sign is rude in some countries.
- *An outsider?* Yes. Asturian workshops around Villaviciosa sell jet.
- *Fakes:* very common, in black glass and burnt bone since long ago and in factory materials since the 19th century. The Spanish state's own notice says so. Jet is light and warm to the touch; glass is cold and heavy (ours).
- *Age:* the fist sign goes back at least to Rome. Jet ones are Spanish. The V&A thinks they went out of use in the late 19th century; they are sold again now.
- *Religion:* the Church disapproved of it, so it stands alone. **Leave out** pilgrims, scallop shells and St James.
> **EN** A little black fist from Spain, carved in jet, against envious looks. Much "jet" is glass: real jet feels light and warm. Don't make the sign with your own hand, because in some countries it's rude.
> **TH** กำปั้นเล็กแกะจากเจ็ต อัญมณีสีดำของสเปน ใช้กันสายตาอิจฉา ของปลอมที่เป็นแก้วมีมาก เจ็ตแท้เบาและไม่เย็นมือ อย่าทำมือท่านี้ใส่ใคร บางประเทศถือว่าหยาบคาย
- *Sources:* [V&A](https://collections.vam.ac.uk/item/O383272/amulet-unknown), [Spain's official gazette, 2023](https://boe.es/boe/dias/2023/06/12/pdfs/BOE-A-2023-13947.pdf).

**C-24. Nénette and Rintintin, Paris** · ตุ๊กตาไหมพรมคู่แห่งปารีส
- *Looks:* a girl and a boy of knotted wool, an inch tall, joined by a thread.
- *For:* keeping each other safe. Uses: `protection`, `love`. Kept: `worn`.
- *Do:* make a pair and give it away. People said it worked only as a gift, and only while the two stayed together.
- *An outsider?* Yes. Nothing to buy: this is the best one to make at home.
- *Age:* named after an artist's dolls of 1913, a craze in the summer of 1918 while Paris was being shelled. The film dog Rin Tin Tin took his name from them.
> **EN** Two tiny wool dolls tied together. In 1918, with shells falling on Paris, people pinned them to their coats. They were said to work only if someone gave them to you. Make a pair for someone you care about.
> **TH** ตุ๊กตาไหมพรมจิ๋วสองตัวผูกติดกัน ปี ค.ศ. 1918 ตอนที่ปารีสถูกยิงปืนใหญ่ใส่ ผู้คนกลัดไว้ที่เสื้อ เชื่อกันว่าต้องมีคนให้ถึงจะได้ผล ลองทำให้คนที่ห่วงสักคู่
- *Sources:* [Postcard History](https://postcardhistory.net/?p=48151), [French Wikipedia](https://fr.wikipedia.org/wiki/N%C3%A9nette_et_Rintintin), [City of Paris photograph](https://quotidien-parisiens-grande-guerre.paris.fr/en/chapitre_xx_vue_19.html), a pair in the [Imperial War Museum](https://www.iwm.org.uk/collections/item/object/30083665).

**C-25. Eyes on the boat, Malta** · *luzzu* · ดวงตาบนเรือมอลตา
- *Looks:* a pair of painted or carved eyes on the bow of a bright fishing boat.
- *For:* seeing the way and coming home. Uses: `travel`, `protection`. Kept: `home`, as a small model or a photo.
- *An outsider?* Models are souvenirs. Don't climb on working boats (ours). *Fakes:* none that matter.
- *Age:* "from the Phoenicians" is what everyone says, and I found no proof. A 2018 article at the University of Malta says more than half the boats have eyes, and calls them protection.
- *Leave out:* the saints' names on many boats.
- *Good link:* Thai and Vietnamese boats are dressed or painted for safety as well (general knowledge).
> **EN** Maltese fishing boats have a pair of eyes on the bow to watch the way and bring the crew home. People say the Phoenicians started it, but nobody has proved that.
> **TH** เรือประมงมอลตามีดวงตาคู่หนึ่งที่หัวเรือ คอยมองทางและพาคนกลับบ้าน เล่ากันว่าสืบมาจากชาวฟินิเชีย แต่ยังไม่มีหลักฐานยืนยัน
- *Sources:* [University of Malta, 2018](https://um.edu.mt/library/oar/bitstream/123456789/36067/1/Luzzu_truths_2018.pdf), [Guide Me Malta](https://www.guidememalta.com/en/did-you-know-the-reason-behind-the-pair-of-eyes-at-the-front-of-a-luzzu-the-maltese-fishing-boat).

**C-26. Bulla and lunula, ancient Rome** · *bulla*, *lunula* · จี้คุ้มครองเด็กโรมัน
- *Looks:* a round locket for boys; a crescent moon for girls.
- *For:* keeping children from harm until they grew up. Uses: `protection`. Kept: `worn`.
- *Keep or give:* given nine days after birth. Boys put it off when they came of age, girls on their wedding day. Gold for the rich, leather or bronze for others.
- *An outsider?* History; a new crescent pendant is anyone's.
- *Age:* Etruscan pieces survive from the 3rd century BC. Whether girls ever wore a bulla is disputed.
- *Leave out:* what was usually inside (a phallus), unless Po wants a line like the one for *palad khik*.
> **EN** Roman boys wore a round locket and girls a crescent moon until they grew up. A boy took his off when he became a man, and a girl on her wedding day.
> **TH** เด็กชายโรมันใส่จี้ทรงกลม เด็กหญิงใส่จี้พระจันทร์เสี้ยว ให้คุ้มครองจนโต เด็กชายถอดเมื่อเป็นผู้ใหญ่ เด็กหญิงถอดในวันแต่งงาน
- *Sources:* [Wikipedia](https://en.wikipedia.org/wiki/Bulla_(amulet)), [Imperium Romanum](https://imperiumromanum.pl/en/curiosities/roman-children-wore-bulla/).

### The Americas

**C-27. Worry dolls, highland Guatemala** · *muñecas quitapenas* · ตุ๊กตาฝากกังวล
- *Looks:* dolls of wire and thread, up to about 5 cm, in Maya dress.
- *For:* leaving a worry with someone overnight. Uses: `calm`. Kept: `home`.
- *Do:* tell one doll one worry and put it under your pillow.
- *An outsider?* Yes. They are made to sell and to give.
- *Exploitation:* many are factory copies. Buy from a Guatemalan co-operative or a fair-trade shop that names the makers (ours).
- *Age:* the story names a Maya princess, Ixmucané, but no source gives a date and "ancient Maya" is unproven.
- *Safety:* tiny parts and wire; not for small children (ours).
> **EN** Before you sleep, tell each tiny doll one worry and put it under your pillow. It does the worrying while you rest. If a worry stays for weeks, tell a person too.
> **TH** ก่อนนอนเล่าเรื่องกังวลให้ตุ๊กตาฟังตัวละเรื่อง แล้วสอดไว้ใต้หมอน ให้ตุ๊กตากังวลแทนคืนหนึ่ง ถ้าเรื่องนั้นค้างอยู่หลายสัปดาห์ เล่าให้คนฟังด้วย
- *Sources:* [Wikipedia](https://en.wikipedia.org/wiki/Worry_doll); [Living in Guatemala](https://livinginguatemala.com/guides/guatemalan-worry-dolls/) says the origin isn't known (search only).

**C-28. Three-legged pig, Pomaire, Chile** · *chanchito* · หมูดินสามขา
- *Looks:* a small clay pig on three legs.
- *For:* love and good luck. Uses: `luck`, `love`. Kept: `home`.
- *Do:* give it to a friend. *An outsider?* Yes, potters sell it.
- *Fakes:* plain fired clay, a little uneven, from Pomaire. *Age:* not found, and nobody I read explains the three legs.
> **EN** A little clay pig on three legs from the potters of Pomaire. Chileans give one to a friend as a sign of love and good luck.
> **TH** หมูดินเผาสามขาตัวเล็กจากหมู่บ้านช่างปั้นโปไมเร คนชิลีให้เพื่อนแทนความรักและโชคดี
- *Sources:* [Ten Thousand Villages](https://tenthousandvillages.com/products/good-luck-pig), a fair-trade seller; [Wikipedia on Pomaire](https://en.wikipedia.org/wiki/Pomaire), which has no citation for it.

**C-29. Bull on the roof, Puno, Peru** · *torito de Pucará* · วัวดินบนหลังคา
- *Looks:* a pair of pottery bulls with tongues out and curled tails.
- *For:* a safe, happy and prosperous home. Uses: `protection`, `luck`. Kept: `home`.
- *Do:* always a pair. On the roof there, on a shelf anywhere else.
- *An outsider?* Yes. Peru's culture ministry promotes them, and 18 March is their national day. They are made in Checa Pupuja and named after the station at Pucará where they were sold.
- *Fakes:* buy from Puno potters (ours).
- *Age:* bulls came with the Spanish, so not Inca. Sellers who say "Inca" are wrong. (The first part is general knowledge.)
- *Leave out:* meanings for each colour (sellers only), the lottery that uses it, and the cross often set between the two (general knowledge).
> **EN** Two clay bulls on a roof in the Peruvian highlands look after the house and everyone in it. Keep them as a pair.
> **TH** วัวดินเผาคู่บนหลังคาบ้านแถบที่ราบสูงเปรู ช่วยดูแลบ้านและคนในบ้านให้อยู่ดีมีสุข ตั้งเป็นคู่เสมอ
- *Sources:* [Peru's Ministry of Culture](https://www.gob.pe/institucion/cultura/noticias/1369029-puno-celebro-el-dia-nacional-del-torito-de-pucara-con-danzas-y-feria-artesanal), [Andina news agency](https://andina.pe/agencia/noticia-torito-pucara-simbolo-de-perpetua-identidad-andina-569359.aspx).

**C-30. Balangandãs, Bahia, Brazil** · *penca de balangandãs* · พวงจี้เงินแห่งบาเยีย
- *Looks:* a bunch of silver charms on one clasp: fruit, animals, fists, coins.
- *For:* protection, and freedom. Enslaved Black women who were allowed to earn bought it piece by piece. The historian Tawany Rocha links a full bunch with buying one's freedom. Uses: `protection`, `luck`. Kept: `worn`.
- *An outsider?* Copies are sold as souvenirs. Some hang in Candomblé houses, so **describe it and don't offer one**.
- *Exploitation:* buy, if at all, from Black jewellers in Salvador (ours).
- *Age:* 18th and 19th centuries.
- *Leave out:* saints and crosses on some bunches, and the orixás.
> **EN** Black women in Bahia, many of them enslaved, bought silver charms one at a time and hung them on a clasp. A full bunch was protection, savings and a hope of freedom.
> **TH** ผู้หญิงผิวดำในรัฐบาเยีย หลายคนเป็นทาส เก็บเงินซื้อจี้เงินทีละชิ้นมาร้อยเป็นพวง พวงที่เต็มเป็นทั้งเครื่องคุ้มครอง เงินเก็บ และความหวังจะเป็นอิสระ
- *Source:* [Alma Preta](https://almapreta.com.br/?p=2706), a Black Brazilian news agency, quoting Rocha and the museum scholar Sura Carmo.

### The Pacific: both on hold

**H-01. Lei, Hawaiʻi.** A garland given for a welcome, a goodbye or a success. A Native Hawaiian lei maker, Britney Texeira, teaches it to visitors ([USA Today](https://ca.news.yahoo.com/does-lei-mean-hawaii-anyone-040008558.html)). The custom is open, and an outsider may accept and wear one. But she explains it as giving part of oneself, not as a lucky object. **It fits an article or the greeting customs in Signs better than Charms.** Don't turn it into a love or money charm.

**H-02. Pounamu pendant, Aotearoa New Zealand.** The culture check put the fish hook (*hei matau*) aside until a Māori adviser is asked. There is new evidence on part of it. In [RNZ, 16 December 2024](https://www.rnz.co.nz/life/culture/what-you-need-to-know-about-buying-and-gifting-pounamu), the Māori carver Joel Marsters calls the rule that you can't buy your own a "Pākehā marketing method". Another carver, Timoti Moran, says "You can definitely buy yourself one." The [Ngāi Tahu authentication scheme](https://ngaitahu.iwi.nz/te-runanga-o-ngai-tahu/our-work-pou/strategy-and-environment/pounamu/) (search only) gives a code that shows the stone and the carver, and illegal mining is a live problem. **So buying is open, but nobody quoted explains what a shape means or says it is a luck charm.** A line in the jade stone's buying advice is safe: "Look for the Ngāi Tahu code." Shapes and meanings still wait, and *hei tiki* stays out.

## 4. Lines for the buying guide

`buySafely.ts` is about Thai temples and Thai police. Three short parts would serve the world list (all ours, from the entries above):

| Part | English | Thai |
|---|---|---|
| Whose is it? | Buy from the people whose charm it is, or a shop that names the maker. | ซื้อจากคนในวัฒนธรรมนั้น หรือร้านที่บอกชื่อคนทำ |
| New is fine | Leave "ancient" pieces alone unless the papers are clear. They may be stolen or fake, and a new one means just as much. | ของที่อ้างว่าโบราณ ถ้าไม่มีเอกสารชัดเจนอย่าซื้อ อาจปลอมหรือถูกขโมยมา ของทำใหม่ก็มีความหมายเหมือนกัน |
| When not to buy | If someone puts a charm in your hand and asks for money, give it back. If it belongs to a temple or a teacher, wait until it is offered. | ถ้ามีคนยัดเครื่องรางใส่มือแล้วขอเงิน คืนไปได้เลย ถ้าเป็นของที่วัดหรือครูให้ รอให้ท่านมอบให้เอง |

## 5. The 34 stones: whose belief outside Asia is old?

`traditions.ts` marks 30 stones as Western because a seller says something about them. I checked each against old texts I could open:

- **Theophrastus**, *On Stones*, about 315 BC, in [Caley and Richards](https://kb.osu.edu/server/api/core/bitstreams/313aac34-8616-5596-883e-68ec8de91fdb/content).
- **Pliny**, *Natural History* 37, AD 77, on [Attalus](https://www.attalus.org/pliny/hn37b.html). He often reports a belief in order to mock it, and the card must say so.
- **Kunz**, *The Curious Lore of Precious Stones*, 1913, [Internet Archive](https://archive.org/details/curiousloreprec00kunz). He quotes older works: the Greek *Lithica*, Damigeron, Marbode (11th century), Volmar (13th) and others. Where I give those names I read them in Kunz, not in the original.
- **Budge**, *Amulets and Superstitions*, 1930, [Internet Archive](https://archive.org/details/amuletssuperstit00budg). Many of his lines have no date.

Old names don't match modern ones: *sapphirus* was often lapis, *topazos* was peridot and *smaragdus* covered many green stones. Marbode was a bishop, but his book is stone lore from older pagan authors, so it doesn't break the rule. Nearly every old book also claims cures. None may be printed.

### Traced, and close to what the card says

| Stone | Belief outside Asia that can be printed | Source |
|---|---|---|
| **Lapis lazuli** | Sumerians believed that a lapis amulet kept a god beside its wearer. In Egypt the chief judge wore an image of Truth in lapis | Budge, p. 317; Kunz, p. 119, citing Diodorus. This supports "a stone of truth since ancient Egypt". "Wisdom" is modern |
| **Carnelian** | Egyptians made amulets of it. The 13th-century Spanish *Lapidario* of King Alfonso X gives it to people too shy to speak, for courage | Kunz, pp. 63 and 119. Fits "courage" very well |
| **Turquoise** | A German book of the 13th century says that whoever wears it won't be hurt in a fall. Turks and Persians put it on horses. Apaches fixed one to a bow or gun for a true aim. Iranians link the colour with victory | Kunz, pp. 109–114 (Volmar); [GIA](https://www.gia.edu/turquoise-history-lore); [Wikipedia](https://en.wikipedia.org/wiki/Turquoise) for the Persian name, "victory" (search only) |
| **Malachite** | "It protects children" and guards against danger | Pliny 37.114. The stone he means is probably malachite |
| **Aquamarine** | A Greek list of seven sailors' amulets includes a sea-green beryl that takes away fear | Kunz, pp. 38–39, citing Pitra. **This is the source for the app's sailors** |
| **Peridot** | Set in gold it drove off the fears of the night. Egypt mined it on an island in the Red Sea | Kunz, pp. 66–67 (Marbode); [GIA](https://www.gia.edu/peridot-history-lore), which also has "gem of the sun" |
| **Amber** | Romans hung it on babies as an amulet. Stone Age pieces from the Baltic may have been amulets | Pliny 37.50; Kunz, p. 55; [Getty Museum](https://www.getty.edu/publications/ambers/intro/13/). Keep the app's choking warning beside it |
| **Emerald** | Good for the memory and for speaking well (11th century) | Kunz, p. 78 (Marbode). "Love" is thin: it tested lovers' promises |
| **Diamond** | The Greek *adamas* "drives groundless fears from the mind". Later it brought victory | Pliny 37.61; Kunz, p. 70. *Adamas* may have been another stone. The app has no Western tag here; one could be added |
| **Blue sapphire** | Kings wore it round the neck against harm and envy | Kunz, p. 104 (Damigeron). Possibly lapis |

### Traced, but the old belief differs from the card

| Stone | Old belief | What the card says now |
|---|---|---|
| **Amethyst** | Pliny (37.124) says "the Magi **falsely claim**" that it stops drunkenness. The story of the girl Amethyst and Bacchus was written by the French poet Belleau in 1576 | "The ancient Greeks believed it kept you from getting drunk." **Change to:** "Its Greek name means 'not drunk', and some said that it kept you sober. Pliny already laughed at that." |
| **Hematite** | Success when asking a king for something, or in court, and safety in battle. Pliny (37.169) calls it fraud | Calm and focus, which is modern |
| **Black onyx** | **The opposite:** quarrels and bad dreams, in Europe and the East | Strength and protection, which is modern. Say that old books disagreed |
| **Black obsidian** | Aztec mirrors. The *opsianos* of the sailors' list protected at sea, but may have been jet | A shield against bad energy, which is modern |
| **Zircon** | The old *jacinth*, probably zircon in part, was the traveller's stone: a warm welcome at every inn | Thai meanings only. A good line to add, with "probably" |
| **Pearl, garnet, ruby** | Pearl: no old belief in what I opened. Garnet: Budge has it for faithful love and for widows in Italy, undated. Ruby: peace with everyone, and safe house and land, in a book of the 14th century | Modern seller words |
| **Red coral** | Calms storms and guards against the evil eye, in Italy above all | No Western tag. **Don't add one**, because of the coral trade |
| **Clear quartz** | Pliny and others took it for ice frozen for good. Scottish clans kept crystal balls as "stones of victory" | "Master healer" is modern |
| **Moonstone** | A stone described in Paris in 1571 waxed and waned with the moon. "Good luck" and "see your future" are legends with no date | Fine if called modern |
| **Pyrite** | Kunz: carried by healers in North America, and a sailors' amulet in Burma. Not for money | Money and willpower, which is modern |
| **Jade** | Not from Europe. Classic Maya jade stood for maize and the breath of life ([Taube, Cambridge](https://www.cambridge.org/core/journals/ancient-mesoamerica/article/symbolism-of-jade-in-classic-maya-religion/63F3CD8883DE47DEE7417FFDBE4CB926), abstract). Māori *pounamu* is a treasure that gains standing as it is handed down | Chinese and Thai only. Add the Maya line; see H-02 for Māori |

### Not traced: modern belief

Rose quartz, citrine, smoky quartz, black tourmaline, green aventurine, labradorite, fluorite, tiger's eye, rutilated quartz, yellow sapphire (as its own stone) and cat's eye (Sri Lankan and Indian). I found no belief outside Asia from before the modern crystal trade. That isn't proof that none exists. For some it is easy to see why:

- Natural citrine is rare, and most is heated amethyst ([GIA](https://www.gia.edu/citrine-history-lore)).
- Labradorite was first identified in Labrador, Canada ([Wikipedia](https://en.wikipedia.org/wiki/Labradorite)).
- Aventurine takes its name from a glass made in Murano ([Wikipedia](https://en.wikipedia.org/wiki/Aventurine)).
- Tourmaline was recognised as its own mineral only in the 1800s, though black schorl was known by 1400 ([GIA](https://www.gia.edu/tourmaline-history-lore), [Wikipedia](https://en.wikipedia.org/wiki/Tourmaline)).
- "Roman soldiers carried tiger's eye" is on many pages. I found nothing for it in Pliny's book on stones.

### Changes to make on the cards

1. **Amethyst:** as above.
2. **Rutilated quartz:** "The Romans and the Chinese both wore it for strength." I found no source for either. Remove it unless the card's own source names one.
3. **Lapis:** "A stone of wisdom and truth since ancient Egypt" becomes "A stone of truth in ancient Egypt, where the chief judge wore one."
4. **Tell old from new.** Use "Western crystal sellers today" for modern lines, and "a Roman writer", "a Greek list for sailors" and so on for old ones. In the peoples table that is `western` for the first, and ancient Greek, Roman, Egyptian, Sumerian, Apache or Maya for the second.
5. **Birthstones by month.** The first idea of linking twelve stones with twelve months comes from the priest's breastplate in Exodus and the Book of Revelation, and people wore a single "birthstone" only from about the 16th to 18th century, in Germany or Poland. Today's list was chosen by American jewellers in 1912 ([Kunz, pp. 307–320](https://archive.org/details/curiousloreprec00kunz); [Wikipedia](https://en.wikipedia.org/wiki/Birthstone)). The label "March, as a birthstone" can stay as a jewellers' list. If Po reads the rule strictly, the labels go too, on at least 9 cards.

## 6. Stone and bead traditions that are missing

| Missing | Whose, and what for | Advice |
|---|---|---|
| **Agate** | Greek and Roman: it made people agreeable and persuasive (*Lithica*, Marbode; Kunz, p. 51). Farmers tied moss agate to their oxen for a good harvest (Budge, p. 307). Banded "eye" agates against envy, from Iran to Sudan | **Add first.** The biggest gap: common, cheap, hard enough for a bracelet. Leave out agates engraved with verses |
| **Jasper** | Green jasper brought rain in the *Lithica*. In Egypt red jasper made the knot of Isis (Kunz, p. 90; Budge, p. 316) | Add |
| **Bloodstone** (heliotrope) | A Greek magical papyrus: whatever the wearer says is believed. Damigeron: respect, and safety from being cheated (Kunz, p. 61). Pliny laughs at its power to make you invisible | Add. **Leave out** the medieval Christian story of its spots |
| **Jet** | Britain and Ireland against storms and witchcraft, Sardinia and Spain against the evil eye (Budge, p. 316) | Add with C-16 and C-23. Soft, so not for the bracelet maker |
| **Turquoise, by people** | Persian, Tibetan, Apache, Pueblo and Diné (Navajo) | Split the card's lines by people. For the Southwest of the USA, give buying advice only: ask the maker's name and nation, and "natural or stabilised?" ([US Interior Department](https://www.doi.gov/sites/doi.gov/files/uploads/iacb_turquoise_tri_fold_2018_web.pdf)). Leave out what it means to the Pueblo and Diné: some told Kunz's colleague that outsiders shouldn't have it |
| **Glass eye beads** | Greek, Turkish, Iranian | Already the `nazar` charm |
| **Kiffa and Krobo beads** | Mauritania (C-13) and Ghana | Krobo beads mark birth, growing up and marriage; I found no claim that they protect. A bead for the bracelet, not a charm |
| **Qom blue bead**, *khar mohreh* (خرمهره) | Iran | A bright blue ceramic bead, said to be made only in Qom ([Wikipedia](https://en.wikipedia.org/wiki/Qom_technique), poorly sourced). Its use against the evil eye is not confirmed. One line on the eye bead card at most |
| **Holed stone** | England | C-18 |
| **Dzi** | Tibet | Confirmed as CH-16 |
| **Opal** | Budge reports both good and bad luck | Skip. The "unlucky opal" would worry people |

**For the bracelet maker:** agate, jasper and bloodstone are hard enough and cheap. The maker takes colours from arts, so these stones only add choice; they don't bring a new rule. No source gives a wrist, a day or a way to "charge" a stone for any of these older traditions. Don't let the Western wrist rule from Crystals.com be shown for them.

## 7. Existing entries filed under the wrong people

| Entry | Filed as | Should be |
|---|---|---|
| `nazar` | Western | Turkish, Greek and Iranian |
| `hamsa` | Western | North African, if it stays at all |
| `cornicello` | Western | Italian (southern Italy). Shown to people who choose Western |
| `horseshoe`, `four-leaf-clover` | Western | British and Irish and wider Europe. Fine as Western. Armenians also hang horseshoes, ends up (ArmGeo) |
| `turquoise` | Thai, Western | Its strongest beliefs are Persian, Turkish and Apache |
| `lapis-lazuli` | Thai, Western | Sumerian and ancient Egyptian |
| `jade` | Thai, Chinese | Right, but Maya and Māori are missing |
| `black-obsidian` | Thai, Western | The old tradition is Aztec |

The Thai, Chinese, Japanese, Korean and Indian charms are credited to the right people on the cards I read. I did not check each against a source.

## 8. Left out

**Because of Po's rule**

| Charm | People | What it rests on |
|---|---|---|
| Milagros | Mexico and Spain | Offered to Catholic saints |
| Chai pendant (חי) | Jewish | Hebrew scripture and Kabbalah |
| Neck cord and cross, *mateb* | Ethiopian Orthodox | Given at baptism |
| Silver *hirz* cases and Karakalpak amulet tubes | Yemen, Uzbekistan | Hold verses or prayers |
| Leather packets, *gris-gris* and *tcherot* | Wolof, Tuareg and others | Hold verses |
| *Anting-anting* medals | Philippines | Latin prayers, Good Friday. Some recipes use human remains |
| Rooster of Barcelos | Portugal | A miracle of St James. It became "lucky" through 1930s and 1940s state propaganda |
| Carnelian and agate seals with holy names | Iran and Arabia | The Prophet's ring and the Imams |

**For other reasons**

| Charm | Why |
|---|---|
| Motanka doll, Ukraine | An ethnologist, Maria Kuriacha, says that old dolls were toys, and the word and the magic date from the 1990s ([Suspilne](https://suspilne.media/culture/1172286-lalka-motanka-ak-vinik-sucasnij-obraz/)). Fine as an example in an article about new "old" customs |
| Dala horse, Sweden | A toy and a national sign. "Lucky" comes from gift guides |
| Sámi cradle ball, *šiella* | Made for Sámi babies. The seller's page wouldn't open and no Sámi source was read |
| Amazigh triangle brooch | The evil-eye reading may be a colonial scholar's idea (Smarthistory, search only) |
| Malagasy *vangovango* bracelet | Only sellers' pages |
| Samburu *nkipas* | For fertility, and personal to the woman |
| Zulu love beads | Messages, not charms. In [the Africa file](../gaps/africa-more.md) |
| Ojo de Dios (Wixárika), Zuni carvings, Pueblo and Hopi objects | Sacred to living peoples |
| Mojo bags | Closed or misused; not researched |
| Jumbie beads, huayruro seeds, bull's-eye seeds | Poisonous, or likely to be |
| Rabbit's foot, teeth, whale-tooth *tabua*, giant-clam pendants, fish scales, wolf and eagle parts | Animal parts |
| Fresh red coral | The trade |
| *Khas* sign (Mongolia), Baltic and Slavic sun wheels, rune pendants | Too close to signs used by hate groups |

Also never to be printed from the sources used here: every cure, help in childbirth, tests of a wife's faithfulness, and stones that bring a death.

## 9. What is weak, and what I couldn't open

- **One popular source or sellers only:** C-04, C-06, C-07, C-09, C-13, C-17, C-21, C-27, C-28. True enough for a card that says "people say", but look for a museum page first. C-06 and C-09 are the weakest.
- **Best to build first:** C-01, C-02, C-03, C-08, C-11, C-15, C-18, C-22, C-24, C-29. They are well sourced, kind, cheap or free, and open to everybody. C-24 and C-18 cost nothing.
- **Refused or empty, and left alone:** the Met, British Museum, Toledo, Pitt Rivers' catalogue, Smarthistory, Johns Hopkins (scarabs and bulla), Cornell, Visit Norway, the Italian state catalogue, the *Beads* journal, and the seller Juhls. Wikipedia asked me to slow down and I did.
- **Nobody from these peoples has read the wording.** The ones where a clumsy line would hurt most are C-03, C-05, C-14 and C-30.
- **My own translations** from Italian, Spanish, French, Portuguese, German, Ukrainian, Russian, Indonesian and Vietnamese. Check them before quoting.
- **Peoples the app needs ids for:** burmese, balinese, vietnamese, tibetan, mongolian, turkmen, uzbek, armenian, iraqi, ancient-egyptian, tuareg, mauritanian, asante, basque, sardinian, norwegian, english, scottish, greek, german, spanish, french, maltese, ancient-roman, guatemalan, chilean, andean, brazilian. The European ones carry `withCultures: ['western']`.
