<!-- Adapts jakubkrehel/skills by Jakub Krehel (MIT), skills/build-design, to the uxlab build stage. The skill itself is vendored unchanged in vendor/build-design/. See NOTICE. -->
# From a design

Build the design the user supplied: a Pencil frame, a Figma link, a screenshot or an exported image. The design decides; your job is to match it with what the project already has.

Follow `vendor/build-design/SKILL.upstream.md` as written (read the values at the source, map each one to a token, build only what is shown, compare element by element, report). Five things change here.

## The direction is already picked

At T2, `uxlab/direction` stages 3 and 4 (wall, directions) are skipped: write the thesis (stage 5) from the design, and ask only about what it leaves open. The comparison below stands in for stage 6. At T0 and T1 there is no thesis: go straight to the values. When the design looks weak, say so once, in one line, and build it.

## Where the values come from

| Source | Read it through |
|---|---|
| Pencil | The Pencil MCP, as `references/toolchain.md` says. Pencil variables mirror the code tokens by name, so a bound variable maps to the token with that name |
| Figma | The Figma MCP: `vendor/build-design/figma.md` |
| Screenshot or exported image | Nothing to read: sizes are ratios. Follow `vendor/explain-interface/from-an-image.md`, state the scale you assumed, and ask for the source file once |

## The floor holds

WCAG 2.2 AA is not waived by a design. Where the design fails it (contrast, a target under 24px, no visible focus), build the nearest version that passes, on the project's tokens, and report the pair: what the design says, what was built, the measured numbers. Only the user turns it back. Every other clash with a house rule is built as designed and reported.

## States the design does not draw

Loading, empty, error and permission-limited still ship, as Step 4 of the hub requires. Build them from the project's existing components and list them as "not in the design", so the user can check them.

## Compare through pw.sh

```sh
$PW validate shots http://localhost:3000/inbox --wait main --schemes light --widths 1440x900 --name inbox-frame   # each frame at its own size
```

Put the shot beside the frame and walk it element by element. A difference is a number ("gap 12px, design 16px"), never an impression. Widths the design does not draw belong to `uxlab/harden/viewport`.

**Done when** every remaining difference is recorded as rounded to a token, changed for AA, or a question for the user. Pass the comparison and evidence to **One report** in `uxlab/gate`. `uxlab/recipes/qa` audits the result later, in `ship`.
