# J35 Thai check: prayers and vows at commit 412defa (read only)
Files: src/sections/chants/{everyday,protect,gods,lines}.ts and src/pages/chants/words.th.ts. A = fix before merge, B = better. Entries not listed are fine. [EN] = the English needs the same change.

## A: prayer words and meanings
| id (line) | now | change to | why |
|---|---|---|---|
| metta (everyday:93-94) [EN] | …อะหัง อัพยาปัชโฌ โหมิ / สุขี อัตตานัง ปะริหะรามิ | add the line อะหัง อะนีโฆ โหมิ between the two; add to the meaning "ไม่มีทุกข์กายทุกข์ใจ" ("free of pain in body and mind") | a line is missing. Thairath 2589676 and Shopee have it. The three pages the entry cites, and Thairath 2005975, leave it out, so the short form is in use too. But our second part, for others, has the matching อนีฆา โหนตุ, so the full form fits |
| share-merit (everyday:116) | อิทัง เม ญาตินัง โหตุ | อิทัง เม ญาตีนัง โหตุ | the right Pali (long ี). Sanook 329550 and 330726, Wongnai pray-for-your-karma, PPTV 223960 and Thairath 2118222 all print ญาตีนัง in the full verse; the two cited pages have a slip |
| rahu (gods:183) | สันตะระมาโน วะราหุ สุริยัง | สันตะระมาโนวะ ราหุ สุริยัง | words split in the wrong place: วะ belongs to the word before, and the name is ราหุ. The cited pages copy the slip. The moon verse just below already has it right, and the English sounds follow the split |
| pahung, verse 8 (protect:27) [EN] | พกาพรหมยึดความเห็นผิดแน่นเหมือนถูกงูรัดมือ | พกาพรหมยึดความเห็นผิดไว้แน่น เหมือนมือที่ถูกงูกัด | สุทัฏฐะหัตถัง means a hand badly bitten, not squeezed. It also explains the "medicine" in the next line |
| chinabanchon, verse 9 (protect:61) | พระมหาเถระ 80 รูปที่เหลือ | พระมหาเถระรูปอื่นๆ ในจำนวน 80 รูป | reads as 80 more; it is the rest of the eighty. The English is right |

## B: prayers and how to say them
| id (line) | now | change to | why |
|---|---|---|---|
| chinabanchon, verse 9 (protect:61) | เอตาสีติ มะหาเถรา | เอเตสีติ มะหาเถรา | Thairath 2861051 and 2621888 have เอเต-, which is the right Pali for "these monks". Thai PBS has เอตา-, so ours is a known version, not a mistake |
| chinabanchon, verse 12 (protect:64) | ชินาณา วะระสังยุตตา | keep, and add to the notes: บทที่ 12 บางตำราว่า ชินา นานาวะระสังยุตตา | Thairath 1128802 has the other form. Thai PBS has ours |
| chinabanchon (protect:103, :114) [EN] | แบบย่อ 9 จบ (บางตำราว่า 10 จบ) | แบบย่อ 10 จบ (บางคนสวด 9 จบ) | every page I could open says 10 for the short one. None says 9 for it; the Wongnai and Silpa pages would not load |
| share-merit (everyday:109-113) [EN] | nothing about the water | add prepare: น้ำสะอาดกับภาชนะรองน้ำ ไม่มีน้ำก็พนมมืออุทิศได้; add how: ค่อยๆ รินน้ำลงภาชนะระหว่างสวด เสร็จแล้วนำไปรดโคนต้นไม้ | the page is called กรวดน้ำ but never says what to do with water (Sanook, PPTV, Thairath) |
| brahma (gods:127) [EN] | only the full set, 110 sticks of incense | add first: แบบง่ายใช้ธูป 12 ดอก พักตร์ละ 3 ดอก | Kapook gives this for the Erawan Shrine; cheaper and safer |
| guanyin (gods:147) [EN] | no word on meat | add ไม่ถวายเนื้อสัตว์ | devotees don't offer her meat, beef above all (my own knowledge) |
| guanyin (gods:155) [EN] | ศาลอื่นอาจสวดเสียงจีนกลางหรือกวางตุ้ง | add: ที่วัดในญี่ปุ่นและเวียดนามสวดเป็นภาษาของเขา ให้พนมมือไหว้เงียบๆ ก็ได้ | the prayer is also linked to Senso-ji and the One Pillar Pagoda, where nobody says it in Teochew |
| rahu (gods:172) | ลาของไหว้มากินได้ | ลาของไหว้มารับประทานได้ | politer for offerings; the same at take-back (:221) กลับมากิน → มารับประทาน |
| undo-vow (gods:248) [EN] | ขอถอนคำอธิษฐานที่ตั้งไว้ผิดนี้ | ขอถอนคำอธิษฐานที่ตั้งไว้โดยไม่เหมาะสมนี้ | ผิด reads as blame. This is the page for people who worry |
| rahu (gods:179); see also check-j28.md | ทั้ง 7 คำดึงมาจากบทอิติปิโส | ทั้ง 7 พยางค์มาจากบทอิติปิโส | ดึง is rough for a prayer |

## B: page and vow words (src/pages/chants/words.th.ts)
| line | now | change to | why |
|---|---|---|---|
| 21 | ดูของวันเกิดฉัน | ดูบทสวดวันเกิดของฉัน | what "ของ" is isn't clear |
| 49 | หน้าข้อมูลเกิด | หน้าข้อมูลวันเกิด | agreed label |
| 48 | จะได้จำได้ว่าต้องไปแก้บนกับใครและสัญญาอะไรไว้ | จะได้ไม่ลืมว่าบนกับใครและสัญญาอะไรไว้ | "ต้องไป" presses |
| 78 | ยังไม่ได้แก้บน (the button on a finished vow) | เปลี่ยนเป็นยังไม่ได้แก้บน | on its own it reads as a telling-off, not a button |
| 17 | เลยใส่ลิงก์ไปหน้าที่มีบทสวดไว้ให้แทน | จึงใส่ลิงก์ไปหน้าที่มีบทสวดไว้ให้แทน | written text |

## Vows: tone
Nothing threatens or shames. A passed day says "สะดวกเมื่อไรก็ไปได้เลย", the help says "ไม่ใช่เรื่องร้ายแรง สิ่งศักดิ์สิทธิ์มีเมตตา", and people are told they may simply ask without a vow.

## Checked, letter by letter by script, against pages I opened
| prayers | source | result |
|---|---|---|
| Namo, three refuges, Itipiso (3 parts) | True Plookpanya, Sanook, Wongnai, Thairath | same as at least one page |
| Pahung: 8 verses, closing, มหาการุณิโก, blessing | the same four | the verses, closing and blessing are the same as at least one page; มหาการุณิโก differs only by a printed ฯ and a typing slip on the page |
| Chinabanchon: opening and 15 verses | Thai PBS 4108, all 16 the same; Thairath 1128802 | variants above only |
| Wessuwan, Ganesha, Lakshmi (Thai versions), Guanyin, undoing a vow | Sanook, Thairath, PPTV | same |
| short lines: Ganesha, Shiva, Uma, Brahma, Cai Shen, Rahu 12 จบ | Kapook, Thairath, PPTV, Wongnai | same |
| metta, share-merit | Wongnai, Sanook (read by eye) | same as the pages, which have the two faults above |

Rounds, incense and offerings agree with the pages for Ganesha, Uma, Shiva, Lakshmi, Brahma (clockwise: 3 pages), Guanyin, Rahu, Cai Shen, Wessuwan and undoing a vow. หัวใจพาหุง is the first syllable of each verse, checked against our text. The age + 1 custom for Itipiso, Pahung's free number of rounds and หัวใจพาหุง are on Thairath 2816021. เสสัง มังคะลัง ยาจามิ is on the Wongnai Ai Khai page. The bad-dream chant was checked in check-j28.md.

## Not checked
- No temple book or Pali edition opened: the Ānandajoti page I loaded is only an index. The Pali judgements (ญาตีนัง, เอเต, สุทัฏฐะ, มาโนวะ) are my own reading.
- Prince Damrong's daily chanting (Silpa refused to open).
- Whether a chant suits every place it is linked to, beyond those above.
