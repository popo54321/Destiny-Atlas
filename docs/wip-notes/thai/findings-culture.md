# Thai findings: culture, belief and respect (22 December 2026)

By the Thai cultural expert. Paths are under `src/`; line numbers are for commit 290ae3a and were matched by script, so every "Now" text was in the file at that line. Severity: **A** wrong or inappropriate, **B** weird, **C** could be better. Replace only the words shown; keep the rest of the line. Table rows: 47 A, 91 B, 11 C. The patterns below come on top.

## Repeated patterns: fix once, everywhere

| # | Now | Where | Rule and replacement | Sev |
|---|---|---|---|---|
| P1 | "คนไทยนิยม / ส่วนใหญ่ / ถือว่า / ใช้…" about Thailand | 41 uses of คนไทย, about 20 to change. Beyond the rows below: pray/thailand 128, 202; pray/thailandEast 295; house/thai 121, 124 (twice), 203; signs/animals 224; pages/house/words.th 55 | "คนนิยม…", "เชื่อกันว่า…", "คนโบราณถือว่า…", or drop the subject. Keep คนไทย for places abroad ("ที่ที่คนไทยไปฮ่องกงต้องแวะ") and next to คนจีน | B |
| P2 | นักศึกษาไทยที่จะไปต่างประเทศ | 6: pray/thailand 180, 202, 402, 421, 439, 675 | นักศึกษาที่จะไปต่างประเทศ | B |
| P3 | นักท่องเที่ยวต่างชาติเสียค่าเข้า | In Thailand 5: pray/thailand 189, 207, 444, 462, 698. Abroad 2: pray/asia 31, 87 | In Thailand: "ชาวต่างชาติเสียค่าเข้า". Abroad the reader is the foreigner: "คนไทยต้องเสียค่าเข้า" | B |
| P4 | ยังไม่มีหลักฐานทางวิทยาศาสตร์ว่าหินช่วยเรื่องนี้ได้ | after all 34 stones: charms/crystals, asianStones, nineGems | Take it off each stone; one line on the page: "เป็นความเชื่อส่วนบุคคล โปรดใช้วิจารณญาณ". Keep the health lines (ไปหาหมอ) | B |
| P5 | ควรเช็กก่อนไป / ควรเช็กเวลาก่อนไป | all 132 places | One line at the top of the page: "ก่อนไปควรเช็กเวลาเปิดอีกครั้ง"; keep it on a card only when there is a special reason | C |
| P6 | "คนตาย", "ตาย" about family or someone about to die | signs, house; main ones in the rows below | มีคนเสียชีวิต, ผู้ล่วงลับ, จากไป. Keep ตาย in quoted sayings, word-play (4 = ตาย) and dream search words | B |
| P7 | หลุมศพ for a Japanese or Chinese family grave | festivals/japanese 68, 69, 105, 116, 117; festivals/chinese 66 | Chinese: ฮวงซุ้ย. Japanese: สุสานของครอบครัว, "รดน้ำป้ายสุสาน" | B |
| P8 | bare ค.ศ. years ("ปี 2023", "ปี 2026", "ปี 1599") | pray/asia 288; signs/body 93, 110, 133, 154; signs/home 194 | พ.ศ. for modern years and Asia; "ค.ศ. 1599" with the label for Western history. pray/asiaMore 237 "ค.ศ. 628" → พ.ศ. 1171 | B |
| P9 | bare ว่า in dream lines ("งูใหญ่ว่าจะมีผู้ใหญ่อุปถัมภ์") | nearly every line of dreams/data.ts | Add the verb: "งูใหญ่ ทายว่าจะมีผู้ใหญ่อุปถัมภ์". It reads as if the snake said it | B |
| P10 | one thing, two names | สัมฤทธิ์ and สำริด (thailandRegions 25, 85, 156); โอมิคุจิ (asiaMore 242) and โอมิกุจิ (festivals/japanese 29); ภรรยาสบายดีไหม and คุณนายสบายดีไหม (magpie, signs) | สำริด; โอมิกุจิ; คุณนายสบายดีไหม | C |
| P11 | เจ้าวัว | 7: pages pray 8, signs 8, shelf 13, home 7 and 18, charms 9, names 9 (words.th.ts) | น้องวัว | B |
| P12 | ข้อมูลเกิด | 26, e.g. pages/house 49, compass 70 and 71, names 13 | ข้อมูลวันเกิด | B |
| P13 | ดวงฮินดู | 7: pages/match 48, match/words.th 35, chart/formWords.th 40 and 80 (twice), arts/vedic/base 16, arts/vedic/plainView 132; also ปฏิทินฮินดู in gooddays/hourUse 79 | ดวงอินเดีย, ปฏิทินอินเดีย | B |

## English letters inside Thai (Po's rule)

Signs people read at the station (BTS, MRT, MTR, JR) and names always written in English (PPTV) may stay. Change these:

| File:line | Now | Change to |
|---|---|---|
| sections/pray/thailand.ts:28, 55, 81, 128 | Work and Travel | เวิร์กแอนด์ทราเวล |
| sections/pray/thailandCentral.ts:62 | New Step | นิวสเต็ป |
| sections/pray/thailandEast.ts:331, 349 | Kapook; Pattaya Mail | กระปุก; พัทยาเมล |
| sections/pray/asiaMore.ts:149 | สถานี Che Kung Temple | สถานีเชกงเทมเปิล (Che Kung Temple): the English in brackets is what the sign says |
| sections/pray/asiaMore.ts:246 | Tokyo Metro | โตเกียวเมโทร |
| pages/names/words.th.ts:62, 79 | Sanook; Wongnai | สนุก; วงใน |
| sections/charms/braceletGuide.ts:15, 17 | Sanook; Cheewajit | สนุก; ชีวจิต. Foreign site names in source lines (UpToGo, Drik Panchang, Crystals.com) stay in English |
| sections/house/thai.ts:133, 224 | Homeday; HomePro | โฮมเดย์; โฮมโปร |
| sections/signs/undo.ts:233, 234 | หรือพูดว่า “touch wood” | cut; "ให้เคาะไม้" is enough |
| sections/signs/body.ts:133, 139 | คนจะพูดว่า “bless you” (ขอพระเจ้าคุ้มครอง); พูดว่า “bless you” | คนตะวันตกจะอวยพรคนจามว่า "ขอพระเจ้าคุ้มครอง"; อวยพรคนที่จาม |
| sections/signs/body.ts:110 | “an itching palm” | “ฝ่ามือคัน” |
| pages/charms/words.th.ts:55 | (surgeon's knot) | cut the brackets |
| pages/dreams/words.th.ts:10 | เช่น งู ฟันหัก น้ำ snake | เช่น งู ฟันหัก น้ำ |
| pages/dreams/words.th.ts:17 | Ten Thousand Dreams Interpreted | ตำราทำนายฝันหมื่นเรื่อง; the English title goes in the source list |
| arts/thai/article.th.ts:21, 23 | lagna; ṛkṣa; horā; J. C. Eade | ลคฺน; ฤกฺษ; โหรา; เจ. ซี. อีด |

## Slang (Po: none at all)

Very little in these files. ซวย (signs/home 100, signs/animals 212: rows below). "ความเฮง" (pray/thailandRegions 255) → "โชคดี"; the blessing "เฮง เฮง เฮง" and "เฮง เฮง รวย รวย" at Chinese shrines are quoted and stay. สายมู (pray/thailandRegions 29, 255) is allowed by Po, but at 29 the place is a Buddhist temple: "สายมูนิยมมาขอพร" → "คนนิยมมาขอพร". Titles in `sources.ts` are quoted; leave them.

## Places to pray

| File:line | Now | Change to | Why | Sev |
|---|---|---|---|---|
| sections/pray/thailandCentral.ts:414 | เทพผู้ปกป้องสิ่งชั่วร้ายและมีสมบัติมาก | เทพผู้ปกป้องคนจากสิ่งชั่วร้าย และเป็นเทพแห่งทรัพย์ | now says he protects evil | A |
| sections/pray/thailandCentral.ts:418 | คุ้มครองโลกและปกป้องสิ่งชั่วร้าย | คุ้มครองโลกและป้องกันสิ่งชั่วร้าย | same | A |
| pages/pray/words.th.ts:55 | ศาลผีหรือสิ่งศักดิ์สิทธิ์พื้นบ้าน | ศาลสิ่งศักดิ์สิทธิ์และเจ้าที่ | this label sits on พญานาค, เทพทันใจ, ไอ้ไข่ and ย่าโม; calling them ผี insults worshippers | A |
| sections/pray/thailandRegions.ts:97 | kind: 'spirit-shrine', | kind: 'royal-shrine' for ย่าโม | a national heroine isn't a spirit; fits the new label below | A |
| pages/pray/words.th.ts:57 | ศาลกษัตริย์หรือเจ้านาย | พระบรมราชานุสาวรีย์และอนุสาวรีย์บุคคลสำคัญ | กษัตริย์ alone is bare and disrespectful | A |
| sections/pray/thailandCentral.ts:298 | สมเด็จพระปิยมหาราช (รัชกาลที่ 5) ทรงม้า | พระบาทสมเด็จพระจุลจอมเกล้าเจ้าอยู่หัว (รัชกาลที่ 5) หรือสมเด็จพระปิยมหาราช | full title first; ทรงม้า describes the statue, not him | A |
| sections/pray/thailandCentral.ts:302 | ท่านจะประทานสิ่งที่ขอให้ | ขอแล้วจะสมหวัง | ท่านจะประทาน is the wrong level for a king; this also avoids speaking for him | A |
| sections/pray/thailandCentral.ts:194 | นางราธา หญิงเลี้ยงวัวที่เป็นรักแรกของท่าน | พระแม่ราธา รักแรกของท่าน | worshipped as a goddess | A |
| sections/pray/thailandCentral.ts:474 | มีพญานาคนับพันตัว | มีรูปพญานาคนับพันองค์ | ตัว is for animals, and it sounds like live ones | A |
| sections/pray/thailand.ts:24 | มีสี่หน้า' | มีสี่พักตร์' | a god's face | A |
| sections/pray/thailand.ts:28 | แต่ละหน้าดูแลคนละเรื่อง หน้าแรกการงานและการเรียน หน้าที่สองเงินทองและบ้านที่ดิน หน้าที่สามสุขภาพ คู่ครอง และครอบครัว หน้าที่สี่ | แต่ละพักตร์ดูแลคนละเรื่อง พักตร์แรกการงานและการเรียน พักตร์ที่สองเงินทองและบ้านที่ดิน พักตร์ที่สามสุขภาพ คู่ครอง และครอบครัว พักตร์ที่สี่ | same | A |
| sections/pray/thailand.ts:32 | เริ่มไหว้หน้าแรก (ด้านหน้า) แล้วเดินวนตามเข็มนาฬิกาให้ครบทั้งสี่หน้า | เริ่มไหว้พักตร์แรก (ด้านหน้า) แล้วเดินวนตามเข็มนาฬิกาให้ครบทั้งสี่พักตร์ | same | A |
| sections/pray/thailand.ts:84 | วางพวงมาลัยที่เท้าพระพิฆเนศ | ถวายพวงมาลัยแทบพระบาทพระพิฆเนศ | พระบาท of a god | A |
| sections/pray/thailand.ts:85 | ลูบเท้าองค์พระ 3 ครั้ง แล้วลูบตัวหนู (พาหนะของท่าน) 3 ครั้ง | ลูบพระบาทพระพิฆเนศ 3 ครั้ง แล้วลูบหนูมุสิกะ พาหนะของท่าน 3 ครั้ง | same; "องค์พระ" means a Buddha image | A |
| sections/pray/thailand.ts:133 | ของที่ผ่านพิธี (ประสาท) | ของมงคลที่ถวายองค์เทพแล้ว (ปรสาท) | ประสาท reads as "nerves" or "crazy" | A |
| sections/pray/thailand.ts:154 | วันหงวนเซียว (15 ค่ำ เดือนอ้าย ตามปฏิทินจีน) | วันง่วนเซียว (ขึ้น 15 ค่ำ เดือน 1 จีน) | Thai เดือนอ้าย is about December, not this month | A |
| sections/pray/thailand.ts:258 | ดวงวิญญาณเด็กชายที่สิงในรูปไม้แกะ | ดวงวิญญาณเด็กชายที่เชื่อกันว่าสถิตอยู่ในรูปไม้แกะสลัก | สิง is what a bad ghost does | A |
| sections/pray/thailand.ts:324 | แม่นาค วิญญาณหญิงสาวที่ตายทั้งกลม จากเรื่องผีที่คนไทยรู้จักดีที่สุด | แม่นาค หรือย่านาค หญิงสาวในตำนานที่เสียชีวิตพร้อมลูกในครรภ์ | worshippers ask her for help; ตายทั้งกลม is harsh, above all for a pregnant reader | A |
| sections/pray/thailand.ts:379 | พระบรมรูปสมเด็จพระบวรราชเจ้ามหาสุรสิงหนาท | พระบวรราชานุสาวรีย์ สมเด็จพระบวรราชเจ้ามหาสุรสิงหนาท | the วังหน้า takes พระบวร-, not พระบรม- | A |
| sections/pray/thailand.ts:385 | ไหว้พระบรมรูปสมเด็จพระบวรราชเจ้าฯ | ถวายสักการะพระบวรราชานุสาวรีย์ | same | A |
| sections/pray/thailand.ts:507 | พระประธานจตุรมุข | พระประธานจตุรทิศ พระพุทธรูปสี่องค์หันพระพักตร์ออกสี่ทิศ | จตุรมุข is a building with four porches | A |
| sections/pray/thailand.ts:675 | พระมหากษัตริย์หลายพระองค์เคยผนวช | พระมหากษัตริย์หลายพระองค์เคยทรงผนวช | ทรง is missing | A |
| sections/pray/thailand.ts:689 | พระบรมสารีริกธาตุส่วนกระดูกไหล่ | พระบรมสารีริกธาตุส่วนพระอังสา (ไหล่) | กระดูกไหล่ is never said of the Buddha. Check the source for the part before the fix goes in | A |
| sections/pray/thailandEast.ts:345 | เจ้าอาวาสองค์ก่อน | เจ้าอาวาสรูปก่อน | monks are รูป | A |
| sections/pray/asia.ts:63 | มาเสี่ยงทายกับพระองค์เล็กที่ยกขึ้นจากหมอน | มาเสี่ยงทายด้วยการยกพระพุทธรูปองค์เล็กขึ้นจากหมอน | "พระองค์เล็ก" reads as a young prince | A |
| sections/pray/asia.ts:504 | มีแผ่นหินแบนบนศีรษะเหมือนหมวก | มีแผ่นหินแบนบนพระเศียรเหมือนหมวก | a Buddha image | A |
| sections/pray/asiaMore.ts:233 | องค์ประธานของวัด ที่คนไทยเชื่อว่า | เจ้าแม่กวนอิม (คันนง) องค์ประธานของวัด เชื่อกันว่า | doesn't say who it is | A |
| sections/pray/thailand.ts:176 | พระพุทธโลกนาถ พระยืนสมัยอยุธยา | พระพุทธโลกนาถ พระพุทธรูปยืนสมัยอยุธยา | พระยืน is a monk standing | B |
| sections/pray/thailand.ts:360 | หลวงพ่อโต พระนั่งสูงราว 19 เมตร | หลวงพ่อโต พระพุทธรูปนั่งสูงราว 19 เมตร | พระนั่ง is a monk sitting | B |
| sections/pray/thailand.ts:417 | พระนั่งองค์ใหญ่ | พระพุทธรูปนั่งองค์ใหญ่ | same | B |
| sections/pray/thailand.ts:105 | หลวงพ่อองค์ดำให้คนทาน้ำมันขอให้หายป่วยด้วย | หลวงพ่อองค์ดำ คนนิยมนำน้ำมันมาทาองค์พระ ขอให้หายป่วยด้วย | sounds as if the image lets people use oil | B |
| sections/pray/thailand.ts:342 | เจ้าแม่ทับทิม วิญญาณประจำต้นไม้ ความเชื่อที่มีมาก่อนพุทธศาสนา | เจ้าแม่ทับทิม เทพารักษ์ที่เชื่อกันว่าสถิตอยู่ที่ต้นไม้ใหญ่ | a foreigner's textbook voice | B |
| sections/pray/thailand.ts:346 | กว่าร้อยชิ้น เพราะคนไทยถือว่าปลัดขิกเป็น | กว่าร้อยอัน เพราะถือกันว่าปลัดขิกเป็น | outsider's voice | B |
| sections/pray/thailand.ts:566 | คนมาขอพระเจ้าตากให้ได้รับ | คนมาขอพรสมเด็จพระเจ้าตากสินมหาราชให้ได้รับ | title | B |
| sections/pray/thailand.ts:309 | ที่ขอลูกยอดนิยมของคนไทย | ที่ที่คนนิยมมาขอลูกมาก | outsider's voice | B |
| sections/pray/thailand.ts:38 | คนนิยมจ้างนางรำที่ศาลรำแก้บน | คนนิยมจ้างนางรำของศาลรำถวายแก้บน | natural phrase | C |
| sections/pray/thailand.ts:204 | นั่งพับเพียบไม่ชี้เท้าไปทางองค์พระ | นั่งพับเพียบเก็บปลายเท้า | the other is guidebook talk for tourists | C |
| sections/pray/thailand.ts:162 | พวงมาลัย และกระดาษไหว้ | พวงมาลัย และกระดาษเงินกระดาษทอง | usual word | C |
| sections/pray/thailandCentral.ts:321 | ราวสิบปีก่อนที่ไทยรัฐเขียนถึง ท่านดังเรื่อง | เมื่อราวสิบปีก่อนไทยรัฐเคยเขียนถึงท่าน ตอนนั้นท่านดังเรื่อง | hard to follow. Check which way round the source has it | B |
| sections/pray/thailandCentral.ts:24 | พระแม่ลักษมีชอบสีชมพู | พระแม่ลักษมีโปรดสีชมพู | a goddess | B |
| sections/pray/thailandCentral.ts:112 | ท่านเป็นที่ขอพรยอดนิยมของสาว ๆ ที่อยากมีคู่ | สาวๆ ที่อยากมีคู่นิยมมาขอพรท่านมาก | a goddess isn't a ที่ | B |
| sections/pray/thailandCentral.ts:196 | วางของถวายหน้าพระกฤษณะ | วางของถวายหน้าองค์พระกฤษณะ | ambiguous with "face" | C |
| sections/pray/thailandCentral.ts:383 | ส่วนใหญ่คนไทยถวายดอกไม้ ธูป และเทียน | ส่วนใหญ่ถวายดอกไม้ธูปเทียน | outsider's voice | B |
| sections/pray/thailandCentral.ts:414, 418 | สังขารที่ไม่เน่าเปื่อยของหลวงพ่อเนื่อง | สรีรสังขารที่ไม่เน่าเปื่อยของหลวงพ่อเนื่อง | respect for a monk who has died | B |
| sections/pray/thailandCentral.ts:451, 455, 457 | สรีระสังขาร | สรีรสังขาร | spelling; and "อยู่ในโลงแก้ว" → "บรรจุอยู่ในโลงแก้ว" | B |
| sections/pray/thailandCentral.ts:474 | หลวงพ่อสิวลี | พระสิวลี | he is an arhat, not a local monk | B |
| sections/pray/thailandEast.ts:83 | สังขารไม่เน่าเปื่อย อยู่ในโลงแก้ว | สรีรสังขารไม่เน่าเปื่อย บรรจุอยู่ในโลงแก้ว | same | B |
| sections/pray/thailandEast.ts:247 | และสังขารหลวงพ่อพลอย | และสรีรสังขารหลวงพ่อพลอย | same | B |
| sections/pray/thailandRegions.ts:251 | พระพิฆเนศปางที่เชื่อกันว่าร่ำรวยที่สุดในโลก | พระพิฆเนศปางที่เชื่อกันว่าประทานความร่ำรวยมากที่สุด | he gives wealth; this isn't a rich list | B |
| sections/pray/asia.ts:22 | สิ่งของของพระพุทธเจ้าสามพระองค์ก่อนหน้า | บริขารของพระพุทธเจ้าสามพระองค์ก่อนหน้า | right word, and ของของ | B |
| sections/pray/asia.ts:152 | เจดีย์หมื่นพระพุทธรูป | เจดีย์พระหมื่นองค์ | word order | B |
| sections/pray/asia.ts:93 | วัดเง็กฮว่าง (เจดีย์จักรพรรดิหยก) | วัดเง็กเซียนฮ่องเต้ (วัดจักรพรรดิหยก) | name Thais know | B |
| sections/pray/asia.ts:111 | วัดวรรณกรรม | วิหารวรรณกรรม | Thai name for Văn Miếu; it isn't a Buddhist วัด | B |
| sections/pray/asia.ts:271 | มิสซาวันศุกร์ (โนวีนา) | มิสซาและนพวารวันศุกร์ (โนวีนา) | Thai Catholic word | B |
| sections/pray/asia.ts:358, 362 | ฮวาโต๋ | หมอฮูโต๋ | everyone knows ฮูโต๋ from สามก๊ก | B |
| sections/pray/asia.ts:358, 362 | เหวินชาง | บุ๋นเชียง (เหวินชาง) | the same god is บุ๋นเชียง on another card | B |
| sections/pray/asia.ts:364 | โยนไม้เสี่ยงทายรูปพระจันทร์ (โป้วปวย) | โยนไม้ปวย ไม้เสี่ยงทายรูปพระจันทร์เสี้ยว | usual word | B |
| sections/pray/asia.ts:376, 382 | ภรรยาเทพเฉิงหวง | ฮูหยินของเทพเฉิงหวง | and at first use "เทพเฉิงหวง (เจ้าพ่อหลักเมืองแบบจีน)" | B |
| sections/pray/asia.ts:382 | เทพเทียนกง | ทีกง (เทพฟ้า) | Thai-Chinese name | B |
| sections/pray/asia.ts:485 | ฟุโดเมียวโอ (อจลนาถ) ผู้พิทักษ์ในศาสนาพุทธ | พระอจลนาถ (ฟุโดเมียวโอ) ผู้พิทักษ์พุทธศาสนา | พระ is missing | B |
| sections/pray/asia.ts:508 | เชื่อกันว่าพระองค์นี้ตอบคำขอที่ขอด้วยใจจริงหนึ่งข้อ | เชื่อกันว่าถ้าขอด้วยใจจริงหนึ่งข้อ ท่านจะประทานให้ | "ตอบคำขอ" is translated; พระองค์นี้ is unclear | B |
| sections/pray/asia.ts:303 | เทพเย่ว์เหล่า (เทพแห่งคู่ครอง) | เทพเย่ว์เหล่า (เทพด้ายแดง) | the name Thais use in Hong Kong | C |
| sections/pray/asia.ts:78, 82, 82, 82, 84, 85 | ยายเปญ | ยายเพ็ญ (ดอนเปญ) | Thai spelling of the Phnom Penh story | C |
| sections/pray/asiaMore.ts:97, 101, 103 | เทวีหริตี | พระแม่หาริตี | name Thais know | B |

## Festivals

| File:line | Now | Change to | Why | Sev |
|---|---|---|---|---|
| sections/festivals/thai.ts:47 | พระองค์แสดงโอวาทปาติโมกข์ หัวใจของคำสอน คือ ทำดี ละชั่ว | พระองค์ทรงแสดงโอวาทปาติโมกข์ หัวใจของคำสอน คือ ละชั่ว ทำดี | ทรง; the order everyone learnt at school | A |
| sections/festivals/thai.ts:75 | พระพุทธเจ้าแสดงปฐมเทศนาแก่ปัญจวัคคีย์ | พระพุทธเจ้าทรงแสดงปฐมเทศนาโปรดปัญจวัคคีย์ | same | A |
| sections/festivals/thai.ts:132 | หลังขึ้นไปโปรดพระพุทธมารดา | หลังเสด็จขึ้นไปโปรดพระพุทธมารดา | same | A |
| sections/festivals/thai.ts:89 | พระสงฆ์อยู่ประจำวัดเดียว | พระสงฆ์อยู่จำพรรษาที่วัดเดียว | the word for it | B |
| sections/festivals/thai.ts:152 | ถวายผ้าไตรจีวรให้พระที่จำพรรษา | ถวายผ้าไตรจีวรแด่พระสงฆ์ที่จำพรรษา | ถวาย…แด่ | B |
| sections/festivals/thai.ts:139 | หลายวัดให้พระเดินลงจากเขา | หลายวัดนิมนต์พระสงฆ์เดินลงจากเขา | respect | B |
| sections/festivals/thai.ts:33 | ไม่สาดใส่พระ เด็กเล็ก คนชรา | ไม่สาดใส่พระสงฆ์ เด็กเล็ก ผู้สูงอายุ | คนชรา is cold | B |
| sections/festivals/thai.ts:5 | วันนี้ร้านค้างดขายเหล้าตามกฎหมาย | วันนี้ร้านค้าส่วนใหญ่งดขายเหล้า | I recall the holy-day rule being relaxed in พ.ศ. 2568. Not checked; verify first | C |
| sections/festivals/indian.ts:74 | (วันเกิดพระกฤษณะ) | (วันประสูติพระกฤษณะ) | a god | A |
| sections/festivals/indian.ts:85 | (วันเกิดพระพิฆเนศ) | (วันประสูติพระพิฆเนศ) | a god | A |
| sections/festivals/indian.ts:78 | พระกฤษณะชอบตอนเด็ก | พระกฤษณะโปรดเมื่อทรงพระเยาว์ | a god | A |
| sections/festivals/indian.ts:77 | พระกฤษณะตอนเป็นทารก | พระกฤษณะวัยแบเบาะ | a god | B |
| sections/festivals/indian.ts:40 | โอม นมัห์ ศิวายะ | โอม นมะ ศิวายะ | as Thais chant it | B |
| sections/festivals/indian.ts:41 | แก่พระศิวะ | แด่พระศิวะ | แด่ | B |
| sections/festivals/indian.ts:108 | ชัยชนะเหนืออสูรควาย | ชัยชนะเหนือมหิษาสูร อสูรร่างควาย | known name | C |
| sections/festivals/chinese.ts:84 | ชวีหยวน กวีและขุนนางที่กระโดดน้ำตาย ชาวบ้านโยนข้าวลงแม่น้ำให้ปลากินแทนร่างของเขา | คุกง้วน (ชวีหยวน) กวีและขุนนางผู้ภักดีที่สละชีวิตในแม่น้ำ ชาวบ้านโยนข้าวลงแม่น้ำเพื่อไม่ให้ปลามากินร่างของท่าน | blunt about a suicide; Thai-Chinese say คุกง้วน | A |
| sections/festivals/chinese.ts:41 | ในเดือนอ้าย | ในเดือน 1 จีน | wrong month | A |
| sections/festivals/chinese.ts:158, 166 | ส่งเจ้าเตาไฟ | ส่งเจ้าขึ้นสวรรค์ (ไหว้เจ้าเตาไฟ) | what families call the day | B |
| sections/festivals/chinese.ts:132 | เจ้าพ่อกิ้วอ๋องไต่เต่ | เทพเจ้ากิ๋วอ๋องไต่เต่ (เทพเจ้า 9 พระองค์) | not a เจ้าพ่อ; usual spelling | B |

## Signs

| File:line | Now | Change to | Why | Sev |
|---|---|---|---|---|
| sections/signs/undo.ts:149 | ปีชงตามอายุของญี่ปุ่น | ปีเคราะห์ตามอายุของญี่ปุ่น (คล้ายเบญจเพสของไทย) | ปีชง is only about zodiac animals | A |
| sections/signs/taboos.ts:73 | จะไม่ได้อยู่ดูใจพ่อแม่ตอนท่านตาย | จะไม่ได้อยู่ดูใจพ่อแม่ในวาระสุดท้าย | ตาย of the reader's own parents | A |
| sections/signs/taboos.ts:45 | พระเจ้าแผ่นดินทรงตัดพระเกศา | พระเจ้าแผ่นดินทรงพระเครื่องใหญ่ (ตัดผม) | the royal word | B |
| sections/signs/taboos.ts:106 | กลางคืนเป็นเวลาที่ผีบ้านพักผ่อน | กลางคืนเป็นเวลาที่ผีบ้านผีเรือนพักผ่อน | set phrase | B |
| sections/signs/taboos.ts:125 | เขียนชื่อคนเป็นด้วยหมึกแดง | เขียนชื่อคนที่ยังมีชีวิตด้วยหมึกแดง | "คนเป็นด้วย" misreads | B |
| sections/signs/taboos.ts:139 | “น่าเกลียด” แทนคำเอ็นดู | “น่าเกลียดน่าชัง” แทนคำชม | the real phrase | B |
| sections/signs/taboos.ts:169 | เหยียบแล้วไม่เคารพและอาจโชคร้าย | เหยียบถือว่าลบหลู่ท่านและอาจโชคร้าย | grammar | B |
| sections/signs/home.ts:100 | อาจมีคนตาย หรือวันนั้นจะซวย | อาจมีคนเสียชีวิต หรือวันนั้นจะเจอแต่เรื่องไม่ดี | tone; ซวย is slangy | B |
| sections/signs/home.ts:110 | ธูปที่จุดเซ่นคนตาย | ธูปที่จุดไหว้ผู้ล่วงลับ | tone | B |
| sections/signs/home.ts:111 | ตั้งเซ่นที่หลุมศพบรรพบุรุษ | ตั้งไหว้บรรพบุรุษที่ฮวงซุ้ย | usual words | B |
| sections/signs/home.ts:122 | “ส่งคนตาย” (送终) | “ส่งท่านในวาระสุดท้าย” (送终) | tone; closer to 送终 | B |
| sections/signs/animals.ts:108 | ถือเป็นลางว่าจะมีคนตาย | ถือเป็นลางว่าจะมีคนเสียชีวิต | tone | B |
| sections/signs/animals.ts:109 | ช่วงทำบุญให้คนตาย | ช่วงทำบุญให้ผู้ล่วงลับ | tone | B |
| sections/signs/animals.ts:148 | จะเจ็บป่วยหรือตาย | จะเจ็บป่วยหรือเสียชีวิต | tone | B |
| sections/signs/animals.ts:187 | วันที่เจ็ดหลังการตาย | วันที่เจ็ดหลังเสียชีวิต | tone | B |
| sections/signs/animals.ts:212 | ถ้าทำร้ายจะซวย | ถ้าทำร้ายจะมีเคราะห์ | slang | B |
| sections/signs/undo.ts:256, 257 | นกแม็กพายตัวเดียว | นกสาลิกาปากดำ (แม็กพาย) ตัวเดียว | Thai name; same in signs/animals.ts magpie entry | B |
| pages/signs/words.th.ts:8 | เจ้าวัวกับจิ้งจกตัวน้อยบนกีบ | น้องวัวกับจิ้งจกตัวน้อยบนมือ | กีบ sounds like a butcher | B |
| pages/signs/words.th.ts:6, 21 | ฝรั่ง | ตะวันตก | one word for one thing; dreams says ตะวันตก | C |

## Home

| File:line | Now | Change to | Why | Sev |
|---|---|---|---|---|
| sections/house/thai.ts:203 | พระสงฆ์สวดมนต์ ประพรมน้ำมนต์ | พระสงฆ์เจริญพระพุทธมนต์ ประพรมน้ำพระพุทธมนต์ | at a happy event it is เจริญ; สวด brings funerals to mind | A |
| sections/house/thai.ts:255 | และต้นไม้ใหญ่อย่างโพธิ์ ไทร ที่เชื่อว่ามีผีสิง | และต้นไม้ใหญ่อย่างโพธิ์ ไทร ที่เชื่อว่ามีเทวดาหรือวิญญาณสถิตอยู่ | the bodhi is the Buddha's tree | A |
| sections/house/thai.ts:258 | เพราะเชื่อว่ามีผีสิงอยู่ | เพราะเชื่อว่ามีเทวดาหรือวิญญาณสถิตอยู่ | same | A |
| sections/house/thai.ts:105 | วางพระเป็นจำนวนคี่ | จัดพระพุทธรูปเป็นจำนวนคี่ | respect | B |
| sections/house/thai.ts:143 | ซึ่งเป็นทิศของคนตาย | ซึ่งเป็นทิศที่ใช้ในงานศพ | frightening on a bedroom card | B |
| sections/house/thai.ts:254 | ต้นไม้ไม่มงคล | ต้นไม้ที่ไม่เป็นมงคล | grammar | B |

## Charms and dreams

| File:line | Now | Change to | Why | Sev |
|---|---|---|---|---|
| pages/charms/words.th.ts:6 | เครื่องราง | หินมงคล (when J34 adds real เครื่องราง: เครื่องรางและหินมงคล) | เครื่องราง means ตะกรุด, ผ้ายันต์, พระเครื่อง; the page has only stones | B |
| sections/dreams/data.ts:620 | มีแต่พระพุทธรูปที่โกรธหรือแตกหักที่ไม่ดี | ยกเว้นฝันเห็นพระพุทธรูปชำรุดหรือดูไม่พอพระทัย ถือว่าไม่ดี | "พระพุทธรูปที่โกรธ" is irreverent | A |
| sections/dreams/data.ts:440 | แต่ฝันว่าภรรยาท้องว่ามีเรื่องลับๆ | แต่ถ้าฝันว่าภรรยาท้อง ทายว่ามีเรื่องที่ยังไม่ได้บอกกัน | hints at an affair | B |
| sections/dreams/data.ts:20 | ฝันยอดนิยมของคนไทย | ฝันที่คนถามกันมากที่สุด | outsider's voice | B |
| pages/dreams/words.th.ts:8 | วัวกำลังฝันถึงพระจันทร์ | น้องวัวกำลังฝันถึงพระจันทร์ | one name | C |

## Thai art, numerology, good days, almanac

| File:line | Now | Change to | Why | Sev |
|---|---|---|---|---|
| arts/thai/words.th.ts:53 | ขี้เกียจ ใช้เงินเกินตัว และตามใจกิเลส | ขี้เกียจ ใช้เงินเกินตัว และตามใจตัวเอง | กิเลส is a sermon word | A |
| arts/thai/matchWords.th.ts:17 | นำอุปสรรคและการทะเลาะมาให้ ถือเป็นตำแหน่งที่แย่ที่สุดสำหรับคู่ | อาจมีอุปสรรคและเรื่องไม่ลงรอยกัน ตำราถือว่าเป็นตำแหน่งที่ต้องระวังที่สุด | frightens a couple | B |
| arts/thai/matchWords.th.ts:55 | ตามตำราวันเกิดของไทยถือว่าแย่ที่สุด | ตำราถือว่าเป็นคู่ที่ต้องใจเย็นต่อกันเป็นพิเศษ | same | B |
| arts/thai/lucky.ts:80 | สีอับของคุณเอง | สีกาลกิณีของคุณเอง | สีกาลกิณี is a household word; สีอับ, ดาวอับ and วันอับ aren't. Fix all in this file | B |
| arts/thai/lucky.ts:113 | วันนี้เป็นวันอับของคุณ | วันนี้เป็นวันกาลกิณีของคุณ | same | B |
| arts/thai/plainCalendar.ts:61 | วันที่โชคไม่ดีที่สุดของสัปดาห์สำหรับคุณ | วันกาลกิณีของคุณ วันที่ต้องระวังที่สุดของสัปดาห์ | it repeats every week; keep it calm | B |
| arts/thai/goodDaysWords.th.ts:14 | ตำราห้ามทำงานมงคล | ตำราห้ามจัดงานมงคล | collocation | B |
| arts/thai/words.th.ts:481 | จึงควรขอเงินหรือขอโชคใน | จึงควรทำเรื่องเงินและโชคลาภใน | "ขอเงิน" sounds like begging | B |
| arts/thai/words.th.ts:486 | เป็นวันดีสำหรับขอเงินหรือขอความช่วยเหลือ | เป็นวันดีสำหรับเรื่องเงินและขอความช่วยเหลือ | same | B |
| arts/thai/words.th.ts:440 | คนไทยใช้ทักษาตั้งชื่อ | คนนิยมใช้ทักษาตั้งชื่อ | outsider's voice | B |
| arts/thai/words.th.ts:444 | คนไทยถือว่าควรเลี่ยง | ตำราถือว่าควรเลี่ยง | same | B |
| arts/thai/words.th.ts:479 | คนไทยใช้ทิศเหล่านี้ | คนนิยมใช้ทิศเหล่านี้ | same | B |
| arts/thai/article.th.ts:15 | คนไทยส่วนใหญ่เจอวิชานี้ในเรื่องเล็กๆ | เราเจอโหราศาสตร์ไทยในเรื่องเล็กๆ อยู่แล้ว | same | B |
| arts/thai/article.th.ts:30 | คนไทยขอวันและเวลาดี | คนนิยมขอวันและเวลาดี | same | B |
| arts/thai/article.th.ts:31 | คนไทยจำนวนมากจึงใส่ | หลายคนจึงใส่ | same | B |
| arts/thai/calendarWords.th.ts:13 | คนไทยนิยมเริ่ม | คนนิยมเริ่ม | same | B |
| arts/numerology/thaiTexts.th.ts:45 | 'ความพินาศ' | 'ช่วงที่ต้องระวัง' | shown for a person's own name or phone number | A |
| arts/numerology/thaiTexts.th.ts:45 | ทะเลาะ โชคร้าย อุบัติเหตุ และการพลัดพราก | ระวังเรื่องทะเลาะ อุบัติเหตุ และการห่างจากคนใกล้ตัว | a warning, not a sentence | A |
| arts/numerology/thaiTexts.th.ts:88 | ถูกกดดันหรือถูกปล้น ระวังความปลอดภัย | อาจเจอแรงกดดัน ระวังทรัพย์สินและความปลอดภัย | "you will be robbed" | A |
| arts/numerology/thaiTexts.th.ts:46 | ติดอบายมุข การพนัน และสุรา โกรธง่าย | ระวังอบายมุข การพนัน และเหล้า และอย่าโกรธง่าย | accuses the reader | A |
| arts/numerology/thaiTexts.th.ts:31 | เสี่ยงเรื่องชู้สาว | ระวังเรื่องมือที่สาม | same | B |
| arts/numerology/thaiTexts.th.ts:51 | ศัตรูแอบแฝง อุปสรรค ความเศร้า และความล้มเหลว | ระวังคนไม่หวังดี อาจเจออุปสรรคและเรื่องเศร้า ค่อยๆ แก้ไปทีละเรื่อง | no way out offered | B |
| arts/numerology/thaiTexts.th.ts:91 | เลิกรา และเสียหายเพราะคบคนไม่ดี | ระวังเรื่องเลิกรา และเลือกคบคนให้ดี | a warning, not a sentence | B |
| calendar/purposes.ts:189 | ย้ายกระดูก / ย้ายฮวงซุ้ย | ย้ายอัฐิ / ย้ายฮวงซุ้ย | กระดูก of an ancestor | A |
| calendar/purposes.ts:186 | 'ฝังศพ' | 'พิธีฝังศพ' | the full, usual phrase | B |
| calendar/purposes.ts:187 | ฌาปนกิจ / เผาศพ | ฌาปนกิจ (เผา) | gentler | C |
| calendar/gooddays/hourUse.ts:64 | ดวงจันทร์ว่างราศี (void of course) | ดวงจันทร์อยู่ในช่วงว่าง | English letters | B |
| core/almanac/almanac.ts:58 | เตรียมหลุมศพไว้ล่วงหน้า | เตรียมฮวงซุ้ยไว้ล่วงหน้า | and put every funeral item under one line "งานศพและฮวงซุ้ย": someone picking a wedding day sees up to 9 coffin and grave words | B |

## Other arts (partner's files, from a search for faith and death words)

| File:line | Now | Change to | Why | Sev |
|---|---|---|---|---|
| arts/ninestar/goodDaysWords.th.ts:26, 87 | ตามผู้ตายไป | ตามผู้ล่วงลับไป | tone | B |
| arts/ninestar/goodDaysWords.th.ts:46, 107 | (ความตายอาจ "กลับมา") | (เสือ "ไปแล้วกลับมา" จึงไม่เหมาะกับงานศพ) | frightening | B |
| arts/saju/goodDaysWords.plain.th.ts:30 | งานหลุมศพ และเตรียมชุดศพ | งานฮวงซุ้ย และเตรียมชุดสำหรับงานศพไว้ล่วงหน้า | frightening | B |
| arts/vedic/texts.th.ts:48, 49 | แคร่หามศพ | เตียงในพิธีศพ | shown as the reader's own star symbol | B |
| match/words.th.ts:35 | ดวงฮินดู | ดวงอินเดีย | ฮินดู is a religion | B |
## Names of the houses (ภพ), short labels in arts/thai/words.th.ts

| File:line | Now | Change to | Why | Sev |
|---|---|---|---|---|
| arts/thai/words.th.ts:99 | ศัตรู | คู่แข่งและอุปสรรค | the 6th house also covers debts, illness and daily work, so "คนที่ไม่หวังดี" would be too narrow | B |
| arts/thai/words.th.ts:101 | เคราะห์ | เรื่องไม่คาดคิด | fits the 8th house (มรณะ): sudden change, inheritance | B |
| arts/thai/words.th.ts:105 | ความสูญเสีย | รายจ่าย | the 12th house (วินาศ); same word as the plain list at line 251, and it isn't about lost things | B |

## What I did not check

- Facts against sources. Four rows need the source opened first: the relic's part (pray/thailand 689), the ten-years line (thailandCentral 321), the alcohol rule (festivals/thai 5), and the sacred tree of เจ้าแม่ทับทิม (thailand 342).
- The other eight arts were searched for words about faith, royalty, death, illness and divorce, not read in full.
- The quoted gem verse (charms/nineGems 218, 219) is left as it is: classical text.
- New text from jobs J22 to J31 (`/home/user/wt`) is for stage 2. It needs a careful look: J29 (Buddha images and prayers), J28 (ปีชง) and J34 (กุมารทอง, ปลัดขิก).
