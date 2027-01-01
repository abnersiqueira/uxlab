<!-- Adapts emilkowalski/skills by Emil Kowalski (MIT), skills/fix-layout-shift, to the uxlab harden stage. The skill itself is vendored unchanged in vendor/fix-layout-shift/. See NOTICE. -->
# Layout shift

Find every element that moves after it appears, prove why, and fix it at the source. Run it after `break` (worst-case data shows the real sizes) and before `change-review`.

For one reported shift outside the gate, use the single-shift branch of `vendor/fix-layout-shift/SKILL.upstream.md` and `vendor/fix-layout-shift/CATALOG.md`. Check empty, long-label and error states and preserve announcements for changing text.

For the harden gate or an app-wide search, follow phases 1–6, hard rules and report format in that skill. The one change is where the recorder runs.

## Run the recorder through pw.sh

Measurement uses the recorder upstream shipped until commit `f2a50de`, `scripts/shifts.cjs`, kept here unchanged, through uxlab's `scripts/pw.sh`: `playwright-core` from `~/.cache/uxlab/tools` (never the project's `package.json`) and a clean context of `chrome-headless-shell`. From the project root:

```bash
PW=<uxlab plugin root>/scripts/pw.sh
$PW shifts run shifts.config.cjs before
# fix, then
$PW shifts run shifts.config.cjs after
$PW shifts compare before after        # needs ffmpeg on PATH
$PW shifts login shifts.config.cjs     # once, for routes behind a login
```

`shifts.config.cjs` and `out/layout-shift/` stay in the project (add `out/` to `.gitignore`).

**No browser or no Chrome.** Phases 1, 4 and 5 still run from the code and the catalog; mark every finding *inferred* and say the shifts were not measured.

**Completion criterion:** the compare table shows CLS 0 or a written reason for every page and width, every fixed shift is gone from the right side of its compare video, and the report has upstream's three parts with a `file:line` per fix.
