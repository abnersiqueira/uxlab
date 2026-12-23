# uxlab

Claude Code plugin: UX/UI design skills, commands and agents for web products. Apache-2.0, derived from Sumi, bama, Krehel and product-ui (see `NOTICE`).

## Layout

- `skills/<domain>/SKILL.md`: a small router. Frontmatter description carries the trigger branches; the body is a table that points at reference files.
- `skills/<domain>/references/<name>.md`: the depth. `references/<name>/` holds that reference's sub-files.
- `skills/ux-pass/`: the feature-level UX workflow (ported from bama).
- `skills/uxlab/`: the hub. `SKILL.md` holds the stages; `references/` the gate and house references, `references/recipes/` the deep recipes, `references/harden/` the hardening stage, `vendor/` pinned skills.
- `commands/`: one thin file per stage (`/uxlab:<stage>`); the stage itself lives in the hub, so other agents can follow it. `agents/`: subagents.
- `scripts/`: `awwwards.mjs` (node, fetch only); `pw.sh`, the one entry to the browser: `validate.cjs` (gate checks), `capture.cjs` (reference capture, also `capture.sh`) and the vendored layout-shift recorder.

## Rules

- `domain/name` notation means `skills/<domain>/references/<name>.md`. Use it for cross-references; do not link across domains with raw paths.
- A new reference file needs a row in its domain `SKILL.md` and the plugin entry stays in `.claude-plugin/plugin.json`. A new skill needs both `plugin.json` `skills` and the `uxlab` router table.
- Every file derived from Sumi, bama or Krehel keeps its provenance header comment. Edit derived files freely; update `NOTICE` when the kind of change is new.
- Sumi's trademark policy forbids the names "Sumi" and "Phazur" in this product. Mention them only as attribution in `NOTICE`, `README.md` and header comments.
- Every browser step goes through `scripts/pw.sh`: `playwright-core` and `axe-core` from `~/.cache/uxlab/tools` and a clean context of `chrome-headless-shell` (the installed Chrome only with a window: macOS quits it after about 30s without one). Never add Playwright, Puppeteer or axe to this repo's or a project's `package.json`, and never drive the person's own Chrome profile.
- Run `node --test scripts/sweep.test.cjs` after touching `scripts/validate.cjs`, `scripts/pw.sh` or `vendor/viewport-audit/`.
- Run `node --test scripts/ui-scan.test.cjs` after touching `skills/uxlab/scripts/ui-scan.sh`. A rule arrives with a line it reports and a line it leaves alone.
- Run `node --test scripts/refs.test.cjs` after adding, moving or renaming a reference or a vendored skill.
- Run `claude plugin validate . --strict` after touching `.claude-plugin/` or any frontmatter.
