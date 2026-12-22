// What S. N. Haleʻole wrote of moles in Hawaiʻi in 1862 (J104), beside the app's Thai and Chinese readings. His lines on the
// palm, the back, the eye and private places are harsh or rude, so they are left out without a word.
import { from } from '../../oldBooks.ts'
import type { MoleTone } from '../moles.ts'
import type { WorldSigns } from '../world.ts'

const say = (place: string, en: string, th: string, tone: MoleTone = 'good') => ({ place, tradition: 'native-hawaiian' as const, tone, text: { en, th }, sources: from('hawaii').sources })

export default {
  moles: [
    say('hairline', 'On the crown of the head: very learned, and good company for chiefs.', 'ถ้าอยู่กลางกระหม่อม มีความรู้มาก และผู้ใหญ่ชอบให้อยู่ใกล้'),
    say('forehead', 'Attentive and upright, and keeps a decision once it is made.', 'ใส่ใจและซื่อตรง ตัดสินใจแล้วทำตามนั้น'),
    say('nose-bridge', 'Called the kissing mole, because of where it is.', 'เรียกว่าไฝจูบ เพราะอยู่ตรงที่คนมักจะจูบ'),
    say('nose-tip', 'Called the kissing mole, because of where it is.', 'เรียกว่าไฝจูบ เพราะอยู่ตรงที่คนมักจะจูบ'),
    say('lips', 'Loves to talk.', 'ชอบพูดชอบคุย', 'mixed'),
    say('neck', 'On the back of the neck: strong at carrying heavy loads. On the throat: loves food.', 'ถ้าอยู่ต้นคอด้านหลัง แบกของหนักเก่ง ถ้าอยู่ตรงลูกกระเดือก ชอบกิน'),
    say('arm', 'On the wrist: strong at wrestling and games.', 'ถ้าอยู่ตรงข้อมือ เล่นมวยปล้ำและเกมต่างๆ เก่ง'),
    say('knee', 'From the knee up to the thigh: doesn’t stay long in one place, but works hard.', 'ตั้งแต่เข่าขึ้นไปถึงต้นขา ไม่ค่อยอยู่ที่ไหนนาน แต่ขยัน', 'mixed'),
    say('ankle', 'From the foot up to the knee: moves about, and doesn’t stay in the place of birth.', 'ตั้งแต่เท้าขึ้นไปถึงเข่า ย้ายที่อยู่บ่อย ไม่ค่อยได้อยู่บ้านเกิด', 'mixed'),
  ],
} satisfies Partial<WorldSigns>
