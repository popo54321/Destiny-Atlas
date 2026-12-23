// The Thai names of the double hours and the hour gods, for the Good days words.
// A leaf file, so the shared word files and each art's word files can both import it.
import { ANIMAL_TH, type Branch } from '../../core/ganzhi/index.ts'

export { ANIMAL_TH as ANIMAL }

/** The twelve hour gods, under every spelling the Chinese and Korean almanacs use. */
export const GOD_TH: Record<string, string> = {
  青龍: 'มังกรเขียว', 青龙: 'มังกรเขียว', 靑龍: 'มังกรเขียว', 明堂: 'หอสว่าง', 金匱: 'หีบทอง', 金匮: 'หีบทอง', 天德: 'คุณธรรมสวรรค์', 玉堂: 'หอหยก',
  司命: 'ผู้คุมชะตา', 天刑: 'โทษสวรรค์', 朱雀: 'หงส์แดง', 白虎: 'เสือขาว', 天牢: 'คุกสวรรค์', 玄武: 'เต่าดำ', 勾陳: 'ตะขอเกี่ยว', 勾陈: 'ตะขอเกี่ยว',
}

/** "ยาม 甲子 (ชวด)", with the 子 hour's two halves named. */
export const hourName = (gz: string, branch: Branch, part: -1 | 0 | 1, late: string) =>
  `ยาม ${gz} (${ANIMAL_TH[branch]})${part === 1 ? ` ${late}` : branch === '子' ? ' ยาม 子 ช่วงต้น' : ''}`

/** ยาม 子 สองช่วงเป็นคำ; ยามอื่นไม่มี */
export const ziPart = (branch: Branch, part: -1 | 0 | 1, late: string) => (part === 1 ? ` ${late}` : branch === '子' ? ' ช่วงต้น' : '')
