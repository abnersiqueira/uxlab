<!-- Method and archetype catalogue informed by the pen.dev 2.0.1 built-in styles (proprietary). Prose rewritten for uxlab; token values, font names and archetype names are facts. See NOTICE. -->
# Style archetypes

An archetype is a **closed visual vocabulary**: one composition move, four font roles, an imagery role, the token roles it paints with, and a short list of allowed radius and elevation keys. The value is the closure. A screen built from a locked archetype cannot drift into default spacing, a sixth radius or a stray shadow, because every value it may use is written down before drawing.

Use an archetype when a project needs a visual direction and has no brand system, or when `craft-setup`, `uxlab/recipes/style` or `taste direction` reaches the step where the look is decided. A sourced reference board (`.uxlab/refs/board.json`) outranks the catalogue: pick the archetype that agrees with the board, or skip the catalogue.

## Lock a style

1. **Shortlist.** Read the family index below, open the one or two family files whose character fits the product, and shortlist two or three archetypes whose *Best for* line names the surface (site, web app, mobile) being built. Done when each candidate has one sentence on why it fits this product.
2. **Choose a combination.** Take one *Tested combination* from the archetype's file, or fill every parameter it lists: the four font roles, a palette, an imagery treatment where the archetype has one. Done when every parameter the archetype names has a value.
3. **Fit the palette.** Palettes in [tokens](style-archetypes/tokens.md) are starting hues. Replace any value for the product; only colours the user or the brand guidelines require are binding. Done when the role table (surface, foreground, border, accent, status) is final and contrast-checked per `uxlab/references/visual.md`.
4. **Write the vocabulary.** Add a `Visual vocabulary` section to `DESIGN.md`: archetype name, the four font roles with their weights, the final role colours, the radius keys and elevation keys the archetype allows (and only those), the imagery treatment with its narrative role. Done when a build can be checked against that section alone: any value outside it is drift.

## Quality bar shared by every archetype

Each archetype file adds its own identity on top of these rules.

- **One centre of attention per view.** Whatever the view exists for (the claim, the chosen record, the live number) is the biggest, heaviest or highest-contrast thing on it. Everything else serves that.
- **Reduction pass.** Explore freely, then edit: for each element ask what gets harder to understand or do without it. Remove, merge or quiet the ones with no answer. Stop when the next cut would cost meaning, usability or character. Reduction is about purpose, so a dense composition is fine when every part has a job.
- **Breathing room from structure.** Whitespace comes from margins, padding, readable measures and grouping, never from stretching thin content. Rich and quiet regions may alternate.
- **Type roles.** Expressive faces carry display text and short annotations; functional text stays plainly readable. Labels sit with their values and units. Use the weights actually loaded.
- **Website hero.** The opening composes a dominant image and the main statement on one continuous stage: a wide photograph framed so the type has calm space, a product or object cut out against a flat or graded field, or a drawn scene that holds the headline. Make room for type with framing, negative space or light instead of a dark box behind the copy. On narrow screens, recompose the crop and the type.
- **Application surfaces.** Navigation, working surface, controls and selected context follow the workflow. A console, editor, queue or map works as that product.
- **Mobile.** Rebuild the task for the phone: respect safe areas, size targets for thumbs, show what is selected, confirm before committing, show what happened after, and keep the main navigation on screen.
- **Honest data.** Supplied facts are the whole dataset. A sample state needed for the layout is plainly illustrative. Text, controls, charts and diagrams are native, editable elements.
- **Art direction per image.** Before generating or choosing one, write what story it tells, what is literally in it, camera position, lighting, surfaces, framing, and where the text will sit. Treatments (grain, dithering, selective colour, shaders) serve a stated purpose.
- **Colour relationships.** Set one main background, step working panels apart by lightness, give text three legible levels plus a version for dark fills, keep a single colour for actions and selection, keep dividers faint, and label every status colour. Decide where chroma lives and how much area it takes. Grounds are white, cool neutral, dark or a deliberate colour; warmth is carried by typefaces, photography and material, never by the canvas.
- **Soft depth.** Surfaces are flat, subtly raised, or lifted by a broad diffused shadow at low opacity. Interaction state travels through colour, border or a rail.
- **Inspect the render** at the size people will see it. Check that the right thing dominates, the real fonts loaded, nothing is clipped or badly cropped, contrast holds, spacing is even, and actions and states read clearly. Report missing fonts or images to the person, not inside the design.

## Families

| Family | Character | File |
|---|---|---|
| Brutalist | Flat printed surfaces, condensed signage, exposed grids, hard edges with soft depth | [brutalist](style-archetypes/brutalist.md) |
| Elegant | Serif display, generous margins, couture and atelier restraint | [elegant](style-archetypes/elegant.md) |
| Gradient and light | Colour fields, glass, halftone and haze as the material | [gradient-and-light](style-archetypes/gradient-and-light.md) |
| Minimal and Swiss | Grids, hairlines, monoliths, typographic structure | [minimal-and-swiss](style-archetypes/minimal-and-swiss.md) |
| Technical | Consoles, blueprints, terminals, dense data grids | [technical](style-archetypes/technical.md) |
| Photographic editorial | A commanding photograph carries the story, editorial type completes it | [photographic-editorial](style-archetypes/photographic-editorial.md) |
| Illustrated and playful | Drawn scenes, characters, ribbons, friendly inline type | [illustrated-and-playful](style-archetypes/illustrated-and-playful.md) |
| Product showcase | Bento grids, device cascades, demos and split showcases of the real product | [product-showcase](style-archetypes/product-showcase.md) |

Shared parameter values (palettes, radius scale, elevation presets, the 73 fonts): [tokens](style-archetypes/tokens.md). Imagery treatments and how to brief them: [imagery](style-archetypes/imagery.md).
