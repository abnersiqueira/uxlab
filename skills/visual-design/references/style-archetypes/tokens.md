<!-- Token values and font names from the pen.dev 2.0.1 built-in style parameters (facts, not prose). See NOTICE. -->
# Style archetype tokens

The parameter sources every archetype draws from. An archetype file names which keys it uses; the values here are starting points. The project, the brand and `visual.md` (white or cool grounds, soft shadows) win over any value in this file.

## Palettes

Role keys for every palette. Status colours (`status.success|warning|error|info`) exist in each palette and are omitted here; keep them separate from the accent. A palette name never prescribes a hue: swap any value that weakens the product identity.

| Palette | s.primary | s.secondary | s.tertiary | s.inverse | fg.primary | fg.secondary | fg.muted | b.subtle | acc.primary | acc.secondary | acc.tertiary |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Alpine Terracotta | `#FFFFFF` | `#F9F9F9` | `#F3F4F6` | `#1A1A1A` | `#1A1A1A` | `#666666` | `#999999` | `#EEEEEE` | `#5D5DFF` | `#E07A5F` | `#3D5A80` |
| Amber Night | `#FFFFFF` | `#F5F5F5` | `#EEEEEE` | `#000000` | `#000000` | `#4B5563` | `#9CA3AF` | `#E5E7EB` | `#FF9800` | `#708DA9` | `#D4A574` |
| Bold Tangerine | `#FFFFFF` | `#F5F5F5` | `#EEEEEE` | `#000000` | `#000000` | `#444444` | `#888888` | `#CCCCCC` | `#FF6B35` | `#FFEB3B` | `#9C27B0` |
| Carbon Frost | `#FFFFFF` | `#F7F8FA` | `#EEF0F2` | `#0A0A0A` | `#1A1A1A` | `#666666` | `#888888` | `#EEF0F2` | `#4A9FD8` | `#0A0A0A` | `#B3D9F0` |
| Deep Space Neon | `#0A0A0AFF` | `#1A1A1AFF` | `#27272AFF` | `#FFFFFFFF` | `#FFFFFFFF` | `#A1A1AAFF` | `#71717AFF` | `#1A1A1AFF` | `#A855F7FF` | `#EC4899FF` | `#06B6D4FF` |
| Electric Cobalt | `#FFFFFF` | `#F7F8FA` | `#EEF0F4` | `#0062FF` | `#1A1A1A` | `#4B5563` | `#9CA3AF` | `#E5E7EB` | `#0062FF` | `#4F46E5` | `#10B981` |
| Fern Journal | `#FFFFFF` | `#F4F5F5` | `#F0F4F1` | `#1E3322` | `#1E3322` | `#6B7B6B` | `#808A80` | `#F4F5F5` | `#2D6B3F` | `#E85D45` | `#D4A020` |
| Forest Sage | `#FFFFFF` | `#C8DBBCFF` | `#D6E4E8FF` | `#1B3A28FF` | `#1B3A28FF` | `#4A6B52FF` | `#7A9A80FF` | `#D6DDD0FF` | `#2D5E3AFF` | `#4A8C5EFF` | `#A8CCAFFF` |
| Heritage Warmth | `#FFFFFF` | `#F5F6F7` | `#E6E8EB` | `#2D2926FF` | `#2D2926FF` | `#5E5954FF` | `#8C8782FF` | `#D6DADE` | `#7D6B3DFF` | `#4A3F24FF` | `#B5A682FF` |
| Lavender Cream | `#FFFFFF` | `#F5F3FA` | `#EAE6F2` | `#FFD700` | `#1A1A1A` | `#666666` | `#999999` | `#EEEEEE` | `#A881C2` | `#FF4500` | `#0000FF` |
| Lavender Mist | `#F5F5F5` | `#EBEBEB` | `#E0E0E0` | `#1A1A1A` | `#1A1A1A` | `#666666` | `#D1D1D1` | `#E0E0E0` | `#8B5CF6` | `#10B981` | `#EF4444` |
| Minimal Ink | `#FFFFFF` | `#F7F7F7` | `#F0F0F0` | `#1A1A1A` | `#1A1A1A` | `#666666` | `#999999` | `#E5E5E5` | `#0066FF` | `#CCFF00` | `#D946EF` |
| Onyx Peach | `#FFFFFF` | `#F7F8FA` | `#EBF5FF` | `#0F0F0F` | `#000000` | `#333333` | `#888888` | `#E5E7EB` | `#007AFF` | `#FF9500` | `#5856D6` |
| Parchment Gold | `#FFFFFF` | `#1E1E1E` | `#384F84` | `#1A1A1A` | `#1A1A1A` | `#4A4A4A` | `#777777` | `#EEECE8` | `#C8B496` | `#384F84` | `#D4C4AA` |
| Prismatic White | `#FFFFFF` | `#F7F8FA` | `#EEF0F4` | `#1A1A1A` | `#1A1A1A` | `#4B5563` | `#9CA3AF` | `#E5E7EB` | `#635BFF` | `#FF9D00` | `#FF006E` |
| Rose Charcoal | `#FFFFFF` | `#F3F4F6` | `#FFC1E3` | `#000000` | `#1A1A1A` | `#4B5563` | `#9CA3AF` | `#E5E7EB` | `#FF4FB6` | `#7C3AED` | `#3B82F6` |
| Solar Warmth | `#FFFFFF` | `#F9F9F9` | `#F3F3F3` | `#111827` | `#111827` | `#4B5563` | `#9CA3AF` | `#E5E7EB` | `#FACC15` | `#F59E0B` | `#FDE68A` |
| Spring Meadow | `#FFFFFF` | `#F0F5F2` | `#E2ECE6` | `#1A1A1A` | `#1A1A1A` | `#4B5563` | `#9CA3AF` | `#E0DCD4` | `#72D350` | `#FFF000` | `#7C3AED` |
| Tangerine Orbit | `#FFFFFFFF` | `#F7F8FAFF` | `#EEF0F2FF` | `#0A0A0AFF` | `#1A1A1AFF` | `#666666FF` | `#888888FF` | `#F3F4F6FF` | `#FF5C00FF` | `#FF8533FF` | `#FFB380FF` |
| Terminal Green | `#FFFFFF` | `#F5F5F5` | `#EBEBEB` | `#000000` | `#000000` | `#333333` | `#666666` | `#CCCCCC` | `#00FF00` | `#000000` | `#80FF80` |
| Twilight Garden | `#FFFFFF` | `#F8F8F8` | `#F0F0F0` | `#1A1A1A` | `#1A1A1A` | `#999999` | `#CCCCCC` | `#E5E5E5` | `#4B0082` | `#90EE90` | `#FFB6C1` |
| Violet Bloom | `#FFFFFF` | `#FDE2D9` | `#E0F7FA` | `#1A1A1A` | `#1A1A1A` | `#4B5563` | `#9CA3AF` | `#E5E7EB` | `#7B61FF` | `#003322` | `#A3E635` |
| Violet Void | `#1A1A2E` | `#141425` | `#2D1B4D` | `#0A0A0A` | `#FFFFFF` | `#C0C0C0` | `#A1A1A1` | `#222233` | `#582CFF` | `#BF40FF` | `#00F2FF` |
| Warm Concrete | `#E8E9EB` | `#D7DADF` | `#BDC3CA` | `#1A1A1A` | `#1A1A1A` | `#666666` | `#999999` | `#E0E0E0` | `#8F5A3C` | `#C2956A` | `#A38979` |
| Warm Linen | `#FFFFFF` | `#E8ECEF` | `#C3DED8` | `#1A1A1A` | `#1A1A1A` | `#3D3D3D` | `#6B6B6B` | `#CAD0D6` | `#D4916E` | `#C4CFDE` | `#D5DCBA` |
| Warm Parchment | `#FFFFFF` | `#FFFFFF` | `#F3F5F7` | `#000000` | `#000000` | `#666666` | `#999999` | `#EEEEEE` | `#FF9800` | `#000000` | `#E65100` |


Every `surface.primary` is white, despite palette names like `Warm Linen` or `Lavender Cream`: the name describes the accents.

## Radius

One scale (`Basic Roundness`). An archetype allows two or three of these keys; the build uses only those.

| Key | px |
|---|---|
| `rounded.none` | 0 |
| `rounded.xs` | 2 |
| `rounded.sm` | 4 |
| `rounded.md` | 6 |
| `rounded.lg` | 8 |
| `rounded.xl` | 12 |
| `rounded.2xl` | 16 |
| `rounded.3xl` | 24 |
| `rounded.4xl` | 32 |
| `rounded.full` | 9999 |

## Elevation

Four soft presets. An archetype names the keys it allows; an archetype with no elevation keys stays flat.

| Preset | sm | md | lg | xl |
|---|---|---|---|---|
| Gentle Lift | y1 b3 `#0000000a` | y2 b4 `#00000008` + y6 b16 `#0000000d` | y4 b6 `#00000008` + y16 b40 `#00000012` | y8 b12 `#0000000a` + y28 b72 `#00000018` |
| Sharp Depth | y1 b8 `#0000000D` | y3 b20 `#00000012` | y6 b40 `#00000017` | y10 b64 `#0000001A` |
| Soft Cloud | y1 b2 `#0000000a` | y1 b3 `#00000008` + y4 b12 `#0000000a` | y2 b4 `#00000008` + y12 b32 `#0000000f` | y4 b8 `#0000000a` + y24 b64 `#00000014` |
| Soft Lift | y1 b2 `#0000000a` | y1 b3 `#00000008` + y4 b12 `#0000000a` | y1 b3 `#00000008` + y8 b24 `#0000000a` | y1 b3 `#00000008` + y16 b48 `#0000000a` |

`y` is the vertical offset in px, `b` the blur in px, the colour is black with alpha in hex. Every preset keeps the blur several times the offset and the alpha at or below about 10% (`#1A` = 10.2%), despite names like `Sharp Depth`.

## Fonts

Each archetype fills four roles: `headings`, `body`, `captions`, `data`. Any role can take any of these 73 Google Fonts; the archetype file lists the pairings that were tested together.

Anton, Funnel Sans, Geist, Geist Mono, IBM Plex Mono, Inter, Newsreader, Playfair Display, Archivo, Archivo Black, Ballet, Barlow Condensed, Big Shoulders, Bodoni Moda, Bricolage Grotesque, Caveat, Chakra Petch, Cormorant Garamond, Cormorant Infant, DM Sans, Dela Gothic One, Fahkwang, Familjen Grotesk, Fragment Mono, Fraunces, Gwendolyn, Hanken Grotesk, Instrument Sans, Instrument Serif, Italiana, Karla, Manrope, Martian Mono, Oswald, Outfit, Public Sans, Red Hat Display, Schibsted Grotesk, Silkscreen, Space Grotesk, Syne, Unbounded, VT323, Alata, Azeret Mono, Berkshire Swash, Bodoni Moda SC, Bungee, Caprasimo, Chivo, Darker Grotesque, Geologica, Goldman, Golos Text, Hubot Sans, IBM Plex Sans, Inconsolata, Mona Sans, Orbitron, Petrona, Rajdhani, Rubik Mono One, Saira, Share Tech Mono, Sofia Sans, Sometype Mono, Space Mono, Tenor Sans, Titillium Web, Urbanist, Winky Sans, Wix Madefor Text, Zilla Slab
