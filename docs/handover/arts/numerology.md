# Numerology

Code: `src/arts/numerology/`. `numerology.ts` (Pythagorean and Chaldean), `thaiNumbers.ts` (Thai letters, phones, plates), `names.ts` (a person's names, `bazi.numerologyNames.v1`).

## Method

- Hans Decoz's procedures. Month, day and year are reduced separately for the Life Path; each name is reduced on its own for Expression, Soul Urge and Personality; 11, 22 and 33 are kept; karmic debt is any 13, 14, 16 or 19 met on the way down. Pinnacles: first ends at 36 minus the single-digit Life Path, then 9, 9, rest; challenges are differences of single digits. Personal Year runs 1 January to 31 December. Transits: first name Physical, middle names strung together Mental, last name Spiritual; no middle name means the last name gives both Mental and Spiritual. Chaldean: Cheiro's table, the name in use, totals over 52 reduced by digit sum, Cheiro compounds 10 to 52.
- Y rule: a vowel unless a vowel comes just before it, or it opens the name before a vowel (the user can override). W is a consonant.
- Thai letter table: agreed by sinsae.com, s-momclub.com and programcalculator.com. ไม้ตรี is missing from those; 7 is used. ฅ, ฦ, ๅ, ๆ have no agreed value and are listed as not counted. Thai total meanings follow Sanook Horoscope's 1 to 100 list (other teachers grade some totals differently); phone pairs follow simdeedonjai.com, checked against muutelu.com.

## Rules

- A good Personal Day for a matter stands as Good even under a test number, so nobody goes months without one.
- It has no hours, and counts half when arts are combined (`mood`).
- Name numbers stay in the reading, though the app checks no names elsewhere (Po).
- The number checker is shared with Lucky numbers (`sections.md`).

## Checks

- `numerology.test.ts`: Decoz's Life Path examples (12 Aug 1990 → 3; 22 Nov 1983 → 11 + 22 + 3 = 36/9; 15 Oct 1998 → 16/7), his pinnacle example (15 May 1949 → 11, 11, 22, 1), his Tom Cruise workshop example (Thomas Cruise Mapother: 22 + 3 + 6 = 31/4, Balance 9, no Karmic Lessons, Hidden Passion 1, transits A I H at 20 with Essence 18/9, karmic 19 at 22 and 23), Thai name examples from sinsae.com (ปิยปราชญ์ 36 + วัจนะประสิทธิ์ 64 = 100) and boonbaramee.com (มิลิน 24 + ถิ่นไทใจดี 41 = 65), plate examples from sinsae.com, and a phone example from muutelu.com.

## Limits

- Thai names must be romanised for the Pythagorean numbers (the user chooses the spelling). Calendar "test" days (red) are this app's own simple rule: Personal Day equal to the current Challenge number. Rational Thought and Planes of Expression are not shown.
