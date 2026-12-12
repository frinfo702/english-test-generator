# Design

Clean and fine. The page is white, the ink is near-black, and headlines are set
in a serif. Content sits on flat grey panels with no borders and no shadows.
Colour belongs to the four TOEFL sections and nothing else. Every screen should
get you into a question in one click.

## Principles

1. **One click to a question.** A Start button opens a question, not a menu to
   choose one from. Lists are for browsing, not the only path in.
2. **Panels, not boxes.** A panel is a flat `--color-surface-subtle` fill with
   14px corners. It has no border, no shadow, no blur. Hover darkens the fill to
   `--color-surface-hover` and never lifts the panel.
3. **Serif for what you read, sans for what you do.** Titles, task names and big
   numbers (bands, counts) use `--font-display`. Labels, buttons, hints and
   navigation use `--font-sans`. Mono is for the clock and key hints only.
4. **Say it once.** Leave out eyebrows, captions, "Next ·" prefixes, legends with
   words and welcome headlines. If a number or a control explains itself, it
   stands alone.
5. **Colour is a section mark.** Blue is reading, yellow is listening, green is
   writing and red is speaking. Section colour fills a score track or marks a
   chart series. It is never used for body text, buttons or backgrounds. Red
   also marks live and recording states. Everything else is ink and grey.
6. **Motion is feedback.** A press scales a control to 0.97–0.99. A menu or popover
   enters in 160ms on `--ease-out`. Navigation, tab switches and hover tooltips
   don't animate. `prefers-reduced-motion` keeps fades and drops movement.

## Tokens (`src/styles/variables.css`)

| Token                    | Light                               | Use                                         |
| ------------------------ | ----------------------------------- | ------------------------------------------- |
| `--color-surface`        | `#ffffff`                           | Page                                        |
| `--color-surface-subtle` | `#f6f6f5`                           | Panels, search field, active nav pill       |
| `--color-surface-hover`  | `#efefed`                           | Panel hover                                 |
| `--color-ink`            | `#282828`                           | Text, primary button, goal ticks            |
| `--color-ink-secondary`  | `#565451`                           | Labels, nav links                           |
| `--color-ink-tertiary`   | `#8a8784`                           | Hints, placeholders, units                  |
| `--color-border`         | `#e6e6e4`                           | Hairlines (the header once scrolled, rules) |
| `--color-reading` …      | blue · yellow · green · red         | Section marks only                          |
| `--font-display`         | Iowan Old Style → Charter → Georgia | Titles, task names, numbers                 |
| `--font-sans`            | system UI stack                     | Everything else                             |
| `--radius-panel`         | 14px                                | Panels, menus                               |
| `--ease-out`             | `cubic-bezier(0.23, 1, 0.32, 1)`    | Entrances and presses                       |

Dark mode swaps the values and keeps the same roles. The switch is in
Settings → Appearance.

## Shell (`components/layout/AppShell`)

- **Header**: the logo on the left links Home. Nav links sit on the right, in
  this order: Dashboard, Lessons, Practice, Analytics, Review, Settings. A page
  that isn't built yet stays in the nav with a small "Soon" mark and no link.
  The active link gets the grey pill. The header is white and shows a hairline
  once you scroll. Shortcuts are ⌥H (Home), ⌥D, ⌥P, ⌥R and ⌥S; holding the
  pointer on a link for 1s shows its shortcut.
- **Logo**: the app's own poodle mascot (the head of the pixel sprite) in ink
  with white eyes and a yellow tag, followed by "English Test Practice" in the
  serif. Don't use a letterspaced uppercase wordmark; it reads as someone
  else's brand.
- **No footer and no announcement strip.**
- A task page portals its clock into the header, beside the logo.

## Home (`pages/HomePage`)

A shallow entrance: show a little of everything, and let one click start work.
From top to bottom:

1. **Search**: a 44px grey field, centred, max 600px. It searches every test,
   section and drill, and `/` focuses it. There is no visible page title.
2. **Four section panels** (Reading, Listening, Writing, Speaking). Each shows
   the estimated band in large serif, "/ goal x.x" if a goal is set, a 4px track
   in the section's colour with an ink tick at the goal, and **Start**. The whole
   panel is the button. It opens the first unanswered question of the task that
   needs work most.
3. **Activity**: the GitHub-style grid, in greys only, with no text beyond the
   month and day labels. Today is outlined. Hovering a day shows its count.
4. **Last practised** (its next question) and **Due for review** (count and
   the first three items).

## Pages and parts

- **Page head** (`SectionHeader`): a 32px grey round back button, a serif title
  of 28–36px, and at most one line of context. Leave the line out when the
  title says it already.
- **Menus** (`TaskMenu`): sections of panels, three across. The whole panel
  starts the task in its next open question; "All n" in the corner opens the
  list.
- **Question list** (`ProblemTable`): one grey panel; rows are split by 1px
  white lines, not grey borders. A solved row gets a round ink tick.
- **Question sheet** (`question-document.css`): the passage and the question
  each sit on a grey panel. Options are white rows on that grey, with no
  border. Hover adds a faint ring, the chosen option gets a 1.5px ink ring,
  and right or wrong gets a subtle green or red fill with a matching ring.
  Text fields are white with a 1px ring that turns ink on focus.
- **Buttons** (`Button`): borderless fills. Primary is ink. Secondary is the
  panel grey. Ghost has no fill until hover. Accent (red) is only for recording
  and live states. Don't use outlined pills.
- **Labels**: 13px sans in `--color-ink-secondary` or `--color-ink-tertiary`,
  sentence case. Don't use mono, uppercase, letterspaced eyebrows or chips on
  labels.
- **Lines**: use space to separate things. When rows inside a panel need a
  divider, it is a 1px line in `--color-surface` (white). A grey hairline is
  only for the header once scrolled and for rules between page sections.
- **Floating things** (menus, popovers, tooltips, toasts) are the only
  surfaces with a shadow: `--color-surface-elevated`, a 1px border ring and
  `--shadow-md`.
- **Charts**: ink and grey, with a section colour only for that section's
  series. Grid lines are `--color-border`; axis labels are 11–12px sans
  tertiary.
