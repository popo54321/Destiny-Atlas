// Western astrology's lucky colours: the colours of the planets that rule the Sun sign and the
// rising sign, for the lucky colours card (src/lucky). No lucky numbers: Lilly
// gives Jupiter the number three, but most Western astrologers use none, so the app gives none.
import type { Tr } from '../../i18n/lang.ts'
import type { GdPerson } from '../../calendar/gooddays/person.ts'
import { sw, type ArtLuck, type LuckRow, type Swatch } from '../../lucky/lucky.ts'

type WPlanet = 'Sun' | 'Moon' | 'Mercury' | 'Venus' | 'Mars' | 'Jupiter' | 'Saturn'
const W_NAME: Record<WPlanet, Tr> = {
  Sun: { en: 'the Sun', th: 'อาทิตย์' }, Moon: { en: 'the Moon', th: 'จันทร์' }, Mercury: { en: 'Mercury', th: 'พุธ' }, Venus: { en: 'Venus', th: 'ศุกร์' },
  Mars: { en: 'Mars', th: 'อังคาร' }, Jupiter: { en: 'Jupiter', th: 'พฤหัส' }, Saturn: { en: 'Saturn', th: 'เสาร์' },
}
/**
 * Traditional planetary colours (as in William Lilly, 1647, simplified). Venus: "In colours she signifieth
 * White, or milky Skie colour mixed with brown, or a little Green"
 * (enochian.org/articles/astrology/venus-by-william-lilly). Pink for Venus is a modern habit.
 */
const W_COLOURS: Record<WPlanet, Swatch[]> = {
  Sun: [sw('#e0a52b', 'gold', 'ทอง'), sw('#e0822b', 'orange', 'ส้ม')],
  Moon: [sw('#f4f1ea', 'white', 'ขาว'), sw('#b8bcc4', 'silver', 'เงิน')],
  Mercury: [sw('#9a9a8e', 'dove grey', 'เทานกพิราบ'), sw('#d9b13b', 'mixed yellow', 'เหลืองหม่น')],
  Venus: [sw('#f4f1ea', 'white', 'ขาว'), sw('#bcd9ea', 'light blue', 'ฟ้าอ่อน'), sw('#2f8a4f', 'green', 'เขียว')],
  Mars: [sw('#c8312b', 'red', 'แดง')],
  Jupiter: [sw('#4a3a8a', 'royal purple', 'ม่วงเข้ม'), sw('#2f5fa0', 'blue', 'น้ำเงิน')],
  Saturn: [sw('#1d1d22', 'black', 'ดำ'), sw('#4a3f35', 'dark brown', 'น้ำตาลเข้ม')],
}
const W_RULER: WPlanet[] = ['Mars', 'Venus', 'Mercury', 'Moon', 'Sun', 'Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn', 'Saturn', 'Jupiter']
const W_SIGN: Tr[] = [
  { en: 'Aries', th: 'เมษ' }, { en: 'Taurus', th: 'พฤษภ' }, { en: 'Gemini', th: 'เมถุน' }, { en: 'Cancer', th: 'กรกฎ' }, { en: 'Leo', th: 'สิงห์' }, { en: 'Virgo', th: 'กันย์' },
  { en: 'Libra', th: 'ตุลย์' }, { en: 'Scorpio', th: 'พิจิก' }, { en: 'Sagittarius', th: 'ธนู' }, { en: 'Capricorn', th: 'มังกร' }, { en: 'Aquarius', th: 'กุมภ์' }, { en: 'Pisces', th: 'มีน' },
]

/** Colours of the planets that rule the Sun sign and, when known, the rising sign. */
function westernLuck(sunSign: number, ascSign: number | null): ArtLuck {
  const sr = W_RULER[sunSign]
  const rows: LuckRow[] = [
    { occasion: { en: 'Every day, your Sun sign', th: 'ทุกวัน ตามราศีอาทิตย์' }, colours: W_COLOURS[sr], why: { en: `your sign is ${W_SIGN[sunSign].en}, and its planet is ${W_NAME[sr].en}`, th: `คุณอยู่ราศี${W_SIGN[sunSign].th} ดาวประจำราศีคือดาว${W_NAME[sr].th}` } },
  ]
  if (ascSign !== null && W_RULER[ascSign] !== sr) {
    const ar = W_RULER[ascSign]
    rows.push({ occasion: { en: 'First impressions, your rising sign', th: 'ความประทับใจแรก ตามลัคนา' }, colours: W_COLOURS[ar], why: { en: `your rising sign is ${W_SIGN[ascSign].en}, and its planet is ${W_NAME[ar].en}`, th: `ลัคนาของคุณอยู่ราศี${W_SIGN[ascSign].th} ดาวประจำราศีคือดาว${W_NAME[ar].th}` } })
  }
  rows.push({ occasion: { en: 'Love and charm', th: 'ความรักและเสน่ห์' }, colours: W_COLOURS.Venus, why: { en: 'Venus rules love in every chart', th: 'ดาวศุกร์ดูแลเรื่องความรักในทุกดวง' } })
  rows.push({ occasion: { en: 'Money and growth', th: 'การเงินและความก้าวหน้า' }, colours: W_COLOURS.Jupiter, why: { en: 'Jupiter is the planet of luck and growth', th: 'ดาวพฤหัสดูแลเรื่องโชคลาภและความก้าวหน้า' } })
  return {
    art: 'western',
    title: { en: 'Western planet colours', th: 'สีตามดาวแบบตะวันตก' },
    basis: { en: 'In Western astrology every sign has a planet, and every planet has its colours. Yours come from the planets of your signs, plus Venus for love and Jupiter for money. Most Western astrologers use no lucky numbers, so none are given.', th: 'ในดวงตะวันตก แต่ละราศีมีดาวประจำราศี และดาวแต่ละดวงมีสีของตัวเอง สีของคุณมาจากดาวประจำราศีของคุณ รวมกับดาวศุกร์เรื่องความรักและดาวพฤหัสเรื่องการเงิน โหรตะวันตกส่วนใหญ่ไม่ใช้เลขมงคล จึงไม่มีเลขให้' },
    rows,
  }
}

export function westernPerson(p: GdPerson): ArtLuck | null {
  return p.western ? westernLuck(p.western.planets[0].signIndex, p.western.asc ? p.western.asc.signIndex : null) : null
}
