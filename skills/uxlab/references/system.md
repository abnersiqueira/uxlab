# Design system work: tokens, primitives, DESIGN.md

For changes to `packages/ui`, theme tokens, shared components, DESIGN.md or design-contract tests. Screen work that only consumes the system does not need this file.

## One source of truth per layer

1. **Token values live in code**: the `tailwindCssFile` named in components.json (in monorepos usually the shared UI package's stylesheet, e.g. `packages/ui/src/styles/globals.css`, plus the partials it imports); in a Tailwind v3 app the CSS entry plus `tailwind.config.*`.
2. **DESIGN.md states intent** and is written from the shipped code. When code and DESIGN.md disagree, code is what users see: fix one of them in the same task, or flag the gap. Never restyle screens silently to match either.
3. **PRODUCT.md** holds product truth and voice. Flag contradictions with DESIGN.md (stale names, old brand colours) instead of picking one quietly.
4. **Pencil variables mirror the code tokens** (same names without `--`, hex values, light and dark modes). Sync runs code → Pencil. A token change led by design ships to the token file in the same task, then is mirrored again.
5. **`.superdesign/design-system.md` is derived** from DESIGN.md and the token file, labelled as derived, and regenerated rather than edited.

## Rule versus pattern

When writing or reviewing a DESIGN.md, keep two classes of content apart:
- A **rule** is what breaks for the user when violated: contrast, visible focus, state never by colour alone, one format per kind of value, labels that promise no more than the number measures. A rule has a test.
- A **pattern** is the starting point for a new surface: scales, grids, radii, density, composition. Diverging is allowed when the divergence says something, and an accepted divergence becomes that surface's pattern, recorded in the decision log.
- Tests guard promises to the user, never class names, hex values or copy. Freezing styles in tests blocks redesigns without stopping drift.

## Design-contract tests worth having

- Every token role exists in both themes; every text pair meets AA; field fills separate from the card; the focus ring reaches 3:1; the type scale and reduced-motion handling are declared.
- Cards declare their densities; badge variants differ from one another; each semantic state paints with its own token; text never drops below the floor.
- Layout: the bell and account buttons have accessible names; a skip target exists; landmarks are unique.
- Dashboards: every block declares its time window; nothing renders before its data.
- Formatting helpers (money, dates, durations) pick the right unit and have a single implementation.
- `scripts/token-contrast.mjs --strict` can back the AA check in CI.

## Adding or changing tokens

- Justify a new token or variant: which existing ones were considered, how similar they are, why they fall short.
- shadcn convention: a `--x` / `--x-foreground` pair in `:root` and `.dark`, registered with `@theme inline { --color-x: var(--x); }` (v4) or in the config (v3). Primitives (raw palette values) never appear in components; components use semantic tokens. A component-level token is a documented exception; many of them mean missing roles.
- Both themes from the start; contrast measured for every pair the token takes part in.
- Keep the file's notation (hex, oklch or HSL). Convert only when mirroring.
- Palette work (a ramp from a brand colour, auditing literals, naming outside shadcn): `better-colors` reference files (paths in `toolchain.md`).
- Motion tokens: override Tailwind's `--ease-out` and `--ease-in-out` and add `--ease-drawer` once in `@theme` (values in `motion.md`). It changes every `ease-*` utility and every bare `transition`, so treat it as one reviewed change.

## Changing shared components

- Extract only patterns used three or more times with the same intent; two look-alikes with different purposes stay separate. Migrate every call site and delete the old code in the same change.
- Change primitives in `packages/ui`; never patch a primitive's look from a leaf component.
- shadcn-generated files: preview with `--dry-run` / `--diff`, never `--overwrite` without approval, and record local edits (an overwrite reverts them). When touching a primitive that uses `transition-all`, name the properties.
- Breaking changes ship with a migration path for every consumer.
- Every state and variant is documented: when to use it, props, keyboard behaviour, an example.

## Writing DESIGN.md

- Document what ships, never intentions. A defect or a refused pattern is recorded as "não canonizado", never written down as the system.
- Values as tokens or hex, never adjectives alone ("cinza quente" becomes `--muted: #8A857D`). Every rule carries a one-line why.
- Anti-patterns listed as observable harm, not taste. Known debt listed with the command that measures it, so it can be re-run.
- One DESIGN.md per app with its own brand; shared packages link to it.
- Decision log entry for each accepted deviation:

```markdown
### 2026-10-29 — <título>
Contexto: …
Decisão: …
Por quê: …
Não fazer: …
Superfícies: <telas afetadas>
```

- Missing or stale DESIGN.md: draft it from the code, following the points above. Ask before overwriting an existing file.

