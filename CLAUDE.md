# Holy Moo (the repository is holy-moo, called Destiny-Atlas until December 2026)

Before any work, read `ROADMAP.md` (what to do next, in order) and `HANDOVER.md` (how the app is built), then the topic file in `docs/handover/` that its table names for your job. Do the job Po names from the job board in `ROADMAP.md`, or else the first open one there (claim it first, as the board says), and mark it Done there, in the same pull request. When a rule or a file changes, change its line in `HANDOVER.md` or the topic file where it stands; don't add a part about the job. When a job is done, end with the reply the job board asks for: what was done, which jobs can start now, what is still waiting, and how many jobs are left.

## Keep the roadmap up to date (Po's rule, 17 December 2026)

Po: "Always keep update roadmap." Every pull request that changes the app or the plan also updates `ROADMAP.md` in the same pull request, whether it is a job from the board or something Po asked for in chat: the job board's status, and a line under "Where things stand" saying what changed, with the pull request number.

## Only `main` (Po's rule, 17 December 2026)

Holy Moo is settled, so there is no test version any more. All work branches off `main` and merges into `main`. Older notes in `docs/history/` that send work to a branch `next` no longer hold.

## Web app and Android app (Po's rule, 17 December 2026)

Po: "from now on Holy Moo need to work and update on both web app + app". Every change must work in the web app (browser and iPhone home screen) and in the Android app, and must reach both. Check downloads, printing and outside links in both (`docs/handover/platform.md`, "Android app"). Web changes reach the Android app through its own updates; a change to `android/`, `capacitor.config.ts` or a Capacitor plugin also needs `version` and `config.minNativeVersion` raised in `package.json`, which publishes a new APK.

## Writing (Po's rule, 15 December 2026)

Every piece of text a person reads (readings, notes, labels, help, README, pull request descriptions) goes through the matching skill before it is merged: **write-like-a-human-english** for English text and **write-like-a-human-thai** for Thai text. Keep technical terms, the arts' own words (八字, ทักษา, नक्षत्र and the like) and quoted classical text as they are.

**Thai as people speak it.** Po's rule (22 December 2026): Thai text can mix Thai with English words, and doesn't have to be all Thai. Write those English words in Thai letters (อัปเดต, not update); don't mix the English alphabet into Thai sentences. Names that are always written in English, such as Holy Moo, Android and iPhone, stay. Use the word Thai people say, such as อัปเดต, เวอร์ชัน or เช็ก, over a stiff Thai one (Po found "เช็กรุ่นใหม่" weird). No slang at all, in any language, not even timeless slang (Po, the same day): the app is for everyone, so use natural, friendly words that every age group uses.

**No jargon on its own.** Po's rule (16 Dec 2026): "Nothing will just be jargon, everything need to be able to understand for everyone who use it." Every label, table cell and reading must make sense to someone who knows nothing about the art. Say it in everyday words first (what it means for the person and what to do). Technical terms may follow, as a small note, a tooltip or under a "Details" toggle, never as the only text.

## Po's rules for every AI (24 December 2026)

The full guide is PO-WORKING-GUIDE.md in the private repository popo54321/central-working-memory-for-ai. Read it first if you can open it. If you can't, these are the core rules. This project's own rules win where they differ.

- **Keep `PROJECT-REPORT.md` up to date** in the same pull request or push as the work: what was asked, added, changed, removed and kept, each decision with its reason, what was checked and what wasn't. Newest first. Never guess a reason.
- Po is he/him.
- Finish the whole job. Look things up before asking. Ask in one numbered list, each with your suggestion.
- Show a big design and wait for a yes. Do fixes and small changes straight away.
- Done means a new person can use it, live, on a phone and a computer. Say what you didn't check.
- When one fault is found, look for every fault like it and add a test.
- Everyday words, no jargon on its own. British English, metric, no praise or filler.
- No secrets, emails, real money amounts, birth details or health details in the repository. No AI model names.
