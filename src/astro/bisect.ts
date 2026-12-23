/** The moment in [a, b] where f changes value, found by halving to within `step` milliseconds (a minute). */
export function bisect<T>(a: number, b: number, f: (t: number) => T, step = 60_000): number {
  const fa = f(a)
  while (b - a > step) {
    const m = (a + b) / 2
    if (f(m) === fa) a = m
    else b = m
  }
  return b
}
