// What people type into the Dreams search, with the dream that should come up (ROADMAP J31).
// ENGLISH and THAI are the 180 queries of the December 2026 audit (docs/audit-2026-12/dreams-signs.md):
// the old search found 37% of them. A comma means either will do. "near" means no book here has it
// and the page should offer close dreams; "care" means the page should show the care line.

export interface Asked {
  query: string
  want: string[]
}

const read = (rows: string): Asked[] =>
  rows
    .trim()
    .split('\n')
    .map((row) => row.split('|').map((x) => x.trim()))
    .map(([query, want]) => ({ query, want: want.split(',') }))

export const ENGLISH = read(`
  my ex | ex-partner
  my ex boyfriend | ex-partner
  i dreamed about my ex | ex-partner
  teeth falling out | teeth
  my tooth fell out | teeth
  snake | snake
  a snake bit me | snake
  snake chasing me | snake
  dead grandmother | dead-person
  my dad who passed away | dead-person
  my late mother | dead-person
  talking to a dead relative | dead-person
  pregnant | pregnant
  i'm pregnant | pregnant
  exam | exam-school
  late for school | being-late
  failed a test | exam-school
  flying | flying
  i can fly | flying
  being chased | being-chased
  someone chasing me | being-chased
  running away | being-chased
  poo | excrement
  stepping in poop | excrement
  toilet overflowing | toilet
  gold | gold
  finding money | gold
  won the lottery | lottery
  lotto numbers | lottery
  car crash | car-crash
  car accident | car-crash
  plane crash | plane
  drowning | drowning
  tsunami | water
  flood | water
  house on fire | fire
  falling off a cliff | falling
  cheating husband | cheating
  boyfriend cheating on me | cheating
  broke up with my girlfriend | break-up
  kissing someone | kiss
  sex | sex
  celebrity | celebrity
  my boss | boss-elders
  losing my phone | lost-phone
  naked in public | naked
  earthquake | earthquake
  war | war
  cockroach | near
  ants | ants
  butterfly | butterfly
  lion | lion
  bear | bear
  rabbit | rabbit
  shark | shark
  scorpion | scorpion
  centipede | centipede
  murder | killing
  killing someone | killing
  being shot | being-shot
  stealing my wallet | thief,lost-wallet
  thief | thief
  my mum | parents
  baby | baby
  twins | twins
  wedding | wedding
  getting married | wedding
  key | key
  knife | stabbed
  shaving my head | hair
  funeral | coffin
  ghost | ghost
  buddha | temple
  monk | monk
  angel | angels-gods
  god | angels-gods
  paralysed can't move | sleep-paralysis
  crying | crying
  elevator | elevator
  stairs | stairs
  lost | losing-way
  airport | plane
  train | train
  vomiting | vomiting
  worms | worms
  broken mirror | mirror
  spider | spider
  eating rice | rice
  fruit | fruit
  mango | fruit
  shoes | shoes
`)

export const THAI = read(`
  แฟนเก่า | ex-partner
  ฝันถึงแฟนเก่า | ex-partner
  ฝันว่าแฟนมีชู้ | cheating
  ฝันว่าแฟนนอกใจ | cheating
  ฝันว่าเลิกกับแฟน | break-up
  ฝันว่าทะเลาะกับแฟน | quarrel
  ฟันหลุด | teeth
  ฝันว่าฟันร่วง | teeth
  งูรัด | snake
  ฝันเห็นงูตัวใหญ่ | snake
  ฝันเห็นงูหมายถึงอะไร | snake
  ฝันว่าโดนงูกัด | snake
  ฝันเห็นพ่อที่เสียไปแล้ว | dead-person
  ฝันเห็นยายที่ตายไปแล้ว | dead-person
  ฝันถึงคนที่เสียชีวิต | dead-person
  ฝันเห็นญาติที่ล่วงลับ | dead-person
  ฝันว่าท้อง | pregnant
  ฝันว่าคลอดลูก | giving-birth
  ฝันว่าสอบตก | exam-school
  ฝันว่าสอบไม่ผ่าน | exam-school
  ฝันว่าไปโรงเรียนสาย | being-late
  ฝันว่าบินได้ | flying
  ฝันว่าโดนไล่ฆ่า | being-chased
  ฝันว่าถูกไล่ล่า | being-chased
  ฝันว่าวิ่งหนี | being-chased
  ฝันว่าเหยียบขี้ | excrement
  ฝันว่าอึ | excrement
  ฝันเห็นอึ | excrement
  ฝันเห็นทอง | gold
  ฝันว่าเก็บเงินได้ | gold
  ฝันว่าถูกหวย | lottery
  ฝันว่ารถชน | car-crash
  ฝันว่ารถหาย | car
  ฝันว่าเครื่องบินตก | plane
  ฝันว่าจมน้ำ | drowning
  ฝันว่าน้ำท่วมบ้าน | water
  ฝันเห็นไฟไหม้บ้าน | fire
  ฝันว่าตกเหว | falling
  ฝันว่าแต่งงาน | wedding
  ฝันว่าโดนยิง | being-shot
  ฝันว่าฆ่าคน | killing
  ฝันว่าโดนขโมยเงิน | thief
  ฝันเห็นโจร | thief
  ฝันว่าโทรศัพท์หาย | lost-phone
  ฝันว่ากระเป๋าตังค์หาย | lost-wallet
  ฝันเห็นตะขาบ | centipede
  ฝันเห็นแมงป่อง | scorpion
  ฝันเห็นมด | ants
  ฝันเห็นแมลงสาบ | near
  ฝันเห็นผีเสื้อ | butterfly
  ฝันเห็นหนอน | worms
  ฝันเห็นกระต่าย | rabbit
  ฝันเห็นสิงโต | lion
  ฝันเห็นตัวเงินตัวทอง | monitor-lizard
  ฝันเห็นพญานาค | naga
  ฝันเห็นพระ | monk
  หนูฝันเห็นพระ | monk
  ผมฝันว่าโดนหมากัด | dog
  ฝันว่าได้บวช | monk
  ฝันเห็นพระพุทธรูป | temple
  ฝันเห็นในหลวง | king
  ฝันเห็นงานศพ | coffin
  ฝันเห็นโลงศพ | coffin
  ฝันเห็นผี | ghost
  ผีอำ | sleep-paralysis
  ฝันว่าผมร่วง | hair
  ฝันว่าตัดเล็บ | nails
  ฝันว่าโป๊ | naked
  ฝันว่าแก้ผ้า | naked
  ฝันเห็นดารา | celebrity
  ฝันว่าแม่ตาย | parent-dying
  ฝันว่าตัวเองตาย | own-death
  ฝันว่าร้องไห้ | crying
  ฝันว่าขึ้นบันได | stairs
  ฝันเห็นฟ้าผ่า | lightning
  ฝันว่าแผ่นดินไหว | earthquake
  ฝันเห็นรุ้งกินน้ำ | rainbow
  ฝันเห็นดาว | stars
  ฝันเห็นมะม่วง | fruit
  ฝันว่ากินข้าว | rice
  ฝันว่าได้แหวน | ring
  ฝันเห็นปลาตัวใหญ่ | fish
  ฝันว่าหลงทาง | losing-way
  ฝันว่ามีเพศสัมพันธ์ | sex
  ฝันว่าโดนข่มขืน | care
  ฝันว่าเจ็บป่วย | illness
  ฝันว่าขับรถ | car
  ฝันว่าขึ้นรถไฟ | train
  ฝันว่าซื้อรองเท้าใหม่ | shoes
`)

/** Forty more, written after the search was built and before it was run on them, so nothing was fitted to them. */
export const FRESH = read(`
  I was running from a man with a knife | being-chased,stabbed
  my husband left me for someone else | break-up,cheating
  all my teeth crumbled in my hand | teeth
  I missed my plane | being-late,plane
  my late grandfather gave me money | dead-person
  I was in hospital having surgery | hospital
  two snakes in my bed | snake
  a dog attacked me | dog
  my car wouldn't stop, no brakes | car
  giving birth to twins | twins,giving-birth
  I forgot my clothes at school | naked,clothes,exam-school
  big waves in the sea | water
  spiders everywhere | spider
  I killed someone by accident | killing
  my phone was stolen | lost-phone,thief
  I had a fight with my best friend | friend,quarrel,fight
  climbing a mountain | mountain
  white elephant | elephant
  kissing a stranger | kiss
  a volcano exploding | near,fire
  ฝันว่าฟันหน้าหลุดออกมา | teeth
  เมื่อคืนฝันว่าโดนผีหลอก | ghost
  ฝันเห็นงูสองตัวในบ้าน | snake
  ฝันว่าลืมใส่เสื้อผ้าไปทำงาน | naked,clothes
  ฝันว่าขับรถตกน้ำ | car-crash,car,water
  ฝันเห็นยายมาหา | parents,dead-person
  ฝันว่าพ่อเสียแล้วร้องไห้หนักมาก | parent-dying
  ฝันว่ากลับไปคืนดีกับแฟนเก่า | ex-partner
  ฝันว่าสามีมีเมียน้อย | cheating
  ฝันว่าได้จับปลาดุก | fish
  ฝันว่าถูกตำรวจไล่จับ | police,being-chased
  ฝันว่าเดินขึ้นเขา | mountain
  ฝันว่าไปวัดทำบุญ | temple,monk
  ฝันว่าลูกจมน้ำ | drowning
  ฝันว่าเลือดกำเดาไหล | blood
  ฝันเห็นช้างไล่ | elephant
  ฝันว่าตกจากที่สูง | falling
  ฝันว่าไปสอบไม่ทัน | being-late,exam-school
  ฝันเห็นเสือดำ | tiger
  ฝันเห็นพระจันทร์เต็มดวง | sun-moon
`)
