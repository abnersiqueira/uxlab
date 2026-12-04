# Forms and input

Layout, control choice, validation, saving, and local formats. Code-level checks (autocomplete, paste, labels) are also in `web-interface-guidelines.md`; accessibility mechanics in `accessibility.md`.

## Layout

- Labels sit above the field, visible and bound (`htmlFor`, or shadcn `FieldLabel`). Placeholders show an example of the format ("nome@empresa.com", "(11) 91234-5678"); they never carry the label or the instructions. Search fields may use "Buscar conversas…".
- shadcn structure: `FieldGroup` + `Field` (horizontal orientation in settings), `FieldSet` + `FieldLegend` for groups, `InputGroup` + `InputGroupAddon` for buttons or icons inside a field.
- One column. Two columns only for short related pairs (cidade + UF, DDD + número). Field width hints the expected length.
- Required fields: native `required`, a visible marker and "* obrigatório" explained once per form. Where most fields are required, mark the optional ones "(opcional)" instead. One convention per product.
- Group related fields under a heading, ordered by the user's mental model. Ask only what this step needs; explain why when asking for sensitive data.
- Never ask again for something given earlier in the flow (WCAG 3.3.7); prefill from the account or context.

## Choosing the control

| Situation | Control |
|---|---|
| 2–7 options, all worth seeing | RadioGroup, ToggleGroup or segmented control |
| Many options | Select |
| Searchable, or more than ~15 options | Combobox |
| Several values | Checkboxes, or a multi-select Combobox |
| Setting that applies immediately | Switch |
| Value submitted with the form | Checkbox |
| Date | DatePicker that also accepts typed DD/MM/AAAA; ranges get presets (Hoje, 7 dias, 30 dias) |
| Verification code | InputOTP |
| Money | Text input with `inputmode="decimal"`, BRL formatting on blur |

- When choices are unfamiliar, mark one "Recomendado". Defaults must be defensible: no pre-checked opt-ins, no tricks.

## Input attributes

- `type` `email`, `tel`, `url`; `inputmode` `numeric` (OTP, CPF, CEP) or `decimal` (money); `autocomplete` tokens on personal data (`name`, `email`, `tel`, `postal-code`, `street-address`, `username`, `current-password`, `new-password`, `one-time-code`); `autocomplete="off"` on non-auth fields that trigger password managers.
- `spellCheck={false}` and `autoCapitalize="none"` on e-mails, codes, usernames and template variables; `enterKeyHint` (`send`, `search`, `done`) on mobile.
- Paste always works, including passwords, codes and CPF. Password fields offer a visibility toggle. Accessible authentication (WCAG 3.3.8): password managers and pasting work, no puzzles.

## Validation

- Timing: show success live once a value is valid. Show errors on blur or on submit, then update them live while the user fixes that field. Constrained formats (phone number, tax ID, postal code, e-mail) may validate live once the value is complete. Keystrokes are never blocked or filtered: accept any format (country code, spaces, parentheses, dots) and normalise afterwards.
- Submit stays enabled until the request starts. An invalid submit shows every inline error, moves focus to the first invalid field (that move is the announcement) and keeps every value. Errors not tied to one field go in a form-level summary with `role="alert"`.
- Markup: `aria-invalid="true"` while invalid (removed once fixed) and `aria-describedby` pointing at the message. The message sits beside the field with icon and text and says how to fix it ("Use o formato (11) 91234-5678").
- Server field errors (400/422) map back onto their fields; they never become toasts.
- Async checks (name already taken) debounce about 300ms and show a quiet inline status.

## Submitting and saving

- Enter submits from a text input. In a textarea Enter adds a line and ⌘/Ctrl+Enter submits; chat composers send on Enter instead (`surfaces.md`).
- In flight: label kept, spinner added, button disabled, idempotency key sent. Success is brief (inline, or a toast when the result is not visible) and the user keeps their place.
- Unsaved changes: the router's blocker (TanStack Router `useBlocker`; in Next apps a guarded navigation wrapper) plus `beforeunload`, and a visible dirty state. Closing a sheet or dialog with edits asks before discarding.
- Settings follow one convention per area: autosave per field with a discreet "Salvo" for low-risk preferences; an explicit "Salvar alterações" with a dirty bar for atomic multi-field changes, billing, security and integrations; per-section saving on long pages; "Restaurar padrão" where defaults exist.
- Multi-step flows: a stepper for 2–5 steps, a progress bar for 6 or more. Validate each step, keep values on Back, show earlier answers on the review step, and save drafts for long flows.

## Local formats

Masks, validation and storage follow the market the product serves. Brazil:

- CPF `000.000.000-00`, CNPJ `00.000.000/0000-00`, CEP `00000-000` (lookup fills the address), phone `(11) 91234-5678`, stored as E.164 `+5511912345678`. Masks format while typing without blocking paste or mid-string edits; CPF and CNPJ validate their check digits once complete.
- Money with `Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })` → `R$ 1.234,56`. Inputs accept both "1234,56" and "1.234,56".
- Dates DD/MM/AAAA, 24-hour time, default time zone America/Sao_Paulo (configurable per workspace).
- One shared helper per format (`formatBRL`, `formatDate`, `formatPhone`). A second implementation of an existing format is a defect.
