# uxlab direction stage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** uxlab decides how a screen should look before it is built, checks the render against real references before showing it, and carries Emil Kowalski's current skills.

**Architecture:** One new hub reference, `skills/uxlab/references/direction.md`, owns the visual direction of a T2 job and points at the pieces uxlab already has (`scout`, `art-director`, `critic`, `uxlab/recipes/inspo`, `uxlab/recipes/grade`). The hub gains a Redesign mode and routes `plan`, `build` and `ship` through it. Emil's skills stay pinned under `skills/uxlab/vendor/`, refreshed to upstream `8660ace` plus three new ones.

**Tech Stack:** Markdown skills, `scripts/pw.sh` (Playwright from `~/.cache/uxlab/tools`), `claude plugin validate`.

**Spec:** `docs/superpowers/specs/2026-12-15-uxlab-direcao-de-design-design.md`. Research: `docs/research/2026-12-15-emil-kowalski-upstream.md`.

## Global Constraints

- The agent finds references itself. It never asks the user an open question for references; it may ask one closed question that names a specific product ("would X serve as the reference for Y?").
- T0 and T1 jobs skip the direction stage.
- WCAG 2.2 AA and the repo's tokens stay above the board: a direction that needs a new token goes through DESIGN.md's decision log.
- `skills/uxlab/vendor/fix-layout-shift/scripts/shifts.cjs` stays: `scripts/pw.sh shifts` runs it and upstream deleted it.
- Leave these lines as they are on `main` (uncommitted work in the main checkout edits them): `skills/uxlab/SKILL.md:53`, `skills/uxlab/references/toolchain.md:22`, `skills/uxlab/references/recipes/inspo.md:83,93`.
- Article prose from emilkowal.ski carries no licence: restate each rule in our own words and link the article.
- AGENTS.md rules: `domain/name` notation, a load-map row for each new reference, provenance headers kept, `claude plugin validate . --strict` after frontmatter or manifest edits.

## Review Focus

- A user asks for a small tweak (one label, one spacing value): the direction stage must not start.
- No Mobbin MCP connected (the case on this machine): a product screen still gets a wall, from searched and captured public pages, and the report says where it came from.
- The user asks to "melhorar" a screen without saying how: the agent classifies finish vs concept from a capture and says which, instead of defaulting to Polish.
- A direction needs a colour or type step the system lacks: it is named and recorded, never slipped into feature code.
- Capture fails (login wall, consent wall, offline): the stage degrades to a stated, uncalibrated direction rather than stalling or inventing references.

---

### Task 1: Refresh Emil's vendored skills

**Files:**
- Modify: `skills/uxlab/vendor/{animate,animation-vocabulary,apple-design,emil-design-eng,find-animation-opportunities,improve-animations,mobile-native,fix-layout-shift}/`
- Create: `skills/uxlab/vendor/{interrupt-ui,learn-taste,prototype}/`
- Modify: `skills/uxlab/vendor/SOURCES.json`, `NOTICE`
- Delete: `skills/uxlab/vendor/fix-layout-shift/Untitled`

- [ ] Copy each folder from upstream `8660acef2380863cd8a6f40febd208e4f396d0d2`, `SKILL.md` renamed `SKILL.upstream.md`, the way `skillsctl sync --apply` does; keep `fix-layout-shift/scripts/shifts.cjs`.
- [ ] Update `SOURCES.json`: `treeSha256` from skillsctl's `tree_hash`, `syncedAt`, `files`; new entries for the three additions; `kept` note on `fix-layout-shift`.
- [ ] `NOTICE`: the Emil entry names every vendored skill.
- [ ] Verify: every vendored `SKILL.upstream.md` except the kept script equals upstream byte for byte; `bash scripts/pw.sh shifts` still resolves its script.

### Task 2: The direction reference

**Files:**
- Create: `skills/uxlab/references/direction.md`
- Modify: `skills/uxlab/references/recipes/inspo.md` (Step 0 questions, Step 1 route, Step 3 shortlist)
- Modify: `skills/references-and-sectors/references/reference-intelligence.md` (source routing, non-negotiable 7)

**Interfaces:**
- Produces: stage names used by the hub: Look, Talk, Wall, Directions, Thesis, Critique, Learn. Files it writes: `.uxlab/refs/_before/`, `.uxlab/refs/board.md`, `.uxlab/refs/board.json`, a `## Visual thesis` block in `.uxlab/features/<slug>.md`.

- [ ] Write `direction.md` with one completion criterion per stage.
- [ ] `inspo.md` and `reference-intelligence.md`: the agent curates and the user corrects; product screens without Mobbin use searched public pages.

### Task 3: Route the hub through it

**Files:**
- Modify: `skills/uxlab/SKILL.md` (description, stage table, house rule on per-screen visual worlds, modes, Step 3, Step 4, load map, mode notes)
- Modify: `skills/uxlab/references/harden/` (new `interrupt.md`), `skills/uxlab/references/motion.md`, `skills/uxlab/references/visual.md` (article rules)
- Modify: `skills/uxlab/references/toolchain.md` (vendor list), `commands/plan.md` description

- [ ] Add Redesign mode; `plan` runs the direction stage for T2 Build and Redesign; `build` ends in the critique; `ship` runs `grade`; `harden` gains `interrupt`.
- [ ] Add the article-only rules to `motion.md` and `visual.md`, each with its source link.

### Task 4: Package and prove

**Files:**
- Modify: `.claude-plugin/plugin.json` (0.4.0), `README.md`

- [ ] `claude plugin validate . --strict` passes.
- [ ] Every `references/…`, `vendor/…` and `agents/…` path the hub and `direction.md` name exists.
- [ ] A fresh session loaded with `--plugin-dir` routes: a redesign ask to Redesign with the direction stage; a one-label tweak to T0 with no direction stage; and states that it searches references itself.
- [ ] One independent review of the branch diff; fix what it finds; push the branch.
