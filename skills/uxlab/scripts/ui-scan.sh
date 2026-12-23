#!/usr/bin/env bash
# ui-scan.sh: static heuristics for product-UI code (gate check G1). Part of the uxlab skill.
#
# Usage:
#   ui-scan.sh                 scan UI files changed vs HEAD (staged, unstaged, untracked)
#   ui-scan.sh <path>...       scan the given files or directories
#   ui-scan.sh --base <ref>    scan UI files changed since <ref> (e.g. origin/main)
#
# Prints `file:line [level] rule: text`. Levels: fix (likely defect), check (confirm by
# reading the code), info (convention drift). Single-line regexes: multi-line JSX escapes
# them, and every hit needs a human look before it becomes a finding. Exit code is always 0.
set -uo pipefail

command -v rg >/dev/null 2>&1 || { echo "ui-scan: ripgrep (rg) not found" >&2; exit 0; }

base=""
paths=()
while [ $# -gt 0 ]; do
  case "$1" in
    --base) base="${2:-}"; shift 2 ;;
    -h|--help) sed -n '2,11p' "$0"; exit 0 ;;
    *) paths+=("$1"); shift ;;
  esac
done

if [ ${#paths[@]} -eq 0 ]; then
  git rev-parse --is-inside-work-tree >/dev/null 2>&1 || { echo "ui-scan: not a git repo; pass paths" >&2; exit 0; }
  if [ -n "$base" ]; then
    list=$(git diff --name-only --diff-filter=d "$base"...HEAD)
  else
    list=$( { git diff --name-only --diff-filter=d HEAD; git ls-files --others --exclude-standard; } )
  fi
  while IFS= read -r f; do
    case "$f" in
      *.test.*|*.spec.*|*.stories.*|*/node_modules/*) ;;
      *.tsx|*.jsx|*.css|*.vue|*.svelte) [ -f "$f" ] && paths+=("$f") ;;
    esac
  done <<< "$(printf '%s\n' "$list" | sort -u)"
  [ ${#paths[@]} -eq 0 ] && { echo "ui-scan: no changed UI files"; exit 0; }
fi

RG=(rg --no-heading --with-filename --line-number --color never -g '!**/node_modules/**' -g '!**/*.test.*' -g '!**/*.spec.*' -g '!**/*.stories.*')

scan() { # level rule message pattern [extra rg flags...]
  local level="$1" rule="$2" msg="$3" pat="$4"; shift 4
  "${RG[@]}" "$@" -e "$pat" -- "${paths[@]}" 2>/dev/null | while IFS= read -r hit; do
    printf '%s [%s] %s: %s\n' "$(printf '%s' "$hit" | cut -d: -f1-2)" "$level" "$rule" "$msg"
  done
}

# Accessibility and semantics
scan fix   zoom-disabled     "never disable zoom"                              'user-scalable=no|maximum-scale=1'
scan fix   positive-tabindex "tabIndex above 0 breaks focus order"             'tab[iI]ndex=\{?["'\'']?[1-9]'
scan fix   div-onclick       "click handler on div/span: use <button> or <Link>" '<(div|span)\b[^>]*\bonClick='
scan check icon-button-name  "icon-only Button: needs aria-label or sr-only text"            '<Button\b(?![^>]*aria-label)[^>]*size="icon[^"]*"' -P
scan fix   img-dimensions    "<img> without width/height (layout shift)"       '<img\b(?![^>]*\bwidth=)[^>]*>' -P
scan check outline-none      "outline-none or outline-hidden: confirm a focus-visible ring on the same element" 'outline-(none|hidden)|outline:\s*none'
scan check paste-blocked     "onPaste: never block paste"                      'onPaste'
scan check autofocus         "autoFocus: desktop only, single primary input"   '\bautoFocus\b'
scan check text-below-floor  "functional text below 12px"                      'text-\[(8|9|10|11)px\]|font-size:\s*(8|9|10|11)px'
scan fix   img-alt           "<img> without alt: alt=\"\" when decorative, else its purpose" '<img\b(?![^<]*(\balt\b|\{\s*\.\.\.|\bv-bind=))[^<]*(?<![=\s])>' -P
scan check role-on-div       "role on a div: use the native element, or ship its whole keyboard model" '<(div|span|li|tr|td)\b[^>]*\brole="(button|link|tab|checkbox|switch|menuitem)"'
scan check submit-disabled   "submit locked until valid: keep it enabled, show the errors on submit" 'disabled=\{!\s*([A-Za-z_]+\.)*(isValid|valid)\b'
scan check live-region-mounted "live region mounted with its text is not announced: render it empty first" '&&\s*\(?\s*<[^>]*(role="status"|aria-live="polite")'

# Motion
scan fix   transition-all    "name the transitioned properties"                'transition-all|transition:\s*all'
scan fix   ease-in-ui        "ease-in on UI: use ease-out"                     '\bease-in\b(?!-out)|cubic-bezier\(0\.(4|5|6|7)[0-9]*,\s*0,\s*(0\.[89][0-9]*|1),\s*(0\.[0-9]+|1)\)' -P
scan check scale-zero        "enter from scale(0.95) + opacity, not scale(0)" 'scale\(0\)|\bscale-0\b|scale:\s*0[,}\s]'
scan check long-duration     "UI motion over 300ms: needs a reason"            'duration-([4-9][0-9]{2}|[0-9]{4})\b|duration:\s*0?\.[4-9]|[4-9][0-9]{2}ms'
scan check hover-transform   "hover moves layout: use color/background/opacity" 'hover:(scale|-?translate)|whileHover'
scan check decorative-loop   "looping animation: only for live state or real progress" 'animate-(bounce|ping)\b|repeat:\s*Infinity'
scan check spring-bounce     "bounce on a work tool: 0, or up to 0.2 after a flick" 'bounce:\s*(0?\.0*[1-9]|[1-9])'
scan check pulse-unguarded    "animate-pulse without motion-safe: (skeletons only, under motion-safe:)" '(?<!motion-safe:)\banimate-pulse\b' -P
scan info  reduced-motion    "motion guard present (verify coverage)"          'prefers-reduced-motion|motion-safe:|motion-reduce:|useReducedMotion'

# Tokens and design system
scan fix   raw-hex-class     "raw hex in class: use a semantic token"          '\[#[0-9a-fA-F]{3,8}\]'
scan check raw-palette       "raw Tailwind palette: use semantic tokens"       '\b(bg|text|border|ring|fill|stroke|from|to|via)-(slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-[0-9]{2,3}\b'
scan check raw-white-black   "raw white/black: use a foreground token and measure contrast in both themes" '\b(text|bg|border|ring|fill|stroke)-(white|black)(/[0-9]+)?\b'
scan check primitive-var     "primitive colour in a component rule: point a semantic token at it" '(^.*(?<![\w-])--[\w-]+["\x27]?\s*:.*|var\(--[\w-]+,\s*var\([^)\n]*\))(*SKIP)(*FAIL)|var\(--(color-)?(slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-[0-9]{2,3}\)' -P
scan check dark-override     "manual dark: color override: tokens swap themes" '\bdark:(bg|text|border|ring)-'
scan check arbitrary-px      "arbitrary px value: prefer the scale"            '-\[[0-9]+(\.[0-9]+)?px\]'
scan fix   z-escalation      "z-index escalation: use the z-scale / isolation" 'z-\[[0-9]{4,}\]|z-index:\s*[0-9]{4,}'
scan fix   gradient-text     "gradient text"                                   'bg-clip-text|background-clip:\s*text'
scan fix   dynamic-class     "class built at runtime: Tailwind cannot see it"  '(?:^|[\s"\x27\x60])(?:(?:col|row)-span|grid-cols|gap|p[xytrbl]?|m[xytrbl]?|w|h)-\$\{'
scan info  space-utilities   "space-x/y: prefer flex + gap"                    '\bspace-[xy]-[0-9]'
scan info  overflow-hidden-x "overflow-x-hidden breaks sticky children: prefer overflow-x-clip" 'overflow-x-hidden'
scan info  vh-shell          "100vh/h-screen: app shells use dvh"              '\bh-screen\b|100vh'

# Copy and locale
scan fix   ascii-ellipsis    "use … not ..."                                   '[A-Za-zÀ-ÿ]\.\.\.["'\''<`]'
scan check non-intl-format   "format with the shared Intl helpers (UI locale)" '\.toFixed\(|toLocale(Date|Time)?String\(\)|(R|US)\$\s?\$\{|\$\$\{|[€£]\s?\$\{'
scan check generic-label     "generic label: verb + object (Salvar alterações, Criar fluxo)" '(>\s*|["\x27])(OK|Ok|Enviar|Submit|Continuar|Confirmar|Sim|Não|Salvar|Criar)\s*(<|["\x27])'
scan check number-input      "type=number: money, phones and codes use type=text + inputmode" 'type=["\x27{]+number'
scan check oops-copy         "error copy: no Ops!/Oops, no blame"              '\b(Ops|Oops|Opa)\b'
scan check confirm-generic   "cut the question: the title names action and object (Excluir 3 contatos?), the body the loss" '\b(Tem certeza|Are you sure)\b'
scan check success-filler    "success copy: cut the filler (Senha redefinida)" '\bcom sucesso\b|\b[A-Za-z]+ successfully\b[^=]*["\x27<`]'
scan check link-generic      "link text alone must name the destination"        '>\s*(Clique aqui|Saiba mais|Aqui|aqui|Click here|Learn more|Here|here)\s*</(a|Link)>'

exit 0
