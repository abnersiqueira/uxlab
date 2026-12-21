<!-- Derived from jakubkrehel/skills by Jakub Krehel (MIT), skills/break/scenarios.md, with values from emilkowalski/skills by Emil Kowalski (MIT), skills/break-ui. Modified by uxlab: adapted to the uxlab stages and gate. See NOTICE. -->
# Scenario axes

The menu **Infer the scenarios from the component** in [break.md](break.md) selects from. Each axis carries a cue: the property of the component that makes the axis worth running. Cue matches, axis stays; cue fails, axis is dropped and the drop is named in the plan.

An axis that stays contributes its scenarios as written here. Add any value the component's own props make obviously worse, such as the longest option in a real dataset, copied into a fixture.

Every value is one a real person could produce, or the longest the schema accepts. `aaaaaaaa` and 5,000-character names prove nothing, and the team is right to ignore them. Read the limit in the validation schema, the database column or the form's `maxLength`; "no limit found" is a finding. Emails and URLs use `example.com`.

## Content length

**Cue: the component renders text it does not author.** User input, CMS content, API data, translations. A fixed label the codebase controls fails the cue.

| Scenario | What it catches |
| --- | --- |
| Empty string | Collapsed boxes, floating labels with nothing to float over, placeholder-only inputs |
| One word, a two-letter name (`Jô`) | Buttons and badges sized to their longest expected content, single-letter initials |
| Typical content | The baseline the others are judged against |
| Several sentences | Wrapping, line-height at multiple lines, containers that assumed one line |
| A long compound name | `Maria Aparecida dos Santos Cavalcanti de Albuquerque Neto`: rows built for one line, initials taken from a particle or a suffix |
| One unbreakable string | `bartholomew.fitzgerald@northwind-industries-holdings.example.com`, a long URL, a file name: overflow with no wrap opportunity |

Breaks land in `better-typography` for wrapping and truncation, `better-layout` where the container has no room and `better-writing` where the source copy is the problem.

## Content shape

**Cue: the text can come from users or locales the team does not write in.** Same sources as content length, minus content the codebase fully controls.

| Scenario | What it catches |
| --- | --- |
| Emoji, alone and mixed into text | Line-height jumps, broken vertical centering, truncation splitting a character |
| RTL text | Direction handling, punctuation landing on the wrong side |
| Mixed-direction text | An LTR product name inside an RTL sentence, and the reverse |
| Diacritics and tall scripts | Clipped ascenders and descenders in tight line boxes |
| Numbers where columns align | Proportional figures wobbling in tables and timers |

Breaks land in `better-typography`; spatial mirroring lands in `better-layout`.

## Missing values

**Cue: a field the component renders is optional in the type or the schema.**

| Scenario | What it catches |
| --- | --- |
| Each optional field absent | A lone dash, an empty line, "undefined" |
| Some rows with it and some without, in one list | Rows that stop lining up |
| No name at all, only an email or a phone number | Empty titles, initials from nothing |

Breaks land in `better-layout`; the wording of a fallback lands in `better-writing`.

## Numbers and dates

**Cue: the component renders a count, an amount, a percentage or a time.**

| Scenario | What it catches |
| --- | --- |
| 0 and 1 | "1 conversas", division by zero, an empty progress bar |
| 1284567 and 12345678.9 as currency | Missing separators, columns too narrow for the total |
| Negative, 142%, null | Sign and colour logic, meters past their bounds, a literal "NaN" |
| Now, 12 days ago, 3 years ago, a future date | "há 0 segundos", "há 1095 dias" (switch to the date after a week) |

Breaks land in `better-typography` for figures and `better-writing` for wording.

## Media

**Cue: the component renders an image that comes from data.**

| Scenario | What it catches |
| --- | --- |
| No image, and a URL that answers 404 | A missing fallback, the browser's broken-image icon |
| A 4000×200 and a 200×4000 image | Distortion, a card stretched to the image's height |
| A dark logo with transparency, in the dark theme | A logo that disappears |

Breaks land in `better-ui`.

## Quantity

**Cue: the component repeats over items.** Lists, tables, grids, tag rows, avatar stacks. A singular component fails the cue.

| Scenario | What it catches |
| --- | --- |
| Zero items | Blank regions, missing empty states |
| One item | Grids and layouts designed around plural content |
| The realistic count | The baseline |
| Ten times the realistic count | Missing scroll or pagination, performance collapse, sticky elements unsticking |

Zero-item breaks land in `better-writing` for the empty state and `better-layout` for the region; the rest land in `better-layout`.

## Container

**Cue: always.** Everything renders inside something, and the component does not choose its container's width. Each width is a fixed container on the page, never a viewport to resize.

| Scenario | What it catches |
| --- | --- |
| A 320px container | Clipping, horizontal scroll, controls escaping the box |
| Squeezed by a flex or grid sibling | Min-content blowout, the component refusing to shrink |
| A very wide container | Unbounded measure, stretched controls, content pinned to opposite edges |

Breaks land in `better-layout`.

## State

**Cue: the component has the state.** Read the props and the interaction model; render only the states that arrive as props. A static component fails the cue entirely.

| Scenario | What it catches |
| --- | --- |
| Loading | Layout shift when content arrives, spinners with no accessible name |
| Error | Messages that overflow, color as the only signal |
| Disabled | Contrast collapse, focus behavior on disabled controls |

Focus and hover are the user's to try while they view the page. Invite them to tab through the instances in the report rather than simulating focus in the harness.

Breaks land in `better-accessibility`; purely visual state polish lands in `better-ui`.

## Environment

**Cue: the project supports the mode.** These are viewing modes, not page content, so the page renders nothing for them. Name them in the report for the user to toggle while viewing: OS dark mode where a dark theme exists, browser zoom, reduced motion. Simulating one on the page, such as re-declaring dark tokens under a class, observes a different component.

Dark-mode breaks land in `better-colors`; zoom and motion land in `better-accessibility`.
