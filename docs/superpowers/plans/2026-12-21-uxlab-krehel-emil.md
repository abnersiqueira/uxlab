# uxlab Krehel and Emil Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** uxlab measures every width, stress tests in one place, reaches Emil's loose motion skills, builds from a supplied design, explains a reference's effect, and carries the current `better-*` rules.

**Architecture:** New upstream skills are pinned under `skills/uxlab/vendor/` and reached through thin adapters that say only what changes in uxlab, the way `harden/layout-shift.md` and `harden/interrupt.md` do. The width sweep is a new `sweep` command in `scripts/validate.cjs` that runs upstream's in-page `measure.js`.

**Tech Stack:** Markdown skills, Node 18+ with `playwright-core` from `~/.cache/uxlab/tools`, `node --test`, `skillsctl`, `claude plugin validate`.

**Spec:** `docs/superpowers/specs/2026-12-21-uxlab-krehel-emil-design.md`

## Global Constraints

- T0 and T1 jobs gain no step.
- Sync by name only; `vendor/fix-layout-shift/scripts/shifts.cjs` stays.
- Every file derived from Krehel or Emil opens with a provenance comment; `NOTICE` names the new material.
- Notation `domain/name`; a new reference gets a row in the hub.
- House references win over vendored files; an AA failure is never built silently.
- `claude plugin validate . --strict` passes after frontmatter or manifest edits.

## Review Focus

- A route behind a login redirects: the sweep must say it landed elsewhere, never report that the login page "holds".
- `overflow-x: hidden` on `body` hides the cut content: the sweep must still name the element.
- A break only 4px wide right at a breakpoint, between two grid widths: the sweep must find it.
- An image that never finishes loading: the sweep must finish.
- A design supplied by the user fails contrast: the build passes AA and the report says what differs.

---

### Task 1: The width sweep

**Files:**
- Create: `skills/uxlab/vendor/viewport-audit/` (upstream `2c72762`, `SKILL.md` renamed `SKILL.upstream.md`)
- Create: `scripts/sweep.test.cjs`
- Modify: `scripts/validate.cjs`, `scripts/pw.sh`, `skills/uxlab/vendor/SOURCES.json`

**Interfaces:**
- Consumes: `window.__viewportAudit.{settle(),measure()}` from `vendor/viewport-audit/measure.js`; `measure()` returns `{ width, failed, scroll, lines }`.
- Produces: `pw.sh validate sweep <url> [url...] [--at 900,1100] [--click <selector>]`. Per URL it prints one block: failing lines, then `fails at A to B (worst W)` or `holds at every width`. `--click` works on every command. `pw.sh` exports `UXLAB_ROOT`.

- [ ] Write `scripts/sweep.test.cjs` (`node --test`), driving `pw.sh validate sweep` on temp HTML files: a 480px element fails `320 to` and is named; an element inside an `overflow-x: auto` parent holds; `body { overflow-x: hidden }` with a wide child is still named; a 705px element shown from `min-width: 701px` fails at 701 with no `--at`; a menu opened by `--click` that is too wide fails; a page that redirects prints `landed on`; an image that never answers still finishes.
- [ ] Run it: every test fails with the usage message.
- [ ] Vendor `viewport-audit`; implement `sweep` (non-mobile context, 320 to 1920 every 40px, each breakpoint found in the loaded CSS at -1, 0 and +1, plus `--at`).
- [ ] Run it: all pass. Run `validate shots` once on a fixture to prove the old commands still work.
- [ ] Commit.

### Task 2: The viewport step in harden

**Files:**
- Create: `skills/uxlab/references/harden/viewport.md`
- Modify: `skills/uxlab/SKILL.md` (harden row, Polish order), `skills/uxlab/references/gate.md` (G2, Commands), `skills/uxlab/references/visual.md` (the widths line), `skills/uxlab/references/toolchain.md`, `commands/harden.md`, `README.md`

- [ ] Write the adapter: what replaces upstream's browser, report and severity (Broken is P1, or P0 when the primary action is lost; Awkward is P2), the phone pass through `vendor/mobile-native/`, evidence under `.uxlab/validate/viewport`, one completion criterion.
- [ ] Route it: harden order is states, break, viewport, layout-shift, interrupt, change-review; T1 unchanged.
- [ ] Commit.

### Task 3: One stress test

**Files:**
- Create: `skills/uxlab/references/harden/break-fixes.md`
- Modify: `skills/uxlab/references/harden/break.md`, `skills/uxlab/references/harden/scenarios.md`, `skills/uxlab/SKILL.md` (Polish uses `uxlab/harden/break`), `README.md`

- [ ] `break-fixes.md`: symptom, cause, fix, and truncate or wrap or clamp, from Emil's `break-ui`.
- [ ] `scenarios.md`: axes for missing values, numbers and dates, media; the plausible-data rule; the `SKILL.md` link that points nowhere becomes `break.md`.
- [ ] `break.md`: findings name cause and fix from `break-fixes.md`.
- [ ] Commit.

### Task 4: Motion skills by symptom

**Files:**
- Modify: `skills/uxlab/references/motion.md`, `skills/uxlab/references/improve.md` (lens 5), `skills/uxlab/references/toolchain.md`, `skills/uxlab/SKILL.md` (Polish)

- [ ] `motion.md` gains a symptom table: `gestures`, `choreograph`, `animation-performance`, `remove-animations`, `review-animations` (read as a file, it cannot be invoked). House values win; a skill that is not installed is skipped.
- [ ] Lens 5 cuts before it adds: `remove-animations` before `find-animation-opportunities`.
- [ ] Commit.

### Task 5: Build from a design, explain an effect

**Files:**
- Create: `skills/uxlab/vendor/{build-design,explain-interface}/`, `skills/uxlab/references/recipes/{from-design,effect}.md`
- Modify: `skills/uxlab/SKILL.md` (build row), `skills/uxlab/references/direction.md` (intro, stage 3), `skills/uxlab/references/toolchain.md`, `SOURCES.json`, `README.md` (recipe count 23)

- [ ] `from-design.md`: sources (Pencil, Figma, image), the design is the picked direction so stages 3 and 4 are skipped, AA failures built passing and reported, undrawn states built from existing components and listed, comparison through `pw.sh validate shots`.
- [ ] `effect.md`: runs upstream's recipes through the tools folder with a script written for the job; the claim tiers; stops at what a licence or a raster keeps.
- [ ] Run one upstream recipe with the documented snippet on a fixture, to prove the snippet works.
- [ ] Commit.

### Task 6: Current better-* and change review

**Files:**
- Modify: `skills/uxlab/vendor/better-*/` (through `skillsctl sync <the 8 names> --apply`), `SOURCES.json` (`commit`), `skills/uxlab/references/harden/{change-review,removed-signals,scope-resolution,switcher}.md`, `skills/uxlab/references/{visual,accessibility,motion}.md`, `skills/uxlab/scripts/ui-scan.sh`

- [ ] Sync; confirm `shifts.cjs` is untouched.
- [ ] House references gain: `shrink-0` on fixed items in a row and `minmax(0,1fr)`; keyboard-scrollable regions; white on `500` fills measured; the `layoutId` rules upstream cut. `ui-scan.sh` `outline-none` also catches `outline-hidden`.
- [ ] Port upstream's changes to the four harden files.
- [ ] Commit.

### Task 7: Release facts

**Files:**
- Modify: `NOTICE`, `.claude-plugin/plugin.json` (0.5.0), `.claude-plugin/marketplace.json` ("8 commands"), `README.md`

- [ ] Every relative link and `uxlab/…` or `vendor/…` path in the changed files resolves; `claude plugin validate . --strict` passes; `node --test scripts/sweep.test.cjs` passes.
- [ ] Commit, then one final review of the branch by a fresh reviewer.
