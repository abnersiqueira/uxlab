<!-- Derived from Sumi 4.2.0 by Phazur Labs (Apache-2.0), commands/inspo.md, upstream commit 3a3693b. Modified by uxlab: renamed, cross-references rewritten. See NOTICE. -->
> Reference notation: `domain/name` is the file `references/name.md` of the `uxlab:domain` skill. Invoke that skill, then open the file.


# Inspo — Look Before You Design

Put real, current, award-winning work on the wall, pull it apart, and agree on a direction
**before** anything is built. Load the `references-and-sectors/reference-intelligence` skill and follow its
non-negotiables. The most important one: every reference must be fetched, never recalled.

**Input**: `$ARGUMENTS` can be a brief ("fintech landing, dark, editorial"), a flow ("wellness
onboarding iOS"), URLs to study ("like linear.app and stripe.com"), or nothing (read `.uxlab/`).

Resolve the plugin scripts once:
```bash
UXLAB="${CLAUDE_PLUGIN_ROOT:-$(dirname "$(dirname "$(find ~/.claude/plugins -path '*uxlab*/scripts/capture.sh' -print -quit)")")}"
```

---

## Step 0 — Context

Read, if present: `.uxlab/brief.json`, `.uxlab/style.json`, and an existing
`.uxlab/refs/board.json`. If a board exists and is under 30 days old, ask: **refresh**,
**extend**, or **keep**.

If nothing says what is being built, read it from the repo (PRODUCT.md, the README, the routes) and state
it in one line. Ask only what the repo cannot answer: what it is, and the ONE action a person should take.

## Step 1 — Route

Use the routing table in `references-and-sectors/reference-intelligence`:
- **Site, landing page or brand** → Awwwards. Pick 1-2 tags from the sector → tag map in
  `reference-intelligence/references/awwwards-adapter.md` (always `--awarded` on tags), plus `sotd` for recency.
- **App screen or flow** → Mobbin MCP (`reference-intelligence/references/mobbin-adapter.md`) when it is connected.
  Otherwise search the web for the category's leading products and collect their public pages that show
  the real interface at full size (product pages, docs, changelogs, public demos, templates).
- **Motion-led** → also search MotionSites (`reference-intelligence/references/motionsites-adapter.md`).
- **URLs given** → capture those directly, and still pull 3-5 Awwwards peers from their category.

State the route in one line before running it.

## Step 2 — Scout

```bash
node "$UXLAB/scripts/awwwards.mjs" <tag> --awarded --limit 10 --out .uxlab/refs/awwwards-<tag>.json
```
Reuse any cache under 7 days old. For Mobbin, collect 8-12 picks across at least 4 apps and
write them to `.uxlab/refs/mobbin.json`.

## Step 3 — Shortlist (the art-direction moment)

Present 8-12 candidates in one table:

```
| # | Site / App | Source | Award · score | Tags / platform | Why it's here (one line) |
```

Keep **3-5** yourself, as a *spread*: different strengths, not five versions of the same site.
Mark the kept rows and go on to the capture. The user swaps a pick when they disagree;
finding the references stays with you.

## Step 4 — Capture

Capture all kept web references in one call, in the background if there are more than 3:
```bash
"$UXLAB/scripts/capture.sh" --from .uxlab/refs/awwwards-<tag>.json --pick a,b,c [extra URLs…]
```
While it runs, analyse the Mobbin picks. Then **look at the screenshots** for each reference:
desktop-0, its most distinctive step, and phone-0. Re-run any single URL whose capture shows
a preloader or a consent wall.

## Step 5 — Board

Follow `reference-intelligence/references/board-synthesis.md`: one trait per reference, the category norm, direction
written as tokens, an avoid list and a rejected list. Write `.uxlab/refs/board.md` and
`.uxlab/refs/board.json`, and append one line to `.uxlab/decisions.log`. Don't write
`.uxlab/style.json`; `uxlab/recipes/style` owns it and reads the board. Suggest adding `.uxlab/refs/**/*.jpg`
to `.gitignore`.

---

## Quality Gates

Done when the output has:
- [ ] The route (sources and tags) stated before scouting
- [ ] A shortlist in which every row has a live URL fetched this session or read from `.uxlab/refs/`
- [ ] The user's own selection of 3-5 references, not an automatic pick
- [ ] Captured DNA for every kept web reference, and screenshots actually viewed
- [ ] A board with exactly one trait per reference, direction as values (not adjectives),
      an avoid list, and a rejected list
- [ ] `medianScore` computed from the kept Awwwards references (nulls ignored)
- [ ] A plain statement of any source that was unavailable

Not done while the output has:
- A site presented as an Awwwards winner, or a screen presented as a Mobbin result, from memory
- Two or more traits taken from the same reference
- Step-by-step browser MCP navigation to study a site. Capture is one script call
- Captured third-party screenshots published, deployed or committed

---

## Cross-References

- `references-and-sectors/reference-intelligence` — sources, adapters, DNA schema, board synthesis
- `visual-design/visual-design-mastery` — the 10 dimensions each reference is read against
- `layout-and-flows/screen-flow-patterns` — taxonomy for phrasing Mobbin queries
- `references-and-sectors/sector-style-intelligence` — category norms, and seed queries in each sector's inspiration links
- `references-and-sectors/design-memory` — the `.uxlab/` contract `uxlab/recipes/inspo` writes into

---

## Next Steps

```
Board saved → .uxlab/refs/board.json (N refs · median jury score X.XX)
```
- `uxlab/recipes/style` — turn the board's direction into a full token system in `.uxlab/style.json`
- `/uxlab:build` or `uxlab/recipes/screen` — build against the board
- `uxlab/recipes/grade` — score the build side by side with the references
