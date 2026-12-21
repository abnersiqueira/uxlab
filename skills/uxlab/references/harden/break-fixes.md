<!-- Adapted from emilkowalski/skills by Emil Kowalski (MIT), skills/break-ui. Modified by uxlab: condensed, joined to the break stage. See NOTICE. -->
# Break fixes

What a break on the harness page looks like, what almost always causes it, and the fix. Look the symptom up before proposing a fix.

| What you see | Cause | Fix |
| --- | --- | --- |
| Avatar or icon squashed into an oval | Flex child shrinking | `flex-shrink: 0` on the avatar, the icon and any fixed-size box |
| Text runs out of its box instead of wrapping or truncating | A flex or grid child keeps `min-width: auto` | `min-width: 0` on the text column, `minmax(0, 1fr)` on the grid track |
| An email or URL runs past the edge | Nowhere to break the string | `overflow-wrap: anywhere` on that element |
| The row's menu or button is pushed off or clipped | The middle took all the space | `min-width: 0` on the middle, `flex-shrink: 0` on the action |
| A badge wraps onto two lines | The badge may shrink | `white-space: nowrap; flex-shrink: 0` on it, then decide what yields instead |
| The avatar floats beside a three-line name | `align-items: center` on rows of varying height | `align-items: flex-start` once the text can wrap |
| The last row is cut mid-glyph | Fixed height with no sign of scroll | A visible scrollbar or a fade, and an intended `overflow` |
| A heading breaks in the middle of a word | `word-break: break-all` | `overflow-wrap: anywhere`, which breaks only when it must |
| Wrong initials, or `�` for a name that starts with an emoji | Initials cut by character index | `Intl.Segmenter`, first and last word, skipping suffixes (Jr., Neto, Filho), then a fallback icon |
| A lone "—" or an empty line where the role was | A placeholder for a missing optional field | Omit the line, or reserve its height on purpose |
| "1 conversas" | Hard-coded plural | `Intl.PluralRules` or the i18n library |
| Numbers jitter as they change, columns do not line up | Proportional figures | `font-variant-numeric: tabular-nums` |
| `1284`, `0.30000000000000004`, `NaN`, `undefined` | A raw value rendered | The app's `Intl` helper, with a guard for null |
| A translated button label overflows | Fixed-width button | Width from the label, with a `min-width` |
| Accents clipped at the top (Ê, Ế) | Tight `line-height` with `overflow: hidden` | A looser `line-height`, or no clipping on the text box |
| A broken-image icon in the avatar | No error fallback | Initials on error, `object-fit: cover` for any ratio |
| Truncated text nobody can read in full | An ellipsis and nothing else | A tooltip that also opens on focus, and the full value in the detail view |
| Scrolling 1,000 rows stutters | Every row rendered | Virtualize or paginate, and say which |
| Raw `<b>`, `&amp;` or `**texto**` on screen | Escaped at the wrong layer | Escape once, at render; user data never goes through `dangerouslySetInnerHTML` |

## Truncate, wrap or clamp

Choose per field:

- **Wrap** what identifies the thing: a name, a title in a detail view. Four lines means the column is too narrow.
- **Truncate at the end** secondary text whose start carries the meaning: a role, a message preview.
- **Truncate in the middle** values that differ at the end: file names, emails on one domain, hashes.
- **Clamp** previews in cards to two or three lines, so heights stay predictable.
- **Never truncate** an amount, a date, a phone number or anything the person compares.

A field with more than one right answer (wrap or truncate a name, paginate or virtualize a list) is the user's decision: list it with your recommendation.
