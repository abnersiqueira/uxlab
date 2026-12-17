# product-ui: sources, licenses, maintenance

The uxlab hub began on 2026-10-29 as product-ui: every installed design, UI and UX skill was read in full and the rules that apply to product screens were distilled, with conflicts resolved for the house stack. Rules are paraphrased and reorganised in `skills/uxlab/references/`; no text from a skill without a license is reproduced.

## Absorbed skills (vendored, not installed)

The 19 skills below are pinned in `skills/uxlab/vendor/<name>/` with their SKILL.md renamed `SKILL.upstream.md`, so no agent loads them as skills. `vendor/SOURCES.json` records each one's upstream git source, license and tree hash.

- Emil Kowalski, MIT (`licenses/emil-kowalski-MIT.txt`): emil-design-eng, apple-design, animate, animation-vocabulary, improve-animations, find-animation-opportunities, mobile-native, fix-layout-shift, interrupt-ui, learn-taste, prototype, ui-research
- Jakub Krehel, MIT (`licenses/krehel-MIT.txt`): better-ui, better-motion, better-colors, better-typography, better-layout, better-interface, better-writing, better-accessibility
- Vercel Labs, MIT (`licenses/product-ui-vendor/web-interface-guidelines.LICENSE`): web-design-guidelines
- ibelick, MIT (declared in its SKILL.md): ui-skills-root
- uizze, Apache-2.0 (`licenses/product-ui-vendor/anti-ui-slop.LICENSE`, also in `vendor/anti-ui-slop/`): anti-ui-slop, which mirrors playbooks from impeccable by Paul Bakaus

`bin/skillsctl` in [abnersiqueira/skills](https://github.com/abnersiqueira/skills) keeps them out of every agent: it archives copies that reappear in a skill folder, drops them from the `npx skills` lock, and denies them in OpenCode. `skillsctl restore <name>` brings one back as an installed skill and stops enforcing it.

## Specialists it routes to (installed separately)

pencil-dev-skill:pencil-design plus the Pencil MCP, superdesign, shadcn, tailwind-v4, react-flow, react-flow-advanced, react-flow-architecture, react-flow-code-review, dagre-react-flow, ask-sonner, design-analysis, dataviz, animate-expo. Marketing and site work stays with antiwebslop, frontend-design, revenue-centric-design and taste.

## Licenses and attribution

- `references/web-interface-guidelines.md`: Vercel Web Interface Guidelines, MIT (`licenses/product-ui-vendor/web-interface-guidelines.LICENSE`).
- `references/growth-in-product.md`: derived in part from revenue-centric-design, ideas by Richard (@richardrx), under its source-available license (`licenses/product-ui-vendor/revenue-centric-design.LICENSE`): attribution required, and no use for betting, casino, gambling or other real-money games-of-chance products.
- AI pattern families follow the Shape of AI vocabulary.

## Scripts

- `scripts/token-contrast.mjs`: WCAG audit of CSS tokens in light and dark (hex, oklch, HSL triplets, var() chains, color-mix, alpha compositing, custom pairs with alpha and surfaces). Offline.
- `scripts/ui-scan.sh`: ripgrep heuristics over changed UI files (accessibility, motion, tokens, copy). Offline.

## Maintenance

- `skillsctl sync` compares each vendored skill with its upstream git source; `--apply` refreshes the copy. Fold any new product-relevant rule into the matching reference, keeping each rule in one reference only.
- Refresh `references/web-interface-guidelines.md` from upstream `command.md` and keep the house overrides on top.
- The Pencil MCP API has drifted from pencil-design before: after either updates, re-read `read_skill()` and fix `references/toolchain.md`.
