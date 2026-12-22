// The shape of one day's portrait (portraits.ts, portraits.th.ts), as a type only.

export interface Portrait {
  /** A picture made of the day's two signs, and how other people see you. */
  see: string
  /** You at home and in love, and how your days run. */
  home: string
  /** Goes after "Your gift is" / "จุดเด่นคือ". */
  gift: string
  /** Goes after "Watch for" / "ที่ต้องระวังคือ". */
  watch: string
  /** One small thing to do. In Thai it goes after "ลอง". */
  tryIt: string
}
