# Emil Kowalski upstream: skills, articles, and what we hold locally

Research date: 2026-12-15. Primary sources only. Read-only on every local tree except this file.

## Source keys

| Key | Meaning |
|---|---|
| `UP` | `https://github.com/emilkowalski/skills` at HEAD `8660acef2380863cd8a6f40febd208e4f396d0d2`, committed 2026-12-13T13:40:03+01:00 ("Merge pull request #68 from emilkowalski/link-skill-pages"). Full history fetched: 83 commits, first commit `5282ea8` 2026-03-16. Paths after `UP:` are relative to the repo root. |
| `LOCK` | `~/.agents/.skill-lock.json` (version 3) |
| `AG` | `~/.agents/skills/<name>/` (each also symlinked from `~/.claude/skills/<name>`) |
| `UX` | `~/Documents/github/uxlab` at HEAD `d1ba96c26a4b7fbdff3caa6b9c6ab776448cb2be` (2026-12-04, branch `main`, plugin version 0.3.0) plus 15 uncommitted modified files. Of the Emil-related paths only `skills/uxlab/SKILL.md` and `skills/uxlab/references/toolchain.md` are modified in the working tree; `skills/uxlab/vendor/`, `licenses/`, `NOTICE`, `scripts/` and `references/harden/` are clean. |
| `EK` | `https://emilkowal.ski` |
| `AI` | `https://aiforui.dev` |
| `AD` | `https://animations.dev` |

Method for "identical / behind": every local file was hashed with `git hash-object` and compared with the blob at every upstream commit; a local folder is "identical at commit X" when every file in it equals the upstream blob at X (with `SKILL.upstream.md` treated as `SKILL.md` for uxlab's vendor copies). Diff sizes are `git diff --stat <last identical commit> HEAD -- skills/<name>` in the upstream repo.

Marked **(inferred)** wherever a statement is a deduction and not something read directly.

---

## 1. Upstream inventory

`UP` holds 22 skill folders, 32 files, 393,756 bytes under `skills/` (source: `git ls-files skills` at `8660ace`). The README "Reference" list and the `AI/skills` catalog both list 21: `write-swift` is in the repo but in neither list (`UP:README.md`; `https://aiforui.dev/skills.md`; `https://aiforui.dev/skills/write-swift.md` returns 404).

"Last content change" ignores commit `afa942f` (2026-12-13, "Link each skill to its page on aiforui.dev"), which only appended a footer line `Before/after examples and docs for this skill: https://aiforui.dev/skills/<name>` to 21 skills (`git show --stat afa942f`: 21 files changed, 84 insertions). `write-swift` did not get the footer.

| Skill | Path | SKILL.md lines | Total bytes (files) | What it does | Added | Last content change | Last commit |
|---|---|---|---|---|---|---|---|
| animate | `skills/animate/` | 213 | 20,236 (SKILL.md 12,176; RECIPES.md 8,060) | Builds one animation from scratch in a fixed decision order: animate at all, purpose, tool, properties, curve and duration, interruption, exit | `de33dbe` 2026-08-05 | `17a3441` 2026-12-10 | `afa942f` 2026-12-13 |
| animate-expo | `skills/animate-expo/` | 267 | 35,037 (SKILL.md 18,083; RECIPES.md 16,954) | Same bar for React Native/Expo: Reanimated, Gesture Handler, Expo Router, expo-haptics, UI-thread motion | `e879241` 2026-08-18 | `17a3441` 2026-12-10 | `afa942f` 2026-12-13 |
| animation-performance | `skills/animation-performance/` | 226 | 14,070 (SKILL.md) | Keeps web animation in the frame budget: composite-only properties, off-main-thread motion, `will-change`, finding dropped frames | `6465079` 2026-10-11 | `17a3441` 2026-12-10 | `afa942f` 2026-12-13 |
| animation-vocabulary | `skills/animation-vocabulary/` | 183 | 13,430 (SKILL.md) | Reverse-lookup glossary: vague description of a motion effect to its exact term | `107aeda` 2026-06-29 | `5feb474` 2026-12-09 | `afa942f` 2026-12-13 |
| apple-design | `skills/apple-design/` | 291 | 22,911 (SKILL.md) | Apple's interface and fluid-motion principles (springs, gestures, materials, typography) translated to the web | `df49b5d` 2026-07-09 | `5feb474` 2026-12-09 | `afa942f` 2026-12-13 |
| ask-emil | `skills/ask-emil/` | 80 | 5,549 (SKILL.md) | Router over the repo's skills: recommends one skill or one short sequence. `disable-model-invocation: true` | `64eb3de` 2026-11-15 | `fba220c` 2026-12-08 | `afa942f` 2026-12-13 |
| ask-sonner | `skills/ask-sonner/` | 92 | 12,046 (SKILL.md 7,383; API.md 4,663) | Guide to the Sonner toast library: setup, `toast()` calls, styling, troubleshooting | `e48aeea` 2026-08-10 | `5feb474` 2026-12-09 | `afa942f` 2026-12-13 |
| break-ui | `skills/break-ui/` | 181 | 22,930 (SKILL.md 14,715; CATALOG.md 8,215) | Feeds a UI worst-case data behind a "Demo data / Worst case" toggle and reports each break with its fix | `e8a175d` 2026-10-02 | `17a3441` 2026-12-10 | `afa942f` 2026-12-13 |
| choreograph | `skills/choreograph/` | 174 | 25,803 (SKILL.md 15,724; RECIPES.md 10,079) | Coordinates several elements animating together: order, overlap, stagger, what stays still | `c8a7962` 2026-11-04 | `5feb474` 2026-12-09 | `afa942f` 2026-12-13 |
| emil-design-eng | `skills/emil-design-eng/` | 678 | 27,918 (SKILL.md) | The main skill: his design-engineering rules for polish, component design and animation decisions | `5282ea8` 2026-03-16 | `17a3441` 2026-12-10 | `afa942f` 2026-12-13 |
| find-animation-opportunities | `skills/find-animation-opportunities/` | 143 | 9,948 (SKILL.md) | Read-only search for places that should animate, with exact values, rejecting what should not | `d62b0d8` 2026-07-15 | `17a3441` 2026-12-10 | `afa942f` 2026-12-13 |
| fix-layout-shift | `skills/fix-layout-shift/` | 178 | 29,463 (SKILL.md 14,598; CATALOG.md 14,865) | Finds and fixes every layout shift on a throttled load and after interaction, with before/after video | `cbf2854` 2026-12-02 | `17a3441` 2026-12-10 | `afa942f` 2026-12-13 |
| gestures | `skills/gestures/` | 117 | 9,558 (SKILL.md) | Drag, swipe and sheet interactions that track the finger 1:1 and stay interruptible | `5206a95` 2026-11-08 | `3fea8f7` 2026-11-29 | `afa942f` 2026-12-13 |
| improve-animations | `skills/improve-animations/` | 117 | 19,755 (SKILL.md 8,778; AUDIT.md 8,062; PLAN-TEMPLATE.md 2,915) | Read-only audit of a codebase's motion, producing prioritized plans other agents execute | `f736679` 2026-07-11 | `17a3441` 2026-12-10 | `afa942f` 2026-12-13 |
| interrupt-ui | `skills/interrupt-ui/` | 74 | 5,103 (SKILL.md) | Interrupts every animation halfway and fixes the ones that jump, restart, ignore clicks or block the page | `fba220c` 2026-12-08 | `5feb474` 2026-12-09 | `afa942f` 2026-12-13 |
| learn-taste | `skills/learn-taste/` | 161 | 9,343 (SKILL.md) | End-of-session: turns the user's design corrections into rules with their why, in `DESIGN.md`, a project skill or a lint check. `disable-model-invocation: true` | `f7ce8c0` 2026-11-12 | `17a3441` 2026-12-10 | `afa942f` 2026-12-13 |
| mobile-native | `skills/mobile-native/` | 318 | 16,964 (SKILL.md) | CSS and meta-tag fixes that make a web app feel native on a phone | `0b85d4b` 2026-09-15 | `17a3441` 2026-12-10 | `afa942f` 2026-12-13 |
| pick-ui-library | `skills/pick-ui-library/` | 90 | 4,788 (SKILL.md) | Picks the library for a frontend task from his curated list. `disable-model-invocation: true` | `049c92e` 2026-07-21 | `5eb02f7` 2026-12-10 | `afa942f` 2026-12-13 |
| prototype | `skills/prototype/` | 104 | 15,856 (SKILL.md 8,151; PICKER.md 7,705) | Builds several genuinely different versions of a UI piece behind a visual picker. `disable-model-invocation: true` | `70744e3` 2026-07-27 | `5eb02f7` 2026-12-10 | `afa942f` 2026-12-13 |
| remove-animations | `skills/remove-animations/` | 170 | 11,608 (SKILL.md) | Finds and removes animation an interface does not need; subtract-only | `a81dbca` 2026-10-28 | `17a3441` 2026-12-10 | `afa942f` 2026-12-13 |
| review-animations | `skills/review-animations/` | 117 | 18,698 (SKILL.md 8,351; STANDARDS.md 10,347) | Strict review of motion code against his standards. `disable-model-invocation: true` | `47226d9` 2026-06-18 | `5eb02f7` 2026-12-10 | `afa942f` 2026-12-13 |
| write-swift | `skills/write-swift/` | 396 | 42,742 (SKILL.md) | Modern Swift (Swift 6 concurrency, value types, generics, Swift Testing). Not a design skill; unlisted in README and site | `8e1ec02` 2026-08-21 | `5feb474` 2026-12-09 | `5feb474` 2026-12-09 |

Source for every row: `UP:skills/<name>/` (line counts from `wc -l`, sizes from `wc -c`, dates from `git log -- skills/<name>`; descriptions from each `SKILL.md` frontmatter).

Files a `SKILL.md` references: only sibling Markdown files in the same folder (`RECIPES.md`, `CATALOG.md`, `API.md`, `STANDARDS.md`, `AUDIT.md`, `PLAN-TEMPLATE.md`, `PICKER.md`). At HEAD no skill has a `references/`, `scripts/` or `examples/` folder (`git ls-files skills` at `8660ace`).

Other files in the repo at HEAD (`UP`, `git ls-files`):

| File | Size | Content |
|---|---|---|
| `README.md` | n/a | Intro, install, "Why use it?", 21-skill reference list |
| `LICENSE` | n/a | MIT, "Copyright (c) 2026 Emil Kowalski" |
| `ui-cheatsheet.md` | 1,344 B | 11-row Problem/Solution table (absolute date after a week, `tabular-nums`, heading tracking `-0.02em`, `max-width: 65ch`, `scale(0.97)` on `:active`, `flex-shrink: 0` on avatar, eased gradient, `filter: blur(2px)` during a transition, `ease-out` under 300ms, `transform-origin` at the trigger, `Intl.PluralRules`) |
| `performance-cheatsheet.md` | 932 B | 7-row Problem/Solution table (animate `transform`/`opacity`, virtualize long lists, animated `blur()` under 20px, upgrade to `motion` 14.2+ or use a `transform` string, no `transition: all`, write to `ref.current.style` instead of state, `will-change: transform` only once the shift is seen) |
| `.claude-plugin/plugin.json` | 532 B | Plugin `emil`, version `1.0.0`, license MIT, homepage `https://aiforui.dev/skills` |
| `.claude-plugin/marketplace.json` | 406 B | Marketplace `emilkowalski` with one plugin `emil`, source `./` |
| `.claude-plugin/icon.png` | 648,813 B | Icon |
| `.gitattributes`, `.gitignore` | n/a | Linguist settings; `.DS_Store` |

Install instructions (`UP:README.md`):

```
npx skills@latest add emilkowalski/skills
```

or, in Claude Code, as a plugin:

```
/plugin marketplace add emilkowalski/skills
/plugin install emil@emilkowalski
```

"Plugin skills are namespaced, so you call them as `/emil:animate`, `/emil:review-animations`, and so on." (`UP:README.md`). One skill: `npx skills@latest add emilkowalski/skills --skill <id>` (`https://aiforui.dev/skills.md`).

Recent upstream history that matters for this comparison (`git log 0f2e23b^..HEAD` in `UP`):

| Commit | Date | Subject | Effect |
|---|---|---|---|
| `0f2e23b` | 2026-11-13 | Fix wrong APIs and cross-skill contradictions in the skills (#51) | The version most local copies equal |
| `64eb3de` | 2026-11-15 | Add /ask-emil skill (#52) | New skill |
| `3fea8f7` | 2026-11-29 | Recommend Base UI's Drawer for drawers and bottom sheets (#55) | Changes `gestures`, `pick-ui-library` |
| `cdc447a` | 2026-11-29 | Package skills as a Claude Code plugin (#56) | Adds `.claude-plugin/` |
| `cbf2854` | 2026-12-02 | Add /fix-layout-shift skill (#58) | New skill, with `scripts/shifts.cjs` |
| `f2a50de` | 2026-12-02 | Fix Snyk findings in fix-layout-shift | The commit recorded in `LOCK` |
| `fba220c` | 2026-12-08 | Add /interrupt-ui skill (#62) | New skill |
| `1251a9d` | 2026-12-09 | Prepare plugin for the Claude directory | Deletes stray `skills/fix-layout-shift/Untitled` |
| `c81f8e8` | 2026-12-09 | Drop the bundled script from fix-layout-shift | Deletes `skills/fix-layout-shift/scripts/shifts.cjs`; SKILL.md now tells the agent to write its own harness |
| `5feb474` | 2026-12-09 | Stop auto-loaded skills from replying with only a greeting (#64) | 16 files, +35 −45: the "first invoked" line becomes "If the user runs this skill on its own, with no request attached, reply only with:" and "Do not provide any other information until the user asks a question." becomes "Otherwise, start on the request." In `emil-design-eng`, "## Review Format (Required)" becomes "## Review Format", the "you MUST use a markdown table" sentence is reworded and the "Wrong format (never do this)" example is removed |
| `17a3441` | 2026-12-10 | Unhobble skill prompts per Anthropic's prompt-audit (#63) | 13 files, +25 −25: removes forced emphasis and absolute wording. Verified examples: "It does ONE thing" (`animate`, `improve-animations`); "**Critical: use custom easing curves.**" becomes "**Use custom easing curves.**" (`emil-design-eng`); the mandatory subagent fan-out in `improve-animations` becomes optional |
| `5eb02f7` | 2026-12-10 | Add evals for the skills (#65) | Adds `evals/` and `scripts/evals*`; same greeting fix for `pick-ui-library`, `prototype`, `review-animations` |
| `6b8c891` | 2026-12-10 | Remove eval scripts so the plugin passes directory review | Removes `evals/` and the scripts again |
| `afa942f` | 2026-12-13 | Link each skill to its page on aiforui.dev | Footer link on 21 skills |

---

## 2. Local vs upstream

Summary: no local copy is identical to upstream HEAD, and none is locally modified. Every local file is byte-identical to an upstream blob at an older commit, so every copy we hold is **behind**. 10 skills live in `AG`, 8 live in `UX` vendor, 4 are absent.

`LOCK` records, for all 10 `AG` skills: `source: emilkowalski/skills`, `sourceType: github`, `commit: f2a50de0df80919bea4a498af1c7d2b38bce5ebf` (2026-12-02), `updatedAt: 2026-12-04T01:18:16Z`–`01:18:17Z`. `skillFolderHash` is the git tree SHA of the skill folder; for each skill it equals the upstream tree over the commit range shown below, which agrees with the byte comparison.

| Upstream skill | Local location | Status | Local copy equals upstream at | `diff --stat` to HEAD | What upstream changed since |
|---|---|---|---|---|---|
| animate | `UX:skills/uxlab/vendor/animate/` (`SKILL.upstream.md`, `RECIPES.md`) | behind | `0f2e23b` (2026-11-13) .. `c81f8e8` (2026-12-09) | 1 file, +7 −3 | Greeting rewording (`5feb474`), "It does ONE thing" softened (`17a3441`), footer link (`afa942f`). `RECIPES.md` identical to HEAD |
| animate-expo | `AG` | behind | `0f2e23b` .. `c81f8e8` | 1 file, +7 −3 | `5feb474`, `17a3441`, `afa942f`. `RECIPES.md` identical to HEAD |
| animation-performance | `AG` | behind | `0f2e23b` .. `c81f8e8` | 1 file, +7 −3 | `5feb474`, `17a3441`, `afa942f` |
| animation-vocabulary | `UX:…/vendor/animation-vocabulary/` | behind | `0f2e23b` .. `c81f8e8` | 1 file, +6 −2 | `5feb474`, `afa942f` |
| apple-design | `UX:…/vendor/apple-design/` | behind | `0f2e23b` .. `c81f8e8` | 1 file, +6 −2 | `5feb474`, `afa942f` |
| ask-emil | none | absent | n/a | n/a | n/a |
| ask-sonner | `AG` | behind | `0f2e23b` .. `c81f8e8` | 1 file, +6 −2 | `5feb474`, `afa942f`. `API.md` identical to HEAD |
| break-ui | `AG` | behind | `0f2e23b` .. `c81f8e8` | 1 file, +7 −3 | `5feb474`, `17a3441`, `afa942f`. `CATALOG.md` identical to HEAD |
| choreograph | `AG` | behind | `0f2e23b` .. `c81f8e8` | 1 file, +6 −2 | `5feb474`, `afa942f`. `RECIPES.md` identical to HEAD |
| emil-design-eng | `UX:…/vendor/emil-design-eng/` | behind | `0f2e23b` .. `c81f8e8` | 1 file, +10 −16 | `5feb474` rewords the greeting, renames "Review Format (Required)" to "Review Format", replaces "you MUST use a markdown table" with "give the findings as one markdown table with Before, After and Why columns" and removes the "Wrong format" example; `17a3441` drops the "Critical:" emphasis on custom easing curves; `afa942f` |
| find-animation-opportunities | `UX:…/vendor/find-animation-opportunities/` | behind | `0f2e23b` .. `c81f8e8` | 1 file, +8 −4 | `5feb474`, `17a3441`, `afa942f` |
| fix-layout-shift | `UX:…/vendor/fix-layout-shift/` (4 files: `SKILL.upstream.md`, `CATALOG.md`, `Untitled`, `scripts/shifts.cjs`), adapted by `UX:skills/uxlab/references/harden/layout-shift.md` and run by `UX:scripts/pw.sh` | behind, structurally | `f2a50de` (2026-12-02) .. `fba220c` (2026-12-08) | 3 files, +52 −293 | Upstream deleted `Untitled` (`1251a9d`) and `scripts/shifts.cjs` (`c81f8e8`); SKILL.md now describes a harness the agent writes itself (CDP throttle with DevTools Slow 4G, a `PerformanceObserver` init script, per-route video, flows marked `flow` with `afterInput` flags). `CATALOG.md` identical to HEAD |
| gestures | `AG` | behind | `3fea8f7` (2026-11-29) .. `8191efe` (2026-12-10) | 1 file, +4 | Footer link only (`afa942f`) |
| improve-animations | `UX:…/vendor/improve-animations/` (`SKILL.upstream.md`, `AUDIT.md`, `PLAN-TEMPLATE.md`) | behind | `0f2e23b` .. `c81f8e8` | 1 file, +15 −11 | `5feb474`; `17a3441` turns the mandatory parallel-subagent fan-out into an option and adds "check each finding against the code at its file:line before it goes in the table"; `afa942f`. `AUDIT.md`, `PLAN-TEMPLATE.md` identical to HEAD |
| interrupt-ui | none | absent | n/a | n/a | n/a |
| learn-taste | none | absent | n/a | n/a | n/a |
| mobile-native | `UX:…/vendor/mobile-native/` | behind | `0f2e23b` .. `c81f8e8` | 1 file, +7 −3 | `5feb474`, `17a3441`, `afa942f` |
| pick-ui-library | `AG` | behind | `3fea8f7` .. `17a3441` (2026-12-10) | 1 file, +6 −2 | Greeting rewording (`5eb02f7`), footer link (`afa942f`) |
| prototype | none (see name collision below) | absent | n/a | n/a | n/a |
| remove-animations | `AG` | behind | `0f2e23b` .. `c81f8e8` | 1 file, +8 −4 | `5feb474`, `17a3441`, `afa942f` |
| review-animations | `AG` | behind | `0f2e23b` .. `5feb474` (2026-12-09) | 1 file, +9 −5 | `17a3441`, greeting rewording (`5eb02f7`), `afa942f`. `STANDARDS.md` identical to HEAD |
| write-swift | `AG` | behind | `0f2e23b` .. `c81f8e8` | 1 file, +2 −2 | Greeting rewording only (`5feb474`) |

Sources: `UP` history; `AG` and `UX` files hashed on 2026-12-15; `LOCK`.

Findings about the local bookkeeping:

- `UX:skills/uxlab/vendor/SOURCES.json` (`vendoredAt: 2026-10-29`; every Emil entry `syncedAt: 2026-12-03`, `license: MIT`) lists 8 Emil skills: the 7 named by the routing doc (`animate`, `animation-vocabulary`, `apple-design`, `emil-design-eng`, `find-animation-opportunities`, `improve-animations`, `mobile-native`) plus `fix-layout-shift`.
- For the 7, `upstream.skillFolderHash` in `SOURCES.json` is stale: it equals the upstream tree first seen at `85e8e23` (2026-09-15; valid until `a81dbca` 2026-10-28 for `animate`, `emil-design-eng`, `improve-animations`, and until `f8ff3b0` 2026-11-13 for the other four), while the vendored bytes equal `0f2e23b` (2026-11-13). The recorded hash describes an older version than the files it sits next to. `installedFrom` points at `~/.claude/skills/<name>`, and those folders no longer exist.
- `fix-layout-shift` in `SOURCES.json` has `installedFrom: null`, no `skillFolderHash`, `files: 4`.
- The `treeSha256` values in `SOURCES.json` could not be checked: the algorithm that produces them is not stated in the file.
- `UX:NOTICE` lines 74–80 say `fix-layout-shift` is "Vendored unchanged ... and kept current by `skillsctl sync`". It is unchanged relative to `f2a50de`, and it is 5 upstream commits behind.
- `UX:skills/uxlab/references/harden/layout-shift.md` line 10 ("Measurement uses upstream's `scripts/shifts.cjs` unchanged, through uxlab's `scripts/pw.sh`"), `UX:scripts/pw.sh` line 33 (`shifts) src=".../vendor/fix-layout-shift/scripts/shifts.cjs"`) and `UX:README.md` line 74 depend on the script upstream has since removed. A plain re-sync to HEAD would delete the file those three places call.
- The routing doc is `~/.claude/skills/engineering-workflow/SKILL.md` (a symlink into `~/.gemini/config/skills/engineering-workflow`): line 19 "The 7 core Emil design/animation skills absorbed into `uxlab` stay managed by `uxlab` + `skillsctl`."; lines 53–61 hold the section "Motion and UI stress-testing (Emil)".
- Older copies of the 7 sit in `~/.claude/backups/product-ui-silenced-skills/`. Five of them equal upstream `85e8e23` (2026-09-15); `animate` and `improve-animations` there match no single upstream commit at folder level.

Files in `UX` that derive from or point at Emil's material (grep for `emil`, `kowalski`, `animations.dev`, `emilkowal`, `aiforui`; false positives "Dr. Emily Rodriguez" and "Semilight" excluded):

| File | Relation | Upstream skill and commit |
|---|---|---|
| `skills/uxlab/vendor/animate/{SKILL.upstream.md,RECIPES.md}` | verbatim copy | `animate` at `0f2e23b` |
| `skills/uxlab/vendor/animation-vocabulary/SKILL.upstream.md` | verbatim copy | `animation-vocabulary` at `0f2e23b` |
| `skills/uxlab/vendor/apple-design/SKILL.upstream.md` | verbatim copy | `apple-design` at `0f2e23b` |
| `skills/uxlab/vendor/emil-design-eng/SKILL.upstream.md` | verbatim copy | `emil-design-eng` at `0f2e23b` |
| `skills/uxlab/vendor/find-animation-opportunities/SKILL.upstream.md` | verbatim copy | `find-animation-opportunities` at `0f2e23b` |
| `skills/uxlab/vendor/improve-animations/{SKILL.upstream.md,AUDIT.md,PLAN-TEMPLATE.md}` | verbatim copy | `improve-animations` at `0f2e23b` |
| `skills/uxlab/vendor/mobile-native/SKILL.upstream.md` | verbatim copy | `mobile-native` at `0f2e23b` |
| `skills/uxlab/vendor/fix-layout-shift/{SKILL.upstream.md,CATALOG.md,Untitled,scripts/shifts.cjs}` | verbatim copy | `fix-layout-shift` at `f2a50de` |
| `skills/uxlab/vendor/SOURCES.json` | manifest | records the 8 above |
| `skills/uxlab/references/harden/layout-shift.md` (25 lines) | adaptation; header: "Adapts emilkowalski/skills by Emil Kowalski (MIT), skills/fix-layout-shift, to the uxlab harden stage." | `fix-layout-shift` |
| `scripts/pw.sh` (lines 8, 33) | runs the vendored recorder | `fix-layout-shift/scripts/shifts.cjs` at `f2a50de` |
| `skills/uxlab/SKILL.md` (line 185), `skills/uxlab/references/toolchain.md` (line 105) | pointers into `vendor/` and to the `AG` skills by name | n/a |
| `README.md` (lines 62, 74, 109) | usage and credit | n/a |
| `NOTICE` (lines 74–80), `licenses/product-ui-NOTICE.md` (line 9), `licenses/emil-kowalski-MIT.txt` | attribution | license file is byte-identical to `UP:LICENSE` |

The provenance header "Adapts emilkowalski/skills" appears on exactly one non-vendor file in `UX/skills` (`references/harden/layout-shift.md`); the other first-line provenance headers there name Sumi (260 files), Jakub Krehel (7) and bama (6). So outside `vendor/`, uxlab's own prose carries no declared Emil derivation except the layout-shift adapter.

Name collisions to keep apart when repackaging:

- Local `prototype` is Matt Pocock's skill (`~/.claude/skills/prototype` is a symlink into `~/.gemini/config/skill-packs/mattpocock-skills/skills/engineering/prototype`), not Emil's `prototype`.
- The installed plugin `apple-design@apple-design-skill` (marketplace source `dickwu/apple-design-skill`, per `~/.claude/plugins/known_marketplaces.json`) is a different skill from Emil's `apple-design`.
- The `emil@emilkowalski` plugin is not installed and the `emilkowalski` marketplace is not registered (`~/.claude/plugins/known_marketplaces.json`, `installed_plugins.json`).

---

## 3. Missing locally

Upstream skills held nowhere on this machine (searched `~/.agents`, `~/.claude`, `~/.codex/skills`, `~/.config/opencode/skills`, `~/.cursor/skills`, `UX`):

| Skill | Size | Why it matters for a design-skills plugin |
|---|---|---|
| `interrupt-ui` | 74 lines, 5,103 B | The only skill that tests interruptibility as a procedure (interrupt halfway, find jumps/restarts/lost clicks, fix the cause). Added 2026-12-08, after the last local sync |
| `learn-taste` | 161 lines, 9,343 B | Writes the session's design corrections into `DESIGN.md` as rules with their why; uxlab already centres on `DESIGN.md` |
| `ask-emil` | 80 lines, 5,549 B | Router over the 21 skills; overlaps with uxlab's own hub and the local routing doc |
| `prototype` (Emil's) | 104 lines + `PICKER.md`, 15,856 B | Variant picker; the name is taken locally by a different skill |

Reference files we do not hold:

| File | Note |
|---|---|
| `UP:skills/prototype/PICKER.md` (7,705 B) | Comes with the absent `prototype` |
| `UP:ui-cheatsheet.md` (1,344 B), `UP:performance-cheatsheet.md` (932 B) | Repo-root files, not installed by the skills CLI; no copy found under `~/.agents`, `~/.claude` or `UX` |
| `UP:.claude-plugin/{plugin.json,marketplace.json,icon.png}` | Upstream's own plugin packaging |

For the 18 skills we do hold, every reference file is present (`RECIPES.md` ×3, `CATALOG.md` ×2, `API.md`, `STANDARDS.md`, `AUDIT.md`, `PLAN-TEMPLATE.md`), and all of those are identical to HEAD; only the `SKILL.md` files are behind.

Upstream material that exists only in history: `evals/` (235 files at `5eb02f7`: `animate` 31, `review-animations` 21, `trigger` 180, plus `triggers.json` and `README.md`) and `scripts/evals.mjs`, `scripts/evals/*.mjs`. Added and removed on 2026-12-10 (`5eb02f7`, `6b8c891`). The grader names read as checkable assertions, for example `animate/button-press`: `fast-press`, `no-ease-in`, `no-scale-zero`, `no-transition-all`, `press-scale`, `reduced-motion`. Still retrievable with `git show 5eb02f7:evals/...`.

Not public and therefore not held: the multi-file skill that ships inside the paid animations.dev course (see section 6).

---

## 4. Site articles

`EK` has no article index: `/ui`, `/rss.xml`, `/sitemap.xml`, `/llms.txt` and `/robots.txt` all return 404. The home page links 6 articles. The other 12 were found by following links inside articles and by a web search restricted to `emilkowal.ski`. The list below is every article found; without an index it cannot be proven complete.

No article page carries a publication date in its HTML, except `agents-with-taste`. Dates marked (inferred) come from dated content inside the article (an embedded tweet, a linked tweet ID decoded to its timestamp, or a phrase).

### 4a. emilkowal.ski/ui

| Title | URL | Date | Technique taught | Encoded in a skill? |
|---|---|---|---|---|
| 7 Practical Animation Tips | `EK/ui/7-practical-animation-tips` | not stated | `scale(0.97)` on `:active`; never enter from `scale(0)`, use 0.9+; tooltip delay, then no delay and no animation for the next ones (`data-instant`); `ease-out` for enter/exit; custom curves; origin-aware popovers; UI motion under 300ms; blur to mask an imperfect crossfade | Yes: `emil-design-eng`, `animate` (+ `RECIPES.md` line 71 `data-instant`), `review-animations/STANDARDS.md` |
| Good vs Great Animations | `EK/ui/good-vs-great-animations` | not stated | Origin-aware animation via Radix `--radix-popover-content-transform-origin`; `ease-in-out` for on-screen moves; `ease` only for hover; spring instead of raw mouse position; clip-path to keep tab highlight and label colour in sync; inspect frame by frame | Yes: `emil-design-eng`, `animate`, `review-animations/STANDARDS.md` |
| Great Animations | `EK/ui/great-animations` | not stated | Section by section: natural (springs), fast, purposeful, performant (`transform`/`opacity`; CSS or WAAPI when the main thread is busy), interruptible (transitions, not keyframes), accessible (reduced motion keeps a fade), feels right (review the next day), hard | Yes: `emil-design-eng`, `animation-performance`, `interrupt-ui`, `review-animations/STANDARDS.md` |
| You Don't Need Animations | `EK/ui/you-dont-need-animations` | not stated | Decide by purpose and frequency of use; never animate keyboard-initiated actions; product motion must be fast; delight only where seen rarely | Yes: `remove-animations`, `animate`, `emil-design-eng` |
| CSS Transforms | `EK/ui/css-transforms` | not stated | `translate` percentages are relative to the element's own size; `scale` also scales children; 3D with `rotateX/Y` and `preserve-3d`; `transform-origin`; toast stack offset by index | Mostly: `animate/SKILL.md` line 88, `animation-performance`, `emil-design-eng` line 364, `review-animations/STANDARDS.md` line 134 |
| The Magic of Clip Path | `EK/ui/the-magic-of-clip-path` | not stated | `inset()` clipping for a comparison slider, image reveal on scroll without layout shift, scroll-progress line, tab colour transition with a duplicated clipped list, theme-switch reveal, text mask | Partly: `emil-design-eng` section "clip-path for Animation" (hold-to-delete, image reveal, comparison slider, tabs), `review-animations/STANDARDS.md` line 135. Not encoded: scroll-progress line, theme-switch reveal, text mask |
| Building a Hold to Delete Component | `EK/ui/building-a-hold-to-delete-component` | ~2025-03 (inferred: "I recently shared this component on X", linked tweet ID decodes to 2025-03-17) | `aria-hidden` coloured overlay clipped with `inset(0px 100% 0px 0px)`; slow press `2s linear`, fast release `200ms ease-out`; `scale(0.97)` with `160ms ease-out` | Yes: `emil-design-eng` lines 396–411, `gestures` ("Hold gestures are asymmetric"), `animate` |
| Building a toast component | `EK/ui/building-a-toast-component` | after 2024-07-15 (inferred: embeds a tweet dated Jul 15, 2024) | Transitions instead of keyframes so toasts retarget; stack geometry; momentum swipe (velocity > 0.11); expand on hover; pause timer when the tab is hidden; pseudo-element fills hover gaps; pointer capture; friction on upward drag | Partly: `emil-design-eng` line 567, `animate/RECIPES.md` lines 143 and 266, `review-animations/STANDARDS.md` line 139, `ask-sonner` (usage only). Not encoded: stack geometry and equal-height rule |
| Building a drawer component | `EK/ui/building-a-drawer-component` | not stated | Drag by setting `transform` directly because an inherited CSS variable recalculates every child; momentum dismiss; drag only at scroll top plus a 100ms guard; `0.5s cubic-bezier(0.32, 0.72, 0, 1)`; Visual Viewport API for the keyboard; ignore extra touches; snap points; stepped `theme-color` interpolation on the drawer's curve | Partly: `gestures` (iOS sheet curve, snap points, linked values), `emil-design-eng` ("Multi-touch protection", line 454; CSS-variable cost), `animation-performance`. Not encoded: scroll-top guard, Visual Viewport handling, `theme-color` interpolation |
| Developing Taste | `EK/ui/developing-taste` | 2024 or later (inferred: cites Stripe Sessions 2024 and a tweet decoding to 2024-03-05) | Essay: study great work, articulate why it works, practice and seek critique | No checkable rule. `learn-taste` applies the "articulate why" idea |
| Agents with Taste | `EK/ui/agents-with-taste`, redirects (308) to `AI/agents-with-taste` | published 2026-04-18, modified 2026-12-12 (page meta `article:published_time`, `article:modified_time`) | Method: write the why behind each taste decision and package it as strict rules; shows a practical-tips table, an easing flowchart, duration guidelines, a 7-rule typography list, and a prompt for turning notes into a skill | The method is the repo itself; `learn-taste` automates it. The quoted tables are not verbatim in `UP` at any commit (`git log -S` finds none of "Practical Tips", "Easing Decision Flowchart", "Duration Guidelines"); the same rules appear reworded in `emil-design-eng` and `animate`. Typography list: see section 5 |
| Train Your Judgement | `EK/ui/train-your-judgement` | ~2026-04 (inferred: `AD/changelog` lists "Train your judgement" under April 14th, 2026) | 11 A/B exercises: element size, easing, entry, intent, frequency of use, scale, removing elements, interruptions, popovers, stagger, layered motion | The article says "Everything covered here, and more, is covered in my design engineering skill file" (`emil-design-eng`). The per-exercise breakdowns are not in the static HTML |
| Friction as a Feature | `EK/ui/friction-as-a-feature` | 2026-08 or later (inferred: cites tweets decoding to 2026-08-05 and 2026-08-06) | Essay: the cost of building used to filter ideas; keep deliberate friction | No rule. Same idea in `AI/mental-models` ("Invite friction to your work") |
| Animating in Public | `EK/ui/animating-in-public` | 2024 or later (inferred: links a tweet decoding to 2024-03-07) | Career essay on sharing work | None; not a technique |
| Building an animation course | `EK/ui/building-an-animation-course` | updated 2026-01 or later (inferred: embeds a tweet dated Jan 21, 2026) | Business and build log. Discloses that the course's "Animations and AI" module gives students a `SKILL.md`, and that `emil-design-eng` is "a skill file based on my blog posts" | None; not a technique |
| How I built my course platform | `EK/ui/how-i-built-my-course-platform` | ~2024-09 (inferred: "launched it last week"; `AD/llms.txt` gives the initial release as September 2024) | Build log: stack, auth, MDX, video player, purchasing-power pricing, code editor. Headings and a keyword scan were read, not the full body | None found |
| Dynamic Island | `EK/ui/dynamic-island` | ~2023 (inferred: "Apple released the Dynamic Island almost a year ago") | Interactive demo, one paragraph of prose | None; no rule on the page |
| Family's tray system | `EK/ui/family-tray-system` | not stated | Interactive demo, one line of prose | None; no rule on the page |

### 4b. aiforui.dev (first-party, linked from the skills README and from `EK`)

`AI/llms.txt`: "AI for UI is a course by Emil Kowalski. Its free, public part is a set of agent skills for building interfaces, with a page for each skill and workflows that run several in order." Every public page has a Markdown twin at `<url>.md` with `updatedAt` frontmatter (`AI/sitemap.md`).

| Page | URL | Updated | Content | Encoded in a skill? |
|---|---|---|---|---|
| Skills catalog | `AI/skills` (`.md`) | 2026-12-08 | 21 skills in 5 groups: Before you build (animation-vocabulary, pick-ui-library, prototype, ask-emil); Building the interface (emil-design-eng, animate, choreograph, apple-design, gestures, mobile-native); Refining and reviewing (animation-performance, break-ui, fix-layout-shift, interrupt-ui, review-animations); Looking at the whole app (find-animation-opportunities, improve-animations, remove-animations); Other (animate-expo, ask-sonner, learn-taste) | Grouping mirrors `ask-emil` |
| 21 skill pages | `AI/skills/<name>` (`.md`, 1.6–2.5 KB each) | per page (`interrupt-ui`: 2026-12-08; the others were not recorded) | When to use, an example result, prompts to try, install line. All 21 return 200; `write-swift` returns 404 | Documentation for the skills, not extra rules |
| Build Something New | `AI/build-something-new` | 2026-11-29 | Workflow: prototype, animate, break, review, save corrections | Sequence also in `ask-emil` |
| Fix an Existing App | `AI/existing-app` | 2026-11-29 | Workflow: correct existing motion, remove the unnecessary, add what is missing | Sequence also in `ask-emil` |
| Build for Mobile | `AI/build-for-mobile` | 2026-11-29 | Workflow for touch: drawers, swipeable cards, iOS-like web apps | Sequence also in `ask-emil` |
| Polish Your Product | `AI/polish` | 2026-12-03 | Workflow for a polish pass | Sequence also in `ask-emil`. uxlab's own whole-app pass (`UX:skills/uxlab/SKILL.md` line 185) names a similar chain |
| Mental Models for Building with AI | `AI/mental-models` | 2026-12-09 | Three principles: "Don't get caught up in the hype", "Be selective", "Invite friction to your work" | No rule |
| Agents with Taste | `AI/agents-with-taste` | 2026-12-12 | Same article as in 4a | See 4a |
| Prompts | `AI/prompts` | 2026-12-14 | Curated one-off prompts in 5 groups (polish, taking things out, state and architecture, performance, reviewing). 2 are his; the rest credit other people (Aiden Bai, Mohak Bajaj, Vox, Luke Wroblewski, Steve Ruiz, Tobi Lütke, Pontus Abrahamsson, Shu Ding, Matt Pocock, Alex Albert, DHH, Lauren Tan) | Not skills. Third-party authorship: not his to license |
| Open Source | `AI/open-source` | 2026-12-10 | Lists the skills, Sonner and Vaul; "All free and MIT licensed." | n/a |

### 4c. animations.dev public pages

| Page | URL | Content | Encoded in a skill? |
|---|---|---|---|
| Home | `AD/` | Course pitch and module list; "Enrollment is closed"; changelog footer "Enrollment reopens in 2027" | n/a |
| Animation Vocabulary | `AD/vocabulary` | Glossary in 12 groups (Entrances & Exits, Sequencing & Timing, Movement & Transforms, Transitions Between States, Scroll, Feedback & Interaction, Easing, Spring Animations, Looping & Ambient Motion, Polish & Effects, Performance, Principles to Know) | Yes: `animation-vocabulary` is the skill form of this glossary. A term-by-term comparison was not done |
| Free lesson: CSS Transitions Explained | `AD/learn/css-animations/transitions` | Transition syntax, his default fast transitions, exercises (card hover, download arrow, toast), disabling hover on touch with a `hover` media query (and Tailwind `future.hoverOnlyWhenSupported`) | Yes: `animate/SKILL.md` lines 161 and 193 (`@media (hover: hover) and (pointer: fine)`), `mobile-native` (sticky hover) |
| Free lesson: The Easing Blueprint | `AD/learn/animation-theory/the-easing-blueprint` | Which easing for which case; custom cubic-bezier curves; points to easings.co | Yes: `animate`, `emil-design-eng`, `review-animations/STANDARDS.md` |
| Gallery | `AD/gallery` | Names of the components built in the course (Feedback Popover, Dynamic Island, Shared Layout Modals, Toast Component, Interactive graph, Family Drawer, Hold to delete, App Store-like transitions, Coin Flip, Tabs, Multi Step Component, Text morphing, Trash interaction, …) | Names only |
| Changelog | `AD/changelog` | Dated course updates from January 14, 2025 to November 10th, 2026 ("Skill pages and interactive demos") | n/a |
| Reviews, Team | `AD/reviews`, `AD/team` | Testimonials; team licences | n/a |

---

## 5. Techniques not yet in any skill

Checked by case-insensitive regex search over `UP:skills/` (all 32 files), all of `UX/skills` including `vendor/`, and all of `~/.agents/skills`. "0 hits" means none of those three trees contains the rule; a different phrasing of the same idea could still have been missed.

| # | Rule (quoted) | Article | Search result |
|---|---|---|---|
| 1 | "I've written a shouldDrag function that doesn't allow you to drag unless you are scrolled to the top of the drawer." and "I added a timeout of 100ms, which prevents you from dragging in that time frame after you've reached the top again." | `EK/ui/building-a-drawer-component` | 0 hits. `gestures` covers only `data-base-ui-swipe-ignore` and `touch-action` (lines 88, 104) |
| 2 | "we disable this browser behavior and handle it using Visual Viewport API instead. We setup an event listener for visualViewport change. When the keyboard shows, the visualViewport height will decrease and vice-versa. We then use this information to update the drawer's height and position accordingly." | same | 0 hits for a `visualViewport` handler. `mobile-native` uses the `interactive-widget=resizes-content` meta tag instead (lines 251, 281); `UX:…/vendor/better-layout` (not Emil's) only notes that the keyboard resizes the visual viewport |
| 3 | "you can't use CSS transitions and semi-transparent colors in the theme bar. So, I calculated what the non-transparent color would be if you used a semi-transparent overlay on a solid background." "I created 50 steps ... update the meta tag value every 10ms ... 10x50 will match the duration." "I made sure the interpolation is done using the same curve as the drawer" | same | 0 hits. `mobile-native` only sets `theme-color` per colour scheme (lines 52, 225–228) |
| 4 | "I multiply the gap between toasts by the toast's index to get the y position ... I also scale them down by 0.05 * index to create a sense of depth." and "The fix is to make all the toasts the height of the toast in front when in stacked mode." and "I calculate each toast's expanded position by adding the heights of all preceding toasts and the gap between them." | `EK/ui/building-a-toast-component` | 0 hits for the geometry or the equal-height rule. `emil-design-eng` line 567 carries the other toast details (tab hidden, pseudo-element gaps, pointer capture) |
| 5 | "this vertical line that gets longer as we scroll down ... it's just a clipped div which we gradually reveal upon scrolling." with `useScroll({ offset: ["start end", "end end"] })`, `useTransform(scrollYProgress, [0, 1], ["100%", "0%"])`, `` useMotionTemplate`inset(0 0 ${clipPathY} 0)` `` | `EK/ui/the-magic-of-clip-path` | 0 hits upstream for `useScroll` or "scroll progress". `UX:skills/motion/references/animation-recipe-library/gsap-scrolltrigger-recipes.md` line 645 has a GSAP clip-path image reveal (Sumi-derived), not this progress line |
| 6 | "I basically animate the clip-path of either light or dark theme to reveal the other one." (duplicate the element in the other theme, overlay it, animate `clip-path`) | same | 0 hits |
| 7 | "Reserve underlines for links; emphasize non-link text with weight or color so underline stays a reliable affordance and people are not tempted to click inert copy." | `AI/agents-with-taste` (typography list "in one of my skill files") | 0 hits upstream. Nearest local text: `UX:skills/accessibility-i18n/references/accessibility-inclusive-design/neurodiversity-accommodations.md` line 102 ("Limit the use of italic text, ALL CAPS, and underlined text for non-links") |
| 8 | "Prefer bold for interface emphasis and keep italic for citations and linguistic stress in prose — italic hierarchy reads like print editorial, not UI hierarchy." | same | 0 hits as a rule in any tree |
| 9 | "Truncate with `text-overflow: ellipsis` instead of typing `...`, so the cut-off follows the container." | same | 0 hits as a rule. The only upstream mention of ellipsis is `break-ui/SKILL.md` line 115, a different point (truncated text needs a `title` or tooltip) |
| 10 | "Loosen letter-spacing on uppercase labels; tight uppercase reads cramped." | same | 0 hits upstream (the two "uppercase" mentions in `break-ui/CATALOG.md` lines 18 and 24 are about initials). `UX` has concrete uppercase-plus-tracking values in its recipes (60 matching lines); whether any of them states it as a rule was not checked |
| 11 | "Cap body text at about 65ch instead of stretching full width so line length stays comfortable to read." | same; also `UP:ui-cheatsheet.md` | Not in any upstream skill (only the repo-root cheatsheet). `UX` already has `65ch` in 12 files |
| 12 | "Gradient fade has a visible edge → Use an eased gradient: extra color stops along an ease curve" | `UP:ui-cheatsheet.md` (not an article) | 0 hits in all three trees |

Notes on the list:

- Rules 7–10 are presented by the article as living "in one of my skill files", yet no commit of the public repo contains them (`git log --all -S"Reserve underlines"` and `-S"at about 65ch"` return nothing). **(inferred)** They come from a skill that is not in the public repo, most likely the paid course material; the article does not say which.
- Minor article-only details, lower value: text-mask effect from two stacked clipped texts (`EK/ui/the-magic-of-clip-path`; `UX` has a GSAP "Text Mask Reveal" recipe at `gsap-scrolltrigger-recipes.md` line 981); managing toast state with the observer pattern instead of React context (`EK/ui/building-a-toast-component`).
- Checked and already encoded, so not listed: CSS-variable inheritance cost while dragging, momentum dismissal at velocity 0.11, the iOS sheet curve `cubic-bezier(0.32, 0.72, 0, 1)`, asymmetric hold timing, clip-path tabs, comparison slider, image reveal, percentage translate, tooltip `data-instant`, blur masking, keyboard-initiated actions, spring for mouse-tracking, WAAPI/CSS when the main thread is busy, transitions over keyframes, reduced-motion fade, same-direction enter/exit, multi-touch protection, pausing toasts when the tab is hidden.

---

## 6. Not found / not accessible

| Looked for | URL or place | Result |
|---|---|---|
| Article index | `https://emilkowal.ski/ui` | 404 |
| RSS | `https://emilkowal.ski/rss.xml` | 404 |
| Sitemap | `https://emilkowal.ski/sitemap.xml` | 404 |
| llms.txt | `https://emilkowal.ski/llms.txt` | 404 |
| robots.txt | `https://emilkowal.ski/robots.txt` | 404 |
| Skills page | `https://emilkowal.ski/skills` | 404 |
| Skill page | `https://emilkowal.ski/skill` | 308 redirect to `https://aiforui.dev/skills` (200) |
| Other index paths | `https://emilkowal.ski/` + `writing`, `blog`, `articles`, `posts`, `feed`, `feed.xml`, `rss`, `atom.xml`, `sitemap-0.xml`, `sitemap_index.xml`, `ui/index`, `index.xml` | 404, all 12 |
| Guessed article slugs | `https://emilkowal.ski/ui/` + `vercel-homepage`, `great-animation`, `the-art-of-animation`, `animations-on-the-web`, `toast`, `drawer`, `taste`, `spring-animations`, `springs`, `easing`, `the-easing-blueprint`, `easing-blueprint`, `css-animations`, `hover-effects`, `sonner`, `vaul`, `agents`, `skills`, `ai-for-ui`, `linear`, `clip-path`, `transform-origin`, `design-engineer`, `design-engineering`, `interruptible-animations`, `shared-layout-animations`, `details`, `polish`, `family-tray` | 404, all 29 |
| Publication dates on articles | all 18 `EK/ui/*` pages | No date in the HTML except `agents-with-taste` |
| Exercise answers in "Train Your Judgement" | `https://emilkowal.ski/ui/train-your-judgement` | The breakdowns are not in the static HTML (shown after an in-page choice); not read |
| Prose in the two demo pages | `EK/ui/dynamic-island`, `EK/ui/family-tray-system` | One paragraph and one line; no technique text |
| Agent-facing files in Sonner | `https://api.github.com/repos/emilkowalski/sonner/git/trees/HEAD?recursive=1` (tree `5469621`, HEAD commit 2026-12-13, 39 entries, not truncated) | None: no `skills/`, `AGENTS.md`, `CLAUDE.md`, `llms.txt`, `.claude/`, `.cursor/`. The README points to the `ask-sonner` skill in the skills repo (lines 13, 16) |
| Agent-facing files in Vaul | `https://api.github.com/repos/emilkowalski/vaul/git/trees/HEAD?recursive=1` (tree `3e97aac`, HEAD commit 2025-10-03 "Explain maintenance", 94 entries, not truncated) | None. README line 2: "This repo is unmaintained." `UP:skills/pick-ui-library/SKILL.md` line 35 recommends Base UI Drawer for drawers |
| llms.txt on the docs sites | `https://sonner.emilkowal.ski/llms.txt`, `https://sonner.emilkowal.ski/llms-full.txt`, `https://vaul.emilkowal.ski/llms.txt` | 404, all 3 |
| A second skills repo | `https://api.github.com/users/emilkowalski/repos?per_page=100` | 3 public repos only: `skills`, `sonner`, `vaul` |
| Registry page | `https://skills.sh/emilkowalski/skills` | 200. "22 skills", "4.9M total installs"; top entry `emil-design-eng` 540.6K. Same repo, no extra material |
| `write-swift` page | `https://aiforui.dev/skills/write-swift.md` | 404 |
| Full-text llms file | `https://aiforui.dev/llms-full.txt` | 404 |
| AI for UI course body | `https://aiforui.dev/learn` | 307 redirect to `https://aiforui.dev/login?redirect=%2Flearn`. Paid. `AI/llms.txt`: "Course lessons under /learn need an account." The home page advertises 25 lessons |
| animations.dev course body | `https://animations.dev/learn`, `/learn/css-animations`, `/learn/animation-theory/spring-animations`, `/learn/easing-curves` | 307 redirect to `https://animations.dev/login`. Paid. `AD/llms.txt`: "Other course lessons under /learn require an account." |
| The course's own skill | animations.dev module "Animations and AI" (`/learn/animation-theory/animations-and-ai`) | Behind the paywall. `EK/ui/building-an-animation-course` says students get a `SKILL.md`, and that "the animations.dev skill consists of multiple files and is a lot more nuanced" than the public `emil-design-eng`. Not accessed |
| Licence statement for the articles | `EK`, `AI` and `AD` pages | No copyright or licence text found in the fetched HTML |
| `treeSha256` algorithm | `UX:skills/uxlab/vendor/SOURCES.json` | Not documented in the file; values not verified |

What is public on animations.dev, exactly: the 8 URLs in `AD/sitemap.xml` (`/`, `/reviews`, `/vocabulary`, `/team`, `/gallery`, `/changelog`, and the two free lessons). The free lessons' navigation exposes the titles of 28 lessons in 4 modules, which shows the scope behind the paywall without its content (slugs in navigation order, read from the `/learn/...` links in `AD/learn/css-animations/transitions`): Animation Theory (intro, what-makes-an-animation-feel-right, the-easing-blueprint, spring-animations, timing-and-purpose, taste, animations-and-ai, prototyping-interfaces, practical-animation-tips, train-your-judgement), CSS Animations (the-beauty-of-css-animations, transforms, keyframe-animations, the-magic-of-clip-path, plus transitions, whose position in the module could not be read because it was the page being viewed), Framer Motion (why-framer-motion, the-basics, how-do-i-code-animations, feedback-popover, multi-step-component, trash-interaction, hooks-and-animations, interactive-graph, animating-in-public), Good vs Great Animations (the-big-little-details, performance, accessibility, animations-of-the-future). Several lesson slugs match public article slugs on `EK` (the-magic-of-clip-path, animating-in-public, train-your-judgement); whether the lesson text equals the article text was not checked.

Parts not finished:

- The article list cannot be proven complete (no index exists).
- `how-i-built-my-course-platform` and `building-an-animation-course` were read for headings, dates and technique keywords, not line by line.
- `AD/vocabulary` was not compared term by term with the `animation-vocabulary` skill.
- Section 5 rests on regex search; a rule phrased very differently could be present and missed.

---

## 7. Licenses

| Source | License | Evidence | What it requires when material is copied into another package |
|---|---|---|---|
| `emilkowalski/skills` | MIT, "Copyright (c) 2026 Emil Kowalski" | `UP:LICENSE`; `UP:.claude-plugin/plugin.json` (`"license": "MIT"`); GitHub API `license.spdx_id: MIT` | "The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software." No other condition: modification, relicensing of the combined work and commercial use are allowed. No patent or trademark grant; no warranty |
| `emilkowalski/sonner` | MIT, "Copyright (c) 2023 Emil Kowalski" | `LICENSE.md` at tree `5469621` | Same. No Sonner code is copied into uxlab |
| `emilkowalski/vaul` | MIT, "Copyright (c) 2023 Emil Kowalski" | `LICENSE.md` at tree `3e97aac` | Same. No Vaul code is copied into uxlab |
| `emilkowal.ski` articles | none stated | No licence or copyright line in the fetched pages | Default copyright applies. Rules may be restated in our own words with a citation; article prose, code samples and demos should not be copied wholesale. This is a reading of the absence of a licence, not legal advice |
| `aiforui.dev` public pages | none stated for the pages. `AI/open-source` says of the skills, Sonner and Vaul: "All free and MIT licensed." `AI/robots.txt`: `Content-Signal: search=yes, ai-input=yes, ai-train=yes` | `https://aiforui.dev/open-source.md`, `https://aiforui.dev/robots.txt` | The MIT statement covers the three repos, not the site's prose. The content signal permits use as AI input and training; it is not a redistribution licence. `AI/prompts` reproduces other people's prompts with credit; those are not his to license |
| `animations.dev` | none stated; paid course | `AD/llms.txt`, `AD/robots.txt` | Paid content: do not copy. The public vocabulary and the two free lessons carry no licence either |

Current state of compliance in `UX` (facts, not a judgment of sufficiency):

- `UX:licenses/emil-kowalski-MIT.txt` is byte-identical to `UP:LICENSE`, so the required copyright and permission notice ships with the plugin.
- `UX:licenses/product-ui-NOTICE.md` line 9 names all 8 vendored Emil skills against that licence file.
- `UX:NOTICE` lines 74–80 name only `fix-layout-shift` under "emilkowalski/skills"; the other 7 are covered through the pointer at lines 58–60 to `licenses/product-ui-NOTICE.md`.
- `UX:README.md` line 109 credits "Emil Kowalski's skills ... (MIT)".
- uxlab itself is Apache-2.0 (`UX:.claude-plugin/plugin.json`). MIT material may be included in an Apache-2.0 package as long as the MIT notice stays with it.
- If the 10 `AG` skills, or the 4 absent ones, are pulled into the plugin, the same notice covers them; `NOTICE` and `licenses/product-ui-NOTICE.md` would need their names added, and `SOURCES.json` would need the real commit (`8660ace` or whichever is vendored) in place of the stale folder hashes.
