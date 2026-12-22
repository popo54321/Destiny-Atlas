# What J67 takes out of the app

Po's rule of 22 December 2026, in `docs/world-expansion.md`: nothing from the Abrahamic religions, and use the older pagan day where there is one. This is what the live app has today that breaks it. Search again before starting, in both languages, since the app changes daily.

| Entry | Where | What to do |
|---|---|---|
| Christmas, Easter, Candlemas, All Souls, St Nicholas, Halloween, Midsummer's St John, and church lines in other days | `src/sections/festivals/western.ts`, `dates.ts`, `firstTime.ts` | Use the older day where `festivals.md` finds one with good evidence. Otherwise remove |
| Quiapo Church | `src/sections/pray/asia.ts`, and the `church` kind in `types.ts`, `firstVisit.ts` and the tests | Remove |
| St Christopher | `src/sections/charms/charmsIndiaWest.ts` | Remove |
| Open hand (hamsa) | the same file | The charms expert advises removing it. The sign is older than the religions, but the card explains it by Fatima, Miriam and Mary |
| Blue eye bead (nazar) | the same file | Keep. It is older than Christianity and Islam. Credit it to Turks, Greeks and Iranians |
| Birth-month stones | `src/sections/charms/` | Borderline: the idea began with lists in the Bible, but today's list is the jewellers' of 1912. Keep the stones without that story |
| The Muslim and Jewish customs after a bad dream | `src/sections/dreams/after.ts`, `types.ts` | Remove |
| The glass broken at Jewish weddings | `src/sections/signs/home.ts` | Remove |
| The number 13 | Signs | Remove the Last Supper and the line that one of 13 diners will die. The plain superstition can stay |
| Twelve places in Dreams and Signs, Joseph's dreams and the salt thrown at the Devil among them | listed one by one in part 7 of `dreams-signs.md` | Follow that list |
| "Church" and "angel" readings | `src/sections/dreams/data.ts`, `more/things.ts` | Check each one |

History told in the About articles, such as the title of William Lilly's book *Christian Astrology*, is a fact about the art and can stay. Never rename or reuse a removed id or storage key.
