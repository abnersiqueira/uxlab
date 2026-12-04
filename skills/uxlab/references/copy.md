# UI copy

Write in the language the product ships (`<html lang>`, the i18n config, existing strings, PRODUCT.md). The rules hold in any language; the examples are pt-BR, so carry the pattern, not the words, into other languages. Read the nearby copy and any glossary or style guide first; consistency with the product beats these defaults. Copy patterns for AI features are at the end of `ai-features.md`.

## Voice

- Address the user directly ("você" in pt-BR). Short active sentences, action first, plain words a tired operator understands on first read. Jargon only where the audience needs its precision (variáveis, webhook in developer settings).
- Name things in the user's language, not the system's: "Notificações", not "Configuração de webhook".
- Tone follows the stakes: onboarding, success and empty states warm and brief; routine settings neutral and minimal; errors and destructive confirmations calm and plain; data loss, security and billing serious and explicit.
- Errors speak about the situation ("Não foi possível salvar"), not about "nós". No blame, no "Ops!", no exclamation marks, no jokes near money, privacy, deletion, lost access or blocked work.
- No hype: "revolucionário", "potencialize", "turbine", "sem esforço", "de outro nível". Every string does one job.

## Labels and buttons

- Buttons are a verb in the infinitive plus an object: "Salvar alterações", "Publicar fluxo", "Transferir conversa", "Excluir contato". Never a bare "OK", "Enviar", "Continuar", "Sim/Não" on a consequential action.
- An action keeps its name through the whole flow: the "Publicar" button produces a "Fluxo publicado" toast and a "Publicado" status.
- One term per concept across the product. Keep a short glossary when terms drift ("conversa" vs "atendimento" vs "ticket": pick one per meaning).
- Flow vocabulary: "Começar" → "Continuar" (or "Próximo", not both) → "Concluir".
- Toggles name the ON state ("Enviar confirmação de leitura"). Links name the destination; repeated "Saiba mais" gets a suffix ("Saiba mais sobre templates").
- Sentence case everywhere: titles, buttons, menu items, table headers ("Novo fluxo", not "Novo Fluxo").

## Messages by situation

| Situation | Pattern | Example |
|---|---|---|
| Field error | What is wrong + how to fix | "Use o formato (11) 91234-5678." |
| Form or request error | What failed + why if known + what to do | "Não foi possível conectar o número. O QR code expirou. Gere um novo e tente de novo." |
| Empty, first use | What goes here + what it is for + action | "Nenhum fluxo ainda · Fluxos respondem seus clientes automaticamente · Criar fluxo" |
| Empty, no results | Name the query + exit | "Nenhum resultado para “boleto”. Limpar filtros" |
| Destructive confirmation | Title names action and object; body names the loss; button names the action | "Excluir 3 contatos?" · "O histórico de conversas também será excluído. Não é possível desfazer." · "Excluir contatos" / "Cancelar" |
| Success | Brief; the next consequence only when it changes what to do | "Fluxo publicado" |
| Loading | Name the real operation, end with "…" | "Importando contatos…" |
| Undo | Past action + "Desfazer" | "Conversa arquivada · Desfazer" |
| Permission | Why + who can help | "Só administradores podem conectar números. Peça acesso a um admin do workspace." |

- Helper text answers the implicit question ("Usado para enviar notificações fora do horário comercial"). Tooltips are short and never repeat the label.
- Every idea is said once: the label, placeholder, helper text and button do not echo each other.
- Full messages with variables that translators can reorder; never sentences glued from fragments around a variable.

## Typography in copy

- "…" (one character), not "...". Curly quotes “ ” in UI text, straight quotes in code. En dash for ranges ("10–20"). A non-breaking space inside values and units ("10 MB", "⌘ K").
- Numerals for counts ("8 conversas"). Zero uses a phrase: "Nenhuma conversa".

## Formats (Intl)

Use `Intl` with the UI's locale and the account's currency; never hand-build separators, currency symbols or date order. The values below are pt-BR.

- Currency: `Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })` → "R$ 1.234,56" (with a non-breaking space).
- Compact summaries: `{ notation: 'compact' }` → "10 mil", "1,2 mi". Percentages: "4,2%". Decimal comma, thousands dot.
- Dates: "29/10/2026", "29 de out. de 2026"; times "14:30" (24h). Relative time with `Intl.RelativeTimeFormat('pt-BR')`: "há 5 min", "ontem às 14:30".
- Plurals through `Intl.PluralRules` or the i18n library: "1 conversa", "2 conversas".
- One shared helper per format; a second implementation of the same format is a defect.
- Wrap brand names, product names and template variables (`{{nome}}`) in `translate="no"`.
