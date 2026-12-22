// Chinese lunar dates as numbers, for readers who can't read 冬月廿三.
const CN_MONTHS = ['正', '二', '三', '四', '五', '六', '七', '八', '九', '十', '冬', '腊']

/** 正 → 1, 冬 → 11, 腊 → 12. */
export const chineseMonth = (month: string): number => CN_MONTHS.indexOf(month) + 1

/** 初五 → 5, 廿三 → 23. */
export function chineseDay(day: string): number {
  const digit = (c: string) => '一二三四五六七八九十'.indexOf(c) + 1
  if (day.startsWith('初')) return digit(day[1])
  if (day === '二十') return 20
  if (day === '三十') return 30
  if (day.startsWith('十')) return 10 + digit(day[1])
  if (day.startsWith('廿')) return 20 + digit(day[1])
  return digit(day[0])
}
