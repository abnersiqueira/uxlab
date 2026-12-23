# uxlab Krehel no Fluxo Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** the vendored `better-*` rules reach the stages that need them, the static scan catches the mechanical ones, and a T2 change is challenged before it ships.

**Architecture:** no new skill. `improve.md` and `gate.md` point at the vendored tables; `ui-scan.sh` gains single-line regexes; `harden/reject.md` is one new reference reached from the hub.

**Tech Stack:** Markdown skills, bash with ripgrep, `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-23-uxlab-krehel-no-fluxo-design.md`

## Global Constraints

- T0 and T1 gain no stage and no reading.
- House references win over `vendor/`; `vendor/` is not edited.
- A new scan rule starts at `check`; `fix` only when no legitimate use exists.
- A new reference gets a row in the hub, uses `domain/name`, and opens with its provenance comment.
- `claude plugin validate . --strict` passes after manifest or frontmatter edits.

## Review Focus

- An `<img>` whose handler has an arrow (`onError={() => …}`) before `alt`, or that spreads props: not reported.
- A tag split over several lines: not reported on its first line as missing what comes later.
- `role="alert"` mounted with its message is announced: not reported.
- A token file that defines `--primary: var(--blue-600)`: not reported.
- A user running `reject` with uncommitted work: nothing of theirs is stashed, switched or reverted.

---

### Task 1: The scan catches the mechanical rules

**Files:**
- Create: `scripts/ui-scan.test.cjs`
- Modify: `skills/uxlab/scripts/ui-scan.sh`, `AGENTS.md`

**Interfaces:**
- Produces: rule names `img-alt` (fix), `role-on-div`, `submit-disabled`, `live-region-mounted`, `confirm-generic`, `success-filler`, `link-generic`, `primitive-var`, `spring-bounce` (all check); `non-intl-format` also matches `toLocaleDateString()` and `toLocaleTimeString()`.

- [x] Write the test: a table of `[rule, file extension, caught lines, ignored lines]`, one test per rule, each writing the lines to a temp file and running `ui-scan.sh` on it. The ignored lines include every Review Focus case about the scan.
- [x] Run `node --test scripts/ui-scan.test.cjs`. Expected: every rule's test fails because the rule is absent.
- [x] Add the rules. Run again. Expected: all pass.
- [x] `AGENTS.md`: run this test after touching `ui-scan.sh`. Commit.

### Task 2: Every better-* has a stage that opens it

**Files:**
- Create: `scripts/refs.test.cjs`
- Modify: `skills/uxlab/references/{improve,gate,toolchain}.md`, `skills/uxlab/references/harden/switcher.md`, `AGENTS.md`

**Interfaces:**
- Produces: `refs.test.cjs` checks (a) every `vendor/<path>` and `uxlab/<name>` written in the hub, its references, `commands/` and `agents/` exists; (b) `improve.md` names each of the seven `better-*` domains.

- [x] Write the test. Run it. Expected: (b) fails naming all seven; (a) passes, or names a real broken path to fix here.
- [x] `improve.md` lenses: 3 reads `better-layout`, `better-typography`, `better-colors`, `better-ui`; 4 `better-writing`; 5 `better-motion`; 6 `better-accessibility`; one rule says it is the "Before you finish" table alone and that house values win.
- [x] `gate.md` G1: at T2 and in review mode, the same tables for the domains the diff touches.
- [x] `toolchain.md`: `vendor/better-writing/patterns.md` in Deep recipes. `switcher.md`: the select's focus ring is visible on a light page.
- [x] Run the test. Expected: pass. Commit.

### Task 3: Severity floor and fix order

**Files:**
- Modify: `skills/uxlab/references/gate.md`, `skills/uxlab/references/harden/change-review.md`

- [x] `gate.md` Severity: a floor list, never below P1 once confirmed, P0 on the primary path. Fix loop: the five-step order.
- [x] `change-review.md`: floor findings are exempt from the 15-finding cap.
- [x] `node --test scripts/refs.test.cjs` passes. Commit.

### Task 4: Reject

**Files:**
- Create: `skills/uxlab/references/harden/reject.md`
- Modify: `skills/uxlab/SKILL.md`, `commands/harden.md`, `README.md`, `NOTICE`

**Interfaces:**
- Produces: `uxlab/harden/reject`, last step of `harden`, T2 only, argument `reject`.

- [x] Write the reference: surfaces before and after, journeys, the test without the change, the measure again, the verdict per change (kept, shrunk, reverted), read-only on the user's tree.
- [x] Route it. `node --test scripts/refs.test.cjs` passes. Commit.

### Task 5: Proof on take4me, then release

**Files:**
- Modify: `.claude-plugin/plugin.json` (0.6.0)

- [x] Run the 0.5.1 and the new `ui-scan.sh` on the same take4me screen, read-only. Open every new hit and mark it defect or noise. Expected: more defects than noise; a rule that is mostly noise is fixed or dropped, with its test.
- [x] All three test files pass; `claude plugin validate . --strict` passes. Commit.

## Rulings

- Task 1: `live-assertive` and `height-auto` were written, measured on take4me and evoluAIv2, and dropped. Two of the three assertive hits were real alerts, and the one `height: "auto"` works: the case that breaks (children that swap) does not show on one line. Cost if wrong: two rules a reviewer applies by hand, from the `better-*` tables.
- Task 1: `primitive-var` ignores a primitive used as the fallback of another variable, which is how chart libraries ship.
- Task 2: the select's focus ring is drawn inside its dark surface instead of taking upstream's `outline-color: auto`, which computes to the white text colour and vanishes on a light page (checked in the browser).
- Task 4: `reject` leaves the tool that creates a worktree to the user's instructions, and prefers captures or a deployed copy of the base.

## Proof

Read-only, 0.5.1 against 0.6.0. take4me: 1062 to 1069 scan hits; evoluAIv2: 1136 to 1167; none lost. New hits: 30 "com sucesso", 4 "Tem certeza", 3 submits locked until valid, 1 bouncy spring; each was opened, and all break a rule the house already writes. On the Novidades screen (`news-admin.tsx`) the scan adds the locked submit (line 134), and the `better-colors` table adds the archived posts' text dimmed with `opacity-60` (line 168). Not exercised: `improve`, `gate` and `reject` run end to end on a rendered screen.

## Final review

One reviewer read `f14e139..8739ec1`: no Critical, two Important, eight Minor.

- Fixed: `reject` edits only lines written in the same session and otherwise recommends; the reduced-motion floor covers movement only and `motion.md` rates it the same.
- Fixed, raised from Minor because Review Focus names them: `img-alt` on a `>` comparison, a spaced spread and `v-bind`; `primitive-var` on one-line token blocks, gradients and `color-mix`. Each test failed first.
- Fixed, raised from Minor because the agent would compare the wrong side: `reject` on a new screen, and a capture taken after the change.
- Ruling: `reject` names no default worktree command. The user's instructions own that tool, and step 4 covers its absence. Cost if wrong: a verdict marked *inferred* where a render was possible.
- Deferred: `submit-disabled` misses `isPending || !isValid`; `primitive-var` reports continuation lines of a multi-line token; consumers beyond the five `change-review` expands are not named as unverified; `improve` sets no tier limit on the new tables.
