# Look, layout, colours and the mascot

## Rules

- **Readable text** (Po, 16 December 2026: "Make sure this never happened again"). Every text reaches 4.5:1 against what is behind it; 24 px or more, or 18.66 px bold, needs 3:1. To make a note look minor, make it smaller or lighter in weight, never paler or see-through.
- The entertainment notice stands in the footer of every page and on Home, in both languages. Keep it on anything new.
- No picture or menu icon is used twice (Po, 22 December 2026). A new section needs its own, and `pictures.test.tsx` checks it.
- Every button, tab and choice is at least 44 px (2.75rem) tall, and nothing scrolls sideways at 320 px.
- Answer first: one card that answers, choices behind one **Adjust** button, the rest folded. One main button a page.
- A filled red badge is only for the headline verdict (Home, Today). Lists use the outline.

## Two kinds of look

The shared pages always wear the Holy Moo look: cream paper washed with soft pink, berry pink for buttons and links, plum for headings, gold for anything lucky. Its colours are `ATLAS` in `src/systems/themes.ts` (put on the page once by `applyAtlas`) and the `--moo-*` variables in `src/index.css`. Headings use Mitr, body text Noto Sans Thai.

Each art's own sections carry `data-art` and that art's theme from `themes.ts` (`--accent`, `--gold`, `--accent3`, `--bg`, `--card`, `--border`, `--heading`, `--heading-font`), with its style in `src/systems/artStyles.css`: Bazi a seal and ink frame, Zi Wei a field of stars, Feng shui luopan rings, Nine Star Ki washi hairlines and a red sun, Saju 단청 stripes, Thai a gold frame, Indian a temple arch, Western an engraved double rule, numerology graph paper. Buttons and chips inside an art keep the Holy Moo look (Po, 17 December 2026). Light papers only.

**Style sheets.** `src/styles.ts` holds the sheets several pages share, in the order that decides which rule wins: the shell, the arts, the eager pages, and last the nine sheets of `src/shared/`. The sheets of the other pages load with their page, so they always come after these. A new part drawn on several pages goes into `styles.ts`; a page's own sheet doesn't need to. Good and bad words, the table of planets and `details.tech` are in `chart/chart.css` (they were in the Western art's file). Phone rules that go with the phone layout stop at 699 px, because the tablet layout starts at 700. In `app/wide.css` the two-column rules list each level of wrapper once per rule.

**Badges and buttons.**
- **Buttons in a row:** class `btn-row` (`src/index.css`). On a phone it is a grid whose buttons have one width; `--btn-least` is the least width of a button, `btn-row short` is for short pairs such as Save and Cancel. `shelf-switch` is two by two. Don't write another flex row for buttons.
- **A name in its own script beside a name:** `<Native of name>` (`src/shared/Native.tsx`). It shows nothing when the two are the same, or in Thai when it has English letters.
- Buttons to choose one from: `Chips` (`src/shared/answer/Chips.tsx`; `big` for full buttons). Colours in a row: `Swatches` (`src/lucky/Swatches.tsx`).

## Readable colours

- `src/systems/readableColours.test.ts` runs in `npm test`. It reads every style sheet and checks the shared text colours on the paper, card and every light tinted cell of the atlas look and each art's theme. It also checks every rule that sets both a text colour and a background, every text colour set on its own, and that no rule puts opacity on text (disabled controls and map lines may have it).
- `npm run contrast` (`scripts/contrast.ts`) starts Vite, opens the app in Chromium with Po and a second person saved, and visits every tab, every art on Readings and Calendar, both languages, plain and full detail, Readings again at phone width, and Today and Year ahead with one art switched off. It opens every "Details" toggle, then measures each visible piece of text (SVG labels too) against the colour behind it, blending parent backgrounds, opacity and brightness filters. It lists each failure with its place, colours, ratio and a sample of the text, and exits with an error. It takes about a minute and a half. The first time on a new machine, run `npx playwright install chromium`. CI runs it after the build. Text that is only decoration can opt out with a `data-contrast-ignore` attribute, but that should be rare.

## Shared parts for answer-first pages

- **Panels over a page** use `useDialog(open, close)` (`src/shared/sheet/useDialog.ts`): it takes the focus, keeps Tab inside, gives the focus back and stops the page behind from scrolling, also when one panel opens over another. `Sheet`, "What to see", the person panel and the Calendar's day panel use it. On a computer the day beside the month is part of the page, so `PlainMonth` keeps its own Escape.
- **The bottom panel** (`src/shared/sheet/Sheet.tsx`) closes with Done, a tap on the dimmed page, Escape or a drag down.
- **Adjust:** `AdjustRow` says what the page shows now and opens its choices in the bottom panel. `ChoiceList` is a labelled row of choices inside it, `ArtFilter` the row of arts.
  - `Fold` is a closed `<details>` whose inside is drawn only once it is opened, so long readings cost nothing until wanted. `main` styles its summary as the page's one main button (like Today's "Why?"); `eager` draws the inside even while closed, for cheap content that tests should find.
- **Lists** (`src/pages/shelf/`): `ShelfAdjust` for the filters, `ShelfResults` for the notes, the list, the rest of the world and "nothing found", `useOpenEntry` for the opened entry. `keepTyped` shows everything found when a filter would hide it all.

## Getting around

- **The five places** (`src/app/places.ts`, `PLACES`): Today (`today`); Me (`read`, `year`); Calendar (`calendar`, `gooddays`); Together (`match`); More (`more` and everything in `MORE_ORDER`). `placeOf(tab)` gives a tab's place; the home page has none, and a tab no place names (a new section's) goes under More. A bar button opens its place's first tab.
- **Addresses are unchanged.** Every tab keeps its id and its old aliases, so `#chart`, `#gooddays`, `#year`, `#names` and the rest open the right page and mark the right place. The shell's own: `#more` (the More list, `src/app/MorePage.tsx`) and `#settings` (`src/app/SettingsPage.tsx`).
- **Tabs at the top** (`src/app/SubTabs.tsx`): a place with two tabs shows them above the page: Readings and Year ahead under Me, Calendar, Good days and the month's list under Calendar.
- **The header** (`App.tsx`): the cow and Holy Moo, the person's avatar (`src/app/PersonAvatar.tsx`: the first letter of the name, two for a Thai name that starts with a leading vowel) and the "What to see" pill. Its second line uses `shortLensLabel`; the full name stays for screen readers.
- **Settings**: the language, the years, "What to see", and "App and updates". The language row is written in both languages, so someone who can't read the one on screen finds it.
- **Back** (`src/app/back.ts`). Each tab is a history entry with its depth, and each open panel has its own (`{ moo: n, panels: 1 }`), in the browser and in the Android app. `useBackCloses(open, close, dialog)` is the way in, and the one stack of open things: Escape closes the newest only when it is a panel. For screens opened one over the other pass how many are open, as `DreamsPage` does. `ShelfDetail` calls it itself, or takes `stacked`. In the Android app, back closes the app only from Home with nothing left to go back to.
- **Back to the top** (`src/shared/BackToTop.tsx`): on phones, after a screen and a half.
- `--bar-room` (the bar's height plus the safe area) keeps the page's foot above the bottom bar.

## Keyboard, screen readers and large text

- **A new page tells itself.** `document.title` is "<page> · Holy Moo", and `src/app/Arrived.tsx` gives the focus to the page's first `h2`. A page with no heading of its own goes in `UNNAMED` in `App.tsx`.
- **Moving to a part of a page:** `goTo(id)` and `focusOn(el)` in `src/core/ui/goTo.ts`. `scrollWay()` is the only place that asks about motion. Never write `scrollIntoView({ behavior: 'smooth' })` by hand.
- **An entry and its card have the same title:** on Back the focus goes to the card with the entry's title, which also brings the list back to where it was.
- **Red and green never stand alone.** What needs care has a second sign: a square dot, a broken line, an underline or a word (`src/app/looks.test.ts`).
- **A term in its own script** carries `lang`, from `termLang` (`src/i18n/termLang.ts`). `Native`, `Note`, `Head` and `TermText` do it. About 150 terms written straight into the arts' views don't yet.
- Words for a screen reader alone: the class `said-only`.
- The root is `font: 100%`, so the browser's text size counts. Try a new row at 200%.

## The computer layout

From 1024 px. Below that nothing changes.

- **Which layout** (`src/app/layout.ts`). `layoutFor(width, phoneFix)` gives `phone` below 700 px, `tablet` from 700 px and `computer` from 1024 px. A phone asking for the desktop site (`html.phone-fix`) always gets `phone`. `useLayout()` asks the same media queries as the style sheets and follows resizing and turning; drawn to a string, it is `phone`. `App.tsx` puts `layout-computer` or `layout-tablet` on `.app`, and phones keep a plain `app`. The wide CSS is keyed on those classes, not on media queries, so the code and the styles always agree, and the build's phone-fix copy (it copies only `max-width` rules) never touches it.
- **Tablets** get the phone layout. The cards already fill the width (the page is up to 1100 px wide), and the More list puts two cards side by side (`src/app/wide.css`).
- **The sidebar** (`src/app/SideBar.tsx`, `wide.css`) takes the place of the slim header and the bottom bar. From the top: Holy Moo and the tagline; the person (the avatar button with "Reading for" and the name, `PersonAvatar withName`) and the "What to see" pill; the five places, with every More item listed under More (`moreTabs`). The open place is marked (`aria-current`). Under More only the open item is marked, and More itself only on the More page. The tabs at the top of Me and Calendar stay above the page. The sidebar stays in view while the page scrolls and scrolls on its own on a short screen. The person panel and the "What to see" panel open in the middle of the screen, as they do on a tablet. The bottom bar and Back to the top are not drawn.
- **Keyboard.** Everything is a button or a link, so Tab reaches it. The first Tab shows "Skip to the page" (`.skip-link`), which moves the focus past the sidebar to `main`. Esc closes the person panel, the "What to see" panel, the Adjust panels and the day beside the month. On the Calendar's month the arrow keys move a day left or right and a week up or down, into the month before or after (`src/pages/calendar/dayKeys.ts`, `stepDay`). The arrow keys work on any screen.
- **Today** has two columns, with "Why?" open. **Calendar** has the day beside the month, as a plain part of the page and not a dialog.
- **Readings and Compatibility in two columns** (`src/app/wide.css`). The rules lean only on `main.page-<tab>`, `.page-body`, `.card` and `.art-section`: up to three levels of plain wrapper `div`s become `display: contents`, and a card takes one column when another stands beside it. The first card of its parent and a card alone take the full width.
- **Lines of text** in the page stop at about 70 characters in the computer layout (`p`, `dd`, quotes and captions: `max-width: 70ch`).
- **Printing.** The sidebar and the skip button are hidden and the grid is undone. The two-column rules apply on screen only.
- A panel opened from the sidebar lifts the whole sidebar above the page. Any column that stays in view is a layer of its own.
- happy-dom can't read `:has()` or `:nth-child(… of …)`, so only `npm run contrast` draws these rules.

## The mascot

- **Mascot.** `src/mascot/Cow.tsx`, hand-drawn SVG, no image files. `Cow` takes a `pose` (`greet`, `bracelet`, `wai`, `dream`, `lizard`, `number`, `house`, `compass`, `lantern`, `lotus`, `book` and `stars`), a `size` and an optional `title` (with no title it is decoration, hidden from screen readers). `CowFace` is the head and halo alone, for the header and the icons. Colours are in `src/mascot/colours.ts`. The cow waves on the home page and while a page loads; every section has a pose of its own, on its home tile (`src/pages/home/pictures.tsx`) and its pages. No picture or menu icon is used twice (Po, 22 December 2026): a new section needs its own, and `src/pages/home/pictures.test.tsx` checks it.
- `ArtBase.mascot: false`: no cow on pictures to share when every art chosen has it (Java and Bali).

## Names that stay though the app is called Holy Moo

The storage keys (`bazi.…`, `bazi-calendar-settings`), the people file's kind `bazi-iching-people`, download file names, calendar event ids (`@destiny-atlas`), the cache `destiny-atlas-v1`, the repository's address and the Android package id.
