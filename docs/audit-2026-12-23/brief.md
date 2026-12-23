# Audit brief (read only)

App: Holy Moo, a Thai/English fortune app (Vite, React 19, TypeScript). Po, the owner, asked for a last check of the whole app, then a thorough clean-up of the code: "sweeping the app on the code base and structure, clean all the technical debt. Refactoring the code, make it all as neat and tidy up as possible". Quality counts, not speed. The look and the behaviour must stay as they are, except for real bugs and things that are really bad.

You INVESTIGATE only. Change nothing in the repository, commit nothing, push nothing. Work in `/tmp/claude-0/s/337958529947/scratchpad/wt/audit` (shared with others: treat it as read only; put any script or screenshot in `/tmp/claude-0/s/337958529947/scratchpad/audit/<your area>/`).

Read first: `CLAUDE.md` (Po's rules), then the parts of `HANDOVER.md` for your area (it is 2,000+ lines: grep its headings).

Already measured (don't repeat): unused exports `/tmp/claude-0/s/337958529947/scratchpad/audit/knip.txt`; repeated code `/tmp/claude-0/s/337958529947/scratchpad/jscpd/jscpd-report.json`; an automatic walk of 29 pages in `/tmp/claude-0/s/337958529947/scratchpad/sweep/*.txt` with its script `sweep.cjs`. Lint has 0 warnings, types are strict, all 3,472 tests pass, and an import-cycle rule is on.

Machine: 4 shared cores. At most 2 vitest workers, one browser at a time, commands under a minute. The built app is served at http://localhost:4391/ (don't start another server or stop this one). Playwright: require('playwright') works from any folder, chromium.launch() needs no options.

What to report: things you have confirmed by reading the code or by reproducing them. No guesses, no taste. For a bug: steps, what happens, what should. For debt: where, why it costs something (a second copy that can drift, a file nobody can follow, dead code, a workaround whose reason is gone, a rule kept in two places), and the smallest good fix. Say plainly where something looks odd but has a good reason, so nobody "tidies" it. If your area is healthy, say so: a short honest list beats a long padded one.

Do not report: harmless style, renames for taste, adding abstractions for one use, or file length alone in data and word files.

Write `/tmp/claude-0/s/337958529947/scratchpad/audit/<area>.md`: a table per finding group with id, severity (bug-high, bug-low, debt-high, debt-medium, debt-low), file:line, what, fix, risk, and rough size. End with "Leave alone" and "Not checked". Your final reply: the counts and the ten most important findings, in under 250 words.

Added by Po on 23 December 2026: "since our app is quite big, I want it to be as tidy and as compact as possible. Without messing everything up." So also list what can go or shrink with no change for the person using the app: dead code and words, second copies, wrappers that add nothing, files split or kept apart for no reason, data that repeats itself. Give the lines saved for each, and leave out savings that would make the code harder to read or riskier.
